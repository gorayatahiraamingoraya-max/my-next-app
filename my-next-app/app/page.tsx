import Image from 'next/image';
import { lusitana, inter } from './ui/fonts';

// 12 Books ki List Data
const books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', cover: 'https://picsum.photos/seed/book1/300/400' },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', cover: 'https://picsum.photos/seed/book2/300/400' },
  { id: 3, title: '1984', author: 'George Orwell', cover: 'https://picsum.photos/seed/book3/300/400' },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', cover: 'https://picsum.photos/seed/book4/300/400' },
  { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', cover: 'https://picsum.photos/seed/book5/300/400' },
  { id: 6, title: 'The Hobbit', author: 'J.R.R. Tolkien', cover: 'https://picsum.photos/seed/book6/300/400' },
  { id: 7, title: 'Fahrenheit 451', author: 'Ray Bradbury', cover: 'https://picsum.photos/seed/book7/300/400' },
  { id: 8, title: 'Jane Eyre', author: 'Charlotte Brontë', cover: 'https://picsum.photos/seed/book8/300/400' },
  { id: 9, title: 'Animal Farm', author: 'George Orwell', cover: 'https://picsum.photos/seed/book9/300/400' },
  { id: 10, title: 'Brave New World', author: 'Aldous Huxley', cover: 'https://picsum.photos/seed/book10/300/400' },
  { id: 11, title: 'The Alchemist', author: 'Paulo Coelho', cover: 'https://picsum.photos/seed/book11/300/400' },
  { id: 12, title: 'The Little Prince', author: 'Antoine de Saint-Exupéry', cover: 'https://picsum.photos/seed/book12/300/400' },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-12">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto text-center mb-10">
        <h1 className={lusitana.className + " text-3xl md:text-5xl font-bold text-gray-800"}>
          📚 Digital Library Showcase
        </h1>
        <p className={inter.className + " text-gray-600 mt-2 text-base md:text-lg"}>
          Custom Fonts aur Grid Layout ka use karte hue 12 Famous Books ki Collection.
        </p>
      </div>

      {/* Books Grid Section (Responsive Grid) */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {books.map((book) => (
          <div 
            key={book.id} 
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-200 flex flex-col"
          >
            {/* Book Image */}
            <div className="relative w-full h-56 bg-gray-200">
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Book Details */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className={lusitana.className + " font-bold text-lg text-gray-900 line-clamp-1"}>
                  {book.title}
                </h3>
                <p className={inter.className + " text-sm text-gray-500 mt-1"}>
                  {book.author}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}