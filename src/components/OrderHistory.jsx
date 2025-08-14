import React from 'react';
import { Archive } from 'lucide-react';

export function OrderHistory({ orderHistory }) {
  if (orderHistory.length === 0) {
    return (
      <div className="bg-surface rounded-lg p-8 shadow-card text-center">
        <Archive className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Order History</h3>
        <p className="text-gray-400">Your completed and cancelled orders will appear here</p>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card">
      <h3 className="text-lg font-semibold mb-4">Order History</h3>
      
      <div className="space-y-3">
        {orderHistory.map((order) => (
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
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                order.status === 'filled'
                  ? 'bg-accent/20 text-accent'
                  : 'bg-warning/20 text-warning'
              }`}>
                {order.status.toUpperCase()}
              </span>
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