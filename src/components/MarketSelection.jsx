import React from 'react';
import { ChevronDown } from 'lucide-react';

export function MarketSelection({ markets, selectedMarket, onMarketSelect }) {
  return (
    <div className="bg-surface rounded-lg p-4 shadow-card">
      <h2 className="text-lg font-semibold mb-3">Select Market</h2>
      <div className="relative">
        <select 
          value={selectedMarket.id}
          onChange={(e) => {
            const market = markets.find(m => m.id === e.target.value);
            onMarketSelect(market);
          }}
          className="w-full bg-background border border-white/20 rounded-md p-3 text-white focus:outline-none focus:border-primary appearance-none"
        >
          {markets.map((market) => (
            <option key={market.id} value={market.id} className="bg-background">
              {market.description}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
      </div>
      
      <div className="mt-4 p-3 bg-background rounded-md">
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Current Price:</span>
          <span className="text-xl font-semibold text-accent">
            ${selectedMarket.currentPrice}
          </span>
        </div>
      </div>
    </div>
  );
}