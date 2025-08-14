import React, { useState } from 'react';
import { ChevronDown, Search, TrendingUp, TrendingDown, Info } from 'lucide-react';
import { MarketDetails } from './MarketDetails';

export function MarketSelection({ markets, selectedMarket, onMarketSelect }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDetails, setShowDetails] = useState(false);
  
  const filteredMarkets = searchQuery 
    ? markets.filter(market => 
        market.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : markets;
    
  // Determine price trend (this would normally come from real data)
  const getPriceTrend = (market) => {
    // Mock implementation - in a real app, this would compare current price to previous
    const marketId = parseInt(market.id);
    if (marketId % 2 === 0) return 'up';
    if (marketId % 3 === 0) return 'down';
    return 'neutral';
  };
  
  const trend = getPriceTrend(selectedMarket);
  
  const handleSelectMarket = (market) => {
    onMarketSelect(market);
    setIsDropdownOpen(false);
    setSearchQuery('');
  };

  return (
    <div className="bg-surface rounded-lg p-3 sm:p-4 shadow-card">
      <div className="flex justify-between items-center mb-2 sm:mb-3">
        <h2 className="text-base sm:text-lg font-semibold">Select Market</h2>
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="flex items-center text-xs sm:text-sm text-gray-400 hover:text-white"
          aria-expanded={showDetails}
          aria-controls="market-details"
        >
          <Info className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1" />
          <span className="hidden sm:inline">Details</span>
        </button>
      </div>
      
      {/* Custom dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full flex items-center justify-between bg-background border border-white/20 rounded-md p-2 sm:p-3 text-white focus:outline-none focus:border-primary hover:bg-background/80 transition-colors"
          aria-expanded={isDropdownOpen}
          aria-haspopup="listbox"
          aria-labelledby="market-selection-label"
        >
          <span className="truncate text-sm" id="market-selection-label">
            {selectedMarket.description}
          </span>
          <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isDropdownOpen && (
          <div className="absolute z-10 mt-1 w-full bg-surface rounded-md shadow-popover border border-white/10 max-h-60 overflow-auto">
            {/* Search input */}
            <div className="sticky top-0 p-2 bg-surface border-b border-white/10">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search markets..."
                  className="w-full bg-background border border-white/20 rounded-md py-1 pl-8 pr-2 text-sm text-white focus:outline-none focus:border-primary"
                  autoFocus
                />
              </div>
            </div>
            
            {/* Market options */}
            <ul 
              className="py-1" 
              role="listbox" 
              aria-labelledby="market-selection-label"
              tabIndex="-1"
            >
              {filteredMarkets.length > 0 ? (
                filteredMarkets.map((market) => {
                  const isSelected = market.id === selectedMarket.id;
                  const marketTrend = getPriceTrend(market);
                  
                  return (
                    <li 
                      key={market.id}
                      role="option"
                      aria-selected={isSelected}
                      tabIndex="0"
                      className={`px-3 py-2 text-sm cursor-pointer flex items-center justify-between ${
                        isSelected ? 'bg-primary/10 text-white' : 'text-gray-300 hover:bg-white/5'
                      }`}
                      onClick={() => handleSelectMarket(market)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectMarket(market);
                        }
                      }}
                    >
                      <span className="truncate">{market.description}</span>
                      <span className={`ml-2 font-medium ${
                        marketTrend === 'up' ? 'text-success' : 
                        marketTrend === 'down' ? 'text-error' : 
                        'text-gray-400'
                      }`}>
                        ${market.currentPrice}
                      </span>
                    </li>
                  );
                })
              ) : (
                <li className="px-3 py-2 text-sm text-gray-400 text-center">
                  No markets found
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
      
      {/* Market price info */}
      <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-background rounded-md">
        <div className="flex justify-between items-center">
          <span className="text-xs sm:text-sm text-gray-400">Current Price:</span>
          <div className="flex items-center">
            {trend === 'up' && <TrendingUp className="h-4 w-4 text-success mr-1" />}
            {trend === 'down' && <TrendingDown className="h-4 w-4 text-error mr-1" />}
            <span className={`text-lg sm:text-xl font-semibold ${
              trend === 'up' ? 'text-success' : 
              trend === 'down' ? 'text-error' : 
              'text-accent'
            }`}>
              ${selectedMarket.currentPrice}
            </span>
          </div>
        </div>
        <div className="mt-2 text-xs text-gray-500">
          <span>24h Volume: </span>
          <span className="font-medium">$1.2M</span>
          <span className="mx-2">•</span>
          <span>Open Interest: </span>
          <span className="font-medium">$3.5M</span>
        </div>
      </div>
      
      {/* Market details (collapsible) */}
      {showDetails && (
        <div id="market-details" className="mt-3 sm:mt-4 transition-all">
          <MarketDetails market={selectedMarket} />
        </div>
      )}
    </div>
  );
}
