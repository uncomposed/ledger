import { fetchTasks } from '@/lib/tasks';
import { createTask } from './actions/create-task';

const swimlanes = [
  {
    title: 'Task parsing',
    items: [
      'Upload dirty dishes photo or pasted checklist to generate structured tasks.',
      'Break tasks into steps with skill, equipment, and estimated effort metadata.',
      'Link missing equipment to procurement diffs for the associated location inventory.',
    ],
  },
  {
    title: 'Assignment & outsourcing',
    items: [
      'Contributors self-assign or location/entity admins delegate within their scope.',
      'Steps expose “outsource” toggles that create bids or vendor offers.',
      'Completion can include OQE photos that update the audit lane automatically.',
    ],
  },
  {
    title: 'Approvals & reconciliation',
    items: [
      'High-risk steps (spend, shared areas) surface in the approval queue as diffs.',
      'Procurement items sync back to to-buy lists for review or external purchasing.',
      'CSV export (with zipped media) gives admins offline records for compliance.',
    ],
  },
];

export default async function TasksPage() {
  const tasks = await fetchTasks();
  const defaultSlug = process.env.NEXT_PUBLIC_DEMO_ENV_SLUG ?? 'demo-home';

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">Tasks</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Structured workbench</h2>
        <p className="mt-2 text-sm text-slate-300">
          Tasks power the actionable to-dos shown in the UI. Everything stays environment-scoped so
          outsourcing decisions never leak across tenants.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {swimlanes.map((lane) => (
          <article key={lane.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
            <h3 className="font-semibold text-white">{lane.title}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-200">
              {lane.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
          <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">Live tasks</p>
              <p className="text-xs text-slate-400">Seeded demo environment: demo-home</p>
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-cyan-200">
              {tasks.length} ACTIVE
            </span>
          </header>
          <div className="mt-4 divide-y divide-white/5">
            {tasks.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">
                Run <code className="rounded bg-white/10 px-2 py-0.5 text-xs">pnpm --filter @ledger/prisma run seed</code>{' '}
                to load sample data.
              </p>
            ) : (
              tasks.map((task) => (
                <article key={task.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-base font-semibold text-white">{task.title}</p>
                    <p className="text-xs text-slate-400">
                      {task.location ?? 'Unscoped'} · {task.totalSteps} steps ({task.pendingSteps} open)
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <span className="rounded-full border border-white/10 px-3 py-1">{task.status}</span>
                    <span className="text-slate-500">Updated {new Date(task.updatedAt).toLocaleTimeString()}</span>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
          <h3 className="text-sm font-semibold text-white">Create task</h3>
          <p className="mt-1 text-xs text-slate-400">
            Posts to the API using the demo environment slug. Provide newline separated steps.
          </p>
          <form action={createTask} className="mt-4 space-y-4">
            <input type="hidden" name="environmentSlug" value={defaultSlug} />
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-slate-300">
                Optional environment ID
              </label>
              <input
                type="text"
                name="environmentId"
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500"
                placeholder="cuid..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-slate-300">Location ID</label>
              <input
                type="text"
                name="locationId"
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500"
                placeholder="Optional - leave blank"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-slate-300">Title</label>
              <input
                type="text"
                name="title"
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500"
                placeholder="Reset kitchen surfaces"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-slate-300">Description</label>
              <textarea
                name="description"
                rows={2}
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500"
                placeholder="Optional"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wide text-slate-300">Steps (one per line)</label>
              <textarea
                name="steps"
                rows={3}
                defaultValue={'Load dishwasher\nWipe counters\nSet coffee maker'}
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-cyan-500/80 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Create task
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
