'use client';

import React, { useContext } from 'react';
import Link from 'next/link';
import { CartContext } from '@/context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <p className="text-gray-700 mb-4">Your cart is empty.</p>
        <Link
          href="/"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Your Cart</h2>
        <button
          className="text-red-600 hover:underline"
          onClick={clearCart}
        >
          Clear cart
        </button>
      </div>
      <ul className="divide-y divide-gray-200">
        {cartItems.map((item) => (
          <li key={item.id} className="py-4 flex gap-4 items-center">
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-20 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{item.name}</h3>
                <span className="font-medium">${item.price.toFixed(2)}</span>
              </div>
              <p className="text-sm text-gray-600">
                Color: {item.color} · Size: {item.size} · Qty: {item.quantity}
              </p>
            </div>
            <button
              className="text-sm text-red-600 hover:underline"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-end mt-6">
        <div className="text-lg font-bold">Total: ${totalPrice.toFixed(2)}</div>
      </div>
    </div>
  );
}


