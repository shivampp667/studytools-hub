import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQItem } from '../../types';

interface FAQSectionProps {
  faqs: FAQItem[];
}

export const FAQSection: React.FC<FAQSectionProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="mt-12 bg-white dark:bg-[#20102f] rounded-xl p-6 sm:p-8 border border-[#efc9b3] dark:border-[#43275c] shadow-xs">
      <div className="flex items-center gap-2.5 mb-6">
        <div className="p-2 rounded-lg bg-[#fff4ec] dark:bg-[#182234] text-[#d9381e] dark:text-[#ff9a7a]">
          <HelpCircle className="w-5 h-5" />
        </div>
        <h2 className="text-xl font-bold text-[#2a1020] dark:text-[#fff1ea]">
          Frequently Asked Questions (FAQs)
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="border border-[#efc9b3] dark:border-[#43275c] rounded-lg overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full px-5 py-4 text-left flex items-center justify-between font-semibold text-sm text-[#2a1020] dark:text-[#fff1ea] hover:text-[#d9381e] dark:hover:text-[#ff9a7a] transition-colors"
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ml-2 ${
                    isOpen ? 'rotate-180 text-[#d9381e] dark:text-[#ff9a7a]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 text-sm text-[#6a4558] dark:text-[#d0b4c4] leading-relaxed border-t border-[#efc9b3] dark:border-[#43275c] pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
