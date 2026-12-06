import { CdkTrapFocus } from '@angular/cdk/a11y';
import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  HostListener,
  inject,
  Injector,
  OnDestroy,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { CONTACT_FORM_WEBHOOK_URL } from '../../contact-form.config';
import { ContactDialogService } from '../../contact-dialog.service';
import {
  ContactFormRateLimiterService,
  RateLimitReason,
} from '../../contact-form-rate-limiter.service';
import { PageLocaleService } from '../../core/page-locale.service';
import { SnackbarService } from '../../snackbar.service';
import { MzButton } from '../../shared/menz-ui';

type ContactField = 'name' | 'email' | 'phone' | 'message';

interface ContactFieldError {
  field: ContactField;
  message: string;
}

const emailValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(control.value)
    ? null
    : { invalidEmail: true };
};

const phoneValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) return null;
  return /^[+\d\s\-().]{7,}$/.test(control.value) ? null : { invalidPhone: true };
};

const MESSAGE_LIMIT = 1000;

function messageValidator(limit: () => number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const value = String(control.value);
    if (value.trim().length < 20) return { messageTooShort: true };
    if (value.length > limit()) return { messageTooLong: true };
    return null;
  };
}

const GENERAL_CONTACT_COPY = {
  de: {
    eyebrow: 'Kontakt mit Hugo Martin',
    title: 'Wobei brauchen Sie Unterstützung?',
    body:
      'Beschreiben Sie kurz Ihr Vorhaben: KI-Agenten, eine MCP- oder API-Anbindung, ein automatisierter Ablauf oder eine individuelle Web-Anwendung.',
    confidentiality:
      'Eine kurze Beschreibung genügt. Bitte senden Sie keine Passwörter oder vertraulichen Daten.',
    closeLabel: 'Kontaktformular schließen',
    name: 'Name',
    email: 'E-Mail',
    phone: 'Telefon (optional)',
    message: 'Ihr Vorhaben',
    messagePlaceholder:
      'Was möchten Sie umsetzen oder vereinfachen? Welche Systeme nutzen Sie bereits?',
    nameRequired: 'Bitte geben Sie Ihren Namen ein.',
    emailRequired: 'Bitte geben Sie Ihre E-Mail ein.',
    emailInvalid: 'Bitte geben Sie eine gültige E-Mail ein.',
    phoneInvalid: 'Bitte geben Sie eine gültige Telefonnummer ein.',
    messageRequired: 'Bitte beschreiben Sie kurz Ihr Vorhaben.',
    messageTooShort: 'Mindestens 20 Zeichen erforderlich.',
    messageTooLong: (limit: number) => `Maximal ${limit} Zeichen erlaubt.`,
    errorSummary: 'Bitte korrigieren Sie die folgenden Fehler:',
    submit: 'Projekt besprechen',
    sending: 'Wird gesendet …',
    success: 'Danke. Ihre Anfrage wurde gesendet.',
    error: 'Senden fehlgeschlagen. Bitte versuchen Sie es erneut.',
    missingWebhook: 'Das Formular ist derzeit nicht verfügbar. Bitte versuchen Sie es später erneut.',
    rateMinute: 'Sie können höchstens zwei Nachrichten pro Minute senden.',
    rateSession: 'Sie haben das Nachrichtenlimit dieser Sitzung erreicht.',
    protection: 'Ihre Angaben helfen mir, Ihre Anfrage zu verstehen und zu beantworten.',
    messageHint: 'Zeichen',
  },
  en: {
    eyebrow: 'Contact Hugo Martin',
    title: 'How can I help?',
    body:
      'Briefly describe your project: AI agents, an MCP or API connection, an automated workflow or a custom web application.',
    confidentiality:
      'A short description is enough. Please do not send passwords or confidential data.',
    closeLabel: 'Close contact form',
    name: 'Name',
    email: 'Email',
    phone: 'Phone (optional)',
    message: 'Your project',
    messagePlaceholder:
      'What would you like to build or simplify? Which systems do you already use?',
    nameRequired: 'Please enter your name.',
    emailRequired: 'Please enter your email.',
    emailInvalid: 'Please enter a valid email address.',
    phoneInvalid: 'Please enter a valid phone number.',
    messageRequired: 'Please briefly describe your project.',
    messageTooShort: 'At least 20 characters are required.',
    messageTooLong: (limit: number) => `Use up to ${limit} characters.`,
    errorSummary: 'Please correct the following errors:',
    submit: 'Discuss your project',
    sending: 'Sending …',
    success: 'Thank you. Your request has been sent.',
    error: 'Sending failed. Please try again.',
    missingWebhook: 'The form is currently unavailable. Please try again later.',
    rateMinute: 'You can send at most two messages per minute.',
    rateSession: 'You have reached the message limit for this session.',
    protection: 'Your details help me understand and respond to your request.',
    messageHint: 'characters',
  },
} as const;

