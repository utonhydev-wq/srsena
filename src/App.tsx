import { FaqSection } from './components/FaqSection';
import { FloatingAssistant } from './components/FloatingAssistant';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HoursSection } from './components/HoursSection';
import { LocationSection } from './components/LocationSection';
import { ServicesSection } from './components/ServicesSection';
import { VideosSection } from './components/VideosSection';
import { useBusinessStatus } from './hooks/useBusinessStatus';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const status = useBusinessStatus();

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F4] text-[#1C2018] dark:bg-[#111510] dark:text-[#F4F2EC]">
      <Header status={status} isDark={isDark} onToggleTheme={toggleTheme} />

      <main>
        <Hero status={status} />
        <ServicesSection />
        <VideosSection />
        <HoursSection status={status} />
        <LocationSection />
        <FaqSection />
      </main>

      <Footer />
      <FloatingAssistant status={status} />
    </div>
  );
}
