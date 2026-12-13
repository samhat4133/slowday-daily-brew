'use client';
import {useEffect,useState} from 'react';
import {AlertCircle,ArrowRight,CalendarDays,CheckCircle2} from 'lucide-react';
export default function ReservationForm(){
 const [submitted,setSubmitted]=useState(false);
 const [minDate,setMinDate]=useState<string|undefined>(undefined);
 const [invalidFields,setInvalidFields]=useState<Record<string,string>>({});
 useEffect(()=>{const now=new Date();const yyyy=now.getFullYear();const mm=String(now.getMonth()+1).padStart(2,'0');const dd=String(now.getDate()).padStart(2,'0');setMinDate(`${yyyy}-${mm}-${dd}`);},[]);
 const clearField=(key:string)=>setInvalidFields(prev=>{if(!prev[key])return prev;const next={...prev};delete next[key];return next;});
 const flagField=(key:string,msg:string)=>setInvalidFields(prev=>({...prev,[key]:msg}));
 const firstError=Object.values(invalidFields)[0]||'';
 return <section id="visit" className="visit-section" aria-labelledby="visit-title"><div className="visit-left"><span className="eyebrow eyebrow-light">MAKE ROOM FOR A LITTLE PAUSE</span><h2 id="visit-title">Your table<br/>is <em>waiting.</em></h2><p>Good company, a warm cup and nowhere else to be. Tell us when you&apos;d like to drop by.</p><div className="visit-stamp" aria-hidden="true"><span>GOOD COFFEE</span><span>GOOD DAYS</span><span>EST. 2026</span></div></div>
 <div className="visit-form-card"><div className="form-head"><CalendarDays size={22} aria-hidden="true"/><div><h3>Plan a slow moment</h3><p>Reservation preview · demo only</p></div></div>
 {submitted?<div className="reservation-confirm" role="status"><CheckCircle2 size={37} aria-hidden="true"/><h4>Demo only — no booking made</h4><p>This is a local demonstration preview only. No real table was reserved and no personal details were stored or sent.</p><button type="button" onClick={()=>{setSubmitted(false);setInvalidFields({});}}>Make another demo request</button></div>:
 <form onSubmit={e=>{e.preventDefault();if(e.currentTarget.reportValidity()){setInvalidFields({});setSubmitted(true);}}}>
 <label htmlFor="guest-name">Your name<input id="guest-name" name="guest-name" type="text" placeholder="e.g. Alex" autoComplete="name" minLength={2} maxLength={70} required aria-invalid={invalidFields.name?'true':'false'} aria-describedby={invalidFields.name?'reservation-error':undefined} onInvalid={()=>flagField('name','Please enter a name (at least 2 characters).')} onChange={e=>{if(e.target.validity.valid)clearField('name');}}/></label>
 <div className="form-grid grid gap-3"><label htmlFor="reservation-date">Date<input id="reservation-date" name="date" type="date" min={minDate} required aria-invalid={invalidFields.date?'true':'false'} aria-describedby={invalidFields.date?'reservation-error':undefined} onInvalid={()=>flagField('date','Please choose today or an upcoming date.')} onChange={e=>{if(e.target.validity.valid)clearField('date');}}/></label><label htmlFor="reservation-time">Time<select id="reservation-time" name="time" defaultValue="" required aria-invalid={invalidFields.time?'true':'false'} aria-describedby={invalidFields.time?'reservation-error':undefined} onInvalid={()=>flagField('time','Please select a preferred time.')} onChange={e=>{if(e.target.validity.valid)clearField('time');}}><option value="" disabled>Choose a time</option>{['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'].map(t=><option key={t} value={t}>{t}</option>)}</select></label></div>
 <label htmlFor="party-size">Guests<select name="guests" id="party-size" defaultValue="2" required>{Array.from({length:8},(_,i)=><option value={i+1} key={i+1}>{i+1} {i===0?'person':'people'}</option>)}</select></label>
 {firstError&&<p id="reservation-error" className="form-error-msg" aria-live="polite"><AlertCircle size={15} aria-hidden="true"/> {firstError}</p>}
 <button type="submit" className="reservation-submit inline-flex items-center gap-2 transition-all duration-200 focus-visible:ring-4 focus-visible:ring-amber-300">Preview reservation <ArrowRight size={17} aria-hidden="true"/></button>
 <p className="microtext">Educational interaction. No message is sent, no details are stored, and no reservation is created.</p>
 </form>}
 </div></section>;
}
