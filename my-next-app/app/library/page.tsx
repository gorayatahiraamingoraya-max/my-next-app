import Link from 'next/link';

const categories = [
  { id: 'fiction', name: 'Fiction & Novels', total: 100 },
  { id: 'technology', name: 'Computer & Tech', total: 100 },
  { id: 'science', name: 'Science & Nature', total: 100 },
  { id: 'history', name: 'History & Culture', total: 100 },
];

export default function LibraryPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">
        Digital Library System
      </h1>
      
      <div className="space-y-8">
        {categories.map((category) => (
          <div key={category.id} className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
            
            <div className="flex justify-between items-center mb-4">
              <Link 
                href={"/library/" + category.id} 
                className="text-2xl font-bold text-blue-600 hover:underline flex items-center gap-2"
              >
                {category.name} 
                <span className="text-sm font-normal text-gray-500">
                  ({category.total} Books) &rarr;
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="bg-gray-100 rounded-lg p-3 text-center border">
                  <img 
                    src={"https://picsum.photos/seed/" + category.id + index + "/150/200"} 
                    alt="Book Cover" 
                    className="w-full h-36 object-cover rounded mb-2"
                  />
                  <p className="text-xs font-semibold text-gray-700 truncate">
                    {category.name} #{index + 1}
                  </p>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}