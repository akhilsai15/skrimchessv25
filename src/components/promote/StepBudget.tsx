import React, { useState } from 'react';
import { AdDraft, USER_CONTENT } from '../../lib/mock/monetizationMockData';

const BUDGET_CHIPS = [100, 250, 500, 1000];
const DURATION_CHIPS = [3, 7, 14, 30];

interface StepBudgetProps {
  draft: AdDraft;
  onChange: (patch: Partial<AdDraft>) => void;
}

function addDays(days: number) {
  const start = new Date();
  const end = new Date();
  end.setDate(end.getDate() + days);
  const fmt = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  return { start: fmt(start), end: fmt(end) };
}

export function StepBudget({ draft, onChange }: StepBudgetProps) {
  const [customBudget, setCustomBudget] = useState('');
  const [customDuration, setCustomDuration] = useState('');
  const [showCustomBudget, setShowCustomBudget] = useState(false);
  const [showCustomDuration, setShowCustomDuration] = useState(false);

  const selectedContent = USER_CONTENT.find((c) => c.id === draft.creativeId);

  const dailyBudget = draft.dailyBudget || 0;
  const duration = draft.duration || 0;
  const total = dailyBudget * duration;
  const dates = duration > 0 ? addDays(duration) : null;

  const estViewsMin = Math.round(total * 12);
  const estViewsMax = Math.round(total * 22);

  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-lg font-bold text-white">Set your budget</h2>

      {/* Daily budget */}
      <div>
        <label className="text-[11px] font-bold text-gray-400 uppercase mb-2 block">Daily budget</label>
        <div className="flex gap-2 flex-wrap">
          {BUDGET_CHIPS.map((b) => (
            <button
              key={b}
              onClick={() => { onChange({ dailyBudget: b }); setShowCustomBudget(false); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold ${draft.dailyBudget === b && !showCustomBudget ? 'bg-neon-purple text-white' : 'bg-skrim-surface text-gray-400'}`}
            >
              ₹{b}
            </button>
          ))}
          <button
            onClick={() => setShowCustomBudget(true)}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${showCustomBudget ? 'bg-neon-purple text-white' : 'bg-skrim-surface text-gray-400'}`}
          >
            Custom
          </button>
        </div>
        {showCustomBudget && (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-gray-400 text-sm">₹</span>
            <input
              type="number"
              min={50}
              value={customBudget}
              onChange={(e) => {
                setCustomBudget(e.target.value);
                const n = Number(e.target.value);
                if (n >= 50) onChange({ dailyBudget: n });
              }}
              placeholder="Min ₹50/day"
              className="flex-1 bg-skrim-surface border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none"
            />
          </div>
        )}
      </div>

      {/* Duration */}
      <div>
        <label className="text-[11px] font-bold text-gray-400 uppercase mb-2 block">Duration</label>
        <div className="flex gap-2 flex-wrap">
          {DURATION_CHIPS.map((d) => (
            <button
              key={d}
              onClick={() => { onChange({ duration: d }); setShowCustomDuration(false); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold ${draft.duration === d && !showCustomDuration ? 'bg-neon-purple text-white' : 'bg-skrim-surface text-gray-400'}`}
            >
              {d}d
            </button>
          ))}
          <button
            onClick={() => setShowCustomDuration(true)}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${showCustomDuration ? 'bg-neon-purple text-white' : 'bg-skrim-surface text-gray-400'}`}
          >
            Custom
          </button>
        </div>
        {showCustomDuration && (
          <input
            type="number"
            min={1}
            value={customDuration}
            onChange={(e) => {
              setCustomDuration(e.target.value);
              const n = Number(e.target.value);
              if (n >= 1) onChange({ duration: n });
            }}
            placeholder="Number of days"
            className="mt-2 w-full bg-skrim-surface border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none"
          />
        )}
        {dates && (
          <p className="text-[11px] text-gray-500 mt-2">Runs: {dates.start} → {dates.end}</p>
        )}
      </div>

      {/* Cost breakdown */}
      {dailyBudget > 0 && duration > 0 && (
        <div className="bg-skrim-surface rounded-2xl border border-white/5 p-4">
          <h3 className="text-xs font-bold uppercase text-gray-400 mb-3">Cost Breakdown</h3>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">₹{dailyBudget} × {duration} days</span>
            <span className="font-bold text-white">₹{total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t border-white/10">
            <span className="text-gray-400">Estimated views</span>
            <span className="font-bold text-neon-blue">{estViewsMin.toLocaleString()} – {estViewsMax.toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* Ad summary */}
      <div className="bg-skrim-surface rounded-2xl border border-white/5 p-4">
        <h3 className="text-xs font-bold uppercase text-gray-400 mb-3">Ad Summary</h3>
        <div className="flex flex-col gap-2 text-[12px]">
          <Row label="Format" value={draft.format ? draft.format.charAt(0).toUpperCase() + draft.format.slice(1) : '—'} />
          <Row label="Creative" value={selectedContent?.title || '—'} />
          <Row label="Targeting" value={`${draft.targeting.country}${draft.targeting.state ? `, ${draft.targeting.state}` : ''} · ${draft.targeting.ageMin}-${draft.targeting.ageMax} · ${draft.targeting.gender}`} />
          <Row label="Audience" value={draft.targeting.interests.length > 0 ? draft.targeting.interests.join(', ') : 'All interests'} />
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-gray-500 shrink-0">{label}</span>
      <span className="text-white text-right">{value}</span>
    </div>
  );
}
