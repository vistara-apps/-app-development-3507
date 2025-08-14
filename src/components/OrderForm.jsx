import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export function OrderForm({ market, onPlaceOrder, hasPaid }) {
  const [orderType, setOrderType] = useState('buy');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!price || !quantity) return;

    onPlaceOrder({
      type: orderType,
      price: parseFloat(price),
      quantity: parseInt(quantity),
    });

    // Reset form
    setPrice('');
    setQuantity('');
  };

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card">
      <h3 className="text-lg font-semibold mb-4">Place Limit Order</h3>
      
      {/* Order Type Toggle */}
      <div className="flex bg-background rounded-md p-1 mb-4">
        <button
          type="button"
          onClick={() => setOrderType('buy')}
          className={`flex-1 py-2 px-4 rounded text-sm font-medium transition-colors ${
            orderType === 'buy'
              ? 'bg-success text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Plus className="h-4 w-4 inline mr-1" />
          Buy
        </button>
        <button
          type="button"
          onClick={() => setOrderType('sell')}
          className={`flex-1 py-2 px-4 rounded text-sm font-medium transition-colors ${
            orderType === 'sell'
              ? 'bg-error text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Minus className="h-4 w-4 inline mr-1" />
          Sell
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Price Input */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Price ($)
          </label>
          <input
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            className="w-full bg-background border border-white/20 rounded-md p-3 text-white focus:outline-none focus:border-primary"
          />
        </div>

        {/* Quantity Input */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Quantity
          </label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="0"
            className="w-full bg-background border border-white/20 rounded-md p-3 text-white focus:outline-none focus:border-primary"
          />
        </div>

        {/* Order Summary */}
        {price && quantity && (
          <div className="bg-background rounded-md p-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Total:</span>
              <span className="font-semibold">
                ${(parseFloat(price) * parseInt(quantity)).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Fee:</span>
              <span className="text-warning">$0.99</span>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!price || !quantity}
          className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
            orderType === 'buy'
              ? 'bg-success hover:bg-success/80 disabled:bg-success/50'
              : 'bg-error hover:bg-error/80 disabled:bg-error/50'
          } text-white disabled:cursor-not-allowed`}
        >
          {hasPaid ? `Place ${orderType} Order` : `Pay $0.99 & Place Order`}
        </button>
      </form>
    </div>
  );
}