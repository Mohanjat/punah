export const siteConfig = {
  name: 'PUNAH',
  email: 'hello@punah.in',
  whatsappNumber: '',
  location: 'Delhi NCR, India',
  get emailHref() { return `mailto:${this.email}`; },
  get whatsappHref() {
    const number = this.whatsappNumber.replace(/\D/g, '');
    return number ? `https://wa.me/${number}` : 'mailto:hello@punah.in?subject=Let%27s%20talk%20about%20PUNAH';
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];
