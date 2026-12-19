import { useEffect, useState } from 'react';
import { X, CheckCircle2, Send, Loader2, Mail } from 'lucide-react';
import { SERVICES } from '../data/genemaxData';

const TARGET_EMAIL = 'genemaxitsolution@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

interface ContactModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function ContactModal({
  isOpen,
  initialService,
  onClose,
}: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(initialService || SERVICES[0].title);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          service,
          message: notes || 'No additional notes provided.',
          _subject: `New Enquiry from ${name} — GENEMAX IT SOLUTION`,
          _replyto: email,
          _template: 'table',
        }),
      });

      if (!res.ok) {
        throw new Error('Submission request failed');
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setNotes('');
    } catch {
      setErrorMsg(
        `Could not send automatically right now. Please email ${TARGET_EMAIL} directly below.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
    `Project Enquiry: ${service}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${notes}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#00061a]/80 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
      aria-label="Start a project with Genemax IT Solution"
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-[#001040] border border-[#6000F0]/50 p-6 sm:p-8 text-white shadow-[0_0_80px_rgba(96,0,240,0.45)]">
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-[#6000F0] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#6000F0] flex items-center justify-center mx-auto glow-violet">
              <CheckCircle2 className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-display text-2xl font-bold">Enquiry Sent</h3>
            <p className="text-sm text-white/75 max-w-sm mx-auto">
              Thank you! Your project brief for{' '}
              <span className="text-white font-semibold">{service}</span> has been
              dispatched to{' '}
              <span className="text-[#8020F0] font-medium">{TARGET_EMAIL}</span>.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 px-6 py-2.5 rounded-full bg-white text-[#001040] text-xs font-semibold hover:bg-[#6000F0] hover:text-white transition-colors cursor-pointer"
            >
              Return to Story
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#8020F0]">
                GENEMAX IT SOLUTION
              </span>
              <h3 className="font-display text-2xl font-bold mt-1">
                Let&apos;s Build What&apos;s Next
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-white/70 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl bg-[#000926] border border-white/15 focus:border-[#8020F0] px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-white/70 mb-1">Work Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl bg-[#000926] border border-white/15 focus:border-[#8020F0] px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-white/70 mb-1">
                Primary Service Focus
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl bg-[#000926] border border-white/15 focus:border-[#8020F0] px-3.5 py-2.5 text-sm text-white outline-none"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.number}. {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-white/70 mb-1">
                Project Goals &amp; Timeline
              </label>
              <textarea
                rows={3}
                required
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about your goals, current systems, or target timeline..."
                className="w-full rounded-xl bg-[#000926] border border-white/15 focus:border-[#8020F0] px-3.5 py-2.5 text-sm text-white outline-none resize-none"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-[#3000A0]/40 border border-[#8020F0]/60 px-3.5 py-2.5 text-xs text-white/90 space-y-1.5">
                <p>{errorMsg}</p>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 text-[#8020F0] hover:text-white font-semibold underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open Email App ({TARGET_EMAIL})</span>
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#6000F0] hover:bg-[#7010F0] disabled:opacity-60 text-white font-semibold text-sm glow-violet-sm transition-all cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending to Genemax...</span>
                </>
              ) : (
                <>
                  <span>Send Project Brief</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center text-[11px] text-white/45 space-y-1">
              <p>Enquiries are delivered directly to {TARGET_EMAIL}</p>
              <p>
                Or chat on{' '}
                <a
                  href="https://wa.me/918884430619"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#8020F0] hover:text-white underline font-medium"
                >
                  WhatsApp: +91 8884430619
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