const ANGULAR_CONTACT_COPY = {
  de: {
    ...GENERAL_CONTACT_COPY.de,
    eyebrow: 'Angular-Entwicklung',
    title: 'Was möchten Sie mit Angular umsetzen?',
    body:
      'Geht es um eine Webanwendung, ein internes Tool oder eine bestehende Komponentenbibliothek? Beschreiben Sie die Aufgabe und den aktuellen Stand.',
    message: 'Angular-Aufgabe',
    messagePlaceholder:
      'Welche Anwendung oder Komponenten sind betroffen? Was funktioniert bereits, und wobei benötigen Sie Unterstützung?',
    messageRequired: 'Bitte beschreiben Sie kurz Ihre Angular-Aufgabe.',
  },
  en: {
    ...GENERAL_CONTACT_COPY.en,
    eyebrow: 'Angular development',
    title: 'What would you like to build with Angular?',
    body:
      'Tell me about your web application, internal tool or existing component library, and where you need technical support.',
    message: 'Angular task',
    messagePlaceholder:
      'Which application or components are involved? What already works, and where do you need support?',
    messageRequired: 'Please briefly describe your Angular task.',
  },
} as const;

const COPILOT_CONTACT_COPY = {
  de: {
    ...GENERAL_CONTACT_COPY.de,
    eyebrow: 'KI-Agenten & MCP',
    title: 'Welche Aufgabe möchten Sie mit KI unterstützen?',
    body:
      'Beschreiben Sie die Aufgabe und die Tools und Daten, die ein Agent nutzen soll. Auch bestehende Copilot-Einrichtungen, Skills und Entwicklungsabläufe können der Ausgangspunkt sein.',
    message: 'Aufgabe, Tools und Ziel',
    messagePlaceholder:
      'Welche Daten und Tools soll der Agent nutzen? Gibt es bereits MCP-Server, APIs oder eine Copilot-Einrichtung?',
    messageRequired: 'Bitte beschreiben Sie kurz die Aufgabe für den Agenten.',
  },
  en: {
    ...GENERAL_CONTACT_COPY.en,
    eyebrow: 'AI agents & MCP',
    title: 'Which task would you like AI to support?',
    body:
      'Describe the task and the tools and data an agent should use. Existing Copilot setups, skills and development workflows can also be the starting point.',
    message: 'Task, tools and goal',
    messagePlaceholder:
      'Which data and tools should the agent use? Do you already have MCP servers, APIs or a Copilot setup?',
    messageRequired: 'Please briefly describe the task for the agent.',
  },
} as const;

const PROCESS_AUTOMATION_CONTACT_COPY = {
  de: {
    ...GENERAL_CONTACT_COPY.de,
    eyebrow: 'Prozessautomatisierung',
    title: 'Welchen Ablauf möchten Sie vereinfachen?',
    body:
      'Beschreiben Sie den heutigen Ablauf, die beteiligten Systeme und wiederkehrende Arbeit. So können wir den Bedarf und einen passenden Projektumfang klären.',
    message: 'Ablauf und gewünschtes Ergebnis',
    messagePlaceholder:
      'Was erledigen Sie heute manuell? Welche Tools nutzen Sie, und was soll sich ändern?',
    messageRequired: 'Bitte beschreiben Sie kurz den Ablauf.',
  },
  en: {
    ...GENERAL_CONTACT_COPY.en,
    eyebrow: 'Process automation',
    title: 'Which workflow would you like to simplify?',
    body:
      'Briefly describe the current process, tools and repetitive work. This helps us understand the need and define a suitable project scope.',
    message: 'Workflow and intended outcome',
    messagePlaceholder:
      'What do you do manually today? Which tools do you use, and what would you like to change?',
    messageRequired: 'Please briefly describe the workflow.',
  },
} as const;

