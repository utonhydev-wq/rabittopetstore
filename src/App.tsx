import { DeliveryCommunitySection } from './components/DeliveryCommunitySection';
import { FloatingAssistants } from './components/FloatingAssistants';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationFaqFooter } from './components/LocationFaqFooter';
import { ServicesAndCurationSection } from './components/ServicesAndCurationSection';
import { useTheme } from './hooks/useTheme';
import { useStoreStatus } from './utils/storeHours';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const storeStatus = useStoreStatus();

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] dark:bg-[#12100E] text-[#1F1A17] dark:text-[#F5F1EC] selection:bg-[#EA580C]/20 selection:text-[#1F1A17] dark:selection:text-[#F5F1EC]">
      {/* Accessible skip-to-content link */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#EA580C] focus:text-white focus:text-sm focus:font-semibold"
      >
        Pular para o conteúdo principal
      </a>

      <Header
        storeStatus={storeStatus}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="conteudo-principal">
        <HeroSection storeStatus={storeStatus} />
        <ServicesAndCurationSection />
        <DeliveryCommunitySection />
        <LocationFaqFooter storeStatus={storeStatus} />
      </main>

      <FloatingAssistants storeStatus={storeStatus} />
    </div>
  );
}
