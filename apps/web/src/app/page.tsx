import { fetchRoadmap } from '@/lib/roadmap';
import { fetchStatus } from '@/lib/status';

export default async function Home() {
  const [roadmap, status] = await Promise.all([fetchRoadmap(), fetchStatus()]);

  return (
    <div className="space-y-12">
      <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur">
        <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">Bootstrapping now</p>
        <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">{roadmap.focus}</h2>
        <p className="mt-2 text-xs text-slate-400">Last refreshed: {roadmap.lastUpdated}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {roadmap.commitments.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-sm text-slate-200"
            >
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900/50 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Platform status</p>
          <p className="mt-2 text-sm text-slate-300">Database: {status.db.toUpperCase()}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {Object.entries(status.counts).map(([key, value]) => (
              <div key={key} className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                <p className="text-xs uppercase tracking-wide text-slate-400">{key}</p>
                <p className="mt-1 text-2xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
          <h3 className="text-lg font-semibold text-white">Workstreams</h3>
          <p className="mt-2 text-sm text-slate-300">
            Each lane reflects the architectural principles: envelope payloads, domain bundles, and
            queueable diffs.
          </p>
          <div className="mt-6 space-y-4">
            {roadmap.workstreams.map((stream) => (
              <div key={stream.label} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                <p className="text-sm font-semibold text-cyan-200">{stream.label}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-200">
                  {stream.stages.map((stage) => (
                    <li key={stage}>{stage}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-cyan-400/30 bg-cyan-500/10 p-6">
          <h3 className="text-lg font-semibold text-white">Next up</h3>
          <p className="mt-2 text-sm text-cyan-100/80">
            Deliverables we want before forking UI for Expo.
          </p>
          <ol className="mt-6 space-y-4 text-sm text-white/90">
            {roadmap.nextUp.map((item, index) => (
              <li key={item.title} className="flex gap-3 rounded-2xl border border-white/10 bg-white/10 p-4">
                <span className="text-base font-semibold text-cyan-200">{index + 1}.</span>
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-cyan-50/90">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
