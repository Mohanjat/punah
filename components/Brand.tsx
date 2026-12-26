import Link from 'next/link';

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="#home" aria-label="PUNAH home" className={`brand ${light ? 'brand-light' : ''}`}>
      <span className="brand-word">PUNAH<span className="brand-mark">✳</span></span>
      <span className="brand-caption">BRING THEM BACK</span>
    </Link>
  );
}
