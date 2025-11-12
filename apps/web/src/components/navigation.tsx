'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Overview' },
  { href: '/captures', label: 'Captures' },
  { href: '/tasks', label: 'Tasks' },
  { href: '/inventory', label: 'Inventory' },
  { href: '/approvals', label: 'Approvals' },
  { href: '/environments', label: 'Environments' }
] as const;

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-2 text-sm">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-full border px-4 py-1 font-medium transition hover:border-cyan-400 hover:text-cyan-200 ${
              isActive
                ? 'border-cyan-400 bg-cyan-400/10 text-cyan-100'
                : 'border-white/10 text-white/70'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
