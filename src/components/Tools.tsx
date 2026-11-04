import React from 'react';
import { Sparkles, PenTool, MessageSquare, Bot, Cpu, Check } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface ToolsProps {
  tools: PortfolioData['tools'];
}

export const Tools: React.FC<ToolsProps> = ({ tools }) => {
  const getToolIcon = (name: string) => {
    switch (name) {
      case 'Canva':
        return <PenTool className="w-5 h-5 text-[#873DFF]" />;
      case 'ChatGPT':
        return <MessageSquare className="w-5 h-5 text-[#176BFF]" />;
      case 'Google Gemini':
        return <Sparkles className="w-5 h-5 text-[#176BFF]" />;
      case 'Claude':
        return <Bot className="w-5 h-5 text-[#873DFF]" />;
      default:
        return <Cpu className="w-5 h-5 text-white" />;
    }
  };

  return (
    <section id="tools" className="py-24 relative border-t border-white/[0.06] bg-[#090B12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9AA4B5] mb-2">
            <span className="text-[#176BFF]">05</span>
            <span aria-hidden="true">/</span>
            <span>Tools & Workflow Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#F4F5FA] tracking-tight">
            Creative & Intelligent Stack
          </h2>
          <p className="mt-2 text-base text-[#9AA4B5] max-w-2xl">
            The core software applications, reasoning engines, and multimodal AI platforms powering my creative and design workflows.
          </p>
        </div>

        {/* Tools 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="glass-panel p-6 rounded-2xl border border-white/10 glass-card-hover flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-xl bg-[#101522] border border-white/10">
                    {getToolIcon(tool.name)}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#9AA4B5] bg-white/5 px-2 py-0.5 rounded border border-white/10">
                    {tool.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-display text-[#F4F5FA]">
                  {tool.name}
                </h3>
                <span className="text-xs font-mono text-[#176BFF] block mt-0.5 mb-3">
                  {tool.category}
                </span>

                <p className="text-xs text-[#9AA4B5] leading-relaxed mb-6">
                  {tool.description}
                </p>
              </div>

              {/* Use Cases */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <span className="text-[11px] font-mono text-[#9AA4B5] uppercase tracking-wider block">
                  Core Applications:
                </span>
                <div className="space-y-1.5">
                  {tool.useCases.map((useCase) => (
                    <div key={useCase} className="flex items-center gap-2 text-xs text-[#F4F5FA]/90">
                      <Check className="w-3 h-3 text-[#176BFF] shrink-0" />
                      <span className="truncate">{useCase}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
