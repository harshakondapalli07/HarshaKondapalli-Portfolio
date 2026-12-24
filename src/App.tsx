import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdminInboxModal } from './components/AdminInboxModal';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import { WorkSection } from './components/WorkSection';
import { AuthProvider } from './context/AuthContext';
import {
  BudgetRange,
  NAV_LINKS,
  ProjectItem,
  ServiceName,
} from './data/siteData';

function PortfolioApp() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedService, setSelectedService] =
    useState<ServiceName>('Website Development');
  const [selectedBudget, setSelectedBudget] =
    useState<BudgetRange>('₹15,000–₹35,000');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [projectNotePrefix, setProjectNotePrefix] = useState<string>('');
  const [adminOpen, setAdminOpen] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopCheck = () => {
      if (window.scrollY < 160) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleTopCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopCheck);
    };
  }, []);

  const navigateTo = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('');
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleDiscussService = useCallback(
    (service: ServiceName) => {
      setSelectedService(service);
      navigateTo('contact');
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    },
    [navigateTo]
  );

  const handleDiscussSimilarProject = useCallback(
    (service: ServiceName, projectTitle: string) => {
      setSelectedProject(null);
      setSelectedService(service);
      setProjectNotePrefix(projectTitle);
      navigateTo('contact');
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    },
    [navigateTo]
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header activeSection={activeSection} onNavigate={navigateTo} />

      <main className="flex-1">
        <HeroSection onNavigate={navigateTo} />
        <WorkSection
          onSelectProject={setSelectedProject}
          onNavigate={navigateTo}
        />
        <ServicesSection
          selectedBudget={selectedBudget}
          onSelectBudget={setSelectedBudget}
          onDiscussService={handleDiscussService}
        />
        <ProcessSection />
        <AboutSection />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          onChangeService={setSelectedService}
          selectedBudget={selectedBudget}
          onChangeBudget={setSelectedBudget}
          projectNotePrefix={projectNotePrefix}
          onClearProjectNotePrefix={() => setProjectNotePrefix('')}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscussSimilar={handleDiscussSimilarProject}
      />

      <AdminInboxModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <PortfolioApp />
      </AuthProvider>
    </ErrorBoundary>
  );
}
