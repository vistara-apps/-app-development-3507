import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export function OrderBook({ market }) {
  const [isAsksCollapsed, setIsAsksCollapsed] = useState(false);
  const [isBidsCollapsed, setIsBidsCollapsed] = useState(false);
  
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
  
  // Calculate spread
  const lowestAsk = Math.min(...mockOrderBook.asks.map(ask => ask.price));
  const highestBid = Math.max(...mockOrderBook.bids.map(bid => bid.price));
  const spread = lowestAsk - highestBid;
  const spreadPercentage = (spread / lowestAsk) * 100;

  return (
    <div className="bg-surface rounded-lg p-3 sm:p-4 shadow-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base sm:text-lg font-semibold">Order Book</h3>
        <div className="flex space-x-2 text-xs">
          <button 
            className="px-2 py-1 rounded bg-background hover:bg-background/80 text-gray-300"
            onClick={() => {
              setIsAsksCollapsed(false);
              setIsBidsCollapsed(false);
            }}
          >
            All
          </button>
          <button 
            className="px-2 py-1 rounded bg-background hover:bg-background/80 text-error"
            onClick={() => {
              setIsAsksCollapsed(false);
              setIsBidsCollapsed(true);
            }}
          >
            Asks
          </button>
          <button 
            className="px-2 py-1 rounded bg-background hover:bg-background/80 text-success"
            onClick={() => {
              setIsAsksCollapsed(true);
              setIsBidsCollapsed(false);
            }}
          >
            Bids
          </button>
        </div>
      </div>
      
      {/* Asks */}
      {!isAsksCollapsed && (
        <div className="mb-3">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-error flex items-center">
              Asks
              <button 
                onClick={() => setIsAsksCollapsed(!isAsksCollapsed)}
                className="ml-2 p-1 rounded-full hover:bg-white/5"
                aria-label={isAsksCollapsed ? "Expand asks" : "Collapse asks"}
              >
                {isAsksCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
              </button>
            </h4>
            <div className="grid grid-cols-3 text-xs text-gray-400 px-2 w-full max-w-[200px]">
              <span>Price</span>
              <span className="text-right">Size</span>
              <span className="text-right">Total</span>
            </div>
          </div>
          <div className="max-h-[180px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
            {mockOrderBook.asks.reverse().map((ask, index) => (
              <div 
                key={index} 
                className="relative grid grid-cols-3 text-xs sm:text-sm py-1 px-2 hover:bg-white/5 cursor-pointer active:bg-white/10 transition-colors"
                role="button"
                tabIndex={0}
                aria-label={`Ask: ${ask.price.toFixed(2)}, Size: ${ask.size}`}
              >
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
        </div>
      )}

      {/* Spread */}
      <div className="border-t border-b border-white/10 py-2 mb-3">
        <div className="flex justify-between items-center px-2">
          <span className="text-xs text-gray-400">Spread: </span>
          <div>
            <span className="text-sm font-semibold">${spread.toFixed(4)}</span>
            <span className="text-xs text-gray-400 ml-1">({spreadPercentage.toFixed(2)}%)</span>
          </div>
        </div>
      </div>

      {/* Bids */}
      {!isBidsCollapsed && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-success flex items-center">
              Bids
              <button 
                onClick={() => setIsBidsCollapsed(!isBidsCollapsed)}
                className="ml-2 p-1 rounded-full hover:bg-white/5"
                aria-label={isBidsCollapsed ? "Expand bids" : "Collapse bids"}
              >
                {isBidsCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
              </button>
            </h4>
            <div className="grid grid-cols-3 text-xs text-gray-400 px-2 w-full max-w-[200px]">
              <span>Price</span>
              <span className="text-right">Size</span>
              <span className="text-right">Total</span>
            </div>
          </div>
          <div className="max-h-[180px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
            {mockOrderBook.bids.map((bid, index) => (
              <div 
                key={index} 
                className="relative grid grid-cols-3 text-xs sm:text-sm py-1 px-2 hover:bg-white/5 cursor-pointer active:bg-white/10 transition-colors"
                role="button"
                tabIndex={0}
                aria-label={`Bid: ${bid.price.toFixed(2)}, Size: ${bid.size}`}
              >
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
      )}
    </div>
  );
}
