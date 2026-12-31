import React, { useState, useEffect } from 'react';
import { X, Mail, Send, CheckCircle2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Game Suggestion');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      onShowToast('Please fill in all required fields.');
      return;
    }

    setIsSending(true);
    window.setTimeout(() => {
      setIsSending(false);
      setSubmitted(true);
      onShowToast('Feedback saved! Thanks for reaching out.');
      window.setTimeout(() => {
        setSubmitted(false);
        setName('');
        setEmail('');
        setMessage('');
        onClose();
      }, 1600);
    }, 500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#053B14]/55 backdrop-blur-xs"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-[#F2F7F3] border border-[#BFE3C8] rounded-2xl shadow-[var(--shadow-elevated)] overflow-hidden z-10 animate-modal-in">
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-gradient-to-r from-[#053B14] to-[#0B6B2A] border-b border-[#1FE04A]/35">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1FE04A] text-[#053B14] flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 id="contact-modal-title" className="text-base font-extrabold text-white">
                Suggest a Game / Feedback
              </h3>
              <p className="text-xs font-medium text-[#BFE3C8]">
                Game listings, corrections, or general inquiries
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="p-2 rounded-lg bg-[#053B14]/65 border border-[#1FE04A]/40 text-white hover:text-[#2BFF5A] hover:border-[#1FE04A] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {submitted ? (
            <div className="p-6 text-center space-y-3 bg-[#E6F7EB] rounded-xl border border-[#BFE3C8]">
              <div className="w-11 h-11 rounded-full bg-[#0B6B2A] text-[#2BFF5A] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-[#0F2A18]">Message Received</h4>
              <p className="text-xs text-[#4C6B58] leading-relaxed">
                Thank you for sharing feedback with YonoHub.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-bold text-[#0F2A18]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-white border border-[#BFE3C8] text-[#0F2A18] placeholder-[#4C6B58]/70 focus:outline-none focus:border-[#0B6B2A] focus:ring-2 focus:ring-[#1FE04A]/35"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-bold text-[#0F2A18]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-white border border-[#BFE3C8] text-[#0F2A18] placeholder-[#4C6B58]/70 focus:outline-none focus:border-[#0B6B2A] focus:ring-2 focus:ring-[#1FE04A]/35"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="text-xs font-bold text-[#0F2A18]">
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg bg-white border border-[#BFE3C8] text-[#0F2A18] focus:outline-none focus:border-[#0B6B2A] focus:ring-2 focus:ring-[#1FE04A]/35 cursor-pointer"
                >
                  <option value="Game Suggestion">Suggest a casual game</option>
                  <option value="Listing Update">Report an incorrect listing</option>
                  <option value="General Feedback">General feedback</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-bold text-[#0F2A18]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your message..."
                  className="w-full px-3.5 py-2 text-sm rounded-lg bg-white border border-[#BFE3C8] text-[#0F2A18] placeholder-[#4C6B58]/70 focus:outline-none focus:border-[#0B6B2A] focus:ring-2 focus:ring-[#1FE04A]/35 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg btn-navy disabled:opacity-70 text-sm font-semibold cursor-pointer"
              >
                {isSending ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Feedback</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
