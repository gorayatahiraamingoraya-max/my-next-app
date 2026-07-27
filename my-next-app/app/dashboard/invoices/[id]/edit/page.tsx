import { notFound } from 'next/navigation';

// Dummy fetch function jo test karega
async function getInvoice(id: string) {
  // Agar ID "123" ho toh data milega, warna null (404 trigger hoga)
  if (id === '123') {
    return { id: '123', amount: 5000, status: 'pending' };
  }
  return null;
}

export default async function Page({ params }: { params: { id: string } }) {
  const id = params.id;
  const invoice = await getInvoice(id);

  // Agar invoice null milay toh 404 page dikhao
  if (!invoice) {
    notFound();
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Edit Invoice</h1>
      <p className="mt-2 text-gray-600">Invoice ID: {invoice.id}</p>
      <p className="text-gray-600">Amount: ${invoice.amount / 100}</p>
    </main>
  );
}