'use client';

import { useTransition } from 'react';
import { deleteItem } from '../../lib/action';
import { TrashIcon } from '@heroicons/react/24/outline';

export default function DeleteItemButton({ id }: { id: number }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this item?')) {
      startTransition(async () => {
        try {
          await deleteItem(id);
        } catch (error) {
          console.error(error);
          alert('Failed to delete item.');
        }
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      title="Delete Item"
    >
      <TrashIcon className={`w-5 h-5 ${isPending ? 'animate-spin' : ''}`} />
    </button>
  );
}
