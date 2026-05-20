// sections-mid.jsx — middle of the homepage

// ───────── Create a Memory · product grid ─────────
const CREATE_PRODUCTS = [
  { id: "voice-letter", title: "Voice Letter", price: 299, base: "60 sec, in their voice", tag: "Har saal Papa ki awaaz", badge: "BESTSELLER", label: "PHOTO · papa on a chair" },
  { id: "living-portrait", title: "Living Portrait", price: 499, base: "Photo, alive", tag: "Dadi ki photo boli", badge: "TRENDING", label: "PHOTO · b&w portrait 1962", tone: "sky" },
  { id: "custom-song", title: "Custom Song", price: 999, base: "2 min · lyrics included", tag: "Sangeet ka new favourite", label: "PHOTO · sangeet stage", tone: "seafoam" },
  { id: "handwritten-letter", title: "Handwritten Letter", price: 499, base: "PDF · their handwriting", tag: "Papa likhte the aise hi", label: "PHOTO · old letter, ink stain" },
  { id: "memory-film", title: "Memory Film", price: 1999, base: "1-2 min cinematic short", tag: "Aapki kahaani, ek film", badge: "NEW", label: "PHOTO · childhood home", tone: "gold" },
  { id: "time-capsule", title: "Time Capsule", price: 99, base: "+ any gift, future-dated", tag: "Beti ke 18th par kholna", label: "PHOTO · sealed envelope", tone: "ivory" },
];

function CreateGrid({ density = "six", currency }) {
  return (
    <section style={{ padding: "8px 0 0" }}>
      <SectionHead
        num="03"
        label="Create a memory"
        title={`Craft something <i>new</i>.`}
        lede="Six ways to put feeling in someone's pocket. All delivered on WhatsApp."
      />
      {density === "carousel" ? (
        <CarouselRow items={CREATE_PRODUCTS} currency={currency} />
      ) : (
        <GridRow items={density === "three" ? CREATE_PRODUCTS.slice(0, 3) : CREATE_PRODUCTS} currency={currency} />
      )}
      <div style={{ padding: "12px 22px 18px" }}>
        <a className="link-arrow" href="#">Browse all gifts <span className="arrow">→</span></a>
      </div>
    </section>
  );
}

