
export interface PipelineStep {
  id: string;
  title: string;
  service: string;
  description: string;
  details: string[];
  iconKey: string;
}

export interface PipelinePhase {
  title: string;
  steps: PipelineStep[];
}

export interface CorePrinciple {
  id: string;
  title: string;
  description: string;
  details: string[];
  iconKey: string;
}
