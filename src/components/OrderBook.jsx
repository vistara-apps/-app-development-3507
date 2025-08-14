import React from 'react';

export function OrderBook({ market }) {
  const mockOrderBook = {
    bids: [
      { price: 0.48, size: 1500, total: 1500 },
      { price: 0.47, size: 2300, total: 3800 },
      { price: 0.46, size: 1800, total: 5600 },
      { price: 0.45, size: 2100, total: 7700 },
      { price: 0.44, size: 1200, total: 8900 },
    ],
    asks: [
      { price: 0.52, size: 1200, total: 1200 },
      { price: 0.53, size: 1800, total: 3000 },
      { price: 0.54, size: 2100, total: 5100 },
      { price: 0.55, size: 1500, total: 6600 },
      { price: 0.56, size: 2300, total: 8900 },
    ]
  };

  const maxTotal = Math.max(
    ...mockOrderBook.bids.map(bid => bid.total),
    ...mockOrderBook.asks.map(ask => ask.total)
  );

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card">
      <h3 className="text-lg font-semibold mb-4">Order Book</h3>
      
      {/* Asks */}
      <div className="mb-4">
        <div className="grid grid-cols-3 text-xs text-gray-400 mb-2 px-2">
          <span>Price</span>
          <span className="text-right">Size</span>
          <span className="text-right">Total</span>
        </div>
        {mockOrderBook.asks.reverse().map((ask, index) => (
          <div key={index} className="relative grid grid-cols-3 text-sm py-1 px-2 hover:bg-white/5">
            <div 
              className="absolute inset-0 bg-error/10" 
              style={{ width: `${(ask.total / maxTotal) * 100}%` }}
            />
            <span className="relative text-error">${ask.price.toFixed(2)}</span>
            <span className="relative text-right">{ask.size.toLocaleString()}</span>
            <span className="relative text-right text-gray-400">{ask.total.toLocaleString()}</span>
          </div>
        ))}
      </div>

      {/* Spread */}
      <div className="border-t border-b border-white/10 py-2 mb-4">
        <div className="text-center">
          <span className="text-xs text-gray-400">Spread: </span>
          <span className="text-sm font-semibold">$0.04</span>
        </div>
      </div>

      {/* Bids */}
      <div>
        {mockOrderBook.bids.map((bid, index) => (
          <div key={index} className="relative grid grid-cols-3 text-sm py-1 px-2 hover:bg-white/5">
            <div 
              className="absolute inset-0 bg-success/10" 
              style={{ width: `${(bid.total / maxTotal) * 100}%` }}
            />
            <span className="relative text-success">${bid.price.toFixed(2)}</span>
            <span className="relative text-right">{bid.size.toLocaleString()}</span>
            <span className="relative text-right text-gray-400">{bid.total.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}