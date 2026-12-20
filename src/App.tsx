import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from './config/siteConfig';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { GamesSection } from './components/GamesSection';
import { Hero } from './components/Hero';
import { HowToPlaySection } from './components/HowToPlaySection';
import { MovesSection } from './components/MovesSection';
import { PremiumSection } from './components/PremiumSection';
import { StickyBar } from './components/StickyBar';
import { VoiceAndPrivacySection } from './components/VoiceAndPrivacySection';
import { WhoSection } from './components/WhoSection';

export default function App() {
  const heroRef = useRef<HTMLElement | null>(null);
  const finalRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [stickyVisible, setStickyVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastOpen, setToastOpen] = useState(false);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastOpen(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastOpen(false);
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    const finalEl = finalRef.current;
    if (!heroEl || !finalEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    let pastHero = false;
    let atEnd = false;
    const update = () => setStickyVisible(pastHero && !atEnd);

    const heroObserver = new IntersectionObserver(([entry]) => {
      pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      update();
    });

    const finalObserver = new IntersectionObserver(
      ([entry]) => {
        atEnd = entry.isIntersecting;
        update();
      },
      { threshold: 0.1 },
    );

    heroObserver.observe(heroEl);
    finalObserver.observe(finalEl);

    return () => {
      heroObserver.disconnect();
      finalObserver.disconnect();
    };
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.links.gameUrl);
      showToast(SITE_CONFIG.share.copiedToast);
    } catch {
      showToast(SITE_CONFIG.share.fallbackToast);
    }
  }, [showToast]);

  const handleShare = useCallback(async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: SITE_CONFIG.share.title,
          text: SITE_CONFIG.share.text,
          url: SITE_CONFIG.links.gameUrl,
        });
      } catch {
        // Usuario canceló o el navegador rechazó compartir
      }
    } else {
      await handleCopy();
    }
  }, [handleCopy]);

  return (
    <>
      <Hero heroRef={heroRef} />
      <main>
        <MovesSection />
        <HowToPlaySection />
        <GamesSection />
        <WhoSection />
        <VoiceAndPrivacySection />
        <PremiumSection onToast={showToast} />
        <FaqSection />
      </main>
      <FinalCta finalRef={finalRef} onShare={handleShare} onCopy={handleCopy} />
      <StickyBar visible={stickyVisible} />
      <div className={toastOpen ? 'toast on' : 'toast'} role="status">
        {toastMessage}
      </div>
    </>
  );
}
