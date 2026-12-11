import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import Section from './Section';
import { profile } from '../data/content';
import './Contact.css';

// Existing FormSubmit integration — unchanged endpoint, so messages still arrive in the same inbox.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: '', email: '', phone: '', message: '', _honey: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'That email address doesn’t look right.';
  if (!values.message.trim()) errors.message = 'Please write a short message.';
  return errors;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked (insecure context or permissions) — fall back to the mail client.
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <button type="button" className={`icon-btn copy-btn${copied ? ' is-copied' : ''}`} onClick={copy}>
        <Icon name={copied ? 'check' : 'copy'} size={16} />
        <span className="visually-hidden">Copy email address</span>
      </button>
      <span className="copy-status" role="status" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </>
  );
}

function Field({ id, label, optional, error, children }) {
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field__opt"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="field__error">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const formRef = useRef(null);

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setStatus({ state: 'sending', message: '' });
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          message: values.message.trim(),
          _subject: `Portfolio message from ${values.name.trim()}`,
          _honey: values._honey,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setValues(EMPTY);
      setStatus({ state: 'sent', message: 'Thanks — your message is on its way. I’ll get back to you shortly.' });
    } catch {
      setStatus({
        state: 'error',
        message: `Something went wrong sending that. Please email me directly at ${profile.email}.`,
      });
    }
  };

  const describedBy = (name) => (errors[name] ? `form-${name}-error` : undefined);
  const sending = status.state === 'sending';

  return (
    <form ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate aria-labelledby="form-title">
      <h3 id="form-title" className="contact-form__title">
        Send a message
      </h3>

      <Field id="form-name" label="Name" error={errors.name}>
        <input
          id="form-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={onChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy('name')}
          required
        />
      </Field>

      <div className="contact-form__row">
        <Field id="form-email" label="Email" error={errors.email}>
          <input
            id="form-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={onChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            required
          />
        </Field>
        <Field id="form-phone" label="Phone" optional>
          <input
            id="form-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={onChange}
          />
        </Field>
      </div>

      <Field id="form-message" label="Message" error={errors.message}>
        <textarea
          id="form-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={onChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
          required
        />
      </Field>

      {/* Spam honeypot recognised by FormSubmit; hidden from people and assistive tech. */}
      <div className="contact-form__trap" aria-hidden="true">
        <label htmlFor="form-honey">Leave this empty</label>
        <input id="form-honey" name="_honey" type="text" tabIndex={-1} autoComplete="off" value={values._honey} onChange={onChange} />
      </div>

      <div className="contact-form__foot">
        <button type="submit" className="btn btn--solid" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'}
          {!sending && <Icon name="arrow-right" size={15} />}
        </button>
        <p
          className={`contact-form__status${status.state === 'error' ? ' is-error' : ''}${status.state === 'sent' ? ' is-sent' : ''}`}
          role="status"
          aria-live="polite"
        >
          {status.message}
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <Section id="contact" number="05" title="Contact">
      <div className="contact">
        <div className="contact__intro reveal">
          <p className="contact__headline">
            Have a problem worth solving? <em>I’d like to hear about it.</em>
          </p>
          <p className="contact__sub">
            I’m working full-time at South Point &amp; Company, but I’m always open to interesting problems, side projects
            and what comes next. I usually reply within a day or two.
          </p>

          <div className="contact__email">
            <span className="meta">Email</span>
            <div className="contact__email-row">
              <a className="link contact__email-link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <CopyEmail />
            </div>
          </div>

          <ul className="contact__links">
            <li>
              <span className="meta">GitHub</span>
              <a className="link" href={profile.links.github} target="_blank" rel="noopener noreferrer">
                {profile.handle} <Icon name="arrow-up-right" size={14} />
              </a>
            </li>
            <li>
              <span className="meta">LinkedIn</span>
              <a className="link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                {profile.handle} <Icon name="arrow-up-right" size={14} />
              </a>
            </li>
            <li>
              <span className="meta">Résumé</span>
              <a className="link" href={profile.resume} target="_blank" rel="noopener">
                PDF, one page <Icon name="arrow-up-right" size={14} />
              </a>
            </li>
          </ul>
        </div>

        <div className="contact__form reveal" style={{ '--reveal-i': 1 }}>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
