
import React from 'react';
import { PIPELINE_PHASES, CORE_PRINCIPLES, ArrowRightIcon } from '../constants';
import { PipelinePhase, CorePrinciple } from '../types';
import PipelineCard from './PipelineCard';

const PhaseColumn: React.FC<{ phase: PipelinePhase }> = ({ phase }) => (
  <div className="flex flex-col gap-4 w-full md:w-64 flex-shrink-0">
    <h2 className="text-lg font-bold text-center text-cyan-400 uppercase tracking-wider">
      {phase.title}
    </h2>
    <div className="flex flex-col gap-4">
      {phase.steps.map(step => (
        <PipelineCard key={step.id} data={step} />
      ))}
    </div>
  </div>
);

const PrinciplesGrid: React.FC = () => (
  <div className="mt-12 md:mt-20">
    <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
      Core Principles & Services
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
      {CORE_PRINCIPLES.map(principle => (
        <PipelineCard key={principle.id} data={principle} />
      ))}
    </div>
  </div>
);

const SystemVisualizer: React.FC = () => {
  return (
    <div className="p-4 sm:p-6 md:p-10">
      <div className="flex flex-col md:flex-row items-stretch justify-center gap-6 md:gap-4 overflow-x-auto pb-4">
        {PIPELINE_PHASES.map((phase, index) => (
          <React.Fragment key={phase.title}>
            <PhaseColumn phase={phase} />
            {index < PIPELINE_PHASES.length - 1 && (
              <div className="self-center mt-8 hidden md:flex">
                <ArrowRightIcon />
              </div>
            )}
            {index < PIPELINE_PHASES.length - 1 && (
                <div className="self-center my-4 md:hidden transform rotate-90">
                    <ArrowRightIcon />
                </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <PrinciplesGrid />
    </div>
  );
};

export default SystemVisualizer;
