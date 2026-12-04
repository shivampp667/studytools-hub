import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Briefcase, FileText, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const CareerTools: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Career Tools & Resume Builder | StudyTools Hub"
        description="Free online career tools for students and professionals. Build clean, ATS-ready resumes with instant browser print PDF export."
        canonicalPath="/career-tools"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ label: 'Career Tools' }]} />

        <div className="mb-10 text-center max-w-2xl mx-auto">
          <div className="p-3 rounded-xl bg-[#fff4ec] dark:bg-[#182234] text-[#d9381e] dark:text-[#ff9a7a] w-fit mx-auto mb-4 border border-[#ffe6d6] dark:border-[#43275c]">
            <Briefcase className="w-7 h-7" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2a1020] dark:text-[#fff1ea] tracking-tight mb-3">
            Career Tools & Resume Builder
          </h1>
          <p className="text-base text-[#6a4558] dark:text-[#d0b4c4] leading-relaxed">
            Prepare for internship applications, job interviews, and professional career steps with client-side career utilities.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Link to="/calculators/placement-planner" className="block mb-6 text-orange-500 font-semibold">Check placement eligibility →</Link>
          <div className="bg-[#fff4ec] dark:bg-[#20102f] rounded-2xl p-8 border border-[#efc9b3] dark:border-[#43275c] flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-xl bg-white dark:bg-[#182234] text-[#d9381e] dark:text-[#ff9a7a] border border-[#efc9b3] dark:border-[#43275c] shadow-xs">
                <FileText className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#2a1020] dark:text-[#fff1ea] mb-1">
                  Interactive Resume Builder
                </h2>
                <p className="text-sm text-[#6a4558] dark:text-[#d0b4c4] leading-relaxed mb-3">
                  Build elegant, professional resumes with live side-by-side previews. Export directly to PDF using native browser print. 100% private.
                </p>
                <div className="flex items-center gap-2 text-xs font-medium text-[#d9381e] dark:text-[#ff9a7a]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>No server uploads. Data stays locally on your computer.</span>
                </div>
              </div>
            </div>

            <Link to="/resume-builder" className="shrink-0">
              <Button size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                Build My Resume
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
