import React, { useState } from 'react';
import { X, Clock, AlertCircle, Filter, ChevronDown } from 'lucide-react';

export function OrderManagement({ orders, onCancelOrder, hasPaid }) {
  const [isConfirmingCancel, setIsConfirmingCancel] = useState(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const [filterType, setFilterType] = useState('all'); // 'all', 'buy', 'sell'
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const filteredOrders = orders.filter(order => {
    if (filterType === 'all') return true;
    return order.type === filterType;
  });
  
  const handleCancelOrder = async (orderId) => {
    setIsConfirmingCancel(null);
    setIsCancelling(true);
    
    try {
      await onCancelOrder(orderId);
    } catch (error) {
      console.error('Error cancelling order:', error);
    } finally {
      setIsCancelling(false);
    }
  };
  
  if (orders.length === 0) {
    return (
      <div className="bg-surface rounded-lg p-6 sm:p-8 shadow-card text-center">
        <Clock className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
        <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">No Open Orders</h3>
        <p className="text-sm text-gray-400">Place your first limit order to get started</p>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-3 sm:p-4 shadow-card">
      <div className="flex justify-between items-center mb-3 sm:mb-4">
        <h3 className="text-base sm:text-lg font-semibold">Open Orders</h3>
        
        {/* Filter dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center space-x-1 px-2 py-1 rounded-md bg-background text-sm text-gray-300 hover:bg-background/80"
            aria-expanded={isFilterOpen}
            aria-haspopup="true"
          >
            <Filter className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Filter</span>
            <ChevronDown className={`h-3 w-3 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isFilterOpen && (
            <div className="absolute right-0 mt-1 w-32 bg-surface rounded-md shadow-popover border border-white/10 z-10">
              <div className="py-1">
                <button
                  className={`w-full text-left px-3 py-2 text-xs sm:text-sm ${filterType === 'all' ? 'bg-primary/10 text-white' : 'text-gray-300 hover:bg-white/5'}`}
                  onClick={() => {
                    setFilterType('all');
                    setIsFilterOpen(false);
                  }}
                >
                  All Orders
                </button>
                <button
                  className={`w-full text-left px-3 py-2 text-xs sm:text-sm ${filterType === 'buy' ? 'bg-primary/10 text-white' : 'text-gray-300 hover:bg-white/5'}`}
                  onClick={() => {
                    setFilterType('buy');
                    setIsFilterOpen(false);
                  }}
                >
                  Buy Orders
                </button>
                <button
                  className={`w-full text-left px-3 py-2 text-xs sm:text-sm ${filterType === 'sell' ? 'bg-primary/10 text-white' : 'text-gray-300 hover:bg-white/5'}`}
                  onClick={() => {
                    setFilterType('sell');
                    setIsFilterOpen(false);
                  }}
                >
                  Sell Orders
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {filteredOrders.length === 0 ? (
        <div className="bg-background rounded-md p-4 text-center">
          <AlertCircle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-400">No {filterType !== 'all' ? filterType : ''} orders found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((order) => (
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
                
                {isConfirmingCancel === order.id ? (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setIsConfirmingCancel(null)}
                      className="px-2 py-1 text-xs bg-background border border-white/20 rounded-md text-gray-300 hover:bg-white/5"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleCancelOrder(order.id)}
                      className="px-2 py-1 text-xs bg-error/20 border border-error/30 rounded-md text-error hover:bg-error/30"
                    >
                      Confirm
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsConfirmingCancel(order.id)}
                    disabled={isCancelling}
                    className="p-1 text-gray-400 hover:text-error transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title={hasPaid ? 'Cancel Order' : 'Pay $0.25 to Cancel'}
                    aria-label={hasPaid ? 'Cancel Order' : 'Pay $0.25 to Cancel'}
                  >
                    <X className="h-3 w-3 sm:h-4 sm:w-4" />
                  </button>
                )}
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
                {new Date(order.timestamp).toLocaleString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
