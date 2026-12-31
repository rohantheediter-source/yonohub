import React, { useEffect } from 'react';
import { X, Info, Mail, ShieldCheck, AlertTriangle, FileText, Scale } from 'lucide-react';

export type InfoModalType = 'about' | 'contact' | 'privacy' | null;

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
  onOpenFeedback?: () => void;
}

const CONTACT_EMAIL = 'YOUR_EMAIL_HERE';

const EmailLink: React.FC = () => (
  <a
    href={`mailto:${CONTACT_EMAIL}`}
    className="font-bold text-[#0B6B2A] underline decoration-[#1FE04A] decoration-2 underline-offset-2 hover:text-[#053B14] transition-colors"
  >
    {CONTACT_EMAIL}
  </a>
);

export const InfoModal: React.FC<InfoModalProps> = ({ type, onClose, onOpenFeedback }) => {
  useEffect(() => {
    if (!type) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [type, onClose]);

  if (!type) return null;

  const heading =
    type === 'about'
      ? 'About Us'
      : type === 'contact'
      ? 'Contact Us'
      : 'Privacy Policy';

  const HeaderIcon =
    type === 'about' ? Info : type === 'contact' ? Mail : ShieldCheck;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#053B14]/55 backdrop-blur-xs"
    >
      {/* Overlay click closes modal */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Centered Popup */}
      <div className="relative z-10 w-full max-w-[660px] max-h-[86vh] flex flex-col rounded-2xl bg-white border border-[#BFE3C8] shadow-[0_24px_54px_-12px_rgba(5,59,20,0.38),0_0_22px_rgba(31,224,74,0.2)] overflow-hidden animate-modal-in">
        {/* Dark Green Header */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-gradient-to-r from-[#053B14] to-[#0B6B2A] border-b border-[#1FE04A]/35 flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-[#1FE04A] text-[#053B14] flex items-center justify-center flex-shrink-0">
              <HeaderIcon className="w-5 h-5" />
            </span>
            <h2
              id="info-modal-title"
              className="text-lg sm:text-xl font-extrabold text-white tracking-tight truncate"
            >
              {heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="p-2 rounded-lg bg-[#053B14]/65 border border-[#1FE04A]/40 text-white hover:text-[#2BFF5A] hover:border-[#1FE04A] transition-colors cursor-pointer flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-4 text-sm sm:text-[15px] text-[#0F2A18] leading-relaxed bg-white">
          {type === 'about' && (
            <div className="space-y-4">
              <p className="font-semibold text-[#0B6B2A]">Welcome to YonoHub!</p>
              <p>
                Our website is a platform where visitors can discover Android games and find
                download links in one place.
              </p>
              <p>
                Our goal is to make it easier for users to explore different games, learn about them
                and access available download sources.
              </p>
              <p>
                We provide game information, descriptions, images and links to third-party
                websites. We do not directly host game files unless clearly mentioned.
              </p>
              <p>
                We always encourage users to download games from trusted and official sources
                whenever possible.
              </p>
              <p className="font-semibold text-[#053B14]">Thank you for visiting YonoHub!</p>
            </div>
          )}

          {type === 'contact' && (
            <div className="space-y-4">
              <p>We are always happy to hear from our visitors.</p>
              <p>
                If you have any questions, suggestions, complaints or concerns regarding our
                website, feel free to contact us.
              </p>
              <p className="px-4 py-3 rounded-xl bg-[#F2F7F3] border border-[#BFE3C8] inline-block">
                <span className="font-semibold text-[#0F2A18]">Email: </span>
                <EmailLink />
              </p>
              <div className="space-y-2">
                <p className="font-semibold text-[#0F2A18]">You can contact us regarding:</p>
                <ul className="list-disc pl-6 space-y-1.5 text-[#0F2A18]">
                  <li>Website-related questions</li>
                  <li>Broken or unavailable download links</li>
                  <li>Copyright or content removal requests</li>
                  <li>Suggestions and feedback</li>
                  <li>Other general enquiries</li>
                </ul>
              </div>
              <p>We will try our best to respond as soon as possible.</p>
              <p className="font-semibold text-[#053B14]">Thank you for contacting YonoHub!</p>
              {onOpenFeedback && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenFeedback();
                    }}
                    className="inline-flex items-center px-4 py-2 rounded-lg btn-navy text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    Open Feedback Form
                  </button>
                </div>
              )}
            </div>
          )}

          {type === 'privacy' && (
            <div className="space-y-8">
              {/* Part 1: Privacy Policy */}
              <article className="space-y-4">
                <p>
                  At YonoHub, we respect your privacy. This Privacy Policy explains how information
                  may be handled when you visit our website.
                </p>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#0B6B2A]">Information We Collect</h3>
                  <p>
                    We may receive basic technical information such as your browser type, device
                    information, IP address and pages visited through website hosting, security or
                    analytics services, if enabled.
                  </p>
                  <p>
                    If you contact us by email, we may receive the information you choose to share
                    with us.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#0B6B2A]">Cookies</h3>
                  <p>
                    Our website or third-party services may use cookies or similar technologies to
                    improve website functionality and understand website usage, where enabled.
                  </p>
                  <p>You can manage cookies through your browser settings.</p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#0B6B2A]">Third-Party Links</h3>
                  <p>
                    Our website may contain links to third-party websites. We do not control their
                    privacy policies or practices. Please review their policies before using their
                    services.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#0B6B2A]">Children&rsquo;s Privacy</h3>
                  <p>
                    Our website is intended for visitors aged 18 and above. We do not knowingly
                    collect personal information from children.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#0B6B2A]">Data Security</h3>
                  <p>
                    We take reasonable steps to protect information, but no online platform can
                    guarantee complete security.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#0B6B2A]">Changes to This Policy</h3>
                  <p>
                    We may update this Privacy Policy when necessary. Any changes will be posted on
                    this page.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#0B6B2A]">Contact Us</h3>
                  <p>For privacy-related questions, contact us at:</p>
                  <p>
                    <EmailLink />
                  </p>
                </div>
              </article>

              {/* Part 2: Disclaimer */}
              <article className="pt-6 border-t border-[#BFE3C8] space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#E6F7EB] border border-[#BFE3C8] text-[#0B6B2A] flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#053B14] tracking-tight">
                    Disclaimer
                  </h3>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">
                    Download at Your Own Risk
                  </h4>
                  <p>
                    Our website only provides download links for Android games and applications. We
                    do not directly host or control third-party game files unless clearly stated.
                  </p>
                  <p>
                    Visitors download and install any game or application at their own risk and
                    responsibility.
                  </p>
                  <p>
                    We do not guarantee the safety, quality, performance, reliability or
                    compatibility of any third-party application.
                  </p>
                  <p>
                    We are not responsible for any damage, data loss, device issues or other problems
                    resulting from downloads or installations, to the extent permitted by applicable
                    law.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">18+ Age Restriction</h4>
                  <p>
                    This website is intended for visitors aged 18 years or older. Visitors under 18
                    should use this website only with the permission and supervision of their
                    parents or legal guardians.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">No Guarantee</h4>
                  <p>
                    We do not guarantee that download links will always work or that any game will
                    function properly on every device.
                  </p>
                  <p>
                    By using this website, you acknowledge that you download and use third-party
                    applications at your own risk.
                  </p>
                </div>
              </article>

              {/* Part 3: Terms & Conditions */}
              <article className="pt-6 border-t border-[#BFE3C8] space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#E6F7EB] border border-[#BFE3C8] text-[#0B6B2A] flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4" />
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#053B14] tracking-tight">
                    Terms &amp; Conditions
                  </h3>
                </div>

                <p>
                  By accessing and using YonoHub, you agree to the following Terms and Conditions.
                </p>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">Website Usage</h4>
                  <p>
                    You agree to use this website only for lawful purposes. You must not misuse the
                    website or attempt to damage its services.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">Third-Party Downloads</h4>
                  <p>
                    Our website may provide links to third-party websites where games and
                    applications are available for download.
                  </p>
                  <p>
                    We do not control these external websites or their content. Downloads and
                    installations are your own responsibility.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">Intellectual Property</h4>
                  <p>
                    Game names, logos, images and trademarks belong to their respective owners.
                    Their appearance on our website does not mean that we own or claim those rights.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">Age Restriction</h4>
                  <p>This website is intended for visitors aged 18 years and above.</p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">Website Availability</h4>
                  <p>
                    We do not guarantee that the website or its download links will always be
                    available, uninterrupted or error-free.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">Changes to Terms</h4>
                  <p>
                    We may update these Terms and Conditions at any time. Updated terms will be
                    published on this page.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">Contact</h4>
                  <p>
                    If you have questions about these terms, contact us at <EmailLink />.
                  </p>
                </div>

                <p className="font-semibold text-[#053B14]">
                  By continuing to use this website, you agree to these Terms and Conditions.
                </p>
              </article>

              {/* Part 4: Copyright & DMCA Policy */}
              <article className="pt-6 border-t border-[#BFE3C8] space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#E6F7EB] border border-[#BFE3C8] text-[#0B6B2A] flex items-center justify-center flex-shrink-0">
                    <Scale className="w-4 h-4" />
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#053B14] tracking-tight">
                    Copyright &amp; DMCA Policy
                  </h3>
                </div>

                <p>
                  At YonoHub, we respect the intellectual property rights of game developers,
                  publishers and copyright owners.
                </p>
                <p>
                  All game names, logos, trademarks, images and related materials belong to their
                  respective owners.
                </p>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">Copyright Complaints</h4>
                  <p>
                    If you believe that any content or download link on our website infringes your
                    copyright, you can contact us with a removal request.
                  </p>
                  <p>Please include:</p>
                  <ul className="list-disc pl-6 space-y-1.5 text-[#0F2A18]">
                    <li>Your full name and contact email.</li>
                    <li>Details of the copyrighted work.</li>
                    <li>The exact URL of the content or download link.</li>
                    <li>A brief explanation of your copyright concern.</li>
                    <li>
                      A statement confirming that the information provided is accurate and that you
                      are authorized to submit the request.
                    </li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">Content Removal</h4>
                  <p>
                    After receiving a valid complaint, we will review the request and may remove or
                    disable access to the reported content or link where appropriate.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#0B6B2A]">
                    Contact for Copyright Issues
                  </h4>
                  <p>
                    Email: <EmailLink />
                  </p>
                </div>

                <p>
                  We aim to respect copyright laws and respond to genuine copyright concerns as soon
                  as reasonably possible.
                </p>
              </article>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
