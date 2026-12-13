import {categories, type Category} from '@/data/menu';
import {Search,X} from 'lucide-react';
export default function MenuFilters({category,setCategory,query,setQuery}:{category:Category;setCategory:(c:Category)=>void;query:string;setQuery:(s:string)=>void}){
 return <div className="menu-toolbar">
   <div className="category-buttons" role="group" aria-label="Menu category">
   {categories.map(c=><button key={c} type="button" className={`category-btn transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-amber-400 ${category===c?'is-active':''}`} onClick={()=>setCategory(c)} aria-pressed={category===c}>{c==='All'?'All treats':c}</button>)}
   </div>
   <div className="search-bar flex items-center gap-2 focus-within:ring-2 focus-within:ring-amber-300"><Search size={16} aria-hidden="true"/><label className="sr-only" htmlFor="menu-search">Search menu items</label><input id="menu-search" type="search" placeholder="Find your favorite..." value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" className="clear-search-btn" aria-label="Clear search" onClick={()=>setQuery('')}><X size={15} aria-hidden="true"/></button>}</div>
 </div>;
}
