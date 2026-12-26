import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Star } from 'lucide-react';
import { siteConfig } from '@/lib/config';

export function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> Thoughtful connections, lasting visits</p>
        <h1>Good food brings them in. <em>Great experiences bring them back.</em></h1>
        <p className="hero-description">PUNAH helps premium cafes and restaurants build lasting customer relationships through personalised offers, thoughtful follow-ups and moments worth remembering.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#pricing">Explore our plans <ArrowUpRight size={16} /></a>
          <a className="text-link" href={siteConfig.whatsappHref}>Talk to us <span>↗</span></a>
        </div>
        <div className="hero-note"><span className="note-stars"><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /></span><span>Made for the places people love to return to.</span></div>
      </div>
      <div className="hero-art" aria-label="A warmly lit restaurant table set for an intimate dining experience">
        <div className="hero-photo hero-photo-main"><Image unoptimized src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85" alt="Elegant plated dinner at a warmly lit restaurant" fill priority sizes="(max-width: 760px) 90vw, 48vw" /></div>
        <div className="hero-photo hero-photo-detail"><Image unoptimized src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=700&q=85" alt="A cup of coffee in a cosy cafe" fill sizes="230px" /></div>
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="message-note birthday-note"><div className="message-icon">✳</div><div><small>A LITTLE SOMETHING FOR YOU</small><p>Happy birthday, Aanya.<br />Your favourite dessert is waiting.</p></div><span className="message-arrow">↗</span></div>
        <div className="message-note feedback-note"><span className="quote-mark">“</span><div><small>AFTER THE EVENING</small><p>We hope you loved<br />your time with us.</p></div><ArrowUpRight size={16} /></div>
        <div className="hero-stamp">PUNAH <span>✳</span> AGAIN & AGAIN</div>
      </div>
      <a href="#problem" className="scroll-cue"><span>Scroll to discover</span><ArrowDown size={15} /></a>
    </section>
  );
}