@Component({
  selector: 'app-contact-dialog',
  standalone: true,
  imports: [CdkTrapFocus, MzButton, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-dialog.component.html',
  styleUrl: './contact-dialog.component.css',
})
export class ContactDialogComponent implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private dialogRevision = 0;
  private successCloseTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly pageLocale = inject(PageLocaleService);
  private readonly snackbarService = inject(SnackbarService);
  private readonly rateLimiter = inject(ContactFormRateLimiterService);

  protected readonly contactDialog = inject(ContactDialogService);
  private readonly dialog = viewChild<ElementRef<HTMLElement>>('dialog');
  private readonly nameInput = viewChild<ElementRef<HTMLInputElement>>('nameInput');

  readonly copy = computed(() => {
    const copyByContext = {
      general: GENERAL_CONTACT_COPY,
      angular: ANGULAR_CONTACT_COPY,
      copilot: COPILOT_CONTACT_COPY,
      'process-automation': PROCESS_AUTOMATION_CONTACT_COPY,
    } as const;

    return copyByContext[this.contactDialog.context()][this.pageLocale.language()];
  });
  readonly isSending = signal(false);
  readonly submitted = signal(false);

  private readonly packagePrefix = computed(() => {
    const chosen = this.contactDialog.handoffPackage();
    return chosen ? `Paket: ${chosen}\n\n` : '';
  });
  readonly messageLimit = computed(() => MESSAGE_LIMIT - this.packagePrefix().length);

  readonly form = new FormGroup({
    name: new FormControl('', {
      validators: [Validators.required],
      nonNullable: true,
    }),
    email: new FormControl('', {
      validators: [Validators.required, emailValidator],
      nonNullable: true,
    }),
    phone: new FormControl('', {
      validators: [phoneValidator],
      nonNullable: true,
    }),
    message: new FormControl('', {
      validators: [Validators.required, messageValidator(this.messageLimit)],
      nonNullable: true,
    }),
  });

  private readonly formValue = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });
  private readonly formStatus = toSignal(this.form.statusChanges, {
    initialValue: this.form.status,
  });

  readonly messageLength = computed(() => this.formValue().message?.length ?? 0);
  readonly errors = computed<readonly ContactFieldError[]>(() => {
    this.formValue();
    this.formStatus();
    if (!this.submitted()) return [];

    const errors: ContactFieldError[] = [];
    const copy = this.copy();
    const { name, email, phone, message } = this.form.controls;

    if (name.hasError('required')) errors.push({ field: 'name', message: copy.nameRequired });
    if (email.hasError('required')) {
      errors.push({ field: 'email', message: copy.emailRequired });
    } else if (email.hasError('invalidEmail')) {
      errors.push({ field: 'email', message: copy.emailInvalid });
    }
    if (phone.hasError('invalidPhone')) errors.push({ field: 'phone', message: copy.phoneInvalid });
    if (message.hasError('required')) {
      errors.push({ field: 'message', message: copy.messageRequired });
    } else if (message.hasError('messageTooShort')) {
      errors.push({ field: 'message', message: copy.messageTooShort });
    } else if (message.hasError('messageTooLong')) {
      errors.push({ field: 'message', message: copy.messageTooLong(this.messageLimit()) });
    }

    return errors;
  });
  readonly errorByField = computed(() => new Map(this.errors().map(({ field, message }) => [field, message])));

  fieldDescription(field: ContactField): string | null {
    const errorId = this.errorByField().has(field) ? `contact-error-${field}` : null;
    return field === 'message'
      ? [errorId, 'contact-message-count'].filter(Boolean).join(' ')
      : errorId;
  }

  readonly canSubmit = computed(() => {
    this.formStatus();
    return this.form.valid && !this.isSending();
  });

  constructor() {
    // Let CDK trap Tab; the existing service remembers the precise opener
    // (including the mobile toggle) and restores focus after the dialog closes.
    afterRenderEffect({
      write: () => this.nameInput()?.nativeElement.focus(),
    });

    afterRenderEffect({
      earlyRead: () => this.contactDialog.isOpen() ? this.document.body.style.overflow : null,
      write: (previousOverflow, onCleanup) => {
        const previous = previousOverflow();
        if (previous === null) return;

        this.document.body.style.overflow = 'hidden';
        onCleanup(() => {
          this.document.body.style.overflow = previous;
        });
      },
    });
  }

  ngOnDestroy(): void {
    this.cancelSuccessClose();
    this.dialogRevision++;
  }

  @HostListener('document:keydown', ['$event'])
  handleDocumentKeydown(event: KeyboardEvent): void {
    if (this.contactDialog.isOpen() && event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  }

  close(): void {
    this.cancelSuccessClose();
    this.dialogRevision++;
    this.contactDialog.close();
    this.submitted.set(false);
    this.form.reset();
  }

  async submit(): Promise<void> {
    this.submitted.set(true);
    this.form.markAllAsTouched();

    if (!this.canSubmit()) {
      if (this.form.invalid) {
        afterNextRender({
          write: () => this.dialog()?.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
        }, { injector: this.injector });
      }
      return;
    }

    const rateLimit = this.rateLimiter.canSubmit();
    if (!rateLimit.allowed) {
      this.snackbarService.show('error', this.rateLimitMessage(rateLimit.reason));
      return;
    }

    if (!CONTACT_FORM_WEBHOOK_URL.trim()) {
      this.snackbarService.show('error', this.copy().missingWebhook);
      return;
    }

    const formValue = this.form.getRawValue();
    const payload = {
      name: formValue.name.trim(),
      email: formValue.email.trim(),
      phone: formValue.phone.trim(),
      message: this.packagePrefix() + formValue.message.trim(),
      page_url: window.location.href,
      source: 'website_contact_form',
      contact_context: this.contactDialog.context(),
    };

    const revision = this.dialogRevision;
    this.isSending.set(true);

    try {
      const response = await fetch(CONTACT_FORM_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`Contact webhook returned ${response.status}`);

      this.rateLimiter.recordSubmission();
      this.snackbarService.show('success', this.copy().success);
      if (this.dialogRevision === revision) {
        this.submitted.set(false);
        this.form.reset();
        this.successCloseTimer = setTimeout(() => this.close(), 300);
      }
    } catch {
      this.snackbarService.show('error', this.copy().error);
    } finally {
      this.isSending.set(false);
    }
  }

  private rateLimitMessage(reason?: RateLimitReason): string {
    return reason === 'session' ? this.copy().rateSession : this.copy().rateMinute;
  }

  private cancelSuccessClose(): void {
    if (this.successCloseTimer !== null) {
      clearTimeout(this.successCloseTimer);
      this.successCloseTimer = null;
    }
  }
}
