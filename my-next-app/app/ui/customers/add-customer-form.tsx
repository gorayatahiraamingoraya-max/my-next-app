'use client';

import { useActionState, useState } from 'react';
import { createCustomer, CustomerState } from '../../lib/action';
import { UserIcon, EnvelopeIcon, LinkIcon, PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function AddCustomerForm() {
  const [isOpen, setIsOpen] = useState(false);
  const initialState: CustomerState = { message: null, errors: {} };
  const [state, formAction, isPending] = useActionState(createCustomer, initialState);

  return (
    <div>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-md hover:bg-blue-500 hover:shadow-lg transition-all active:scale-95 duration-200 cursor-pointer"
      >
        <PlusIcon className="w-5" />
        Add Customer
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
          {/* Modal Container */}
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl transition-all scale-100 border border-gray-100">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <XMarkIcon className="w-6" />
            </button>

            {/* Header */}
            <h2 className="text-xl font-bold text-gray-900 mb-5">Create New Customer</h2>

            {/* Form */}
            <form action={formAction} onSubmit={(e) => {
              // Close modal on successful validation/submit
              setTimeout(() => {
                if (!state.errors || Object.keys(state.errors).length === 0) {
                  // Keep open only if there are validation errors
                  if (document.activeElement?.getAttribute('type') === 'submit') return;
                }
              }, 500);
            }} className="space-y-4">
              {/* Name Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="name">
                  Customer Name
                </label>
                <div className="relative">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter customer name"
                    className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400"
                  />
                  <UserIcon className="absolute left-3.5 top-1/2 w-5 -translate-y-1/2 text-gray-400" />
                </div>
                {state.errors?.name && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{state.errors.name[0]}</p>
                )}
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="example@domain.com"
                    className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400"
                  />
                  <EnvelopeIcon className="absolute left-3.5 top-1/2 w-5 -translate-y-1/2 text-gray-400" />
                </div>
                {state.errors?.email && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{state.errors.email[0]}</p>
                )}
              </div>

              {/* Avatar URL Input (Optional) */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="imageUrl">
                  Avatar Image URL (Optional)
                </label>
                <div className="relative">
                  <input
                    id="imageUrl"
                    name="imageUrl"
                    type="url"
                    placeholder="https://example.com/avatar.png"
                    className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400"
                  />
                  <LinkIcon className="absolute left-3.5 top-1/2 w-5 -translate-y-1/2 text-gray-400" />
                </div>
                <p className="mt-1.5 text-[10px] text-gray-500">
                  Leave empty to generate a random 3D avatar automatically.
                </p>
                {state.errors?.imageUrl && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{state.errors.imageUrl[0]}</p>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-500 hover:shadow-lg transition-all active:scale-95 duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isPending ? 'Creating...' : 'Create'}
                </button>
              </div>

              {/* Form Message */}
              {state.message && (
                <p className="mt-2 text-center text-xs font-medium text-red-500">{state.message}</p>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
