import CreateInvoiceForm from '../../../ui/invoices/create-form';
import { fetchCustomers } from '../../../lib/data';

export default async function Page() {
  const customers = await fetchCustomers();

  return (
    <div className="w-full max-w-2xl mx-auto py-8 px-4 sm:px-6">
      {/* Header */}
      <div className="border-b border-gray-100 pb-5 mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">Create Invoice</h1>
        <p className="mt-1 text-sm text-gray-500">
          Create a new billing statement for an existing database customer.
        </p>
      </div>

      {/* Form */}
      <CreateInvoiceForm customers={customers} />
    </div>
  );
}