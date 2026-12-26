import { DOCUMENT } from '@angular/common';
import {
  afterNextRender, input, untracked, ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  HostListener,
  inject,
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
import { validTopic, contextFor, contactPayload, sameDraft, messageLengthOk, emptyDraft, TOPICS, type ContactTopic } from '../../contact-intent';
import { CONTACT_FORM_WEBHOOK_URL } from '../../contact-form.config';
import { ContactDialogService } from '../../contact-dialog.service';
import {
  ContactFormRateLimiterService,
  RateLimitReason,
} from '../../contact-form-rate-limiter.service';
import { PageLocaleService } from '../../core/page-locale.service';
import { SnackbarService } from '../../snackbar.service';

type ContactFormStatus = 'idle' | 'success' | 'error';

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

const messageValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) return null;
  const value = String(control.value);
  return messageLengthOk(value) ? null : value.length > 1000 ? {messageTooLong: true} : {messageTooShort: true};
};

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
    messageTooLong: 'Maximal 1000 Zeichen erlaubt.',
    errorSummary: 'Bitte korrigieren Sie die folgenden Fehler:',
    submit: 'Anfrage senden',
    sending: 'Wird gesendet …',
    success: 'Anfrage zur Verarbeitung übermittelt.',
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
    messageTooLong: 'A maximum of 1000 characters is allowed.',
    errorSummary: 'Please correct the following errors:',
    submit: 'Send enquiry',
    sending: 'Sending …',
    success: 'Enquiry submitted for processing.',
    error: 'Sending failed. Please try again.',
    missingWebhook: 'The form is currently unavailable. Please try again later.',
    rateMinute: 'You can send at most two messages per minute.',
    rateSession: 'You have reached the message limit for this session.',
    protection: 'Your details help me understand and respond to your request.',
    messageHint: 'characters',
  },
} as const;

const QA_CONTACT_COPY = {
  de: {
    ...GENERAL_CONTACT_COPY.de,
    title: 'Welchen Ablauf soll ich testen?',
    body: 'Was soll dabei passieren? Falls bereits ein Fehler auftritt, beschreiben Sie ihn bitte kurz.',
    message: 'Ablauf und erwartetes Ergebnis',
    messagePlaceholder: 'Beispiel: Nach dem Speichern erscheint der Auftrag zweimal statt einmal.',
    messageRequired: 'Bitte beschreiben Sie den Ablauf, den ich testen soll.',
  },
  en: {
    ...GENERAL_CONTACT_COPY.en,
    title: 'Which workflow should I test?',
    body: 'What should happen? If you have already seen an error, please describe it briefly.',
    message: 'Workflow and expected result',
    messagePlaceholder: 'Example: After I save an order, it appears twice instead of once.',
    messageRequired: 'Please describe the workflow you want me to test.',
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
    title: 'Bei welchem Ablauf brauchen Sie Hilfe?',
    body:
      'Nennen Sie die beteiligten Tools, das gewünschte Ergebnis und was derzeit passiert.',
    message: 'Ablauf und gewünschtes Ergebnis',
    messagePlaceholder:
      'Was soll der Ablauf tun? Was schlägt fehl oder soll sich ändern?',
    messageRequired: 'Bitte beschreiben Sie kurz den Ablauf.',
  },
  en: {
    ...GENERAL_CONTACT_COPY.en,
    eyebrow: 'Process automation',
    title: 'Which workflow do you need help with?',
    body:
      'Tell me which tools you use, what you expect to happen and what happens today.',
    message: 'Workflow and intended outcome',
    messagePlaceholder:
      'What should the workflow do? What is failing or needs to change?',
    messageRequired: 'Please briefly describe the workflow.',
  },
} as const;

const INVOICE_REVIEW_CONTACT_COPY = {
  de: {
    ...PROCESS_AUTOMATION_CONTACT_COPY.de,
    eyebrow: 'Rechnungsabgleich',
    title: 'Wo stockt die Prüfung?',
    body: 'Welche Angaben vergleichen Sie und wer klärt Abweichungen?',
    messagePlaceholder: 'Beschreiben Sie den Ablauf mit Beispieldaten. Bitte keine echten Belegdaten eingeben.',
  },
  en: {
    ...PROCESS_AUTOMATION_CONTACT_COPY.en,
    eyebrow: 'Invoice matching',
    title: 'Where does invoice review get stuck?',
    body: 'Which details do you compare and who checks discrepancies?',
    messagePlaceholder: 'Describe the process using sample data. Please leave out real invoice details.',
  },
} as const;

