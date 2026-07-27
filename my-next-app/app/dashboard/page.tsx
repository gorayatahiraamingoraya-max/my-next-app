import Search from '../ui/search';
import AddItemForm from '../ui/dashboard/add-item-form';
import StoreContainer from '../ui/dashboard/store-container';
import { fetchFilteredItems, fetchCustomers } from '../lib/data';

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams?.query || '';

  // Database se dynamic data fetch karein
  const filteredItems = await fetchFilteredItems(query);
  const customers = await fetchCustomers();

  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Header and Add Item Form */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Acme Store Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Search products, manage database items, add products to cart, and checkout to create invoices instantly.
          </p>
        </div>
        <div>
          <AddItemForm />
        </div>
      </div>

      {/* Search Filter Bar */}
      <div className="mb-8 w-full max-w-md shadow-sm rounded-lg overflow-hidden border border-gray-100">
        <Search placeholder="Search products by name or category..." />
      </div>

      {/* Store Grid and Cart Panel */}
      <StoreContainer items={filteredItems} customers={customers} />
    </div>
  );
}