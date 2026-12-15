import React, { useState } from 'react';
import {
  Copy,
  Check,
  MessageCircle,
  Printer,
  Send,
  Sparkles,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import {
  AREA_OPTIONS,
  BRAND,
  BUDGET_OPTIONS,
  InstitutionType,
  SCHOOL_TRANSFORMATIONS,
  SERVICES,
  SchoolEnquiry,
} from '../data/renovationData';

interface CustomBudgetPlannerProps {
  selectedDevelopScope: string;
  onChangeDevelopScope: (scope: string) => void;
  onSubmitEnquiry: (enquiry: Omit<SchoolEnquiry, 'id' | 'createdAt' | 'status'>) => void;
}

const INSTITUTION_TYPES: InstitutionType[] = [
  'Schools Only',
  'Schools & Colleges',
  'Coaching Institutes',
  'Educational Trusts',
];

export const CustomBudgetPlanner: React.FC<CustomBudgetPlannerProps> = ({
  selectedDevelopScope,
  onChangeDevelopScope,
  onSubmitEnquiry,
}) => {
  const [schoolName, setSchoolName] = useState('');
  const [city, setCity] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [institutionType, setInstitutionType] = useState<InstitutionType>('Schools Only');
  const [budgetApproach, setBudgetApproach] = useState<string>(BUDGET_OPTIONS[0]);
  const [customBudgetInput, setCustomBudgetInput] = useState<string>('');
  const [projectArea, setProjectArea] = useState<string>(AREA_OPTIONS[1]);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const finalBudgetLabel = customBudgetInput.trim()
    ? `${customBudgetInput.trim()} (${budgetApproach})`
    : budgetApproach;

  const buildEnquiryText = () =>
    [
      `THE RENOVATIONS — Project Enquiry`,
      `School / Institution: ${schoolName || 'Not specified'} (${institutionType})`,
      `City: ${city || 'Not specified'}`,
      `Contact: ${contactPerson || 'Principal / Management'} | ${phoneOrEmail || 'Pending'}`,
      `What to Develop: ${selectedDevelopScope}`,
      `Available Budget Plan: ${finalBudgetLabel}`,
      `Approximate Area: ${projectArea}`,
      `Additional Requirements: ${additionalNotes || 'None specified'}`,
    ].join('\n');

  const handleCopyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(buildEnquiryText());
    } catch {
      // ignore clipboard errors
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(buildEnquiryText());
    window.open(`https://wa.me/${BRAND.whatsappNumber}?text=${text}`, '_blank', 'noopener');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitEnquiry({
      schoolName: schoolName.trim() || 'Partner Educational Institution',
      city: city.trim() || 'India',
      contactPerson: contactPerson.trim() || 'School Management',
      phoneOrEmail: phoneOrEmail.trim() || 'Requested Callback',
      institutionType,
      developScope: selectedDevelopScope,
      customBudget: finalBudgetLabel,
      projectArea,
      additionalNotes: additionalNotes.trim() || 'Custom budget consultation requested.',
    });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  const scopeOptions = Array.from(
    new Set([
      ...SERVICES.map((s) => s.title),
      ...SCHOOL_TRANSFORMATIONS.map((t) => t.title),
      'Complete Campus Renovation',
    ])
  );

  return (
    <section id="budget-planner" className="bg-white/55 py-16 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F28C28]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            <Sparkles className="h-3.5 w-3.5" />
            Our Centerpiece • Custom Budget Planner
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#142B49] sm:text-4xl">
            Plan Your Dream School
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Tell us what you want to build and share your school’s own budget capacity. We have zero
            fixed price tags—our architects craft the best plan around your resources.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-[#142B49]/12 bg-[#F5F7FA] p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-8 lg:col-span-7"
          >
            {/* Institution Type */}
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#142B49]">
                Institution Category
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {INSTITUTION_TYPES.map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => setInstitutionType(type)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition-all duration-200 cursor-pointer ${
                      institutionType === type
                        ? 'border-[#142B49] bg-[#142B49] text-white shadow'
                        : 'border-slate-200 bg-white text-[#142B49] hover:-translate-y-0.5 hover:border-[#F28C28]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Scope & Area */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#142B49]">
                  What do you want to develop?
                </label>
                <select
                  value={selectedDevelopScope}
                  onChange={(e) => onChangeDevelopScope(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base font-semibold text-[#142B49] outline-none transition focus:border-[#F28C28] sm:text-sm"
                >
                  {scopeOptions.map((title) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#142B49]">
                  Approximate project area
                </label>
                <select
                  value={projectArea}
                  onChange={(e) => setProjectArea(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base font-semibold text-[#142B49] outline-none transition focus:border-[#F28C28] sm:text-sm"
                >
                  {AREA_OPTIONS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Flexible Custom Budget Input */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#142B49]">
                  Budget Planning Style
                </label>
                <select
                  value={budgetApproach}
                  onChange={(e) => setBudgetApproach(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base font-semibold text-[#142B49] outline-none transition focus:border-[#F28C28] sm:text-sm"
                >
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#142B49]">
                  Your Custom Budget Note (Optional)
                </label>
                <input
                  value={customBudgetInput}
                  onChange={(e) => setCustomBudgetInput(e.target.value)}
                  placeholder="Share your target budget or trust allocation"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base outline-none transition focus:border-[#F28C28] sm:text-sm"
                />
              </div>
            </div>

            {/* School Details */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#142B49]">
                  School / Institution Name *
                </label>
                <input
                  required
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="e.g., Sunrise Public School"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base outline-none transition focus:border-[#F28C28] sm:text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#142B49]">
                  City / State *
                </label>
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Jaipur, Rajasthan"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base outline-none transition focus:border-[#F28C28] sm:text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#142B49]">
                  Principal / Trustee Name
                </label>
                <input
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder="e.g., Dr. R.K. Sharma"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base outline-none transition focus:border-[#F28C28] sm:text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#142B49]">
                  Phone / WhatsApp / Email *
                </label>
                <input
                  required
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  placeholder="+91 98... or email@school.edu"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base outline-none transition focus:border-[#F28C28] sm:text-sm"
                />
              </div>
            </div>

            {/* Additional Requirements */}
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#142B49]">
                Additional requirements (classrooms, painting, robotics lab, computer lab, etc.)
              </label>
              <textarea
                rows={3}
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="e.g., Need 6 classrooms repainted & furnished, 1 robotics lab, and 1 computer lab during summer holidays..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base outline-none transition focus:border-[#F28C28] sm:text-sm"
              />
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] px-5 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#df7b18] hover:shadow-lg cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Submit Project Enquiry
              </button>

              <button
                type="button"
                onClick={handleCopyEnquiry}
                className="inline-flex items-center gap-2 rounded-xl bg-[#142B49] px-4 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1d3b62] cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-[#F28C28]" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Enquiry Copied!' : 'Copy Project Enquiry'}
              </button>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-2 rounded-xl bg-[#263B35] px-4 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#314b44] cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </button>
            </div>

            {submitted && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Enquiry saved! Review and manage it inside the Admin Enquiry Dashboard in the top bar.
              </div>
            )}
          </form>

          {/* Live Custom Blueprint Card (Zero Fixed Price Tags) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#142B49] p-6 text-white shadow-xl transition-transform duration-300 hover:-translate-y-1 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#F28C28]">
                    Tailored Architectural Brief
                  </p>
                  <h3 className="mt-1 text-xl font-bold">Your Custom Campus Plan</h3>
                </div>
                <Building2 className="h-7 w-7 text-[#F28C28]" />
              </div>

              <div className="mt-5 space-y-3 rounded-2xl bg-white/5 p-4 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-300">Selected Development</span>
                  <span className="text-right font-bold text-white">{selectedDevelopScope}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-300">Budget Approach</span>
                  <span className="text-right font-extrabold text-[#F28C28]">
                    {finalBudgetLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-300">Campus Area</span>
                  <span className="font-bold text-white">{projectArea}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-300">Institution</span>
                  <span className="font-bold text-white">{institutionType}</span>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Included With Every Custom Plan:
                </p>
                <ul className="mt-3 space-y-2.5 text-xs text-slate-100">
                  {[
                    'On-site measurement & structural audit',
                    '2D space layout + 3D visual walkthrough',
                    'Value-engineered materials tailored to your budget',
                    'Holiday-synced phasing so classes never stop',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#263B35]/65 p-4 text-xs text-slate-200">
                <p className="font-bold text-white">No Fixed Packages. 100% Custom.</p>
                <p className="mt-1 text-slate-300">
                  Every school has unique priorities—our engineers shape the quotation strictly
                  around your budget discussion.
                </p>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="no-print mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white px-4 py-3 text-xs font-bold text-[#142B49] transition-all duration-300 hover:bg-[#F28C28] hover:text-white cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                Download / Print Project Brief
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
