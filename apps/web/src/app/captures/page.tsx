import { fetchCaptures } from '@/lib/captures';
import { createCapture } from './actions/create-capture';

const captureChecklist = [
  'Envelope {meta, payload} contract validated before ingest.',
  'Sensor fidelity tags (first/second/third class) stored on capture.',
  'Telemetry enrichment fallbacks when location/entity is missing.',
  'Lens selection UI + policy hints for users before submitting.',
];

export default async function CapturesPage() {
  const captures = await fetchCaptures();
  const defaultSlug = process.env.NEXT_PUBLIC_DEMO_ENV_SLUG ?? 'demo-home';

  return (
    <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">Pipeline</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Capture intake</h2>
        <p className="mt-2 text-sm text-slate-300">
          Web-first capture lets contributors upload photos, scans, or pasted text with consistent
          telemetry so analysts (AI or human) can process them deterministically.
        </p>
      </div>
      <ul className="space-y-2 text-sm text-slate-200">
        {captureChecklist.map((item) => (
          <li key={item} className="rounded-2xl border border-white/5 bg-white/5 p-3">
            {item}
          </li>
        ))}
      </ul>
      <p className="text-xs text-slate-400">
        Sensors without telemetry default to the capture environment and automatically queue for
        approval, matching the architecture principle “sensible defaults for low telemetry”.
      </p>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
          <h3 className="text-sm font-semibold text-white">Quick capture</h3>
          <p className="mt-1 text-xs text-slate-400">
            Demo form posts to the API using the <code>demo-home</code> environment slug. Leave the
            fields as-is to append to the seeded data set.
          </p>
          <form action={createCapture} className="mt-4 space-y-4">
            <input type="hidden" name="environmentSlug" value={defaultSlug} />
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-slate-300">
                Optional environment ID override
              </label>
              <input
                type="text"
                name="environmentId"
                placeholder="cuid..."
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-slate-300">Location ID</label>
              <input
                type="text"
                name="locationId"
                placeholder="Optional - leave blank for unscoped"
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-slate-300">
                Sensor fidelity
              </label>
              <select
                name="sensorFidelity"
                className="w-full rounded-lg border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white"
                defaultValue="THIRD_CLASS"
              >
                <option value="FIRST_CLASS">FIRST_CLASS</option>
                <option value="SECOND_CLASS">SECOND_CLASS</option>
                <option value="THIRD_CLASS">THIRD_CLASS</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-slate-300">Payload text</label>
              <textarea
                name="payload"
                rows={3}
                defaultValue="Checklist photo: move boxes, vacuum floor."
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-cyan-500/80 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Submit capture
            </button>
          </form>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Recent captures</p>
            <p className="text-xs text-slate-400">demo-home · last 25 submissions</p>
          </div>
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-200">{captures.length}</span>
        </div>
        <div className="mt-4 divide-y divide-white/5">
          {captures.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-400">
              Run{' '}
              <code className="rounded bg-white/10 px-2 py-0.5 text-xs">
                pnpm --filter @ledger/prisma run seed
              </code>{' '}
              to load sample captures.
            </p>
          ) : (
            captures.map((capture) => (
              <article key={capture.id} className="flex flex-col gap-1 py-3">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="rounded-full border border-white/10 px-3 py-1 text-white">
                    {capture.sensorFidelity}
                  </span>
                  <span>{capture.location ?? 'Unscoped'}</span>
                  <span>·</span>
                  <span>{new Date(capture.createdAt).toLocaleString()}</span>
                </div>
                <p className="text-sm text-slate-200">Capture #{capture.id.substring(0, 6)}</p>
              </article>
            ))
          )}
        </div>
        </div>
      </section>
    </div>
  );
}
