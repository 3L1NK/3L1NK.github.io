import { useRef, useState } from 'react';

import useAlert from '../hooks/useAlert.js';
import Alert from '../components/Alert.jsx';
import { socialLinks } from '../constants/index.js';

const SUBMIT_COOLDOWN_MS = 30_000;

const Contact = () => {
  const { alert, showAlert } = useAlert();
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const lastSubmitAt = useRef(0);
  const lastSubmittedMessage = useRef('');

  const handleChange = ({ target: { name, value } }) => {
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }));
  };

  const validateForm = () => {
    const trimmedForm = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };
    const nextErrors = {};

    if (!trimmedForm.name) nextErrors.name = 'Please enter your name.';
    if (!trimmedForm.email) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedForm.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!trimmedForm.message) nextErrors.message = 'Please enter a message.';

    setErrors(nextErrors);
    return { trimmedForm, isValid: Object.keys(nextErrors).length === 0 };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (honeypot) {
      showAlert({
        text: 'Sorry, your message could not be sent. Please try again.',
        type: 'danger',
      });
      return;
    }

    const { trimmedForm, isValid } = validateForm();
    if (!isValid) {
      showAlert({ text: 'Please check the highlighted fields.', type: 'danger' });
      return;
    }

    if (['localhost', '127.0.0.1'].includes(window.location.hostname)) {
      showAlert({ text: 'This preview cannot send messages. Use the live site or reach out on LinkedIn.', type: 'danger' });
      return;
    }

    const submission = JSON.stringify(trimmedForm);
    const now = Date.now();
    if (submission === lastSubmittedMessage.current) {
      showAlert({ text: 'This message has already been sent.', type: 'danger' });
      return;
    }
    if (now - lastSubmitAt.current < SUBMIT_COOLDOWN_MS) {
      const seconds = Math.ceil((SUBMIT_COOLDOWN_MS - (now - lastSubmitAt.current)) / 1000);
      showAlert({
        text: `Please wait ${seconds} seconds before sending another message.`,
        type: 'danger',
      });
      return;
    }

    lastSubmitAt.current = now;
    setLoading(true);

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(formRef.current)).toString(),
      });

      if (!response.ok) throw new Error(`Netlify Forms responded with ${response.status}`);

      lastSubmittedMessage.current = submission;
      setForm({ name: '', email: '', message: '' });
      setErrors({});
      showAlert({
        text: 'Thank you for your message. I will get back to you soon.',
        type: 'success',
      });
    } catch (error) {
      console.error('Netlify Forms contact form error:', error);
      showAlert({
        text: 'Your message could not be sent. Please try again or reach out on LinkedIn.',
        type: 'danger',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-w-0" id="contact">
      {alert.show && <Alert {...alert} />}

      <div className="grid gap-7 rounded-2xl border border-black-300 bg-black-200/70 p-6 sm:p-8">
        <div className="relative z-10">
          <h2 className="head-text">Get in touch</h2>
          <p className="mt-4 max-w-md text-base leading-7 text-white-600">
            Have an AI project in mind or hiring for an engineering role? Send me a short note.
          </p>
          <a
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-black-300 px-4 text-white transition-colors hover:border-cyan-300 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            href={socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            View LinkedIn profile <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="contact-container">
          <form
            ref={formRef}
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6"
          >
            <input type="hidden" name="form-name" value="contact" />

            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="contact-bot-field">Leave this field empty</label>
              <input
                id="contact-bot-field"
                type="text"
                name="bot-field"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
                tabIndex="-1"
                autoComplete="off"
              />
            </div>

            <label className="space-y-3">
              <span className="field-label" id="contact-name-label">Full Name</span>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="field-input"
                placeholder="ex., John Doe"
                autoComplete="name"
                required
                aria-labelledby="contact-name-label"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {errors.name && <span id="contact-name-error" className="text-red-400 text-sm">{errors.name}</span>}
            </label>

            <label className="space-y-3">
              <span className="field-label" id="contact-email-label">Email address</span>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="field-input"
                placeholder="ex., johndoe@gmail.com"
                autoComplete="email"
                required
                aria-labelledby="contact-email-label"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
              />
              {errors.email && <span id="contact-email-error" className="text-red-400 text-sm">{errors.email}</span>}
            </label>

            <label className="space-y-3">
              <span className="field-label" id="contact-message-label">Your message</span>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                required
                className="field-input"
                placeholder="Share your thoughts or inquiries..."
                aria-labelledby="contact-message-label"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message && <span id="contact-message-error" className="text-red-400 text-sm">{errors.message}</span>}
            </label>

            <button className="field-btn" type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}

              <img src="/assets/arrow-up.png" alt="" className="field-btn_arrow" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
