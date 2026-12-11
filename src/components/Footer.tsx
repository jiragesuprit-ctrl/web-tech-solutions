import { Instagram, Mail, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { FOUNDERS, WHATSAPP_LINK } from '../data/site';

const INSTAGRAM_URL = 'https://instagram.com/';
const EMAIL = 'hello@webtechsolutions.in';

export default function Footer() {
  const primaryPhone = FOUNDERS[0].phone;

  return (
    <footer className="relative border-t border-white/10 bg-navy-950 py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <Logo className="h-12 w-12" />
            <div>
              <p className="font-display text-2xl font-bold text-white">
                WEB TECH <span className="text-gradient">SOLUTIONS</span>
              </p>
              <p className="mt-2 text-sm italic text-slate-400">Turning Ideas Into Powerful Digital Experiences.</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full glass text-slate-300 transition-all duration-300 hover:border-pink-400/50 hover:text-pink-400"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={WHATSAPP_LINK(primaryPhone, 'Hello Web Tech Solutions, I have an enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full glass text-slate-300 transition-all duration-300 hover:border-emerald-400/50 hover:text-emerald-400"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
              className="flex h-11 w-11 items-center justify-center rounded-full glass text-slate-300 transition-all duration-300 hover:border-sky-400/50 hover:text-sky-400"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          <div className="w-full border-t border-white/5 pt-6">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Web Tech Solutions. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
