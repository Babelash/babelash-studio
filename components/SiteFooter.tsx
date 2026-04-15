"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Linkedin, Twitter } from "lucide-react";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="border-t hairline mt-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="font-display text-3xl md:text-5xl leading-tight">
            Let&apos;s design <br />
            something <em className="text-gold not-italic">enduring</em>.
          </div>
          <form className="mt-10 flex items-center border-b hairline max-w-md" onSubmit={(e) => e.preventDefault()}>
            <input type="email" required placeholder="your@email.com" className="flex-1 bg-transparent py-3 outline-none placeholder:text-concrete" />
            <button className="text-xs uppercase tracking-widest2 hover:text-gold transition">Subscribe →</button>
          </form>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest2 text-concrete mb-4">Studio</div>
          <address className="not-italic text-sm leading-relaxed">
            14 Rue des Arts<br />
            75003 Paris, France<br />
            <a className="hover:text-gold" href="mailto:studio@babelash.studio">studio@babelash.studio</a><br />
            <a className="hover:text-gold" href="tel:+33100000000">+33 1 00 00 00 00</a>
          </address>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest2 text-concrete mb-4">Navigate</div>
          <ul className="text-sm space-y-2">
            <li><Link href="/portfolio" className="hover:text-gold">Portfolio</Link></li>
            <li><Link href="/services" className="hover:text-gold">Services</Link></li>
            <li><Link href="/about" className="hover:text-gold">About</Link></li>
            <li><Link href="/journal" className="hover:text-gold">Journal</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
          <div className="flex gap-4 mt-6">
            <a href="#" aria-label="Instagram" className="hover:text-gold transition"><Instagram size={18} /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-gold transition"><Linkedin size={18} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-gold transition"><Twitter size={18} /></a>
          </div>
        </div>
      </div>
      <div className="border-t hairline">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-6 flex flex-wrap items-center justify-between text-xs text-concrete">
          <div>© {new Date().getFullYear()} Babelash Architecture Studio. All rights reserved.</div>
          <div>Crafted with intent.</div>
        </div>
      </div>
    </footer>
  );
}
