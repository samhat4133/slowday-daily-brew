import {ArrowUpRight,Plus} from 'lucide-react';
import type {MenuItem} from '@/data/menu';
import {money} from '@/data/menu';
import DrinkIllustration from './DrinkIllustration';
export default function MenuCard({item,onDetails,onAdd}:{item:MenuItem;onDetails:(item:MenuItem)=>void;onAdd:(id:string)=>void}){
 return <article className="menu-card">
  <button className="card-art-trigger" onClick={()=>onDetails(item)} type="button" aria-label={`View ingredients and details for ${item.name}`}><DrinkIllustration item={item}/>{item.featured&&<span className="bestseller-tag">HOUSE FAVORITE</span>}</button>
  <div className="menu-card-info">
   <div className="card-category">{item.category} <span aria-hidden="true">·</span> {item.size}</div>
   <h3 className="card-title-heading"><button className="card-title-btn" type="button" onClick={()=>onDetails(item)}><span>{item.name}</span><ArrowUpRight size={17} aria-hidden="true"/></button></h3>
   <p className="card-tagline">{item.tagline}</p>
   <div className="card-actions flex items-center justify-between gap-2"><span className="card-price">{money(item.price)}</span><button type="button" className="add-mini inline-flex items-center gap-1 transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-amber-300" onClick={()=>onAdd(item.id)} aria-label={`Add ${item.name} to demo basket`}><Plus size={17} aria-hidden="true"/> Add</button></div>
  </div>
 </article>;
}
