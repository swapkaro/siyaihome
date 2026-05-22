import { IOSDevice } from './components/IOSFrame.jsx';
import { TopNav } from './components/Primitives.jsx';
import { TweaksPanel, TweakSection, TweakSelect, TweakRadio, useTweaks } from './components/TweaksPanel.jsx';
import { Hero, HeroProductTeaser, WhatsAppMoment, ShopByOccasion } from './components/SectionsTop.jsx';
import { CreateGrid, PreserveBlock, HowItWorks, MemorialMoment } from './components/SectionsMid.jsx';
import { Reviews, Plans, TrustStrip, Closer, Footer } from './components/SectionsEnd.jsx';

const TWEAK_DEFAULTS = {
  headline: 'Leave your memories',
  tone: 'Ivory',
  density: 'Six cards',
  currency: 'INR',
  ctaCopy: 'Begin a story',
};

const HEADLINE_OPTIONS = ['Leave your memories', 'The gift they replay', 'Voices that never fade'];
const HEADLINE_INDEX = { 'Leave your memories': 0, 'The gift they replay': 1, 'Voices that never fade': 2 };
const TONE_OPTIONS = ['Ivory', 'Seafoam', 'Gold'];
const TONE_KEY = { Ivory: 'ivory', Seafoam: 'seafoam', Gold: 'gold' };
const DENSITY_OPTIONS = ['Three', 'Six cards', 'Scroll'];
const DENSITY_KEY = { Three: 'three', 'Six cards': 'six', Scroll: 'carousel' };
const CTA_OPTIONS = ['Begin a story', 'Start with ₹299', 'Send a memory'];

export default function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const fitCurrencyCTA = (label) => {
    if (label === 'Start with ₹299') return t.currency === 'USD' ? 'Start with $4' : 'Start with ₹299';
    return label;
  };
  const ctaLabel = fitCurrencyCTA(t.ctaCopy);
  const log = (where) => () => console.log(`[SiyAI] CTA tapped from: ${where}`);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px 12px',
      background: 'radial-gradient(70% 50% at 50% 30%, #1c2128, #0c0f13)',
    }}>
      <IOSDevice width={390} height={844}>
        <div className={`siyai-screen tone-${TONE_KEY[t.tone] || 'ivory'}`}>
          <div aria-hidden style={{ height: 50 }} />
          <TopNav
            currency={t.currency}
            onCurrency={(c) => setTweak('currency', c)}
            onSignIn={log('nav-signin')}
          />
          <Hero
            headline={HEADLINE_INDEX[t.headline] ?? 0}
            ctaLabel={ctaLabel}
            onCTA={log('hero')}
            currency={t.currency}
          />
          <HeroProductTeaser currency={t.currency} onProduct={(id) => console.log('Open product:', id)} />
          <WhatsAppMoment />
          <ShopByOccasion onPick={(k) => console.log('Occasion:', k)} />
          <CreateGrid density={DENSITY_KEY[t.density] || 'six'} currency={t.currency} />
          <PreserveBlock currency={t.currency} onCTA={log('preserve')} />
          <HowItWorks />
          <MemorialMoment onCTA={log('memorial')} />
          <Reviews />
          <Plans currency={t.currency} onCTA={log('plans')} />
          <TrustStrip />
          <Closer onCTA={log('closer')} />
          <Footer />
        </div>
      </IOSDevice>

      <TweaksPanel title="Tweaks · SiyAI v1">
        <TweakSection label="Hero" />
        <TweakSelect
          label="Headline"
          value={t.headline}
          options={HEADLINE_OPTIONS}
          onChange={(v) => setTweak('headline', v)}
        />
        <TweakSelect
          label="CTA copy"
          value={t.ctaCopy}
          options={CTA_OPTIONS}
          onChange={(v) => setTweak('ctaCopy', v)}
        />
        <TweakSection label="Tone & layout" />
        <TweakRadio
          label="Background"
          value={t.tone}
          options={TONE_OPTIONS}
          onChange={(v) => setTweak('tone', v)}
        />
        <TweakRadio
          label="Product grid"
          value={t.density}
          options={DENSITY_OPTIONS}
          onChange={(v) => setTweak('density', v)}
        />
        <TweakSection label="Region" />
        <TweakRadio
          label="Currency"
          value={t.currency}
          options={['INR', 'USD']}
          onChange={(v) => setTweak('currency', v)}
        />
      </TweaksPanel>
    </div>
  );
}
