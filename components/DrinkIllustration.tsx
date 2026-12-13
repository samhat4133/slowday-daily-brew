import type { MenuItem } from '@/data/menu';
export default function DrinkIllustration({item, large=false}:{item: MenuItem; large?:boolean}) {
  return <div className={`drink-art theme-${item.color} ${large?'drink-art-large':''}`} role="img" aria-label={`Stylized illustration of ${item.name}`}>
    <span className="art-orbit art-orbit-a" aria-hidden="true"/><span className="art-orbit art-orbit-b" aria-hidden="true"/>
    <span className="art-serial" aria-hidden="true">THE SLOWDAY CLUB / {item.accent}</span>
    {item.art === 'pastry' ? <div className="art-pastry" aria-hidden="true"><span/><span/><span/></div> :
      <div className={`art-cup art-${item.art}`} aria-hidden="true"><span className="cup-drink"/><span className="cup-foam"/><span className="cup-handle"/><span className="cup-stem"/></div>}
    <span className="art-bottom" aria-hidden="true">MADE TO BE SAVOURED ↗</span>
  </div>;
}
