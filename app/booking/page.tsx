'use client';
import { useState, useEffect } from "react";
import { services } from "@/lib/catalog";
import { DEPOSIT_PERCENT } from "@/lib/config";

export default function BookingPage() {
  const [serviceId,setServiceId] = useState("event");
  const [done,setDone] = useState(false);
  const selected = services.find(s=>s.id===serviceId) || services[0];
  useEffect(()=>{const v=new URLSearchParams(window.location.search).get("service");if(v && services.some(s=>s.id===v))setServiceId(v)},[]);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const item = Object.fromEntries(form.entries());
    const existing = JSON.parse(localStorage.getItem("abmaven-bookings") || "[]");
    existing.unshift({ ...item, id: `BK-${Date.now()}`, status:"Pending", createdAt:new Date().toISOString() });
    localStorage.setItem("abmaven-bookings",JSON.stringify(existing));
    setDone(true); e.currentTarget.reset();
  }
  return <div className="page-shell"><section className="page-hero compact"><span className="eyebrow">LET’S GET YOU GLOWING</span><h1>Your moment.<br/><em>Your appointment.</em></h1><p>Tell us a little about the look you have in mind and let’s make it happen.</p></section>
    <section className="section-wrap form-layout"><div className="form-aside"><span className="eyebrow">A NOTE BEFORE YOU BOOK</span><h2>Good things<br/><em>are worth planning.</em></h2><p>We recommend booking ahead, especially for bridal and special-event dates. Your appointment is considered confirmed once the required deposit has been arranged with the studio.</p><div className="deposit-card"><span>BOOKING DEPOSIT</span><strong>{DEPOSIT_PERCENT}%</strong><p>A {DEPOSIT_PERCENT}% deposit of your selected service price is due before your appointment. The balance and payment instructions will be confirmed directly by AB Maven.</p><small>Selected service deposit: ₦{Math.round(selected.price*DEPOSIT_PERCENT/100).toLocaleString("en-NG")}</small></div></div>
      <div className="form-card"><span className="eyebrow">APPOINTMENT REQUEST</span><h2>Book a beauty session</h2>{done&&<div className="success-note">Thank you! Your booking request has been saved in this browser. The studio would need to contact you to confirm it.</div>}
        <form onSubmit={submit} className="form-grid">
          <label className="full">Service<select name="service" value={serviceId} onChange={e=>setServiceId(e.target.value)}>{services.map(s=><option key={s.id} value={s.id}>{s.name} — ₦{s.price.toLocaleString("en-NG")}</option>)}</select></label>
          <label>Preferred date<input type="date" name="date" min={new Date().toISOString().slice(0,10)} required/></label>
          <label>Preferred time<input type="time" name="time" required/></label>
          <label>Your name<input name="name" placeholder="Full name" required/></label>
          <label>Phone number<input name="phone" type="tel" placeholder="+234..." required/></label>
          <label className="full">Email address<input name="email" type="email" placeholder="you@example.com" required/></label>
          <label className="full">Anything else we should know?<textarea name="comments" rows={4} placeholder="Your inspiration, event details, preferred style..."/></label>
          <div className="full"><button className="btn btn-gold" type="submit">Send booking request</button><p className="form-disclaimer">This is a frontend demo. No appointment is transmitted to the business until a backend is connected.</p></div>
        </form>
      </div>
    </section></div>;
}
