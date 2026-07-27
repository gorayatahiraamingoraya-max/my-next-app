import { fetchFilteredCustomers } from '../../lib/data';
import Search from '../../ui/search';
import AddCustomerForm from '../../ui/customers/add-customer-form';
import { EnvelopeIcon, DocumentTextIcon, CheckCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{
    query?: string;
  }>;
}) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams?.query || '';
  const customers = await fetchFilteredCustomers(query);

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Header and Add Customer Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Customers</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your customer database, check their pending/paid invoices, and view details.
          </p>
        </div>
        <div>
          <AddCustomerForm />
        </div>
      </div>

      {/* Search Filter Bar */}
      <div className="mb-8 w-full max-w-md shadow-sm rounded-lg overflow-hidden border border-gray-100">
        <Search placeholder="Search customers by name or email..." />
      </div>

      {/* Customers Cards Grid */}
      {customers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {customers.map((customer: any) => (
            <div
              key={customer.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:border-blue-100 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Profile info */}
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src={customer.image_url}
                    alt={customer.name}
                    width={56}
                    height={56}
                    className="rounded-full bg-gray-100 ring-2 ring-gray-50 group-hover:ring-blue-100 transition-all duration-300"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                      {customer.name}
                    </h3>
                    <p className="flex items-center gap-1.5 text-sm text-gray-500 truncate mt-0.5">
                      <EnvelopeIcon className="w-4 h-4 shrink-0 text-gray-400" />
                      {customer.email}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats badges */}
              <div className="mt-6 pt-5 border-t border-gray-50 grid grid-cols-3 gap-2 text-center">
                {/* Total Invoices */}
                <div className="rounded-xl bg-gray-50 p-2.5 group-hover:bg-blue-50/30 transition-all duration-300">
                  <div className="flex justify-center text-gray-400 mb-1">
                    <DocumentTextIcon className="w-4.5 h-4.5" />
                  </div>
                  <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Invoices
                  </span>
                  <span className="block mt-0.5 text-base font-bold text-gray-800">
                    {customer.total_invoices}
                  </span>
                </div>

                {/* Total Paid */}
                <div className="rounded-xl bg-emerald-50/50 p-2.5 group-hover:bg-emerald-50 transition-all duration-300">
                  <div className="flex justify-center text-emerald-500 mb-1">
                    <CheckCircleIcon className="w-4.5 h-4.5" />
                  </div>
                  <span className="block text-xs font-semibold text-emerald-600 uppercase tracking-wider">
                    Paid
                  </span>
                  <span className="block mt-0.5 text-sm font-bold text-emerald-700 truncate">
                    {customer.total_paid}
                  </span>
                </div>

                {/* Total Pending */}
                <div className="rounded-xl bg-amber-50/50 p-2.5 group-hover:bg-amber-50 transition-all duration-300">
                  <div className="flex justify-center text-amber-500 mb-1">
                    <ClockIcon className="w-4.5 h-4.5" />
                  </div>
                  <span className="block text-xs font-semibold text-amber-600 uppercase tracking-wider">
                    Pending
                  </span>
                  <span className="block mt-0.5 text-sm font-bold text-amber-700 truncate">
                    {customer.total_pending}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-2xl border-2 border-dashed border-gray-200">
          <p className="text-lg font-semibold text-gray-600">No customers found</p>
          <p className="mt-1 text-sm text-gray-400 max-w-xs">
            Try searching for another customer or add a new one using the "Add Customer" button.
          </p>
        </div>
      )}
    </div>
  );
}