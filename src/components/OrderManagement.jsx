import React from 'react';
import { X, Clock } from 'lucide-react';

export function OrderManagement({ orders, onCancelOrder, hasPaid }) {
  if (orders.length === 0) {
    return (
      <div className="bg-surface rounded-lg p-8 shadow-card text-center">
        <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Open Orders</h3>
        <p className="text-gray-400">Place your first limit order to get started</p>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card">
      <h3 className="text-lg font-semibold mb-4">Open Orders</h3>
      
      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="bg-background rounded-md p-4 border border-white/10">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  order.type === 'buy' 
                    ? 'bg-success/20 text-success' 
                    : 'bg-error/20 text-error'
                }`}>
                  {order.type.toUpperCase()}
                </span>
                <span className="text-sm font-medium">${order.price.toFixed(2)}</span>
              </div>
              <button
                onClick={() => onCancelOrder(order.id)}
                className="p-1 text-gray-400 hover:text-error transition-colors"
                title={hasPaid ? 'Cancel Order' : 'Pay $0.25 to Cancel'}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Quantity:</span>
                <span className="ml-2 font-medium">{order.quantity.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-gray-400">Total:</span>
                <span className="ml-2 font-medium">
                  ${(order.price * order.quantity).toFixed(2)}
                </span>
              </div>
            </div>
            
            <div className="mt-2 text-xs text-gray-500">
              {new Date(order.timestamp).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}