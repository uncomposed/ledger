const tiers = [
  {
    name: 'Individual',
    limits: 'Two locations, one collaborator each. Perfect for early adopters.',
    focus: 'Soft limits enforced in app layer while we validate UX.',
  },
  {
    name: 'Multi / Business',
    limits: 'Up to 15 locations and 30 collaborators with delegated admins.',
    focus: 'Location/entity admins bind lenses but environment owns data.',
  },
  {
    name: 'Enterprise',
    limits: 'SSO + policy overrides (WIP).',
    focus: 'Custom approval rules + additional analyst tiers.',
  },
];

export default function EnvironmentsPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">Environments</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Authoritative scope</h2>
        <p className="mt-2 text-sm text-slate-300">
          Every resource references exactly one environment_id. Roles are evaluated relative to that
          environment (and optional location/entity) which keeps delegation explicit.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {tiers.map((tier) => (
          <article key={tier.name} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
            <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
            <p className="mt-2 text-sm text-slate-200">{tier.limits}</p>
            <p className="mt-2 text-xs text-slate-400">{tier.focus}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
