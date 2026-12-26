import { ArrowDownRight } from 'lucide-react';

const problems = [
  { n: '01', title: 'They loved it. Then life happened.', copy: 'A lovely meal does not always lead to another visit. Sometimes, guests simply need a thoughtful reminder to come back.' },
  { n: '02', title: 'One offer can’t speak to everyone.', copy: 'Some guests come for coffee, others for dessert or a special occasion. A personal touch makes all the difference.' },
  { n: '03', title: 'The little moments get missed.', copy: 'Birthdays, festivals and a favourite dish returning to the menu are all invitations to reconnect.' },
];

export function ProblemSection() {
  return (
    <section className="problem section-shell" id="problem">
      <div className="section-kicker"><span>01 / A familiar story</span><span className="kicker-rule" /></div>
      <div className="problem-heading"><h2>Your next customer might already be your <em>previous one.</em></h2><p>Restaurants put so much care into welcoming new guests. But after the evening ends, even the best experiences can fade from memory.</p></div>
      <div className="problem-grid">{problems.map((item) => <article className="problem-item" key={item.n}><div className="problem-number">{item.n}<ArrowDownRight size={19} /></div><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
      <div className="problem-outro"><span className="outro-flower">✳</span><p>PUNAH helps restaurants stay connected with their guests, <em>even after they leave the table.</em></p></div>
    </section>
  );
}
