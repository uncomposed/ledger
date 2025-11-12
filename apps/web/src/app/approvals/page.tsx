import { fetchApprovals } from '@/lib/approvals';

const approvalTypes = [
  {
    label: 'New entry',
    detail: 'Lens-proposed data with no prior record. Reviewers inspect payload + run log before inserting.',
  },
  {
    label: 'Changed entry',
    detail: 'Diff view showing before/after for tasks, inventory, meals, and receipts.',
  },
  {
    label: 'Bids & outsourcing',
    detail: 'Vendors responding to to-dos or procurements attach quotes and OQE commitments.',
  },
];

export default async function ApprovalsPage() {
  const approvals = await fetchApprovals();

  return (
    <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
      <header>
        <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">Approvals</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Policy-driven review</h2>
        <p className="mt-2 text-sm text-slate-300">
          Only schema-valid but high-risk actions route here. Everything references the immutable run
          log so reviewers can replay context.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {approvalTypes.map((entry) => (
          <article key={entry.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold text-white">{entry.label}</p>
            <p className="mt-2 text-sm text-slate-200">{entry.detail}</p>
          </article>
        ))}
      </div>
      <p className="text-xs text-slate-400">
        Resolution order is environment &gt; entity &gt; location &gt; user. Approvers always see the
        scope so they know which policy granted or blocked the write.
      </p>
      <section className="mt-6 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Approval queue</p>
            <p className="text-xs text-slate-400">demo-home snapshot</p>
          </div>
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-200">{approvals.length}</span>
        </header>
        <div className="mt-4 divide-y divide-white/5">
          {approvals.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-400">
              No approvals yet. Seed data will populate tasks/inventory but approvals remain empty until policies enqueue diffs.
            </p>
          ) : (
            approvals.map((approval) => (
              <article key={approval.id} className="flex flex-col gap-1 py-3">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="rounded-full border border-white/10 px-3 py-1 text-white">
                    {approval.type}
                  </span>
                  <span>{approval.scope}</span>
                  <span>·</span>
                  <span>{approval.state}</span>
                </div>
                <p className="text-sm text-slate-200">
                  Approval #{approval.id.substring(0, 6)} · {new Date(approval.createdAt).toLocaleString()}
                </p>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
