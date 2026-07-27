'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { createInvoice, State } from '../../lib/action';
import { UserIcon, CurrencyDollarIcon, CheckCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

export default function CreateInvoiceForm({
  customers,
}: {
  customers: { id: string; name: string }[];
}) {
  const initialState: State = { message: null, errors: {} };
  const [state, formAction, isPending] = useActionState(createInvoice, initialState);

  return (
    <form action={formAction} className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-5">
      {/* Customer Select */}
      <div>
        <label htmlFor="customer" className="block text-xs font-bold text-gray-700 mb-2">
          Choose Customer
        </label>
        <div className="relative">
          <select
            id="customer"
            name="customerId"
            className="w-full rounded-lg border border-gray-250 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-gray-800 font-semibold cursor-pointer"
            defaultValue=""
            aria-describedby="customer-error"
          >
            <option value="" disabled>
              Select a customer
            </option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
          <UserIcon className="absolute left-3.5 top-1/2 w-5 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        <div id="customer-error" aria-live="polite" aria-atomic="true">
          {state.errors?.customerId &&
            state.errors.customerId.map((error: string) => (
              <p className="mt-1 text-xs text-red-500 font-medium" key={error}>
                {error}
              </p>
            ))}
        </div>
      </div>

      {/* Amount Input */}
      <div>
        <label htmlFor="amount" className="block text-xs font-bold text-gray-700 mb-2">
          Invoice Amount
        </label>
        <div className="relative">
          <input
            id="amount"
            name="amount"
            type="number"
            step="0.01"
            required
            placeholder="Enter USD amount (e.g. 15.50)"
            className="w-full rounded-lg border border-gray-250 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-gray-800 font-semibold"
            aria-describedby="amount-error"
          />
          <CurrencyDollarIcon className="absolute left-3.5 top-1/2 w-5 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        <div id="amount-error" aria-live="polite" aria-atomic="true">
          {state.errors?.amount &&
            state.errors.amount.map((error: string) => (
              <p className="mt-1 text-xs text-red-500 font-medium" key={error}>
                {error}
              </p>
            ))}
        </div>
      </div>

      {/* Invoice Status */}
      <div>
        <label className="block text-xs font-bold text-gray-700 mb-2">
          Set Invoice Status
        </label>
        <div className="grid grid-cols-2 gap-4">
          {/* Pending Option */}
          <label
            htmlFor="pending"
            className="flex items-center gap-2 rounded-lg border border-gray-200 p-3 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <input
              id="pending"
              name="status"
              type="radio"
              value="pending"
              defaultChecked
              className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <ClockIcon className="w-5 h-5 text-amber-500" />
            <span className="text-sm font-semibold text-gray-700">Pending</span>
          </label>
          {/* Paid Option */}
          <label
            htmlFor="paid"
            className="flex items-center gap-2 rounded-lg border border-gray-200 p-3 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <input
              id="paid"
              name="status"
              type="radio"
              value="paid"
              className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
            <span className="text-sm font-semibold text-gray-700">Paid</span>
          </label>
        </div>

        <div id="status-error" aria-live="polite" aria-atomic="true">
          {state.errors?.status &&
            state.errors.status.map((error: string) => (
              <p className="mt-1 text-xs text-red-500 font-medium" key={error}>
                {error}
              </p>
            ))}
        </div>
      </div>

      {/* General error message */}
      <div aria-live="polite" aria-atomic="true">
        {state.message && (
          <p className="text-sm text-red-500 font-semibold mt-2">{state.message}</p>
        )}
      </div>

      {/* Actions */}
      <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-gray-100">
        <Link
          href="/dashboard/invoices"
          className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-all cursor-pointer"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-500 hover:shadow-lg transition-all active:scale-95 duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isPending ? 'Creating Invoice...' : 'Create Invoice'}
        </button>
      </div>
    </form>
  );
}