const N8N_REPAIR_CONTACT_COPY = {
  de: {
    ...PROCESS_AUTOMATION_CONTACT_COPY.de,
    eyebrow: 'n8n-Reparatur',
    title: 'Wo tritt der Fehler im Workflow auf?',
    body: 'Beschreiben Sie den betroffenen Schritt, das erwartete Ergebnis und was stattdessen passiert.',
    message: 'Fehlerbeschreibung',
    messagePlaceholder: 'Beispiel: Beim erneuten Versuch legt der Workflow den Eintrag doppelt an.',
    messageRequired: 'Bitte beschreiben Sie den Fehler im Workflow.',
    submit: 'Anfrage senden',
  },
  en: {
    ...PROCESS_AUTOMATION_CONTACT_COPY.en,
    eyebrow: 'n8n repair',
    title: 'Where does the workflow fail?',
    body: 'Describe the step that fails, what you expected and what happens instead.',
    message: 'Workflow error',
    messagePlaceholder: 'Example: On retry, the workflow creates a duplicate record.',
    messageRequired: 'Please describe the workflow error.',
    submit: 'Send enquiry',
  },
} as const;

@Component({
  selector: 'app-contact-dialog',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-dialog.component.html',
  styleUrl: './contact-dialog.component.css',
})
export class ContactDialogComponent implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly pageLocale = inject(PageLocaleService);
  private readonly snackbarService = inject(SnackbarService);
  private readonly rateLimiter = inject(ContactFormRateLimiterService);

  protected readonly contactDialog = inject(ContactDialogService);
  private readonly dialog = viewChild<ElementRef<HTMLElement>>('dialog');
  readonly inline = input(false);
  readonly active = computed(() => this.inline() || (this.contactDialog.isOpen() && !this.pageLocale.pageKey()?.startsWith('contact-')));
  readonly topics = TOPICS;
  readonly de = computed(() => this.pageLocale.language() === 'de');
  readonly topicLabel = (t:ContactTopic) => ({
    general: this.de()?'Allgemeine Anfrage':'General enquiry', 'process-automation':this.de()?'Prozessautomatisierung':'Workflow automation',
    'invoice-review':this.de()?'Rechnungsprüfung':'Invoice review','n8n-repair':this.de()?'n8n-Reparatur':'n8n repair',
    'erp-order':this.de()?'ERP-Auftrag':'ERP order', copilot:this.de()?'KI-Agenten':'AI agents',
    qa: this.de() ? 'Webanwendung testen (QA)' : 'Web application testing (QA)',
    angular: this.de() ? 'Angular-Entwicklung' : 'Angular development',
  })[t];
  private activeTopic: ContactTopic | null = null;
  readonly failure = signal('');
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  protected changeTopic(value: string) { this.contactDialog.topic.set(validTopic(value)); }
  readonly busy = computed(() => this.contactDialog.pendingTopic() !== null);
  readonly isSending = computed(() => this.contactDialog.pendingTopic() === this.contactDialog.topic());

  readonly copy = computed(() => {
    const language = this.pageLocale.language();
    if (this.contactDialog.topic() === 'qa') {
      return QA_CONTACT_COPY[language];
    }
    if (this.contactDialog.topic() === 'invoice-review') {
      return INVOICE_REVIEW_CONTACT_COPY[language];
    }
    if (this.contactDialog.topic() === 'n8n-repair') {
      return N8N_REPAIR_CONTACT_COPY[language];
    }

    const copyByContext = {
      general: GENERAL_CONTACT_COPY,
      angular: ANGULAR_CONTACT_COPY,
      copilot: COPILOT_CONTACT_COPY,
      'process-automation': PROCESS_AUTOMATION_CONTACT_COPY,
    } as const;

    if(this.contactDialog.topic() === 'erp-order'){
      return {...PROCESS_AUTOMATION_CONTACT_COPY[language],title:language === 'de' ? 'Was soll im ERP ankommen?' : 'What should arrive in your ERP?'};
    }
    return copyByContext[contextFor(this.contactDialog.topic())][language];
  });
  readonly status = signal<ContactFormStatus>('idle');
  readonly submitted = signal(false);

  readonly form = new FormGroup({
    name: new FormControl('', {
      validators: [Validators.required, Validators.pattern(/\S/)],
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
      validators: [Validators.required, messageValidator],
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
  readonly errors = computed(() => {
    this.formValue();
    this.formStatus();

    if (!this.submitted()) return [];

    const errors: string[] = [];
    const name = this.form.controls.name;
    const email = this.form.controls.email;
    const phone = this.form.controls.phone;
    const message = this.form.controls.message;

    if (name.invalid) errors.push(this.copy().nameRequired);
    if (email.hasError('required')) {
      errors.push(this.copy().emailRequired);
    } else if (email.hasError('invalidEmail')) {
      errors.push(this.copy().emailInvalid);
    }
    if (phone.hasError('invalidPhone')) errors.push(this.copy().phoneInvalid);
    if (message.hasError('required')) {
      errors.push(this.copy().messageRequired);
    } else if (message.hasError('messageTooShort')) {
      errors.push(this.copy().messageTooShort);
    } else if (message.hasError('messageTooLong')) {
      errors.push(this.copy().messageTooLong);
    }

    return errors;
  });
  readonly canSubmit = computed(() => {
    this.formStatus();
    return this.form.valid && !this.isSending();
  });

  constructor() {
    this.form.valueChanges.subscribe(() => {
      if (this.activeTopic !== null) this.contactDialog.drafts.put(this.activeTopic,this.form.getRawValue());
    });
    afterNextRender(() => {
      if (this.inline()) this.changeTopic(new URL(this.document.location.href).searchParams.get('topic') ?? 'general');
    });
    effect(() => {
      const active=this.active(), inline=this.inline(), topic=this.contactDialog.topic();
      untracked(() => {
        if (!inline) this.document.body.style.overflow = active ? 'hidden' : '';
        if(!active) { this.activeTopic=null; return; }
        if(this.activeTopic===topic) return;
        const opening=this.activeTopic===null;
        this.activeTopic=null;
        this.form.reset(this.contactDialog.drafts.get(topic));
        this.activeTopic=topic;
        this.submitted.set(false); this.status.set('idle'); this.failure.set('');
        if(opening && !inline) setTimeout(()=>{if(this.active()) this.host.nativeElement.querySelector<HTMLElement>('#contact-dialog-title')?.focus();},0);
      });
    });
  }
  ngOnDestroy(): void {
    if (!this.inline()) this.document.body.style.overflow='';
  }
  @HostListener('document:keydown', ['$event'])
  handleDocumentKeydown(event: KeyboardEvent): void {
    if (this.inline() || !this.active()) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }

    if (event.key === 'Tab') this.trapFocus(event);
  }

  close(): void { this.contactDialog.close(); }
  discard(): void {
    if (this.isSending() || this.activeTopic===null) return;
    this.form.reset(emptyDraft());
    this.contactDialog.drafts.discard(this.activeTopic);
    this.submitted.set(false); this.status.set('idle'); this.failure.set('');
  }
  async submit(): Promise<void> {
    if (this.busy() || !this.active() || this.activeTopic===null) return;
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (!this.form.valid) {
      setTimeout(()=>this.host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),0);
      return;
    }
    const topic=this.activeTopic, original=this.form.getRawValue();
    const rateLimit=this.rateLimiter.canSubmit();
    if (!rateLimit.allowed) { this.failure.set(this.rateLimitMessage(rateLimit.reason)); this.status.set('error'); return; }
    if (!CONTACT_FORM_WEBHOOK_URL.trim()) { this.failure.set(this.copy().missingWebhook); this.status.set('error'); return; }
    const token=this.contactDialog.drafts.begin();
    if (!token) return;
    const payload=contactPayload(original,topic,this.document.location.href,this.pageLocale.pagePath());
    this.status.set('idle'); this.contactDialog.pendingTopic.set(topic);
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),15000);
    let httpStatus: number | null = null;
    try {
      const response=await fetch(CONTACT_FORM_WEBHOOK_URL,{
        method:'POST', headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal
      });
      if (!response.ok) {httpStatus=response.status;throw new Error('Contact endpoint returned an error');}
      this.rateLimiter.recordSubmission();
      const cleared=this.contactDialog.drafts.accepted(topic,original,token);
      // A reopened form for exactly this submission must not offer to send it again.
      // Do not touch the active focus or an unrelated/newer draft.
      if (cleared && this.active() && this.contactDialog.topic()===topic &&
          this.activeTopic===topic && sameDraft(this.form.getRawValue(),original)) {
        this.activeTopic=null; this.form.reset(); this.activeTopic=topic;
        this.status.set('success'); this.submitted.set(false);
        this.snackbarService.show('success',this.copy().success);
      }
    } catch {
      if(this.active() && this.activeTopic===topic && sameDraft(this.form.getRawValue(),original)) {
        this.failure.set(httpStatus !== null
          ? (this.de() ? 'Der Dienst meldet einen Fehler (HTTP ' + httpStatus + '). Ihr Entwurf bleibt erhalten.' : 'The service returned an error (HTTP ' + httpStatus + '). Your draft is still here.')
          : (this.de() ? 'Keine Bestätigung erhalten. Prüfen Sie vor einem erneuten Versand, ob Ihre Anfrage angekommen ist. Ihr Entwurf bleibt erhalten.' : 'No confirmation received. Check whether your enquiry arrived before sending again. Your draft is still here.'));
        this.status.set('error');
      }
    } finally { clearTimeout(timer); this.contactDialog.drafts.finish(token); this.contactDialog.pendingTopic.set(null); }
  }
  private rateLimitMessage(reason?: RateLimitReason): string {
    return reason === 'session' ? this.copy().rateSession : this.copy().rateMinute;
  }

  private trapFocus(event: KeyboardEvent): void {
    const dialog = this.dialog()?.nativeElement;
    if (!dialog) return;

    const focusableElements = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter(
      (element) => !element.matches(':disabled') && !element.closest('[hidden],[inert],[aria-hidden="true"]') &&
        element.getClientRects().length > 0 && this.document.defaultView?.getComputedStyle(element).visibility !== 'hidden',
    );

    if (focusableElements.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    const activeElement = this.document.activeElement;
    const focusIsOutsideDialog = !activeElement || !dialog.contains(activeElement);

    if (event.shiftKey && (activeElement === firstElement || focusIsOutsideDialog)) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && (activeElement === lastElement || focusIsOutsideDialog)) {
      event.preventDefault();
      firstElement.focus();
    }
  }
}
