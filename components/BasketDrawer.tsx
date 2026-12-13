'use client';
import {useEffect,useRef} from 'react';
import {ShoppingBag,Minus,Plus,Trash2,X} from 'lucide-react';
import {menu,money} from '@/data/menu';
export type BasketLine = {id:string;quantity:number};
export default function BasketDrawer({open,onClose,lines,onChange,onClear}:{open:boolean;onClose:()=>void;lines:BasketLine[];onChange:(id:string,delta:number)=>void;onClear:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const d=ref.current;if(!d)return;if(open&&!d.open)d.showModal();if(!open&&d.open)d.close();},[open]);
 useEffect(()=>{
  const dialog=ref.current;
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
 const products=lines.map(line=>({line,item:menu.find(p=>p.id===line.id)})).filter((row):row is {line:BasketLine;item:(typeof menu)[number]}=>!!row.item);
 const subtotal=products.reduce((sum,{item,line})=>sum+item.price*line.quantity,0);
 const count=lines.reduce((sum,l)=>sum+l.quantity,0);
 return <dialog ref={ref} {...({closedby:'any'} as Record<string,string>)} className="basket-dialog" onClose={onClose} aria-labelledby="basket-dialog-title">
  <div className="basket-shell"><div className="basket-head"><span className="eyebrow">SLOWDAY / YOUR LITTLE MOMENT</span><button type="button" onClick={()=>ref.current?.close()} aria-label="Close basket"><X size={20} aria-hidden="true"/></button></div>
  <div className="basket-title"><h2 id="basket-dialog-title">Your basket<span>.</span></h2><span aria-live="polite">{count} {count===1?'item':'items'}</span></div>
  {products.length===0?<div className="basket-empty"><ShoppingBag size={42} aria-hidden="true"/><h3>Nothing brewing yet.</h3><p>Pick something good from the menu, and it will appear here.</p><button type="button" className="cta-dark" onClick={()=>ref.current?.close()}>Explore the menu</button></div>:
   <><ul className="basket-list">{products.map(({line,item})=><li key={line.id} className="basket-row flex items-center gap-4"><span className={`basket-thumbnail theme-${item.color}`} aria-hidden="true">{item.art==='pastry'?'✿':'☕'}</span><div className="basket-row-main"><strong>{item.name}</strong><span>{money(item.price)} each</span><div className="quantity-group"><button type="button" aria-label={`Remove one ${item.name}`} onClick={()=>onChange(line.id,-1)}><Minus size={14} aria-hidden="true"/></button><span className="sr-only">Quantity </span><span>{line.quantity}</span><button type="button" aria-label={`Add one ${item.name}`} onClick={()=>onChange(line.id,1)}><Plus size={14} aria-hidden="true"/></button></div></div><strong className="basket-line-total">{money(line.quantity*item.price)}</strong></li>)}</ul>
    <div className="basket-summary"><div><span>Estimated subtotal</span><strong>{money(subtotal)}</strong></div><p>This is a classroom demonstration. There is no checkout or payment.</p><button className="basket-clear" onClick={onClear} type="button"><Trash2 size={15} aria-hidden="true"/> Clear demo basket</button></div></>}
  </div>
 </dialog>;
}
