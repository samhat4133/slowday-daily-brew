import {Quote} from 'lucide-react';
type Testimonial={quote:string;author:string;caption:string};
const samples:Testimonial[]=[
 {quote:'The kind of place that makes a Monday feel like a Sunday.',author:'Demo visitor A',caption:'Illustrative fictional quote'},
 {quote:'Somehow, even the coffee feels like it has nowhere to rush.',author:'Demo visitor B',caption:'Illustrative fictional quote'},
 {quote:'That first sip and the whole world is a little softer.',author:'Demo visitor C',caption:'Illustrative fictional quote'}
];
export default function Testimonials(){return <section className="testimonials-section" id="testimonials" aria-labelledby="testimonials-title"><div className="testimonials-heading"><span className="eyebrow">04 / WORDS FROM OUR IMAGINARY REGULARS</span><h2 id="testimonials-title">Kind words, <em>slow days.</em></h2><p>These are sample testimonials written solely to demonstrate a customer-story section. They are not real reviews.</p></div><div className="testimonials-grid">{samples.map((t,i)=><blockquote className="testimonial-card" key={t.author}><Quote size={21} aria-hidden="true"/><p>“{t.quote}”</p><footer><span className="testimonial-avatar">{String(i+1).padStart(2,'0')}</span><span><strong>{t.author}</strong><small>{t.caption}</small></span></footer></blockquote>)}</div></section>}
