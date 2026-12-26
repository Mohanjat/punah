import { ArrowUpRight, CakeSlice, Heart, MessageCircle, ScanLine, Sparkles, Utensils } from 'lucide-react';
import Image from 'next/image';
import { capabilities } from '@/lib/content';

const icons = { scan: ScanLine, heart: Heart, cake: CakeSlice, sparkles: Sparkles, utensils: Utensils, message: MessageCircle };

export function ServicesSection() {
  return (
    <section className="services section-shell" id="what-we-do">
      <div className="section-kicker"><span>02 / The PUNAH way</span><span className="kicker-rule" /></div>
      <div className="services-intro"><div><p className="eyebrow"><span className="eyebrow-line" /> A little more familiar, every time</p><h2>Meet PUNAH — your restaurant’s <em>guest relationship system.</em></h2></div><p>A simple way to stay in touch with the people who make your restaurant special, and give them more reasons to visit again.</p></div>
      <div className="services-layout">
        <div className="services-list">{capabilities.map((item) => { const Icon = icons[item.icon as keyof typeof icons]; return <article className="service-row" key={item.number}><div className="service-top"><span className="service-num">{item.number}</span><span className="service-icon"><Icon size={19} strokeWidth={1.5} /></span></div><div><h3>{item.name}</h3><p>{item.description}</p></div><span className="service-arrow"><ArrowUpRight size={16} /></span></article>; })}</div>
        <div className="service-image-wrap"><Image unoptimized src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85" alt="Warm, intimate restaurant interior ready to welcome guests" fill sizes="(max-width: 760px) 88vw, 40vw" /><div className="service-image-caption"><span>THE BEST PART IS</span><p>There’s always a<br /><em>next time.</em></p><span className="caption-flower">✳</span></div></div>
      </div>
    </section>
  );
}
