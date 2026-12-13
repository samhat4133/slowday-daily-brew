'use client';
import {useEffect,useRef} from 'react';
import {X,Plus,Check,Leaf} from 'lucide-react';
import type {MenuItem} from '@/data/menu';
import {money} from '@/data/menu';
import DrinkIllustration from './DrinkIllustration';
export default function ProductDialog({item,onClose,onAdd}:{item:MenuItem|null;onClose:()=>void;onAdd:(id:string)=>void}){
 const dialogRef=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
  const dialog=dialogRef.current;
  if(!dialog)return;
  if(item && !dialog.open)dialog.showModal();
  if(!item && dialog.open)dialog.close();
 },[item]);
 useEffect(()=>{
  const dialog=dialogRef.current;
  if(!dialog||typeof HTMLDialogElement==='undefined'||'closedBy' in HTMLDialogElement.prototype)return;
  const isOutside=(e:PointerEvent)=>{
   const r=dialog.getBoundingClientRect();
   return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;
  };
  let pressedOutside=false;
  const onDown=(e:PointerEvent)=>{pressedOutside=isOutside(e);};
  const onUp=(e:PointerEvent)=>{if(pressedOutside&&isOutside(e))dialog.close();};
  dialog.addEventListener('pointerdown',onDown);
  dialog.addEventListener('pointerup',onUp);
  return ()=>{
   dialog.removeEventListener('pointerdown',onDown);
   dialog.removeEventListener('pointerup',onUp);
  };
 },[]);
 return <dialog ref={dialogRef} {...({closedby:'any'} as Record<string,string>)} className="product-dialog" onClose={onClose} aria-labelledby={item?'product-dialog-title':undefined} aria-label={item?undefined:'Item details'}>
  {item&&<div className="product-detail-content">
   <div className="detail-visual"><DrinkIllustration item={item} large/></div>
   <div className="detail-copy"><button className="close-icon" aria-label="Close details" type="button" onClick={()=>dialogRef.current?.close()}><X size={20} aria-hidden="true"/></button>
    <span className="eyebrow">{item.category} / {item.size}</span><h2 id="product-dialog-title">{item.name}</h2><p className="detail-quote">{item.tagline}</p><p className="detail-description">{item.description}</p>
    <h3 className="ingredients-heading"><Leaf size={17} aria-hidden="true"/> What&apos;s in the cup</h3>
    <ul className="ingredient-list">{item.ingredients.map(ingredient=><li key={ingredient}><Check size={14} aria-hidden="true"/>{ingredient}</li>)}</ul>
    {item.caffeine&&<p className="detail-caffeine">Caffeine level: <strong>{item.caffeine}</strong></p>}
    <div className="detail-bottom"><strong>{money(item.price)}</strong><button type="button" className="cta-dark" onClick={()=>{onAdd(item.id);dialogRef.current?.close();}}><Plus size={17} aria-hidden="true"/> Add to demo basket</button></div>
    <p className="microtext">Demo only. No real order or payment is processed.</p>
   </div>
  </div>}
 </dialog>;
}
