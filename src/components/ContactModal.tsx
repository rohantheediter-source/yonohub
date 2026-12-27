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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#0F2342]/45 backdrop-blur-xs"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-[#F4F6FA] border border-[#DCE4EE] rounded-2xl shadow-[var(--shadow-elevated)] overflow-hidden z-10 animate-modal-in">
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-white border-b border-[#DCE4EE]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF1F8] text-[#173B6C] flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 id="contact-modal-title" className="text-base font-extrabold text-[#182438]">
                Suggest a Game / Feedback
              </h3>
              <p className="text-xs font-medium text-[#64748B]">
                Non-gambling titles, corrections, or general inquiries
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="p-2 rounded-lg bg-[#F4F6FA] border border-[#DCE4EE] text-[#64748B] hover:text-[#182438] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {submitted ? (
            <div className="p-6 text-center space-y-3 bg-[#E6F6F4] rounded-xl border border-[#B8E6E0]">
              <div className="w-11 h-11 rounded-full bg-[#0D9488] text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-[#182438]">Message Received</h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Thank you for sharing feedback with YonoHub.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-bold text-[#182438]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-white border border-[#DCE4EE] text-[#182438] placeholder-[#94A3B8] focus:outline-none focus:border-[#173B6C] focus:ring-2 focus:ring-[#173B6C]/15"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-bold text-[#182438]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-white border border-[#DCE4EE] text-[#182438] placeholder-[#94A3B8] focus:outline-none focus:border-[#173B6C] focus:ring-2 focus:ring-[#173B6C]/15"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="text-xs font-bold text-[#182438]">
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-lg bg-white border border-[#DCE4EE] text-[#182438] focus:outline-none focus:border-[#173B6C] focus:ring-2 focus:ring-[#173B6C]/15 cursor-pointer"
                >
                  <option value="Game Suggestion">Suggest a casual game</option>
                  <option value="Listing Update">Report an incorrect listing</option>
                  <option value="General Feedback">General feedback</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-bold text-[#182438]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your message..."
                  className="w-full px-3.5 py-2 text-sm rounded-lg bg-white border border-[#DCE4EE] text-[#182438] placeholder-[#94A3B8] focus:outline-none focus:border-[#173B6C] focus:ring-2 focus:ring-[#173B6C]/15 resize-none"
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
