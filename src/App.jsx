import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { MarketSelection } from './components/MarketSelection';
import { OrderBook } from './components/OrderBook';
import { OrderForm } from './components/OrderForm';
import { OrderManagement } from './components/OrderManagement';
import { OrderHistory } from './components/OrderHistory';
import { usePaymentContext } from './hooks/usePaymentContext';
import { mockMarkets } from './data/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('trade');
  const [selectedMarket, setSelectedMarket] = useState(mockMarkets[0]);
  const [orders, setOrders] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);
  const [hasPaid, setHasPaid] = useState(false);

  const { createSession } = usePaymentContext();

  const handlePayment = async (amount) => {
    try {
      await createSession();
      setHasPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handlePlaceOrder = (orderData) => {
    if (!hasPaid) {
      handlePayment(0.99);
      return;
    }

    const newOrder = {
      id: Date.now().toString(),
      ...orderData,
      marketId: selectedMarket.id,
      status: 'open',
      timestamp: new Date().toISOString(),
    };
    setOrders(prev => [...prev, newOrder]);
  };

  const handleCancelOrder = (orderId) => {
    if (!hasPaid) {
      handlePayment(0.25);
      return;
    }

    setOrders(prev => prev.filter(order => order.id !== orderId));
    const cancelledOrder = orders.find(order => order.id === orderId);
    if (cancelledOrder) {
      setOrderHistory(prev => [...prev, { ...cancelledOrder, status: 'cancelled' }]);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'trade':
        return (
          <div className="space-y-6">
            <MarketSelection 
              markets={mockMarkets}
              selectedMarket={selectedMarket}
              onMarketSelect={setSelectedMarket}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <OrderBook market={selectedMarket} />
              <OrderForm 
                market={selectedMarket}
                onPlaceOrder={handlePlaceOrder}
                hasPaid={hasPaid}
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
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}

export default App;