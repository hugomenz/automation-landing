import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, ValidatorFn } from '@angular/forms';
import { CONTACT_FORM_WEBHOOK_URL } from '../../contact-form.config';
import { ContactFormRateLimiterService } from '../../contact-form-rate-limiter.service';
import type { ContactContext, PageLanguage } from '../../content/page.types';
import { siteConfig } from '../../site.config';
import { contactFormCopy } from './contact-form.copy';

type ContactField = 'name' | 'email' | 'phone' | 'message';
type DeliveryError = 'rejected' | 'uncertain' | 'unavailable' | 'minute' | 'session';
type DeliveryState = 'idle' | 'sending' | 'success' | DeliveryError;

const requiredText: ValidatorFn = ({ value }) => value.trim() ? null : { required: true };

const emailValidator: ValidatorFn = ({ value }) => {
  const email = value.trim();
  return !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? null : { invalidEmail: true };
};

const phoneValidator: ValidatorFn = ({ value }) => {
  const phone = value.trim();
  if (!phone) return null;
  return /^[+\d\s\-().]+$/.test(phone) && phone.replace(/\D/g, '').length >= 7
    ? null
    : { invalidPhone: true };
};

const messageValidator: ValidatorFn = ({ value }) => {
  if (!value.trim()) return null;
  if (value.trim().length < 20) return { messageTooShort: true };
  return value.length > 1000 ? { messageTooLong: true } : null;
};

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.css',
})
export class ContactFormComponent {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly rateLimiter = inject(ContactFormRateLimiterService);
  private readonly feedback = viewChild<ElementRef<HTMLElement>>('feedback');

  readonly language = input.required<PageLanguage>();
  readonly idPrefix = input.required<string>();
  readonly context = input<ContactContext>('general');
  readonly topicId = input<string>();
  readonly copy = computed(() => contactFormCopy[this.language()]);
  readonly fields: readonly ContactField[] = ['name', 'email', 'phone', 'message'];
  readonly topics: readonly ContactContext[] = ['general', 'process-automation', 'copilot', 'angular'];
  readonly linkedIn = siteConfig.social.linkedin;
  readonly ready = signal(false);
  readonly delivery = signal<DeliveryState>('idle');
  readonly submitted = signal(false);
  readonly isSending = computed(() => this.delivery() === 'sending');
  readonly deliveryError = computed(() => {
    const state = this.delivery();
    return state === 'idle' || state === 'sending' || state === 'success' ? null : this.copy()[state];
  });

  readonly form = new FormGroup({
    name: new FormControl('', { validators: [requiredText], nonNullable: true }),
    email: new FormControl('', { validators: [requiredText, emailValidator], nonNullable: true }),
    phone: new FormControl('', { validators: [phoneValidator], nonNullable: true }),
    message: new FormControl('', { validators: [requiredText, messageValidator], nonNullable: true }),
    topic: new FormControl<ContactContext>('general', { nonNullable: true }),
  });

  private readonly formValue = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });

  readonly contactContext = computed(() =>
    this.topicId() ? this.formValue().topic ?? 'general' : this.context(),
  );
  readonly messageLength = computed(() => this.formValue().message?.length ?? 0);
  readonly topicHint = computed(() => this.copy().topics[this.contactContext()].hint);
  readonly errors = computed<Partial<Record<ContactField, string>>>(() => {
    this.formValue();
    if (!this.submitted()) return {};

    const { name, email, phone, message } = this.form.controls;
    const copy = this.copy();
    const errors: Partial<Record<ContactField, string>> = {};
    if (name.hasError('required')) errors.name = copy.nameRequired;
    if (email.hasError('required')) errors.email = copy.emailRequired;
    if (email.hasError('invalidEmail')) errors.email = copy.emailInvalid;
    if (phone.hasError('invalidPhone')) errors.phone = copy.phoneInvalid;
    if (message.hasError('required')) errors.message = copy.messageRequired;
    if (message.hasError('messageTooShort')) errors.message = copy.messageTooShort;
    if (message.hasError('messageTooLong')) errors.message = copy.messageTooLong;
    return errors;
  });

  readonly hasErrors = computed(() => Object.keys(this.errors()).length > 0);

  constructor() {
    afterNextRender(() => this.ready.set(true));
  }

  fieldId(field: ContactField): string {
    return `${this.idPrefix()}-${field}`;
  }

  focusField(event: Event, field: ContactField): void {
    event.preventDefault();
    this.document.getElementById(this.fieldId(field))?.focus();
  }

  newEnquiry(): void {
    this.delivery.set('idle');
    afterNextRender(
      () => this.document.getElementById(this.fieldId('name'))?.focus(),
      { injector: this.injector },
    );
  }

  async submit(): Promise<void> {
    if (this.isSending() || this.delivery() === 'success') return;

    this.delivery.set('idle');
    this.submitted.set(true);
    if (this.form.invalid) {
      this.focusFeedback();
      return;
    }

    const rateLimit = this.rateLimiter.canSubmit();
    if (!rateLimit.allowed) {
      this.delivery.set(rateLimit.reason);
      this.focusFeedback();
      return;
    }

    if (!CONTACT_FORM_WEBHOOK_URL.trim()) {
      this.delivery.set('unavailable');
      this.focusFeedback();
      return;
    }

    const { name, email, phone, message } = this.form.getRawValue();
    const payload = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
      page_url: this.document.location.href,
      source: 'website_contact_form',
      contact_context: this.contactContext(),
    };

    this.delivery.set('sending');
    try {
      const response = await fetch(CONTACT_FORM_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15_000),
      });

      if (response.ok) {
        this.rateLimiter.recordSubmission();
        this.form.reset();
        this.submitted.set(false);
        this.delivery.set('success');
      } else {
        const rejected = response.status >= 400 && response.status < 500 && response.status !== 408;
        this.delivery.set(rejected ? 'rejected' : 'uncertain');
      }
    } catch {
      this.delivery.set('uncertain');
    }
    this.focusFeedback();
  }

  private focusFeedback(): void {
    afterNextRender(() => {
      // A request can finish after its dialog was dismissed.
      const feedback = this.feedback()?.nativeElement;
      if (feedback?.getClientRects().length) feedback.focus();
    }, { injector: this.injector });
  }
}
