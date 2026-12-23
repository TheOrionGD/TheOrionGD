import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ensureGsapPlugins, prefersReducedMotion } from '../config/textMotionPresets';
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const VERIFIED_DIRECT_CONTACTS = {
  email: 'support.theoriongd@gmail.com',
  phone: '+91 9344462238',
};
import { MagneticButton } from './MotionAtoms';
import {
  AnimatedHeading,
  AnimatedParagraph,
  ScrambleHoverText,
  SharedAxisSwap,
} from './motion/MotionPrimitives';
import { useGsapMotion } from '../hooks/useTextMotion';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'fc881cfb-436b-4b5b-a54f-9a135b7b07a2';

const ENQUIRY_PROMISES = [
  'A reply within one working day',
  'One named contact throughout',
  'Support that continues after launch',
];

export function StudioEnquirySection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);

  useGsapMotion(sectionRef, ({ gsap, reduced }) => {
    const root = sectionRef.current;
    if (!root || reduced) return;

    const ghost = root.querySelector('.enquiry-ghost-wordmark');
    if (ghost) {
      gsap.to(ghost, {
        yPercent: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    gsap.fromTo(
      '.enquiry-promise-item',
      { x: -12, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.enquiry-promises',
          start: 'top 90%',
          once: true,
        },
      }
    );

    gsap.fromTo(
      '.enquiry-contact-tile',
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.52,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.enquiry-contact-tiles',
          start: 'top 90%',
          once: true,
        },
      }
    );
  }, []);

  // Smooth scale & fade exit when scrolling down from CTA into Footer
  useLayoutEffect(() => {
    const root = sectionRef.current;
    const footerEl = document.querySelector('.umbra-footer') as HTMLElement | null;
    if (!root || !footerEl || prefersReducedMotion()) return;
    ensureGsapPlugins();

    const shell = root.querySelector('.enquiry-shell');
    const exitVeil = root.querySelector('.enquiry-exit-veil');
    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      if (shell) {
        gsap.fromTo(
          shell,
          { scale: 1, yPercent: 0, opacity: 1 },
          {
            scale: 0.935,
            yPercent: -4,
            opacity: 0.22,
            ease: 'none',
            scrollTrigger: {
              trigger: footerEl,
              start: 'top bottom',
              end: 'top 16%',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (exitVeil) {
        gsap.fromTo(
          exitVeil,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footerEl,
              start: 'top bottom',
              end: 'top 18%',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    mm.add('(max-width: 768px)', () => {
      if (shell) {
        gsap.fromTo(
          shell,
          { scale: 1, opacity: 1 },
          {
            scale: 0.965,
            opacity: 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: footerEl,
              start: 'top bottom',
              end: 'top 25%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (exitVeil) {
        gsap.fromTo(
          exitVeil,
          { opacity: 0 },
          {
            opacity: 0.72,
            ease: 'none',
            scrollTrigger: {
              trigger: footerEl,
              start: 'top bottom',
              end: 'top 28%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleCopy = async (key: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !cleanEmail || !cleanMsg) {
      setError('Please enter your name, email address, and message before submitting.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
    if (!emailOk) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Studio Enquiry from ${cleanName} · @TheOrionGD`,
          from_name: 'TheOrionGD Portfolio',
          name: cleanName,
          email: cleanEmail,
          message: cleanMsg,
          botcheck,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || 'Unable to send your message right now. Please try again shortly.'
        );
      }

      setSubmittedData({
        name: cleanName,
        email: cleanEmail,
        message: cleanMsg,
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Network error while sending message. Please try again or email directly.';
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setName('');
    setEmail('');
    setMessage('');
    setError('');
  };

  const mailtoHref = submittedData
    ? `mailto:${VERIFIED_DIRECT_CONTACTS.email}?subject=${encodeURIComponent(
        `Project Enquiry from ${submittedData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submittedData.name}\nEmail: ${submittedData.email}\n\n${submittedData.message}`
      )}`
    : `mailto:${VERIFIED_DIRECT_CONTACTS.email}`;

  return (
    <section ref={sectionRef} id="enquiry" className="studio-enquiry-section" aria-labelledby="enquiry-heading">
      <div className="enquiry-ghost-wordmark" aria-hidden="true">
        Get In Touch
      </div>

      <div className="container enquiry-shell">
        <div className="enquiry-grid">
          {/* Left Column: Heading, Intro Copy, Promise List, Social Icons */}
          <div className="enquiry-copy-col">
            <h2 id="enquiry-heading" className="enquiry-heading">
              <AnimatedHeading
                text="Say hello"
                as="span"
                variant="mask-reveal-up"
                trigger="scroll"
              />
              <ArrowUpRight className="enquiry-heading-arrow" size={30} strokeWidth={2.2} aria-hidden="true" />
            </h2>

            <AnimatedParagraph
              text="Got a project in mind, or just want to sanity-check an idea before you commit? Send it over. I read everything that comes through this form."
              variant="scroll-reveal-paragraph"
              className="enquiry-lead"
              emphasisRules={[
                { phrase: 'I read everything that comes through this form.', kind: 'highlight' },
              ]}
            />

            <ul className="enquiry-promises" aria-label="Enquiry commitments">
              {ENQUIRY_PROMISES.map((item) => (
                <li key={item} className="enquiry-promise-item">
                  <span className="enquiry-check-badge" aria-hidden="true">
                    <Check size={12} strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="enquiry-socials" aria-label="Direct social profiles">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="enquiry-social-btn"
                aria-label="GitHub profile"
                title="GitHub · @TheOrionGD"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="enquiry-social-btn"
                aria-label="LinkedIn profile"
                title="LinkedIn · Godfrey T R"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href={`mailto:${VERIFIED_DIRECT_CONTACTS.email}`}
                className="enquiry-social-btn"
                aria-label="Email Godfrey T R"
                title={VERIFIED_DIRECT_CONTACTS.email}
              >
                <Mail size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Translucent Glass Message Form Card */}
          <div className="enquiry-form-card">
            {submittedData ? (
              <SharedAxisSwap stateKey={submittedData.email} axis="z">
                <div className="enquiry-success-state" role="status" aria-live="polite">
                  <div className="enquiry-success-badge" aria-hidden="true">
                    <Check size={20} strokeWidth={2.4} />
                  </div>
                  <AnimatedHeading
                    text={`Message delivered, ${submittedData.name}`}
                    as="h3"
                    variant="mask-reveal-up"
                    trigger="mount"
                    className="enquiry-success-title"
                  />
                  <p className="enquiry-success-copy">
                    Your note from <span className="enquiry-success-email">{submittedData.email}</span> has been sent.
                    Expect a reply within one working day.
                  </p>
                  <div className="enquiry-success-actions">
                    <button type="button" className="enquiry-submit-btn enquiry-submit-link" onClick={handleReset}>
                      Send Another Message
                    </button>
                    <a href={mailtoHref} className="enquiry-secondary-btn">
                      <span>Email Directly</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </SharedAxisSwap>
            ) : (
              <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="enquiry-input-row">
                  <div className="enquiry-field">
                    <label htmlFor="enquiry-name" className="sr-only">
                      Name
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      autoComplete="name"
                      disabled={isSubmitting}
                      className="enquiry-input"
                    />
                  </div>
                  <div className="enquiry-field">
                    <label htmlFor="enquiry-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      autoComplete="email"
                      disabled={isSubmitting}
                      className="enquiry-input"
                    />
                  </div>
                </div>

                <div className="enquiry-field">
                  <label htmlFor="enquiry-message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Message"
                    disabled={isSubmitting}
                    className="enquiry-textarea"
                  />
                </div>

                {error && (
                  <SharedAxisSwap stateKey={error} axis="y">
                    <p className="enquiry-error" role="alert">
                      {error}
                    </p>
                  </SharedAxisSwap>
                )}

                <MagneticButton type="submit" className="enquiry-submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="enquiry-spinner" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Submit</span>
                  )}
                </MagneticButton>
              </form>
            )}
          </div>
        </div>

        {/* Three Bordered Contact Tiles Across the Bottom */}
        <div className="enquiry-contact-tiles" aria-label="Direct contact channels">
          <div className="enquiry-contact-tile">
            <div className="enquiry-tile-head">
              <span className="enquiry-tile-label">
                <Mail size={14} aria-hidden="true" />
                <span>Direct Email</span>
              </span>
              <button
                type="button"
                className="enquiry-tile-copy-btn"
                onClick={() => handleCopy('email', VERIFIED_DIRECT_CONTACTS.email)}
                aria-label="Copy email address"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check size={12} aria-hidden="true" />
                    <SharedAxisSwap stateKey="email-copied" axis="y">
                      <span>Copied</span>
                    </SharedAxisSwap>
                  </>
                ) : (
                  <>
                    <Copy size={12} aria-hidden="true" />
                    <SharedAxisSwap stateKey="email-copy" axis="y">
                      <span>Copy</span>
                    </SharedAxisSwap>
                  </>
                )}
              </button>
            </div>
            <a href={`mailto:${VERIFIED_DIRECT_CONTACTS.email}`} className="enquiry-tile-value">
              <ScrambleHoverText text={VERIFIED_DIRECT_CONTACTS.email} />
              <ArrowUpRight size={15} className="enquiry-tile-arrow" aria-hidden="true" />
            </a>
            <p className="enquiry-tile-sub">Project scoping, AI builds & full-stack roles</p>
          </div>

          <div className="enquiry-contact-tile">
            <div className="enquiry-tile-head">
              <span className="enquiry-tile-label">
                <Phone size={14} aria-hidden="true" />
                <span>Direct Phone</span>
              </span>
              <button
                type="button"
                className="enquiry-tile-copy-btn"
                onClick={() => handleCopy('phone', VERIFIED_DIRECT_CONTACTS.phone)}
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check size={12} aria-hidden="true" />
                    <SharedAxisSwap stateKey="phone-copied" axis="y">
                      <span>Copied</span>
                    </SharedAxisSwap>
                  </>
                ) : (
                  <>
                    <Copy size={12} aria-hidden="true" />
                    <SharedAxisSwap stateKey="phone-copy" axis="y">
                      <span>Copy</span>
                    </SharedAxisSwap>
                  </>
                )}
              </button>
            </div>
            <a href="tel:+919344462238" className="enquiry-tile-value tabular-nums">
              <ScrambleHoverText text="+91 93444 62238" />
              <ArrowUpRight size={15} className="enquiry-tile-arrow" aria-hidden="true" />
            </a>
            <p className="enquiry-tile-sub">Quick sanity-checks, interviews & sprint calls</p>
          </div>

          <div className="enquiry-contact-tile">
            <div className="enquiry-tile-head">
              <span className="enquiry-tile-label">
                <MapPin size={14} aria-hidden="true" />
                <span>Studio Base</span>
              </span>
            </div>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="enquiry-tile-value"
            >
              <ScrambleHoverText text="Tiruchirappalli, India" />
              <ArrowUpRight size={15} className="enquiry-tile-arrow" aria-hidden="true" />
            </a>
            <p className="enquiry-tile-sub">IST (UTC+5:30) · Remote & on-site collaborations</p>
          </div>
        </div>
      </div>
      <div className="enquiry-exit-veil" aria-hidden="true" />
    </section>
  );
}
