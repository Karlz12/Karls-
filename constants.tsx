
import React from 'react';
import type { PipelinePhase, CorePrinciple } from './types';

export const ServiceIcons: { [key: string]: JSX.Element } = {
  TrendSource: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>
  ),
  CloudRun: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c.065.21.1.433.1.664 0 .414-.158.79-.437 1.066l-.293.293m-1.293.293l.293-.293m0 0l.293.293m0 0l-1.293-.293m1.293.293L10 5.093m0 0l-1.293-.293m1.293.293l.293.293m0 0l1.06-1.06m-2.12 2.12l-1.06-1.06m1.06 1.06l1.293-.293m0 0l.293.293m-3.353.293l-1.293-.293m1.293.293l.293.293m0 0l1.06-1.06m-2.12 2.12L9 4.817m0 0l-1.06 1.06m2.12-2.12l.293.293m-1.293.293l1.293.293m0 0l.293.293m0 0l.293-.293m0 0l1.293.293m0 0l-1.06 1.06m-2.12-2.12l1.06-1.06m-1.06 1.06l-.293-.293m-1.293.293l1.293.293m7.353 1.06l-1.293.293m0 0l-1.06-1.06m2.12 2.12l1.06 1.06m-1.06-1.06l.293.293m1.293-.293l-1.293-.293m0 0l-.293.293m0 0l-.293-.293m1.293-.293l1.06 1.06m-1.06-1.06l1.293.293m-3.353.293l1.293.293m0 0l.293.293m1.293-.293l-1.293.293m1.293.293L14 8.183m0 0l1.06-1.06m-2.12 2.12l.293.293m-1.293.293l1.293.293M12 21a9 9 0 100-18 9 9 0 000 18zm0 0v-9" /></svg>
  ),
  PubSub: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>
  ),
  VertexAI: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V8.25a2.25 2.25 0 00-2.25-2.25H8.25a2.25 2.25 0 00-2.25 2.25v9a2.25 2.25 0 002.25 2.25zm0-12.875h10.5a.375.375 0 01.375.375v9.75a.375.375 0 01-.375.375H8.25a.375.375 0 01-.375-.375v-9.75a.375.375 0 01.375-.375z" /></svg>
  ),
  Storage: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" /></svg>
  ),
  MediaBuilder: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.572L16.5 21.75l-.398-1.178a3.375 3.375 0 00-2.456-2.456L12.75 18l1.178-.398a3.375 3.375 0 002.456-2.456L16.5 14.25l.398 1.178a3.375 3.375 0 002.456 2.456L20.25 18l-1.178.398a3.375 3.375 0 00-2.456 2.456z" /></svg>
  ),
  Youtube: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
  ),
  Security: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" /></svg>
  ),
  Monitoring: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" /></svg>
  ),
  Idempotency: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 7.5A2.25 2.25 0 017.5 5.25h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-9a2.25 2.25 0 01-2.25-2.25v-9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
  ),
  IaaC: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>
  )
};

export const ArrowRightIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-gray-600">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
  </svg>
);

export const PIPELINE_PHASES: PipelinePhase[] = [
  {
    title: '1. Trend Ingestion',
    steps: [
      {
        id: 'trend-sources',
        title: 'Trend Sources',
        service: 'External APIs',
        description: 'Monitors various sources for trending topics.',
        details: ['Google Trends API', 'News APIs', 'Reddit & Twitter/X Streams', 'Custom RSS Feeds'],
        iconKey: 'TrendSource',
      },
      {
        id: 'trend-event-pub',
        title: 'Publish Trend Event',
        service: 'Pub/Sub',
        description: 'New trends are published as events for processing.',
        details: ['Normalized `TrendEvent` format.', 'Central event bus for decoupling services.', 'High-throughput and low-latency.'],
        iconKey: 'PubSub',
      },
    ]
  },
  {
    title: '2. Orchestration',
    steps: [
       {
        id: 'orchestrator',
        title: 'Orchestrator',
        service: 'Cloud Run',
        description: 'Subscribes to trends and decides whether to act.',
        details: ['Applies filters: min score, content safety.', 'Deduplicates events within a time window.', 'If accepted, publishes `PipelineStart` event.'],
        iconKey: 'CloudRun',
      },
    ]
  },
  {
    title: '3. Content Generation',
    steps: [
      {
        id: 'script-generator',
        title: 'Script & Asset Gen',
        service: 'Vertex AI (Gemini)',
        description: 'Generates all text and creative content for the video.',
        details: ['Produces long-form (3-8 min) script.', 'Produces short-form (30-60s) script.', 'Suggests visuals and thumbnail concepts.', 'Stores assets in Google Cloud Storage.'],
        iconKey: 'VertexAI',
      },
    ]
  },
  {
    title: '4. Media Assembly',
    steps: [
      {
        id: 'media-builder',
        title: 'Media Builder',
        service: 'Cloud Run (FFmpeg)',
        description: 'Assembles all assets into final video files.',
        details: ['Generates narration via Vertex TTS.', 'Retrieves stock footage/images.', 'Edits video, syncing audio and visuals.', 'Adds branding and exports MP4s to GCS.'],
        iconKey: 'MediaBuilder',
      },
      {
        id: 'metadata-generator',
        title: 'Metadata Generator',
        service: 'Vertex AI (Gemini)',
        description: 'Creates optimized titles, descriptions, and tags.',
        details: ['Generates 3 title options.', 'Composes SEO-friendly descriptions.', 'Renders thumbnail images based on concepts.'],
        iconKey: 'VertexAI',
      },
    ]
  },
   {
    title: '5. Secure Upload',
    steps: [
      {
        id: 'uploader',
        title: 'Account-Locked Uploader',
        service: 'Cloud Run',
        description: 'Securely uploads finished video to YOUR channel only.',
        details: ['Retrieves OAuth tokens from Secret Manager.', 'Validates channel ID against `ALLOWED_CHANNEL_ID`.', 'Aborts and alerts on channel mismatch.', 'Uploads video via YouTube Data API.'],
        iconKey: 'Youtube',
      },
    ]
  }
];

export const CORE_PRINCIPLES: CorePrinciple[] = [
  {
    id: 'security',
    title: 'Account-Bound Security',
    description: 'Ensures uploads are restricted to a single, pre-authorized YouTube channel.',
    details: ['OAuth 2.0 refresh token stored in Secret Manager.', 'Uploader validates `mine=true` channel ID against an allowlist.', 'IAM & Network restrictions limit service access.'],
    iconKey: 'Security',
  },
  {
    id: 'observability',
    title: 'Monitoring & Ops',
    description: 'Provides deep insight into pipeline health and performance.',
    details: ['Cloud Logging for structured logs.', 'Cloud Monitoring for dashboards & alerts.', 'Error Reporting for automated issue tracking.', 'SLOs for pipeline reliability.'],
    iconKey: 'Monitoring',
  },
  {
    id: 'idempotency',
    title: 'Idempotency & Deduplication',
    description: 'Prevents duplicate content creation from the same trend event.',
    details: ['Deterministic `TrendEvent.id` (e.g., hash of title + time).', 'Firestore with TTL used as a short-term cache of processed events.', 'Ensures each step is retry-safe.'],
    iconKey: 'Idempotency',
  },
   {
    id: 'iaac',
    title: 'Infrastructure as Code',
    description: 'Manages cloud infrastructure through code for consistency and reliability.',
    details: ['Cloud Build for CI/CD pipelines.', 'Terraform for defining and deploying all cloud resources.', 'Enables repeatable deployments and disaster recovery.'],
    iconKey: 'IaaC',
  },
];
