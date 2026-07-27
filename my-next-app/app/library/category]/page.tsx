import Link from 'next/link';

interface PageProps {
  params: Promise<{ category: string }>;
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;

  // 100 Dummy books generate kar rahe hain
  const books = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    title: category.toUpperCase() + " Book #" + (i + 1),
    author: "Author " + (i + 1),
    price: "$" + (10 + (i % 20)),
  }));

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen bg-gray-50">
      {/* Back Button */}
      <Link 
        href="/library" 
        className="inline-block mb-6 text-sm font-semibold text-blue-600 hover:underline"
      >
        &larr; Back to Main Library
      </Link>

      <h1 className="text-3xl font-bold mb-2 capitalize text-gray-800">
        {category} Collection
      </h1>
      <p className="text-gray-500 mb-8">Showing all 100 books available in this category.</p>

      {/* 100 Books Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {books.map((book) => (
          <div key={book.id} className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition text-center">
            <img 
              src={"https://picsum.photos/seed/" + category + book.id + "/150/200"} 
              alt={book.title} 
              className="w-full h-44 object-cover rounded-md mb-3"
            />
            <h3 className="font-bold text-sm text-gray-800 truncate">{book.title}</h3>
            <p className="text-xs text-gray-500 mt-1">{book.author}</p>
            <p className="text-xs font-semibold text-blue-600 mt-2">{book.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}