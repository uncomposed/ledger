import { fetchInventory } from '@/lib/inventory';

const pillars = [
  {
    title: 'Capture to catalog',
    description:
      'Pantry, wardrobe, and receipt captures normalize into environment-owned inventory records with telemetry linking items back to locations.',
  },
  {
    title: 'Diff review',
    description:
      'Auto-generated diffs let admins approve or reject adds/removals before the data hits canonical tables, keeping the audit lane append-only.',
  },
  {
    title: 'Procurement orchestration',
    description:
      'Inventory shortfalls open to-buy items with policy tags (auto purchase, approval required, outsource procurement).',
  },
];

export default async function InventoryPage() {
  const items = await fetchInventory();

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">Inventory</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Location-aware stock</h2>
        <p className="mt-2 text-sm text-slate-300">
          Bundled schema (items, lots, vendors, expirations) powers both automation and outsourceable
          replenishment flows.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
            <h3 className="font-semibold text-white">{pillar.title}</h3>
            <p className="mt-2 text-sm text-slate-200">{pillar.description}</p>
          </article>
        ))}
      </div>

      <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Live inventory</p>
            <p className="text-xs text-slate-400">demo-home · by location</p>
          </div>
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-200">{items.length} ITEMS</span>
        </header>
        <div className="mt-4 overflow-hidden rounded-2xl border border-white/5">
          <table className="min-w-full divide-y divide-white/5 text-sm">
            <thead className="bg-white/5 text-left text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">Qty</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {items.length === 0 ? (
                <tr>
                  <td className="px-4 py-6 text-center text-slate-500" colSpan={4}>
                    Run <code className="rounded bg-white/10 px-2 py-0.5 text-xs">pnpm --filter @ledger/prisma run seed</code> to load sample inventory.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-3 text-white">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-slate-400">{item.category ?? 'Uncategorized'}</p>
                    </td>
                    <td className="px-4 py-3 text-white">
                      {item.quantity} {item.unit ?? ''}
                    </td>
                    <td className="px-4 py-3 text-slate-200">{item.location ?? 'Unassigned'}</td>
                    <td className="px-4 py-3 text-slate-400">{new Date(item.updatedAt).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