function GridRow({ items, currency }) {
  return (
    <div style={{
      padding: "4px 22px 4px",
      display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12,
    }}>
      {items.map(p => (
        <div key={p.id} className="pcard">
          <div className="ph">
            <PhotoSlot label={p.label} tone={p.tone || "ivory"} />
            {p.badge && (
              <span className={`badge ${p.badge === "NEW" || p.badge === "TRENDING" ? "mint" : ""}`}>{p.badge}</span>
            )}
          </div>
          <div className="body">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 6 }}>
              <h3>{p.title}</h3>
              <span className="price">{fmtPrice(p.price, currency)}</span>
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{p.base}</div>
            <div className="tag">"{p.tag}"</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function CarouselRow({ items, currency }) {
  return (
    <div style={{
      display: "flex", overflowX: "auto", gap: 12, paddingBottom: 12,
      paddingInline: 22,
    }} className="no-scrollbar">
      {items.map(p => (
        <div key={p.id} className="pcard" style={{ flex: "0 0 220px" }}>
          <div className="ph">
            <PhotoSlot label={p.label} tone={p.tone || "ivory"} />
            {p.badge && <span className={`badge ${p.badge === "NEW" || p.badge === "TRENDING" ? "mint" : ""}`}>{p.badge}</span>}
          </div>
          <div className="body">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 6 }}>
              <h3>{p.title}</h3>
              <span className="price">{fmtPrice(p.price, currency)}</span>
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{p.base}</div>
            <div className="tag">"{p.tag}"</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ───────── Preserve · Legacy Vault block ─────────
function PreserveBlock({ currency, onCTA }) {
  return (
    <section style={{ padding: "8px 0 0" }}>
      <SectionHead
        num="04"
        label="Preserve a memory · Phase II preview"
        title={`Hold onto voices, faces and moments that should never <i>fade</i>.`}
        lede="Add a loved one to your Legacy Vault. Their voice and face stay yours, forever. Every future gift takes seconds."
      />
      <div style={{ padding: "4px 22px 0" }}>
        <div style={{
          background: "var(--ivory)",
          border: "1px solid var(--ivory-line)",
          borderRadius: 22, overflow: "hidden",
        }}>
          {/* hero photo of vault person */}
          <div style={{ position: "relative" }}>
            <PhotoSlot label="PHOTO · maa, 1994 · 30s voice + 4 photos" tone="sky" style={{ aspectRatio: "16/10" }} />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, transparent 50%, rgba(255,253,247,0.92) 100%)",
            }} />
            <div style={{
              position: "absolute", left: 14, bottom: 14, right: 14,
              display: "flex", justifyContent: "space-between", alignItems: "flex-end",
            }}>
              <div>
                <div className="mono" style={{ fontSize: 10, letterSpacing: "0.14em", color: "var(--ink-3)" }}>IN YOUR VAULT</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 24, letterSpacing: "-0.02em" }}>
                  Maa <span style={{ fontStyle: "italic", color: "var(--ink-3)" }}>· 1957</span>
                </div>
              </div>
              <Stars value={5} size={11} />
            </div>
          </div>
          <div style={{ padding: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <VaultStat label="Voice quality" value="High" sub="2m 30s clip" />
              <VaultStat label="Face quality" value="High" sub="4 photos" />
            </div>
            <div className="hairline" style={{ margin: "14px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 17, letterSpacing: "-0.02em" }}>
                  Free to start <span style={{ fontStyle: "italic", color: "var(--ink-3)" }}>· no card needed</span>
                </div>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 4 }}>One-time consent. Surprises forever.</div>
              </div>
            </div>
            <div style={{ marginTop: 14 }}>
              <CTA onClick={onCTA} size="sm">Start your Vault</CTA>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VaultStat({ label, value, sub }) {
  return (
    <div style={{
      background: "var(--ivory-2)",
      border: "1px solid var(--ivory-line)",
      borderRadius: 14, padding: "10px 12px",
    }}>
      <div className="mono" style={{ fontSize: 10, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 18, letterSpacing: "-0.02em", marginTop: 2 }}>{value}</div>
      <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 2 }}>{sub}</div>
    </div>
  );
}

// ───────── How it works ─────────
function HowItWorks() {
  const steps = [
    { n: "01", t: "Send us a voice note", d: "30 seconds. WhatsApp voice notes, old videos, anything you have." },
    { n: "02", t: "Tell us what to say", d: "Write the message. We will translate, edit, and read it for you." },
    { n: "03", t: "We make it, in hours", d: "AI does the work. Our writers and editors check every line." },
    { n: "04", t: "They get it on WhatsApp", d: "No app to download. They tap once. They keep it forever." },
  ];
  return (
    <section id="how" style={{ padding: "8px 0 0" }}>
      <SectionHead
        num="05"
        label="How it works"
        title={`Four steps. <i>Roughly four hours.</i>`}
      />
      <div style={{ padding: "4px 22px 8px", display: "flex", flexDirection: "column", gap: 0 }}>
        {steps.map((s, i) => (
          <div key={s.n} style={{
            display: "grid", gridTemplateColumns: "44px 1fr", gap: 14,
            padding: "16px 0",
            borderTop: i === 0 ? "1px solid var(--ink)" : "1px solid var(--ivory-line)",
          }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--emerald-deep)", paddingTop: 3 }}>{s.n}</div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 21, lineHeight: 1.05, letterSpacing: "-0.02em" }}>{s.t}</div>
              <div style={{ marginTop: 4, fontSize: 13.5, lineHeight: 1.4, color: "var(--ink-3)" }}>{s.d}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ───────── Memorial moment · Ink + Gold (the emotional climax) ─────────
function MemorialMoment({ onCTA }) {
  return (
    <section style={{ padding: "28px 22px 8px" }}>
      <div style={{
        position: "relative",
        background: "var(--ink)",
        borderRadius: 26, overflow: "hidden",
        padding: "32px 22px 26px",
        color: "var(--ivory)",
        boxShadow: "0 30px 80px -40px rgba(14,18,23,0.6)",
      }}>
        {/* gold halo */}
        <div aria-hidden style={{
          position: "absolute", inset: "auto -20% -40% -20%", height: 220,
          background: "radial-gradient(50% 80% at 50% 100%, color-mix(in oklab, var(--gold), transparent 30%), transparent 70%)",
          filter: "blur(8px)",
        }} />
        <div style={{ position: "relative" }}>
          <div className="eyebrow" style={{ color: "rgba(255,253,247,0.55)", marginBottom: 18 }}>
            № 06 · The deeper hook
          </div>
          <h2 className="display" style={{
            fontSize: 38, lineHeight: 0.98, letterSpacing: "-0.025em",
            color: "var(--ivory)", fontWeight: 400, margin: 0,
          }}>
            Some voices should never <span className="italic" style={{ color: "var(--gold)" }}>fade</span>.
          </h2>
          <p style={{
            marginTop: 18, fontFamily: "var(--font-display)",
            fontStyle: "italic", fontSize: 17, lineHeight: 1.5,
            color: "rgba(255,253,247,0.78)",
          }}>
            Dadi left us three years ago. Her voice still lives in our Vault. Every year, on Bhai's birthday, she still wishes him.
          </p>
          <p style={{
            marginTop: 10, fontSize: 13.5, lineHeight: 1.5,
            color: "rgba(255,253,247,0.55)", fontFamily: "var(--font-ui)",
          }}>
            With explicit family consent, face-match verification, and an invisible watermark on every clip. Trust, treated like family.
          </p>
          <div style={{ marginTop: 22 }}>
            <button onClick={onCTA} className="cta-emerald" style={{
              background: "var(--gold)",
              boxShadow: "none",
              color: "var(--ink)",
            }}>
              Start preserving voices
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, {
  CREATE_PRODUCTS, CreateGrid, GridRow, CarouselRow,
  PreserveBlock, VaultStat, HowItWorks, MemorialMoment,
});
