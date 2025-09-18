
import React, { useState } from 'react';
import type { PipelineStep, CorePrinciple } from '../types';
import { ServiceIcons } from '../constants';

interface PipelineCardProps {
  data: PipelineStep | CorePrinciple;
}

const PipelineCard: React.FC<PipelineCardProps> = ({ data }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isPipelineStep = 'service' in data;

  return (
    <div
      className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 transition-all duration-300 ease-in-out transform hover:scale-105 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/20 backdrop-blur-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start gap-3 mb-2">
        <div className="w-8 h-8 text-cyan-400 flex-shrink-0 mt-1">{ServiceIcons[data.iconKey]}</div>
        <div>
          <h3 className="font-bold text-md text-white">{data.title}</h3>
          {isPipelineStep && (
             <p className="text-xs text-gray-400">
                <span className="font-semibold text-gray-300">Service:</span> {(data as PipelineStep).service}
            </p>
          )}
        </div>
      </div>
     
      <p className="text-sm text-gray-400 ml-11">{data.description}</p>
      
      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isHovered ? 'max-h-96 mt-3' : 'max-h-0'}`}>
        <ul className="list-disc list-inside space-y-1.5 text-xs text-gray-300 pl-1 border-t border-gray-700/50 pt-3">
          {data.details.map((detail, index) => <li key={index}>{detail}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default PipelineCard;
