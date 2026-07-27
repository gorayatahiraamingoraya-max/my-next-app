import { lusitana } from '../fonts';

type Revenue = {
  month: string;
  amount: number;
};

export default function RevenueChart({
  revenue,
}: {
  revenue: Revenue[];
}) {
  if (!revenue || revenue.length === 0) {
    return <p className="mt-4 text-gray-400">No data available.</p>;
  }

  return (
    <div className="w-full md:col-span-4">
      <h2 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Recent Revenue
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {revenue.map((item) => (
          <div key={item.month} className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-sm text-gray-500">{item.month}</p>
            <p className="mt-2 text-2xl font-semibold">
              ${item.amount.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}