import React, { useState } from 'react';
import { Archive, Filter, ChevronDown, AlertCircle, Calendar, Download } from 'lucide-react';

export function OrderHistory({ orderHistory }) {
  const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'filled', 'cancelled'
  const [filterType, setFilterType] = useState('all'); // 'all', 'buy', 'sell'
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const filteredHistory = orderHistory.filter(order => {
    const statusMatch = filterStatus === 'all' || order.status === filterStatus;
    const typeMatch = filterType === 'all' || order.type === filterType;
    return statusMatch && typeMatch;
  });
  
  // Group orders by date for better organization
  const groupedOrders = filteredHistory.reduce((groups, order) => {
    const date = new Date(order.timestamp).toLocaleDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(order);
    return groups;
  }, {});
  
  // Sort dates in descending order (newest first)
  const sortedDates = Object.keys(groupedOrders).sort((a, b) => {
    return new Date(b) - new Date(a);
  });
  
  if (orderHistory.length === 0) {
    return (
      <div className="bg-surface rounded-lg p-6 sm:p-8 shadow-card text-center">
        <Archive className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
        <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">No Order History</h3>
        <p className="text-sm text-gray-400">Your completed and cancelled orders will appear here</p>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-3 sm:p-4 shadow-card">
      <div className="flex justify-between items-center mb-3 sm:mb-4">
        <h3 className="text-base sm:text-lg font-semibold">Order History</h3>
        
        <div className="flex space-x-2">
          {/* Export button */}
          <button
            type="button"
            className="flex items-center space-x-1 px-2 py-1 rounded-md bg-background text-xs sm:text-sm text-gray-300 hover:bg-background/80"
            aria-label="Export history"
          >
            <Download className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
          
          {/* Filter dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center space-x-1 px-2 py-1 rounded-md bg-background text-xs sm:text-sm text-gray-300 hover:bg-background/80"
              aria-expanded={isFilterOpen}
              aria-haspopup="true"
            >
              <Filter className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Filter</span>
              <ChevronDown className={`h-3 w-3 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isFilterOpen && (
              <div className="absolute right-0 mt-1 w-48 bg-surface rounded-md shadow-popover border border-white/10 z-10">
                <div className="p-2">
                  <div className="mb-2">
                    <h4 className="text-xs font-medium text-gray-400 mb-1">Status</h4>
                    <div className="space-y-1">
                      <button
                        className={`w-full text-left px-2 py-1 rounded text-xs ${filterStatus === 'all' ? 'bg-primary/10 text-white' : 'text-gray-300 hover:bg-white/5'}`}
                        onClick={() => setFilterStatus('all')}
                      >
                        All Statuses
                      </button>
                      <button
                        className={`w-full text-left px-2 py-1 rounded text-xs ${filterStatus === 'filled' ? 'bg-primary/10 text-white' : 'text-gray-300 hover:bg-white/5'}`}
                        onClick={() => setFilterStatus('filled')}
                      >
                        Filled
                      </button>
                      <button
                        className={`w-full text-left px-2 py-1 rounded text-xs ${filterStatus === 'cancelled' ? 'bg-primary/10 text-white' : 'text-gray-300 hover:bg-white/5'}`}
                        onClick={() => setFilterStatus('cancelled')}
                      >
                        Cancelled
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-medium text-gray-400 mb-1">Type</h4>
                    <div className="space-y-1">
                      <button
                        className={`w-full text-left px-2 py-1 rounded text-xs ${filterType === 'all' ? 'bg-primary/10 text-white' : 'text-gray-300 hover:bg-white/5'}`}
                        onClick={() => setFilterType('all')}
                      >
                        All Types
                      </button>
                      <button
                        className={`w-full text-left px-2 py-1 rounded text-xs ${filterType === 'buy' ? 'bg-primary/10 text-white' : 'text-gray-300 hover:bg-white/5'}`}
                        onClick={() => setFilterType('buy')}
                      >
                        Buy Orders
                      </button>
                      <button
                        className={`w-full text-left px-2 py-1 rounded text-xs ${filterType === 'sell' ? 'bg-primary/10 text-white' : 'text-gray-300 hover:bg-white/5'}`}
                        onClick={() => setFilterType('sell')}
                      >
                        Sell Orders
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-2 pt-2 border-t border-white/10 flex justify-end">
                    <button
                      className="px-2 py-1 text-xs bg-primary/20 text-primary rounded hover:bg-primary/30"
                      onClick={() => {
                        setFilterStatus('all');
                        setFilterType('all');
                        setIsFilterOpen(false);
                      }}
                    >
                      Reset Filters
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {filteredHistory.length === 0 ? (
        <div className="bg-background rounded-md p-4 text-center">
          <AlertCircle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-400">No matching orders found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedDates.map(date => (
            <div key={date}>
              <div className="flex items-center mb-2">
                <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 mr-2" />
                <h4 className="text-xs sm:text-sm font-medium text-gray-300">{date}</h4>
              </div>
              
              <div className="space-y-2">
                {groupedOrders[date].map((order) => (
                  <div key={order.id} className="bg-background rounded-md p-3 sm:p-4 border border-white/10">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          order.type === 'buy' 
                            ? 'bg-success/20 text-success' 
                            : 'bg-error/20 text-error'
                        }`}>
                          {order.type.toUpperCase()}
                        </span>
                        <span className="text-xs sm:text-sm font-medium">${order.price.toFixed(2)}</span>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        order.status === 'filled'
                          ? 'bg-accent/20 text-accent'
                          : 'bg-warning/20 text-warning'
                      }`}>
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <span className="text-gray-400">Quantity:</span>
                        <span className="ml-1 sm:ml-2 font-medium">{order.quantity.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Total:</span>
                        <span className="ml-1 sm:ml-2 font-medium">
                          ${(order.price * order.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-2 text-xs text-gray-500">
                      {new Date(order.timestamp).toLocaleTimeString(undefined, {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
