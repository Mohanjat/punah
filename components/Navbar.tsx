'use client';

import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks, siteConfig } from '@/lib/config';
import { Brand } from './Brand';

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="nav-cta" href={siteConfig.whatsappHref}>Let’s talk <ArrowUpRight size={15} strokeWidth={1.7} /></a>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <nav className={`mobile-nav ${open ? 'mobile-nav-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!open}>
        {navLinks.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={17} /></a>)}
        <a className="mobile-contact" href={siteConfig.whatsappHref}>Let’s talk <ArrowUpRight size={17} /></a>
      </nav>
    </header>
  );
}
