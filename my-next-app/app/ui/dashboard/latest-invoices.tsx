import { lusitana } from '../fonts';

type LatestInvoice = {
  id: string;
  customer: string;
  amount: string;
  status: string;
};

export default function LatestInvoices({
  latestInvoices,
}: {
  latestInvoices: LatestInvoice[];
}) {
  return (
    <div className="w-full md:col-span-4 lg:col-span-4">
      <h2 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Latest Invoices
      </h2>
      <div className="space-y-3 rounded-xl bg-white p-4 shadow-sm">
        {latestInvoices.map((invoice) => (
          <div
            key={invoice.id}
            className="flex items-center justify-between rounded-lg border border-gray-100 p-3"
          >
            <div>
              <p className="font-medium text-gray-900">{invoice.customer}</p>
              <p className="text-sm text-gray-500">{invoice.id}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">{invoice.amount}</p>
              <p className="text-xs text-gray-500">{invoice.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
