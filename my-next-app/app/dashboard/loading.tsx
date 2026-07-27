export default function Loading() {
  return (
    <div className="p-6 space-y-4 animate-pulse">
      {/* Top Header Placeholder */}
      <div className="h-8 w-36 bg-gray-200 rounded-md"></div>
      
      {/* 4 Cards Placeholder */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="h-28 bg-gray-200 rounded-xl"></div>
        <div className="h-28 bg-gray-200 rounded-xl"></div>
        <div className="h-28 bg-gray-200 rounded-xl"></div>
        <div className="h-28 bg-gray-200 rounded-xl"></div>
      </div>

      {/* Charts & Invoices Placeholder */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <div className="h-80 col-span-4 bg-gray-200 rounded-xl"></div>
        <div className="h-80 col-span-4 bg-gray-200 rounded-xl"></div>
      </div>
    </div>
  );
}