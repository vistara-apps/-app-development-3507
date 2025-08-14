import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { MarketSelection } from './components/MarketSelection';
import { OrderBook } from './components/OrderBook';
import { OrderForm } from './components/OrderForm';
import { OrderManagement } from './components/OrderManagement';
import { OrderHistory } from './components/OrderHistory';
import { ToastContainer } from './components/Toast';
import { usePaymentContext } from './hooks/usePaymentContext';
import { useToast } from './hooks/useToast';
import { mockMarkets } from './data/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('trade');
  const [selectedMarket, setSelectedMarket] = useState(mockMarkets[0]);
  const [orders, setOrders] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);
  const [hasPaid, setHasPaid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { createSession } = usePaymentContext();
  const { toasts, addToast, removeToast, success, error, warning, info } = useToast();

  // Load saved data from localStorage on initial load
  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem('basetrade_orders');
      const savedHistory = localStorage.getItem('basetrade_history');
      const savedHasPaid = localStorage.getItem('basetrade_hasPaid');
      
      if (savedOrders) setOrders(JSON.parse(savedOrders));
      if (savedHistory) setOrderHistory(JSON.parse(savedHistory));
      if (savedHasPaid) setHasPaid(JSON.parse(savedHasPaid));
    } catch (err) {
      console.error('Error loading saved data:', err);
    }
  }, []);

  // Save data to localStorage when it changes
  useEffect(() => {
    try {
      localStorage.setItem('basetrade_orders', JSON.stringify(orders));
      localStorage.setItem('basetrade_history', JSON.stringify(orderHistory));
      localStorage.setItem('basetrade_hasPaid', JSON.stringify(hasPaid));
    } catch (err) {
      console.error('Error saving data:', err);
    }
  }, [orders, orderHistory, hasPaid]);

  const handlePayment = async (amount) => {
    setIsLoading(true);
    
    try {
      await createSession();
      setHasPaid(true);
      success(`Payment of $${amount} successful!`);
    } catch (error) {
      console.error('Payment failed:', error);
      error('Payment failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlaceOrder = async (orderData) => {
    if (!hasPaid) {
      await handlePayment(0.99);
      if (!hasPaid) return; // If payment failed, don't place order
    }

    const newOrder = {
      id: Date.now().toString(),
      ...orderData,
      marketId: selectedMarket.id,
      status: 'open',
      timestamp: new Date().toISOString(),
    };
    
    setOrders(prev => [...prev, newOrder]);
    success(`${orderData.type.toUpperCase()} order placed successfully!`);
    
    // Simulate order being filled (for demo purposes)
    if (Math.random() > 0.7) {
      setTimeout(() => {
        handleOrderFilled(newOrder.id);
      }, 5000 + Math.random() * 10000);
    }
    
    return newOrder;
  };

  const handleOrderFilled = (orderId) => {
    const filledOrder = orders.find(order => order.id === orderId);
    if (filledOrder) {
      setOrders(prev => prev.filter(order => order.id !== orderId));
      setOrderHistory(prev => [...prev, { ...filledOrder, status: 'filled' }]);
      success(`Order filled: ${filledOrder.type.toUpperCase()} ${filledOrder.quantity} @ $${filledOrder.price}`);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!hasPaid) {
      await handlePayment(0.25);
      if (!hasPaid) return; // If payment failed, don't cancel order
    }

    const cancelledOrder = orders.find(order => order.id === orderId);
    if (cancelledOrder) {
      setOrders(prev => prev.filter(order => order.id !== orderId));
      setOrderHistory(prev => [...prev, { ...cancelledOrder, status: 'cancelled' }]);
      info(`Order cancelled successfully`);
    }
    
    return true;
  };

  const handleMarketSelect = (market) => {
    setSelectedMarket(market);
    info(`Switched to market: ${market.description}`);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'trade':
        return (
          <div className="space-y-4 sm:space-y-6">
            <MarketSelection 
              markets={mockMarkets}
              selectedMarket={selectedMarket}
              onMarketSelect={handleMarketSelect}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <OrderBook 
                market={selectedMarket} 
                onSelectPrice={(price) => {
                  // This would be implemented to allow clicking on order book prices
                  // to set them in the order form
                }}
              />
              <OrderForm 
                market={selectedMarket}
                onPlaceOrder={handlePlaceOrder}
                hasPaid={hasPaid}
                isLoading={isLoading}
              />
            </div>
          </div>
        );
      case 'orders':
        return (
          <OrderManagement 
            orders={orders}
            onCancelOrder={handleCancelOrder}
            hasPaid={hasPaid}
          />
        );
      case 'history':
        return <OrderHistory orderHistory={orderHistory} />;
      default:
        return null;
    }
  };

  return (
    <>
      <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
        {renderContent()}
      </AppShell>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </>
  );
}

export default App;
