import React, { useCallback, useEffect, useState } from 'react';
import { Building2, LayoutDashboard, Menu, X } from 'lucide-react';
import {
  BRAND,
  PageId,
  SEED_ENQUIRIES,
  SERVICES,
  SchoolEnquiry,
  SpaceId,
} from './data/renovationData';
import { School3DVideoHero } from './components/School3DVideoHero';
import { SchoolTransformationsCatalog } from './components/SchoolTransformationsCatalog';
import { ServicesSection } from './components/ServicesSection';
import { CustomBudgetPlanner } from './components/CustomBudgetPlanner';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { ProcessAndSolutions } from './components/ProcessAndSolutions';
import { AdminEnquiryDashboard } from './components/AdminEnquiryDashboard';
import { ContactSection } from './components/ContactSection';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { FloatingWhatsAppAndChatbot } from './components/FloatingWhatsAppAndChatbot';

const STORAGE_KEY = 'the_renovations_enquiries_v2';

const NAV_LINKS: { id: Exclude<PageId, 'admin'>; label: string; anchor: string }[] = [
  { id: 'home', label: 'Home', anchor: '#top' },
  { id: 'transforms', label: 'What We Change', anchor: '#transformations-catalog' },
  { id: 'services', label: 'Our Services', anchor: '#services' },
  { id: 'projects', label: 'Before & After', anchor: '#projects' },
  { id: 'planner', label: 'Budget Planner', anchor: '#budget-planner' },
  { id: 'process', label: 'Our Process', anchor: '#process' },
  { id: 'contact', label: 'Contact Us', anchor: '#contact' },
];

export function App() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDevelopScope, setSelectedDevelopScope] = useState<string>(SERVICES[0].title);
  const [enquiries, setEnquiries] = useState<SchoolEnquiry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as SchoolEnquiry[];
    } catch {
      // ignore storage errors
    }
    return SEED_ENQUIRIES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries));
    } catch {
      // ignore storage errors
    }
  }, [enquiries]);

  const navigateToSection = useCallback((anchor: string) => {
    setShowAdmin(false);
    setMobileMenuOpen(false);
    setTimeout(() => {
      if (anchor === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 30);
  }, []);

  const handleSelectScopeForBudget = useCallback(
    (scopeTitle: string) => {
      setSelectedDevelopScope(scopeTitle);
      navigateToSection('#budget-planner');
    },
    [navigateToSection]
  );

  const handleSelect3DZone = useCallback((zone: SpaceId) => {
    const matched = SERVICES.find((s) => s.mappedZone === zone);
    if (matched) setSelectedDevelopScope(matched.title);
  }, []);

  const handleAddEnquiry = useCallback(
    (newEnquiry: Omit<SchoolEnquiry, 'id' | 'createdAt' | 'status'>) => {
      const created: SchoolEnquiry = {
        ...newEnquiry,
        id: `ENQ-${Math.floor(1050 + Math.random() * 8900)}`,
        createdAt: new Date().toISOString().slice(0, 10),
        status: 'New',
      };
      setEnquiries((prev) => [created, ...prev]);
    },
    []
  );

  const handleUpdateEnquiryStatus = useCallback(
    (id: string, status: SchoolEnquiry['status']) => {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    },
    []
  );

  const handleDeleteEnquiry = useCallback((id: string) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return (
    <div id="top" className="relative min-h-screen overflow-x-hidden bg-white text-[#142B49]">
      <AmbientBackdrop />
      {/* Sticky Top Header */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <button
            onClick={() => navigateToSection('#top')}
            className="group flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142B49] text-[#F28C28] shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-base font-extrabold tracking-tight text-[#142B49]">
                {BRAND.name}
              </span>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#F28C28]">
                {BRAND.slogan}
              </p>
            </div>
          </button>

          {/* Desktop Navigation with Smooth Animated Underlines */}
          <nav className="hidden items-center gap-5 text-xs font-bold text-[#142B49] xl:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => navigateToSection(link.anchor)}
                className="group relative py-1 transition-colors hover:text-[#F28C28] cursor-pointer"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-0.5 scale-x-0 rounded-full bg-[#F28C28] transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateToSection('#budget-planner')}
              className="hidden rounded-xl bg-[#F28C28] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#df7b18] sm:inline-flex cursor-pointer"
            >
              Free Consultation
            </button>

            <button
              onClick={() => {
                setShowAdmin((prev) => !prev);
                setMobileMenuOpen(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all duration-300 cursor-pointer ${
                showAdmin
                  ? 'bg-[#142B49] text-white'
                  : 'border border-[#142B49]/15 bg-[#F5F7FA] text-[#142B49] hover:border-[#F28C28]'
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {showAdmin ? 'Back to Website' : `Admin (${enquiries.length})`}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="rounded-lg border border-slate-200 p-2 text-[#142B49] xl:hidden cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 xl:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => navigateToSection(link.anchor)}
                  className="rounded-lg bg-[#F5F7FA] px-3 py-2.5 text-left text-xs font-bold text-[#142B49]"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => navigateToSection('#budget-planner')}
                className="col-span-2 rounded-lg bg-[#F28C28] px-3 py-2.5 text-center text-xs font-bold text-white sm:hidden"
              >
                Free Consultation
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main View OR Admin Enquiry Dashboard */}
      {showAdmin ? (
        <main className="relative z-10">
          <AdminEnquiryDashboard
            enquiries={enquiries}
            onUpdateStatus={handleUpdateEnquiryStatus}
            onDeleteEnquiry={handleDeleteEnquiry}
          />
        </main>
      ) : (
        <main className="relative z-10">
          <School3DVideoHero
            onExploreServices={() => navigateToSection('#services')}
            onFreeConsultation={() => navigateToSection('#budget-planner')}
            onSelectServiceZone={handleSelect3DZone}
          />

          <SchoolTransformationsCatalog onSelectForPlanner={handleSelectScopeForBudget} />

          <ServicesSection onSelectServiceForBudget={handleSelectScopeForBudget} />

          <CustomBudgetPlanner
            selectedDevelopScope={selectedDevelopScope}
            onChangeDevelopScope={setSelectedDevelopScope}
            onSubmitEnquiry={handleAddEnquiry}
          />

          <BeforeAfterShowcase />

          <ProcessAndSolutions onGoToPlanner={() => navigateToSection('#budget-planner')} />

          <ContactSection />
        </main>
      )}

      {/* Footer */}
      <footer className="no-print relative z-10 border-t border-slate-200 bg-[#F5F7FA]/90 py-8 text-xs text-slate-600 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div>
            <span className="font-display font-extrabold text-[#142B49]">{BRAND.name}</span>
            <span className="mx-2 text-slate-400">•</span>
            <span>{BRAND.visionStatement}</span>
          </div>
          <p className="font-semibold text-[#263B35]">
            Custom Budget Projects • School Infrastructure • End-to-End Solutions
          </p>
        </div>
      </footer>

      <FloatingWhatsAppAndChatbot
        onNavigateToPlanner={(prefill) => {
          if (prefill) setSelectedDevelopScope(prefill);
          navigateToSection('#budget-planner');
        }}
        onNavigateToTransforms={() => navigateToSection('#transformations-catalog')}
      />
    </div>
  );
}

export default App;
