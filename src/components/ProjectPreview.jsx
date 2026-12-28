import React from 'react';
import {
  ShieldCheck,
  WifiOff,
  CheckCircle2,
  ArrowRight,
  Users,
  Clock,
  TrendingUp,
  Leaf,
  Lock,
} from 'lucide-react';

/**
 * Editorial system previews strictly derived from each repository's real code & modules.
 * - Salary Tracker uses the actual `design.png` mockup from the repository (converted to WebP).
 * - ShiftHorizon AMS & FarmApp render lightweight, real-module UI previews clearly labeled
 *   so no fake screenshots are invented.
 */

export function ProjectPreview({ project, expanded = false }) {
  if (project.previewType === 'image') {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#0D0D0D]">
        <img
          src={expanded && project.fullImage ? project.fullImage : project.image}
          alt={`${project.title} — UI mockup from repository`}
          loading="lazy"
          decoding="async"
          className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
            expanded ? 'object-contain' : 'object-cover object-top'
          }`}
        />
        <span className="absolute bottom-3 left-3 bg-[#090909]/85 border border-[#2A2A2A] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D9D5CE]">
          {project.previewLabel}
        </span>
      </div>
    );
  }

  if (project.previewType === 'shifthorizon-ui') {
    return (
      <div className="relative w-full h-full bg-[#0C0C0C] editorial-grid-bg p-5 sm:p-8 flex flex-col justify-between transition-transform duration-700 ease-out group-hover:scale-[1.015]">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-[#222222] pb-3.5 mb-5">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#FF493D]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4F1EB]">
              ShiftHorizon AMS
            </span>
            <span className="hidden sm:inline font-mono text-[10px] text-[#777777]">
              /api/v1/attendance · /sync
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 border border-[#2E2E2E] bg-[#141414] px-2 py-0.5 font-mono text-[10px] text-[#F4F1EB]">
              <WifiOff className="w-3 h-3 text-[#FF493D]" aria-hidden="true" />
              OFFLINE QUEUE
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 border border-[#2E2E2E] bg-[#141414] px-2 py-0.5 font-mono text-[10px] text-[#999999]">
              <Lock className="w-3 h-3" aria-hidden="true" />
              JWT + RBAC
            </span>
          </div>
        </div>

        {/* Middle architectural modules matching repo pages & backend */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-auto">
          {/* Status grid */}
          <div className="md:col-span-7 border border-[#242424] bg-[#101010] p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#999999]">
                Attendance Engine · Statuses
              </span>
              <span className="font-mono text-[10px] text-[#FF493D]">UNIQUE(emp_id, date)</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
              {[
                { label: 'PRESENT', active: true },
                { label: 'HALF_DAY', active: false },
                { label: 'LEAVE', active: false },
                { label: 'WFH', active: false },
              ].map((s) => (
                <div
                  key={s.label}
                  className={`px-2.5 py-2 border font-mono text-[10px] tracking-[0.12em] text-center ${
                    s.active
                      ? 'border-[#FF493D] bg-[#FF493D]/15 text-[#F4F1EB]'
                      : 'border-[#262626] bg-[#0B0B0B] text-[#8E8E8E]'
                  }`}
                >
                  {s.label}
                </div>
              ))}
            </div>
            <div className="space-y-2.5">
              {[
                { icon: Users, text: 'Workforce Directory & EMP-0001 Codes' },
                { icon: Clock, text: 'Auto Hours, Overtime & Late Minutes' },
                { icon: ShieldCheck, text: 'Append-Only Audit Log + Argon2id' },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 text-xs text-[#C7C3BC] border-t border-[#1D1D1D] pt-2.5 first:border-t-0 first:pt-0"
                >
                  <Icon className="w-3.5 h-3.5 text-[#FF493D] shrink-0" aria-hidden="true" />
                  <span className="truncate">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sync pipeline column */}
          <div className="md:col-span-5 border border-[#242424] bg-[#101010] p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#999999] block mb-3">
                Offline-First Sync Flow
              </span>
              <div className="space-y-2.5 font-mono text-[11px]">
                <div className="border border-[#262626] bg-[#0A0A0A] px-3 py-2 flex items-center justify-between">
                  <span className="text-[#E4E0D8]">IndexedDB</span>
                  <span className="text-[#FF493D]">sync_queue</span>
                </div>
                <div className="flex justify-center text-[#555555]">↓</div>
                <div className="border border-[#262626] bg-[#0A0A0A] px-3 py-2 flex items-center justify-between">
                  <span className="text-[#E4E0D8]">FastAPI v1</span>
                  <span className="text-[#999999]">Conflict Check</span>
                </div>
                <div className="flex justify-center text-[#555555]">↓</div>
                <div className="border border-[#FF493D]/40 bg-[#FF493D]/10 px-3 py-2 flex items-center justify-between">
                  <span className="text-[#F4F1EB]">SQLAlchemy 2.0</span>
                  <span className="text-[#FF493D]">SQLite / MySQL</span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#1F1F1F] flex items-center justify-between font-mono text-[10px] text-[#8A8A8A]">
              <span>PYTEST SUITE</span>
              <span className="text-[#F4F1EB]">20 / 20 PASSED</span>
            </div>
          </div>
        </div>

        {/* Bottom caption */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="bg-[#090909]/90 border border-[#2A2A2A] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B5B2AB]">
            {project.previewLabel}
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF493D]">
            LIVE DEPLOY AVAILABLE
          </span>
        </div>
      </div>
    );
  }

  // FarmApp module preview derived from PriceTransparencyModal.jsx & CartContext.jsx
  return (
    <div className="relative w-full h-full bg-[#0C0C0C] editorial-grid-bg p-5 sm:p-6 flex flex-col justify-between transition-transform duration-700 ease-out group-hover:scale-[1.015]">
      <div className="flex items-center justify-between border-b border-[#222222] pb-3 mb-4">
        <div className="flex items-center gap-2.5">
          <Leaf className="w-3.5 h-3.5 text-[#FF493D]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4F1EB]">
            FarmApp · Supply Chain
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#999999]">REACT 19 + FASTAPI</span>
      </div>

      {/* Price Transparency Breakdown schematic */}
      <div className="border border-[#242424] bg-[#101010] p-4 space-y-3.5 my-auto">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF493D]">
            Fair Price Breakdown
          </span>
          <TrendingUp className="w-3.5 h-3.5 text-[#FF493D]" aria-hidden="true" />
        </div>

        {/* Comparison bar */}
        <div className="space-y-2.5 font-mono text-[10px]">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-[#E4E0D8]">Direct Farmer / FPO Payout</span>
              <span className="text-[#FF493D]">DIRECT</span>
            </div>
            <div className="h-2 bg-[#1D1D1D] w-full overflow-hidden">
              <div className="h-full bg-[#FF493D] w-[78%]" />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-[#999999]">Cold-Chain &amp; Grading</span>
              <span className="text-[#999999]">LOGISTICS</span>
            </div>
            <div className="h-2 bg-[#1D1D1D] w-full overflow-hidden">
              <div className="h-full bg-[#F4F1EB]/70 w-[15%]" />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-[#999999]">Platform Tech &amp; Ops</span>
              <span className="text-[#999999]">FIXED</span>
            </div>
            <div className="h-2 bg-[#1D1D1D] w-full overflow-hidden">
              <div className="h-full bg-[#555555] w-[7%]" />
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-[#1F1F1F] flex items-center justify-between text-[11px] text-[#B5B2AB]">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF493D]" aria-hidden="true" />
            Middlemen bypassed
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#F4F1EB]">
            SYNC <ArrowRight className="w-3 h-3" aria-hidden="true" /> READY
          </span>
        </div>
      </div>

      <div className="mt-4">
        <span className="bg-[#090909]/90 border border-[#2A2A2A] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B5B2AB]">
          {project.previewLabel}
        </span>
      </div>
    </div>
  );
}
