'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logout } from '../../lib/action';
import { PowerIcon } from '@heroicons/react/24/outline';

const links = [
  { name: 'Dashboard Home', href: '/dashboard' },
  { name: 'Invoices', href: '/dashboard/invoices' },
  { name: 'Customers', href: '/dashboard/customers' },
];

export default function SideNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-2 bg-gray-100 border-r justify-between">
      <div>
        <div className="mb-4 flex h-20 items-end justify-start rounded-xl bg-blue-600 p-4 text-white font-bold text-xl shadow-md">
          Acme Store
        </div>
        <div className="flex flex-col space-y-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`p-3 rounded-md font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'hover:bg-gray-200 text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
      
      {/* Logout Form */}
      <form action={logout}>
        <button className="flex w-full items-center gap-3 p-3 rounded-md font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all active:scale-95 duration-200 cursor-pointer">
          <PowerIcon className="w-5 h-5 text-red-500" />
          <span>Sign Out</span>
        </button>
      </form>
    </div>
  );
}