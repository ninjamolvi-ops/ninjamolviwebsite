"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send new FormData(e.currentTarget) to your CRM / email service (e.g. a route handler in app/api/inquiry/route.ts)
    setSent(true);
  }

  if (sent)
    return (
      <div className="rv in" style={{ border: "1px solid var(--gold)", padding: 22, color: "var(--gold-2)" }}>
        Thank you. Your request has been received, and our investor relations team will be in touch shortly.
      </div>
    );

  return (
    <form className="rv" onSubmit={onSubmit}>
      <div className="f"><label htmlFor="name">Full name</label><input id="name" name="name" required /></div>
      <div className="f"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required /></div>
      <div className="f"><label htmlFor="country">Country</label><input id="country" name="country" required /></div>
      <div className="f"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" /></div>
      <div className="f"><label htmlFor="type">Investor type</label>
        <select id="type" name="type"><option>Individual</option><option>High-net-worth / Family office</option><option>Institution / Fund</option><option>Joint-venture partner</option></select></div>
      <div className="f"><label htmlFor="range">Indicative range</label>
        <select id="range" name="range"><option>[Range 1]</option><option>[Range 2]</option><option>[Range 3]</option><option>Prefer to discuss</option></select></div>
      <div className="f full"><label htmlFor="message">Message</label>
        <textarea id="message" name="message" placeholder="Tell us about your interest, timeline and any questions." /></div>
      <label className="consent"><input type="checkbox" required /> I understand this is a request for information only, not an offer or commitment to invest, and that mining investments carry risk to capital.</label>
      <div className="f full"><button className="btn btn-gold" type="submit" style={{ justifyContent: "center" }}>Request Investor Deck →</button></div>
    </form>
  );
}
