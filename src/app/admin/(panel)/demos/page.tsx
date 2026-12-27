"use client";

import { Fragment, useState } from "react";
import { DEMOS, demoPath } from "@/lib/demos";

const SITE = "https://opensite.gr";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Newest first. `created` is YYYY-MM-DD, so it sorts as text.
const SORTED = [...DEMOS].sort((a, b) => b.created.localeCompare(a.created));

// Distinct values of one part of the dates, newest first.
const parts = (dates: string[], from: number, to: number) =>
  [...new Set(dates.map((d) => d.slice(from, to)))].sort().reverse();

const longDate = (d: string) => `${Number(d.slice(8))} ${MONTHS[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`;

const selectClass = "rounded-xl border border-surface-border bg-background/50 px-4 py-2 text-text-primary outline-none";

export default function DemosPage() {
  const [copied, setCopied] = useState("");
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");

  // Each list offers only dates that have demos, given the choices before it.
  const all = SORTED.map((d) => d.created);
  const inYear = all.filter((d) => !year || d.slice(0, 4) === year);
  const inMonth = inYear.filter((d) => !month || d.slice(5, 7) === month);
  const shown = SORTED.filter(
    ({ created: d }) =>
      (!year || d.slice(0, 4) === year) && (!month || d.slice(5, 7) === month) && (!day || d.slice(8) === day),
  );

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(url);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      window.prompt("Copy URL", url);
    }
  }

  return (
    <div>
      <h1 className="font-headline-lg text-headline-lg text-text-primary">Demos</h1>
      <p className="mt-2 font-body-sm text-body-sm text-text-secondary">
        Client demos live in <code>public/demos/&lt;slug&gt;/demo.html</code> and are listed in <code>src/lib/demos.ts</code>. Add <code>?clean</code> to hide the placeholder notes for a meeting.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3 font-body-sm text-body-sm">
        <select
          aria-label="Day"
          value={day}
          onChange={(e) => setDay(e.target.value)}
          className={selectClass}
        >
          <option value="">All days</option>
          {parts(inMonth, 8, 10).map((d) => (
            <option key={d} value={d}>
              {Number(d)}
            </option>
          ))}
        </select>
        <select
          aria-label="Month"
          value={month}
          onChange={(e) => {
            setMonth(e.target.value);
            setDay("");
          }}
          className={selectClass}
        >
          <option value="">All months</option>
          {parts(inYear, 5, 7).map((m) => (
            <option key={m} value={m}>
              {MONTHS[Number(m) - 1]}
            </option>
          ))}
        </select>
        <select
          aria-label="Year"
          value={year}
          onChange={(e) => {
            const y = e.target.value;
            setYear(y);
            // Keep the month and day if that year has demos on them.
            if (y && !all.some((d) => d.startsWith(y) && (!month || d.slice(5, 7) === month) && (!day || d.slice(8) === day))) {
              setMonth("");
              setDay("");
            }
          }}
          className={selectClass}
        >
          <option value="">All years</option>
          {parts(all, 0, 4).map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        {(year || month || day) && (
          <button
            onClick={() => {
              setYear("");
              setMonth("");
              setDay("");
            }}
            className="text-primary"
          >
            Clear
          </button>
        )}
        <span className="text-text-secondary" aria-live="polite">
          {shown.length} of {DEMOS.length} demos
        </span>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse font-body-sm text-body-sm">
          <thead>
            <tr className="border-b border-surface-border text-left font-label-sm text-label-sm uppercase tracking-wide text-text-secondary">
              <th className="py-3 pl-4 pr-4">Demo</th>
              <th className="py-3 pr-4">Type</th>
              <th className="py-3 pr-4">URL</th>
              <th className="py-3 pr-4"></th>
            </tr>
          </thead>
          <tbody>
            {shown.map((d, i) => {
              const url = SITE + demoPath(d.slug);
              const meeting = `${SITE}/demos/${d.slug}/demo.html?clean`;
              const newDate = d.created !== shown[i - 1]?.created;
              return (
                <Fragment key={d.slug}>
                {newDate && (
                  <tr>
                    <th colSpan={4} scope="rowgroup" className="px-0 pb-1 pt-8 text-left">
                      <span className="flex items-center justify-between rounded-lg bg-primary-container px-4 py-2 font-label-md text-label-md text-white">
                        {longDate(d.created)}
                        <span className="rounded-full bg-white/20 px-3 py-0.5">
                          {shown.filter((x) => x.created === d.created).length}
                        </span>
                      </span>
                    </th>
                  </tr>
                )}
                <tr className="border-b border-surface-border/60">
                  <td className="py-3 pl-4 pr-4">
                    <a href={demoPath(d.slug)} target="_blank" rel="noopener" className="text-text-primary hover:text-primary">
                      {d.name}
                    </a>
                    {d.instagram && (
                      <a href={d.instagram} target="_blank" rel="noopener" className="ml-2 text-text-secondary hover:text-primary">
                        IG
                      </a>
                    )}
                  </td>
                  <td className="py-3 pr-4 text-text-secondary">{d.kind}</td>
                  <td className="py-3 pr-4">
                    <button onClick={() => copy(url)} className="text-text-secondary hover:text-primary" title="Copy URL">
                      {copied === url ? "Copied ✓" : url.replace("https://", "")}
                    </button>
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <a href={demoPath(d.slug)} target="_blank" rel="noopener" className="mr-4 text-primary">
                      Open
                    </a>
                    <button onClick={() => copy(meeting)} className="text-text-secondary hover:text-primary">
                      {copied === meeting ? "Copied ✓" : "Copy meeting link"}
                    </button>
                  </td>
                </tr>
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
