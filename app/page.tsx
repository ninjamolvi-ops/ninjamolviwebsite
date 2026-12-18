import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { CtaBand, Ph, WaLink } from "@/components/ui";
import { thesisCards, approach, steps, governance, media, risks, faqs, tiers } from "@/lib/content";

const Quote = ({ a, b }: { a: string; b: string }) => (
  <p style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 700, marginTop: 34, lineHeight: 1.2 }}>
    {a}<br /><span style={{ color: "var(--gold)" }}>{b}</span>
  </p>
);
const Gold = ({ href = "#contact", children }: { href?: string; children: React.ReactNode }) => (
  <a href={href} className="btn btn-gold">{children}</a>
);

export default function Home() {
  return (
    <>
      <Header />

      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="rv">
              <div className="urgency"><i />Now accepting partners · <Ph>[X]</Ph> allocations left this cycle</div>
              <h1>Pakistan&apos;s gold.<br />Invested with <em>discipline.</em></h1>
              <p className="lead">Own a share of real gold production, not a promise on paper. We invest in licensed gold mining operations in Pakistan, film the work every week and share profits under a halal partnership.</p>
              <div className="cta-row">
                <Gold>Claim Your Investor Deck →</Gold>
                <WaLink>Talk on WhatsApp Now</WaLink>
              </div>
            </div>
            <aside className="hero-card rv">
              <span className="eyebrow">Offering Snapshot</span>
              <div style={{ marginTop: 18 }}>
                <div className="kv"><span>Asset class</span><span>Placer &amp; hard-rock gold</span></div>
                <div className="kv"><span>Region</span><Ph>[Province / District]</Ph></div>
                <div className="kv"><span>Structure</span><span>Musharakah partnership</span></div>
                <div className="kv"><span>Minimum participation</span><Ph>[PKR / USD amount]</Ph></div>
                <div className="kv"><span>Reporting</span><span>Monthly + weekly video</span></div>
                <div className="kv"><span>Status</span><Ph>[Open / Allocation closing date]</Ph></div>
              </div>
            </aside>
          </div>
          <div className="trust rv">
            {["Licensed operations", "Shariah-aligned structure", "Independent audit", "Weekly site documentation"].map((t) => (
              <div key={t}><i />{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="wrap">
          {["Hectares under licence / lease", "Active mining blocks", "Documentaries published on-site", "Years of field experience"].map((s) => (
            <div className="stat rv" key={s}><b className="ph">[00]</b><span>{s}</span></div>
          ))}
        </div>
      </section>

      {/* RETURNS — insert AUDITED figures only */}
      <section className="returns">
        <div className="wrap rv">
          <span className="eyebrow">Audited Partner Performance · FY <Ph>[Year]</Ph></span>
          <span className="big ph">[XX]%</span>
          <h2>Real gold. Real profits. Proven on paper and on site.</h2>
          <p className="lead">That is the net return our partners earned in <Ph>[period]</Ph>, verified by <Ph>[audit firm]</Ph>. Ask us for the full report.</p>
          <div className="cta-row">
            <Gold>Get the Audit Report →</Gold>
            <WaLink>Ask Us on WhatsApp</WaLink>
          </div>
          <div className="proof"><span>✦ Independently audited</span><span>✦ Profit &amp; loss shared</span><span>✦ Past results don&apos;t guarantee future returns</span></div>
        </div>
      </section>

      {/* THESIS */}
      <section id="thesis">
        <div className="wrap">
          <div className="rv">
            <span className="eyebrow">01 — Investment Thesis</span>
            <h2>A hard asset in an under-served market.</h2>
            <p className="lead">Pakistan&apos;s gold sector is large, fragmented and badly understood by outside capital. Investors who bring structure, compliance and transparency are positioned to capture the value others leave on the table.</p>
          </div>
          <div className="cols-3">
            {thesisCards.map(([n, t, p]) => (
              <div className="card rv" key={n}><span className="num">{n}</span><h3>{t}</h3><p>{p}</p></div>
            ))}
          </div>
          <CtaBand title="While others chase paper gold," em="our partners own the source." text="See exactly where your capital goes before you commit a single rupee.">
            <Gold>Get the Investor Deck →</Gold>
          </CtaBand>
        </div>
      </section>

      <div className="rule" />

      {/* APPROACH */}
      <section>
        <div className="wrap split">
          <div className="rv">
            <span className="eyebrow">02 — Our Approach</span>
            <h2>Numbers first.<br />Narrative second.</h2>
            <p className="lead">Every site is judged on one question: can it consistently recover more gold than it costs to operate? If the economics don&apos;t hold, we don&apos;t proceed, however promising the story.</p>
            <Quote a="The ground doesn't lie." b="Neither do our numbers." />
            <div className="cta-row" style={{ marginTop: 30 }}>
              <Gold>Book a Site Visit →</Gold>
              <WaLink className="btn btn-ghost">Ask a Question</WaLink>
            </div>
          </div>
          <ul className="list rv">
            {approach.map(([b, s]) => (<li key={b}><div><b>{b}</b><span>{s}</span></div></li>))}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process" id="operations">
        <div className="wrap">
          <div className="rv" style={{ textAlign: "center", maxWidth: 760, margin: "0 auto" }}>
            <span className="eyebrow">03 — Operations</span>
            <h2>From ground to bullion.</h2>
            <p className="lead" style={{ margin: "0 auto" }}>A controlled, five-stage process with clear checkpoints and reporting at every stage.</p>
          </div>
          <div className="steps">
            {steps.map(([t, p], i) => (
              <div className="step rv" key={t}><div className="dot"><span>{i + 1}</span></div><h4>{t}</h4><p>{p}</p></div>
            ))}
          </div>
          <CtaBand title="Every gram accounted for." em="Every rupee reported." text="Get monthly production reports straight from the mine to your inbox.">
            <Gold>Become a Partner →</Gold>
            <WaLink>WhatsApp Us</WaLink>
          </CtaBand>
        </div>
      </section>

      {/* STRUCTURE */}
      <section className="light" id="structure">
        <div className="wrap">
          <div className="rv">
            <span className="eyebrow">04 — Participation Structure</span>
            <h2>Partnership, not promises.</h2>
            <p className="lead">Investors join as partners in a defined operation under a Musharakah-style agreement. Profits are shared by a pre-agreed ratio, and losses are borne in proportion to capital. We do not promise or guarantee fixed returns.</p>
          </div>
          <div className="tiers">
            {tiers.map((t) => (
              <div className={`tier rv${t.feat ? " feat" : ""}`} key={t.title}>
                <span className="eyebrow">{t.eyebrow}</span>
                <h3>{t.title}</h3>
                <div className="amt ph">{t.amt}</div>
                <p>{t.desc}</p>
                <ul>{t.items.map((it, i) => <li key={i}>{it}</li>)}</ul>
                {t.cta.href ? <a href={t.cta.href} className={t.cta.cls}>{t.cta.label}</a> : <WaLink className={t.cta.cls}>{t.cta.label}</WaLink>}
              </div>
            ))}
          </div>
          <CtaBand title="Your capital. Our expertise." em="Shared reward." text="Allocations are capped by licensed block capacity. Once a cycle is full, it closes.">
            <Gold>Secure My Seat →</Gold>
          </CtaBand>
          <p className="note rv">Terms shown are indicative and are not an offer. Final terms, ratios, lock-in periods and exit mechanisms are set out only in the executed partnership agreement, after due diligence and KYC. Lock-in period: <Ph>[X months]</Ph>. Distribution frequency: <Ph>[quarterly / per extraction cycle]</Ph>.</p>
        </div>
      </section>

      {/* GOVERNANCE */}
      <section id="governance">
        <div className="wrap split">
          <div className="rv">
            <span className="eyebrow">05 — Governance &amp; Compliance</span>
            <h2>Built to be scrutinised.</h2>
            <p className="lead">We expect serious investors to check everything. Our structure is designed so they can.</p>
            <Quote a="Ask us the hard questions." b="We have the documents." />
            <div className="cta-row" style={{ marginTop: 30 }}><Gold>Request Due-Diligence Pack →</Gold></div>
          </div>
          <ul className="list rv">
            {governance.map(([b, s]) => (<li key={b}><div><b>{b}</b><span>{s}</span></div></li>))}
          </ul>
        </div>
      </section>

      {/* TRANSPARENCY */}
      <section style={{ background: "var(--ink-2)" }} id="transparency">
        <div className="wrap">
          <div className="rv">
            <span className="eyebrow">06 — Radical Transparency</span>
            <h2>See the work. Every week.</h2>
            <p className="lead">Most mining ventures ask for trust. We publish documentaries from the sites themselves: the miners, the machinery, the licensing and the economics, all in public.</p>
          </div>
          <div className="media">
            {media.map(([tag, title, p, go, href]) => (
              <a className="mcard rv" href={href} target="_blank" rel="noopener noreferrer" key={tag}>
                <span className="tag">{tag}</span><h3>{title}</h3><p>{p}</p><span className="go">{go}</span>
              </a>
            ))}
          </div>
          <CtaBand title="Don't take our word for it." em="Come and see the mine." text="Prospective partners can arrange an escorted site visit after initial due diligence.">
            <Gold>Schedule My Visit →</Gold>
            <WaLink>WhatsApp Us</WaLink>
          </CtaBand>
        </div>
      </section>

      {/* RISK */}
      <section className="risk">
        <div className="wrap">
          <div className="risk-box rv">
            <div>
              <span className="eyebrow">07 — Risk Disclosure</span>
              <h2 style={{ fontSize: 40 }}>Mining carries real risk. We say so plainly.</h2>
              <p style={{ color: "var(--muted)" }}>Read this section before investing. Only invest capital you can afford to have tied up long term, or to lose.</p>
              <p style={{ marginTop: 22, color: "var(--gold-2)", fontWeight: 500 }}>Honest about risk. Serious about returns.</p>
              <div className="cta-row" style={{ marginTop: 22 }}><WaLink className="btn btn-ghost">Discuss Risks With Our Team</WaLink></div>
            </div>
            <ul>{risks.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className="wrap">
          <div className="rv" style={{ marginBottom: 30 }}>
            <span className="eyebrow">08 — Investor Questions</span>
            <h2>Frequently asked.</h2>
          </div>
          <div className="rv">
            {faqs.map(([q, a]) => (<details key={q}><summary>{q}</summary><p>{a}</p></details>))}
          </div>
          <CtaBand title="Still have questions?" em="Get answers in minutes." text="Our investor relations team replies directly on WhatsApp.">
            <WaLink>Chat on WhatsApp →</WaLink>
            <a href="#contact" className="btn btn-ghost">Email Us</a>
          </CtaBand>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="wrap split">
          <div className="rv">
            <span className="eyebrow">09 — Investor Access</span>
            <h2>Your gold story starts <em style={{ color: "var(--gold)" }}>today.</em></h2>
            <p className="lead">Request the investor deck or a private briefing. A member of our investor relations team will reply within <Ph>[2 business days]</Ph>.</p>
            <ul className="list" style={{ marginTop: 36 }}>
              <li><div><b>Email</b><span className="ph">[investors@yourdomain.com]</span></div></li>
              <li><div><b>Phone / WhatsApp</b><span className="ph">[+92 XXX XXXXXXX]</span></div></li>
              <li><div><b>Office</b><span className="ph">[Office address, City, Pakistan]</span></div></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
