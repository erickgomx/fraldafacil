'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLoader from '@/components/BrandLoader';

const SPLASH_DURATION_MS = 1150;

/**
 * Tela de abertura inicial da página de apresentação exibindo a mesma logo animada
 * do carregamento de login (BrandLoader) com o texto "Fralda.Online" abaixo.
 */
export function LandingIntroSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const timer = setTimeout(
      () => setVisible(false),
      prefersReduced ? 200 : SPLASH_DURATION_MS
    );

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="landing-intro-splash"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-cream-50 dark:bg-[#141216] px-6 select-none pointer-events-none"
        >
          <BrandLoader fullScreen={false} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LandingIntroSplash;
