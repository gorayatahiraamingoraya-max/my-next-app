'use client';

import { useState, useTransition } from 'react';
import { DashboardItem } from '../../lib/data';
import { createInvoiceFromStore } from '../../lib/action';
import DeleteItemButton from './delete-item-button';
import {
  ShoppingBagIcon,
  PlusIcon,
  MinusIcon,
  TrashIcon,
  UserGroupIcon,
  ReceiptPercentIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';

type CartItem = {
  item: DashboardItem;
  quantity: number;
};

export default function StoreContainer({
  items,
  customers,
}: {
  items: DashboardItem[];
  customers: { id: string; name: string }[];
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [isPending, startTransition] = useTransition();
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Cart operations
  const addToCart = (item: DashboardItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const updateQuantity = (itemId: number, amount: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.item.id === itemId) {
            const nextQty = i.quantity + amount;
            return { ...i, quantity: nextQty };
          }
          return i;
        })
        .filter((i) => i.quantity > 0)
    );
  };

  // Calculations
  const getNumericPrice = (priceStr: string) => {
    const numeric = parseFloat(priceStr.replace(/[^0-9.]/g, ''));
    return isNaN(numeric) ? 0 : numeric;
  };

  const cartTotal = cart.reduce((total, cartItem) => {
    return total + getNumericPrice(cartItem.item.price) * cartItem.quantity;
  }, 0);

  const totalItemsCount = cart.reduce((total, i) => total + i.quantity, 0);

  // Checkout submission
  const handleCheckout = () => {
    if (!selectedCustomerId) {
      alert('Please select a customer first.');
      return;
    }
    if (cart.length === 0) return;

    startTransition(async () => {
      try {
        await createInvoiceFromStore(selectedCustomerId, cartTotal);
        setCart([]);
        setCheckoutSuccess(true);
        setTimeout(() => setCheckoutSuccess(false), 5000);
      } catch (err) {
        console.error(err);
        alert('Checkout failed. Please try again.');
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Products Column */}
      <div className="lg:col-span-8 space-y-6">
        <h2 className="text-xl font-bold text-gray-800">Store Products</h2>
        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {items.map((item) => {
              const inCartItem = cart.find((i) => i.item.id === item.id);
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-150 transition-all duration-300 group"
                >
                  <div>
                    {/* Category tag */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-700/10">
                        {item.category}
                      </span>
                      <DeleteItemButton id={item.id} />
                    </div>
                    {/* Product Name */}
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  {/* Pricing and Action */}
                  <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-xl font-extrabold text-gray-900">{item.price}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 active:scale-95 transition-all shadow-sm hover:shadow duration-200 cursor-pointer"
                    >
                      <ShoppingBagIcon className="w-4 h-4" />
                      Add to Cart
                      {inCartItem && (
                        <span className="ml-1 px-2 py-0.5 text-xs bg-blue-800 rounded-full font-bold">
                          {inCartItem.quantity}
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-gray-150 p-6">
            <p className="text-gray-500 font-semibold">No products available in store.</p>
            <p className="text-sm text-gray-400 mt-1">Use the "Add Item" button above to list products.</p>
          </div>
        )}
      </div>

      {/* Cart & Checkout Column */}
      <div className="lg:col-span-4 sticky top-6">
        <div className="rounded-2xl border border-gray-150 bg-white p-6 shadow-md">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
            <div className="flex items-center gap-2">
              <ShoppingBagIcon className="w-6 h-6 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-900">Shopping Cart</h2>
            </div>
            {totalItemsCount > 0 && (
              <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>

          {/* Success Notification */}
          {checkoutSuccess && (
            <div className="mb-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-emerald-800 border border-emerald-100 animate-fade-in">
              <CheckIcon className="w-5 h-5 shrink-0 text-emerald-600" />
              <div className="text-sm font-semibold">
                Checkout complete! Invoice created and added to the billing table.
              </div>
            </div>
          )}

          {/* Cart List */}
          {cart.length > 0 ? (
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {cart.map((cartItem) => {
                const itemPrice = getNumericPrice(cartItem.item.price);
                const subtotal = itemPrice * cartItem.quantity;
                return (
                  <div
                    key={cartItem.item.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-gray-900 truncate">
                        {cartItem.item.name}
                      </h4>
                      <span className="text-xs font-semibold text-gray-400">
                        {cartItem.item.price} each
                      </span>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                      <button
                        onClick={() => updateQuantity(cartItem.item.id, -1)}
                        className="p-1 text-gray-500 hover:text-gray-700 active:scale-90 transition-all cursor-pointer"
                      >
                        <MinusIcon className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-extrabold text-gray-800 w-5 text-center">
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(cartItem.item.id, 1)}
                        className="p-1 text-gray-500 hover:text-gray-700 active:scale-90 transition-all cursor-pointer"
                      >
                        <PlusIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Subtotal & Delete */}
                    <div className="flex items-center gap-2 pl-2">
                      <span className="text-sm font-bold text-gray-900">
                        ${subtotal.toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(cartItem.item.id)}
                        className="text-gray-400 hover:text-red-500 p-1 rounded-lg active:scale-95 transition-all cursor-pointer"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-10 text-gray-400">
              <ShoppingBagIcon className="w-12 h-12 mx-auto text-gray-250 mb-3" />
              <p className="text-sm font-semibold">Your cart is empty</p>
              <p className="text-xs text-gray-400 mt-0.5">Click "Add to Cart" to pick products.</p>
            </div>
          )}

          {/* Pricing Calculations */}
          {cart.length > 0 && (
            <div className="mt-6 pt-5 border-t border-gray-100 space-y-2">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>VAT (0%)</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between border-t border-gray-100 pt-3 text-base font-extrabold text-gray-900">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Select Customer Dropdown */}
          {cart.length > 0 && (
            <div className="mt-6 pt-5 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-700 mb-2 flex items-center gap-1">
                <UserGroupIcon className="w-4 h-4 text-gray-400" />
                Select Customer for Invoice
              </label>
              <select
                required
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-2.5 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-gray-800 font-semibold"
              >
                <option value="" disabled>
                  Pick a customer...
                </option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Checkout Action Button */}
          {cart.length > 0 && (
            <button
              onClick={handleCheckout}
              disabled={isPending || !selectedCustomerId}
              className="mt-6 w-full flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm font-bold text-white shadow-md hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
            >
              <ReceiptPercentIcon className="w-5 h-5" />
              {isPending ? 'Processing Checkout...' : 'Checkout & Create Invoice'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
