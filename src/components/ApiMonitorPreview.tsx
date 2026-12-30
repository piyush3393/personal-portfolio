import { Activity, Bell, Database, Sparkles } from 'lucide-react';
import { useState } from 'react';

type EndpointKey = 'auth' | 'billing' | 'search';

interface EndpointModel {
  id: EndpointKey;
  path: string;
  label: string;
  p50: string;
  p95: string;
  series: number[];
  note: string;
}

const ENDPOINTS: EndpointModel[] = [
  {
    id: 'auth',
    path: '/api/v1/auth',
    label: 'Auth API',
    p50: '42 ms',
    p95: '118 ms',
    series: [36, 40, 38, 44, 52, 88, 118, 62, 46, 42, 40, 39],
    note: 'Spike correlated with token rotation batch; synthetic retries queued.',
  },
  {
    id: 'billing',
    path: '/api/v1/billing',
    label: 'Billing API',
    p50: '68 ms',
    p95: '146 ms',
    series: [64, 70, 66, 72, 74, 68, 76, 146, 112, 78, 69, 65],
    note: 'Webhook timeout burst flagged by rolling latency threshold rule.',
  },
  {
    id: 'search',
    path: '/api/v1/search',
    label: 'Search API',
    p50: '54 ms',
    p95: '96 ms',
    series: [52, 50, 56, 60, 54, 58, 62, 74, 96, 64, 55, 51],
    note: 'Stable distribution across synthetic probe window.',
  },
];

function buildSvgPath(points: number[], width: number, height: number): string {
  const max = 160;
  const min = 20;
  const stepX = width / (points.length - 1);
  return points
    .map((val, idx) => {
      const x = idx * stepX;
      const ratio = (val - min) / (max - min);
      const y = height - ratio * (height - 16) - 8;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

function buildAreaPath(points: number[], width: number, height: number): string {
  const line = buildSvgPath(points, width, height);
  return `${line} L ${width} ${height} L 0 ${height} Z`;
}

export function ApiMonitorPreview() {
  const [selectedId, setSelectedId] = useState<EndpointKey>('auth');
  const active = ENDPOINTS.find((item) => item.id === selectedId) ?? ENDPOINTS[0];

  const svgWidth = 520;
  const svgHeight = 148;
  const linePath = buildSvgPath(active.series, svgWidth, svgHeight);
  const areaPath = buildAreaPath(active.series, svgWidth, svgHeight);

  return (
    <div className="aspect-video w-full bg-[#0b0e14] text-[#e1e2eb] border-b border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-6 flex flex-col justify-between gap-4 overflow-hidden select-none">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#272a31] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#d8c3ad]">
          <Activity className="w-3.5 h-3.5 text-[#f59e0b]" aria-hidden="true" />
          <span>Conceptual Interface · Proposed Architecture</span>
        </div>

        <div
          className="flex items-center gap-1 bg-[#191c22] p-1 rounded-md border border-[#272a31]"
          role="tablist"
          aria-label="Preview endpoint sample"
        >
          {ENDPOINTS.map((endpoint) => {
            const isSelected = endpoint.id === active.id;
            return (
              <button
                key={endpoint.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(endpoint.id)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#272a31] text-[#ffc174]'
                    : 'text-[#a08e7a] hover:text-[#e1e2eb]'
                }`}
              >
                {endpoint.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Preview Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
        {/* Left: Illustrative Latency Curve */}
        <div className="sm:col-span-8 bg-[#191c22] border border-[#272a31] rounded-lg p-3.5 flex flex-col justify-between gap-2 min-h-0">
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-mono text-xs text-[#e1e2eb] truncate">
              {active.path}
            </span>
            <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums shrink-0">
              <span className="text-[#a08e7a]">
                p50 <strong className="text-[#e1e2eb] font-medium">{active.p50}</strong>
              </span>
              <span className="text-[#a08e7a]">
                p95 <strong className="text-[#ffc174] font-medium">{active.p95}</strong>
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-0 flex items-center">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-full max-h-36 overflow-visible"
              role="img"
              aria-label={`Illustrative latency curve for ${active.path}`}
            >
              <defs>
                <linearGradient id="amberCurveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              {[28, 68, 108].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2={svgWidth}
                  y2={y}
                  stroke="#272a31"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
              ))}
              <path d={areaPath} fill="url(#amberCurveFill)" />
              <path
                d={linePath}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Right: Pipeline Nodes */}
        <div className="hidden sm:flex sm:col-span-4 flex-col justify-between gap-2.5">
          <div className="flex-1 bg-[#191c22] border border-[#272a31] rounded-lg p-3 flex items-start gap-2.5">
            <Database className="w-4 h-4 text-[#8fd5ff] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-medium text-[#e1e2eb]">
                PostgreSQL Store
              </div>
              <div className="text-[11px] text-[#a08e7a] leading-snug mt-0.5">
                Time-series probe logs &amp; SLA baselines
              </div>
            </div>
          </div>

          <div className="flex-1 bg-[#191c22] border border-[#272a31] rounded-lg p-3 flex items-start gap-2.5">
            <Bell className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-medium text-[#e1e2eb]">
                Alert Routing
              </div>
              <div className="text-[11px] text-[#a08e7a] leading-snug mt-0.5">
                Threshold detection &amp; escalation rules
              </div>
            </div>
          </div>

          <div className="flex-1 bg-[#191c22] border border-[#272a31] rounded-lg p-3 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#ffc174] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-medium text-[#e1e2eb]">
                LLM Triage Note
              </div>
              <div className="text-[11px] text-[#a08e7a] leading-snug mt-0.5 line-clamp-2">
                {active.note}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle caption row */}
      <div className="flex items-center justify-between font-mono text-[10px] text-[#a08e7a] pt-1">
        <span>Sample data shown for architectural illustration</span>
        <span>Python · Django REST · PostgreSQL</span>
      </div>
    </div>
  );
}
