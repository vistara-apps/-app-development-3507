import React from 'react';
import { TrendingUp, TrendingDown, Users, DollarSign, BarChart2 } from 'lucide-react';

export function MarketDetails({ market }) {
  // In a real app, this data would come from an API
  const mockMarketDetails = {
    volume24h: '$1.2M',
    openInterest: '$3.5M',
    participants: 245,
    priceChange24h: market.id % 2 === 0 ? 0.05 : -0.03,
    liquidityScore: 8.2,
  };
  
  const { volume24h, openInterest, participants, priceChange24h, liquidityScore } = mockMarketDetails;
  
  const isPriceUp = priceChange24h > 0;
  const priceChangePercent = Math.abs(priceChange24h * 100).toFixed(2);
  
  return (
    <div className="bg-background rounded-md p-3 sm:p-4 space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-medium text-gray-300">Market Details</h3>
        <div className="flex items-center">
          {isPriceUp ? (
            <TrendingUp className="h-4 w-4 text-success mr-1" />
          ) : (
            <TrendingDown className="h-4 w-4 text-error mr-1" />
          )}
          <span className={`text-sm font-medium ${isPriceUp ? 'text-success' : 'text-error'}`}>
            {isPriceUp ? '+' : '-'}{priceChangePercent}%
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-surface/50 rounded-md p-2">
          <div className="flex items-center text-xs text-gray-400 mb-1">
            <DollarSign className="h-3 w-3 mr-1" />
            <span>24h Volume</span>
          </div>
          <div className="text-sm font-medium">{volume24h}</div>
        </div>
        
        <div className="bg-surface/50 rounded-md p-2">
          <div className="flex items-center text-xs text-gray-400 mb-1">
            <BarChart2 className="h-3 w-3 mr-1" />
            <span>Open Interest</span>
          </div>
          <div className="text-sm font-medium">{openInterest}</div>
        </div>
        
        <div className="bg-surface/50 rounded-md p-2">
          <div className="flex items-center text-xs text-gray-400 mb-1">
            <Users className="h-3 w-3 mr-1" />
            <span>Participants</span>
          </div>
          <div className="text-sm font-medium">{participants}</div>
        </div>
        
        <div className="bg-surface/50 rounded-md p-2">
          <div className="flex items-center text-xs text-gray-400 mb-1">
            <DollarSign className="h-3 w-3 mr-1" />
            <span>Liquidity Score</span>
          </div>
          <div className="text-sm font-medium">{liquidityScore}/10</div>
        </div>
      </div>
    </div>
  );
}

