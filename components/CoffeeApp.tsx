'use client';
import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {ArrowRight,ArrowUpRight,Bean,Check,Clock3,Coffee,Heart,MapPin,Menu,ShoppingBag,Sparkles,X} from 'lucide-react';
import {menu, type Category,type MenuItem,validMenuIds} from '@/data/menu';
import MenuCard from './MenuCard';
import MenuFilters from './MenuFilters';
import ProductDialog from './ProductDialog';
import BasketDrawer,{type BasketLine} from './BasketDrawer';
import ReservationForm from './ReservationForm';
import SpecialOffers from './SpecialOffers';
import Testimonials from './Testimonials';

const basketKey='slowday-demo-basket-v1';
function normalizeBasket(value:unknown):BasketLine[]{
 if(!Array.isArray(value))return [];
 const totals=new Map<string,number>();
 for(const row of value){
  if(!row||typeof row!=='object')continue;
  const obj=row as Record<string,unknown>;
  if(typeof obj.id!=='string'||!validMenuIds.has(obj.id)||typeof obj.quantity!=='number'||!Number.isInteger(obj.quantity)||obj.quantity<1||obj.quantity>99)continue;
  totals.set(obj.id,Math.min(99,(totals.get(obj.id)||0)+(obj.quantity as number)));
 }
 return Array.from(totals,([id,quantity])=>({id,quantity}));
}
export default function CoffeeApp(){
 const [category,setCategory]=useState<Category>('All');
 const [query,setQuery]=useState('');
 const [basket,setBasket]=useState<BasketLine[]>([]);
 const [basketReady,setBasketReady]=useState(false);
 const [basketOpen,setBasketOpen]=useState(false);
 const [selected,setSelected]=useState<MenuItem|null>(null);
 const [mobileMenu,setMobileMenu]=useState(false);
 const detailTrigger=useRef<HTMLElement|null>(null);
 const basketTrigger=useRef<HTMLButtonElement|null>(null);
 useEffect(()=>{try{const stored=localStorage.getItem(basketKey);if(stored)setBasket(normalizeBasket(JSON.parse(stored)));}catch{}setBasketReady(true);},[]);
 useEffect(()=>{if(!basketReady)return;try{localStorage.setItem(basketKey,JSON.stringify(basket));}catch{}},[basket,basketReady]);
 const results=useMemo(()=>menu.filter(item=>(category==='All'||item.category===category)&&`${item.name} ${item.tagline} ${item.description} ${item.category} ${item.ingredients.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase())),[category,query]);
 const basketCount=basket.reduce((sum,l)=>sum+l.quantity,0);
 const addBasket=useCallback((id:string)=>{if(!validMenuIds.has(id))return;setBasket(old=>old.some(line=>line.id===id)?old.map(line=>line.id===id?{...line,quantity:Math.min(99,line.quantity+1)}:line):[...old,{id,quantity:1}]);},[]);
 const changeQuantity=useCallback((id:string,delta:number)=>{setBasket(old=>old.map(line=>line.id===id?{...line,quantity:Math.max(0,Math.min(99,line.quantity+delta))}:line).filter(line=>line.quantity>0));},[]);
 const showItem=(item:MenuItem)=>{detailTrigger.current=document.activeElement instanceof HTMLElement?document.activeElement:null;setSelected(item);};
 const closeItem=()=>{setSelected(null);requestAnimationFrame(()=>{if(detailTrigger.current&&document.activeElement!==detailTrigger.current)detailTrigger.current.focus();});};
 const showBasket=()=>{setBasketOpen(true);};
 const closeBasket=()=>{setBasketOpen(false);requestAnimationFrame(()=>{if(basketTrigger.current&&document.activeElement!==basketTrigger.current)basketTrigger.current.focus();});};
 useEffect(()=>{if(!mobileMenu)return;const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setMobileMenu(false);};window.addEventListener('keydown',onKey);return ()=>window.removeEventListener('keydown',onKey);},[mobileMenu]);
 const resetFilters=()=>{setCategory('All');setQuery('')};
 return <>
  <a className="skip-link" href="#main-content">Skip to content</a>
  <div className="top-ribbon"><span>THE GOOD KIND OF EVERYDAY</span><span className="top-ribbon-center">Take a breath. Have a brew. Stay awhile.</span><span>OPEN DAILY · DEMO WEBSITE</span></div>
  <header className="site-header"><div className="header-inner flex items-center justify-between gap-5">
   <a className="wordmark" href="#top" aria-label="SLOWDAY home"><span className="wordmark-badge" aria-hidden="true"><Coffee size={19}/></span>slowday<span className="mark-dot">.</span></a>
   <nav className={`main-nav ${mobileMenu?'nav-open':''}`} aria-label="Primary">
    <a href="#menu" onClick={()=>setMobileMenu(false)}>Our menu</a><a href="#story" onClick={()=>setMobileMenu(false)}>Our story</a><a href="#visit" onClick={()=>setMobileMenu(false)}>Come by</a>
   </nav>
   <div className="header-actions"><span className="header-opening"><span className="status-dot" aria-hidden="true"/> Take it slow, we&apos;re open*</span><button ref={basketTrigger} type="button" onClick={showBasket} className="basket-toggle inline-flex items-center gap-2 transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-amber-300" aria-label={`Open demo basket, ${basketCount} ${basketCount===1?'item':'items'}`}><ShoppingBag size={18} aria-hidden="true"/><span>Basket</span><span className="basket-count" aria-hidden="true">{basketCount}</span></button><button className="mobile-menu-trigger" type="button" onClick={()=>setMobileMenu(v=>!v)} aria-expanded={mobileMenu} aria-label={mobileMenu?'Close navigation':'Open navigation'}>{mobileMenu?<X size={21} aria-hidden="true"/>:<Menu size={21} aria-hidden="true"/>}</button></div>
  </div></header>
  <main id="main-content" tabIndex={-1}>
   <section className="hero" id="top" aria-labelledby="hero-title"><div className="hero-copy"><span className="eyebrow"><span className="small-sun" aria-hidden="true">✳</span> NOT JUST COFFEE. A LITTLE RITUAL.</span><h1 id="hero-title">Good coffee.<br/><em>Better</em> pauses<span>.</span></h1><p>For mornings worth remembering, unhurried conversations, and that first sip that makes everything feel a little lighter.</p><div className="hero-buttons flex items-center gap-8"><a href="#menu" className="cta-dark inline-flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-amber-300">Explore the menu <ArrowUpRight size={18} aria-hidden="true"/></a><a href="#story" className="text-link">The slowday way <ArrowRight size={17} aria-hidden="true"/></a></div><div className="hero-notes"><span><Bean size={18} aria-hidden="true"/> Thoughtfully roasted</span><span><Heart size={18} aria-hidden="true"/> Made with care</span></div></div>
    <div className="hero-art" role="img" aria-label="Stylized overhead illustration of a latte with leaf-shaped foam art on a warm apricot surface"><div className="hero-paper" aria-hidden="true">A BETTER KIND<br/>OF BREAK</div><div className="hero-plate" aria-hidden="true"><div className="hero-coffee"><div className="hero-foam"><span className="foam-leaf leaf-a"/><span className="foam-leaf leaf-b"/><span className="foam-leaf leaf-c"/></div></div></div><div className="hero-sticker" aria-hidden="true">SLOW<br/>DOWN<br/>↗</div><div className="hero-handwritten" aria-hidden="true">take the scenic sip.</div></div>
    <div className="hero-edge-note" aria-hidden="true">A LITTLE JOY IN EVERY CUP / EST. 2026</div>
   </section>
   <section className="ticker" aria-label="Our promises"><div>GOOD BEANS <span>✳</span> GOOD PEOPLE <span>✳</span> UNHURRIED MOMENTS <span>✳</span> GOOD BEANS <span>✳</span> GOOD PEOPLE <span>✳</span> UNHURRIED MOMENTS <span>✳</span></div></section>
   <section className="menu-section" id="menu" aria-labelledby="menu-title"><div className="section-top"><div><span className="eyebrow">01 / YOUR DAILY RITUAL</span><h2 id="menu-title">Made to <em>savour.</em></h2><p>Something warm, something cool, something you&apos;ll come back for.</p></div><span className="menu-counter" aria-live="polite">{results.length.toString().padStart(2,'0')} <span>GOOD THINGS ON THE MENU</span></span></div>
    <MenuFilters category={category} setCategory={setCategory} query={query} setQuery={setQuery}/>
    {results.length?<div className="menu-grid grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">{results.map(item=><MenuCard key={item.id} item={item} onDetails={showItem} onAdd={addBasket}/>)}</div>:
     <div className="menu-empty"><Coffee size={34} aria-hidden="true"/><h3>Nothing brewing here.</h3><p>Try a different treat or search for something else.</p><button type="button" className="cta-dark inline-flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-amber-300" onClick={resetFilters}>See the full menu <ArrowRight size={16} aria-hidden="true"/></button></div>}
    <p className="menu-disclaimer">* Prices in KZT are fictional examples for a university frontend project. No purchases are available.</p>
   </section>
   <section className="story-section" id="story" aria-labelledby="story-title"><div className="story-visual"><div className="story-orbit"/><div className="story-stamp">SIP &<br/>STAY<br/><span>✳</span></div><span className="story-hand">the everyday, made special.</span></div><div className="story-copy"><span className="eyebrow">02 / THE SLOWDAY PHILOSOPHY</span><h2 id="story-title">Not in a hurry.<br/><em>On purpose.</em></h2><p>We believe the nicest parts of a day aren&apos;t always the big ones. Sometimes it&apos;s the quiet table by the window, the warm cup in your hands, or one more conversation.</p><p>SLOWDAY is our little love letter to those ordinary, extraordinary moments. Thoughtful drinks. Simple ingredients. No need to rush.</p><div className="story-qualities"><span><Check size={16} aria-hidden="true"/> Seasonal inspirations</span><span><Check size={16} aria-hidden="true"/> Friendly, easygoing menu</span><span><Check size={16} aria-hidden="true"/> Every pause counts</span></div><a href="#visit" className="story-link">Make time for a moment <ArrowUpRight size={17} aria-hidden="true"/></a></div></section>
   <section className="favorites-section" aria-label="Our philosophy"><div className="favorite-icon" aria-hidden="true"><Sparkles size={27}/></div><p>"Life is short. <em>Order the second coffee.</em>"</p><span>THE SLOWDAY MOTTO · EST. 2026</span></section>
   <SpecialOffers/>
   <Testimonials/>
   <ReservationForm/>
   <section className="contacts-section" id="contacts" aria-label="Contact and hours"><div><span className="eyebrow">A LITTLE PLACE TO LAND</span><h2>See you around<span>.</span></h2></div><div className="contact-detail"><MapPin size={20} aria-hidden="true"/><div><strong>Our little corner</strong><span>Concept café · Petropavlovsk, Kazakhstan</span><small>Fictional venue for educational demonstration.</small></div></div><div className="contact-detail"><Clock3 size={20} aria-hidden="true"/><div><strong>Daily rhythm</strong><span>Mon–Sun · 09:00–19:00 (demo)</span><small>Sample hours, not a real operating schedule.</small></div></div></section>
  </main>
  <footer className="footer"><div><a href="#top" className="footer-brand">slowday.</a><span>GOOD COFFEE. BETTER PAUSES.</span></div><p>Student frontend project · Қуанбай Самғат · ИСУ-25-2-2<br/>No orders, bookings, or payments are processed.</p><a className="footer-github" href="https://github.com/samhat4133/slowday-daily-brew" target="_blank" rel="noopener noreferrer">Source on GitHub <ArrowUpRight size={15} aria-hidden="true"/></a><span className="footer-year">© 2026 / SLOWDAY</span></footer>
  <ProductDialog item={selected} onClose={closeItem} onAdd={addBasket}/>
  <BasketDrawer open={basketOpen} onClose={closeBasket} lines={basket} onChange={changeQuantity} onClear={()=>setBasket([])}/>
 </>;
}
