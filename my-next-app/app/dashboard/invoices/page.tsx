import Link from 'next/link';
import Search from '../../ui/search';
import { fetchFilteredInvoices } from '../../lib/data';
import { PlusIcon } from '@heroicons/react/24/outline';

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{
    query?: string;
  }>;
}) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams?.query || '';
  const invoices = await fetchFilteredInvoices(query);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Title & Create Invoice Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Billing Invoices</h1>
          <p className="mt-1 text-sm text-gray-500">
            View billing statement logs, invoice states, and verify sales records.
          </p>
        </div>
        <div>
          <Link
            href="/dashboard/invoices/create"
            className="flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-md hover:bg-blue-500 hover:shadow-lg transition-all active:scale-95 duration-200 cursor-pointer"
          >
            <PlusIcon className="w-5" />
            Create Invoice
          </Link>
        </div>
      </div>

      {/* Search Input */}
      <div className="mb-6 w-full max-w-md shadow-sm rounded-lg overflow-hidden border border-gray-100">
        <Search placeholder="Search invoices by customer, email or status..." />
      </div>

      {/* Invoices List Table */}
      <div className="overflow-hidden rounded-xl border border-gray-150 shadow-sm bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700 font-semibold border-b border-gray-100">
              <tr>
                <th scope="col" className="px-6 py-4">Customer</th>
                <th scope="col" className="px-6 py-4">Email</th>
                <th scope="col" className="px-6 py-4">Amount</th>
                <th scope="col" className="px-6 py-4">Date</th>
                <th scope="col" className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {invoices.length > 0 ? (
                invoices.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-gray-50/50 transition-colors">
                    {/* Customer */}
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      <div className="flex items-center gap-3">
                        <img
                          src={invoice.image_url}
                          alt={invoice.name}
                          width={32}
                          height={32}
                          className="rounded-full bg-gray-100 shrink-0"
                        />
                        <span className="truncate">{invoice.name}</span>
                      </div>
                    </td>
                    {/* Email */}
                    <td className="px-6 py-4 text-gray-500">{invoice.email}</td>
                    {/* Amount */}
                    <td className="px-6 py-4 font-bold text-gray-900">
                      ${(invoice.amount / 100).toFixed(2)}
                    </td>
                    {/* Date */}
                    <td className="px-6 py-4 text-gray-500">{formatDate(invoice.date)}</td>
                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
                          invoice.status === 'paid'
                            ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20'
                            : 'bg-amber-50 text-amber-700 ring-amber-600/20'
                        }`}
                      >
                        {invoice.status === 'paid' ? 'Paid' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500 font-medium">
                    No invoices found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}