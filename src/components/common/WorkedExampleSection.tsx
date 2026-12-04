import React from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { WorkedExample } from '../../types';

interface WorkedExampleSectionProps {
  example: WorkedExample;
}

export const WorkedExampleSection: React.FC<WorkedExampleSectionProps> = ({ example }) => {
  return (
    <div className="mt-8 bg-[#fff4ec] dark:bg-[#20102f] rounded-xl p-6 sm:p-8 border border-[#efc9b3] dark:border-[#43275c]">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="p-2 rounded-lg bg-[#fff4ec] dark:bg-[#182234] text-[#d9381e] dark:text-[#ff9a7a]">
          <BookOpen className="w-5 h-5" />
        </div>
        <h2 className="text-xl font-bold text-[#2a1020] dark:text-[#fff1ea]">
          Worked Example: {example.title}
        </h2>
      </div>

      <p className="text-sm text-[#6a4558] dark:text-[#d0b4c4] mb-6 bg-white dark:bg-[#150a1f] p-4 rounded-lg border border-[#efc9b3] dark:border-[#43275c]">
        <span className="font-semibold text-[#d9381e] dark:text-[#ff9a7a]">Problem: </span>
        {example.problem}
      </p>

      <div className="space-y-4 mb-6">
        {example.steps.map((step, idx) => (
          <div key={idx} className="flex items-start gap-3 text-sm">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#d9381e] text-white font-medium text-xs shrink-0 mt-0.5">
              {idx + 1}
            </span>
            <div>
              <p className="font-medium text-[#2a1020] dark:text-[#fff1ea]">{step.label}</p>
              <p className="text-[#6a4558] dark:text-[#d0b4c4] font-mono text-xs bg-white dark:bg-[#150a1f] px-3 py-1.5 rounded-md border border-[#efc9b3] dark:border-[#43275c] mt-1 inline-block">
                {step.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 p-4 rounded-lg bg-[#fff4ec] dark:bg-[#150a1f] text-[#d9381e] dark:text-[#ff9a7a] border border-[#ffe6d6] dark:border-[#43275c] text-sm font-semibold">
        <CheckCircle2 className="w-5 h-5 text-[#d9381e] dark:text-[#ff9a7a] shrink-0" />
        <span>Final Answer: {example.result}</span>
      </div>
    </div>
  );
};
