import React, { useState, useEffect } from 'react';
import { Plus, Minus, ArrowUp, ArrowDown, Info, DollarSign, Hash } from 'lucide-react';

export function OrderForm({ market, onPlaceOrder, hasPaid }) {
  const [orderType, setOrderType] = useState('buy');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [priceError, setPriceError] = useState('');
  const [quantityError, setQuantityError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Update price when market changes
  useEffect(() => {
    if (market && market.currentPrice) {
      setPrice(market.currentPrice.toString());
    }
  }, [market]);

  const validatePrice = (value) => {
    if (!value) {
      setPriceError('Price is required');
      return false;
    }
    
    const numValue = parseFloat(value);
    if (isNaN(numValue) || numValue <= 0) {
      setPriceError('Price must be greater than 0');
      return false;
    }
    
    setPriceError('');
    return true;
  };

  const validateQuantity = (value) => {
    if (!value) {
      setQuantityError('Quantity is required');
      return false;
    }
    
    const numValue = parseInt(value);
    if (isNaN(numValue) || numValue <= 0) {
      setQuantityError('Quantity must be greater than 0');
      return false;
    }
    
    setQuantityError('');
    return true;
  };

  const handlePriceChange = (e) => {
    const value = e.target.value;
    setPrice(value);
    if (value) validatePrice(value);
  };

  const handleQuantityChange = (e) => {
    const value = e.target.value;
    setQuantity(value);
    if (value) validateQuantity(value);
  };

  const adjustPrice = (amount) => {
    const currentPrice = parseFloat(price) || 0;
    const newPrice = Math.max(0.01, currentPrice + amount).toFixed(2);
    setPrice(newPrice);
    validatePrice(newPrice);
  };

  const adjustQuantity = (amount) => {
    const currentQty = parseInt(quantity) || 0;
    const newQty = Math.max(1, currentQty + amount);
    setQuantity(newQty.toString());
    validateQuantity(newQty.toString());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate inputs
    const isPriceValid = validatePrice(price);
    const isQuantityValid = validateQuantity(quantity);
    
    if (!isPriceValid || !isQuantityValid) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      await onPlaceOrder({
        type: orderType,
        price: parseFloat(price),
        quantity: parseInt(quantity),
      });

      // Reset form on success
      setQuantity('');
      // Don't reset price to make it easier to place multiple orders
    } catch (error) {
      console.error('Error placing order:', error);
      // Error handling would be implemented here
    } finally {
      setIsSubmitting(false);
    }
  };

  const total = price && quantity ? parseFloat(price) * parseInt(quantity) : 0;

  return (
    <div className="bg-surface rounded-lg p-3 sm:p-4 shadow-card">
      <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Place Limit Order</h3>
      
      {/* Order Type Toggle */}
      <div className="flex bg-background rounded-md p-1 mb-4">
        <button
          type="button"
          onClick={() => setOrderType('buy')}
          className={`flex-1 py-2 px-3 sm:px-4 rounded text-xs sm:text-sm font-medium transition-colors ${
            orderType === 'buy'
              ? 'bg-success text-white'
              : 'text-gray-400 hover:text-white'
          }`}
          aria-pressed={orderType === 'buy'}
          aria-label="Buy order"
        >
          <Plus className="h-3 w-3 sm:h-4 sm:w-4 inline mr-1" />
          Buy
        </button>
        <button
          type="button"
          onClick={() => setOrderType('sell')}
          className={`flex-1 py-2 px-3 sm:px-4 rounded text-xs sm:text-sm font-medium transition-colors ${
            orderType === 'sell'
              ? 'bg-error text-white'
              : 'text-gray-400 hover:text-white'
          }`}
          aria-pressed={orderType === 'sell'}
          aria-label="Sell order"
        >
          <Minus className="h-3 w-3 sm:h-4 sm:w-4 inline mr-1" />
          Sell
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
        {/* Price Input */}
        <div>
          <div className="flex justify-between items-center mb-1 sm:mb-2">
            <label htmlFor="price-input" className="block text-xs sm:text-sm font-medium text-gray-300">
              Price ($)
            </label>
            <div className="flex items-center space-x-1">
              <button
                type="button"
                onClick={() => adjustPrice(-0.01)}
                className="p-1 rounded-md bg-background text-gray-400 hover:text-white"
                aria-label="Decrease price"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => adjustPrice(0.01)}
                className="p-1 rounded-md bg-background text-gray-400 hover:text-white"
                aria-label="Increase price"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
            </div>
          </div>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              id="price-input"
              type="number"
              step="0.01"
              min="0.01"
              value={price}
              onChange={handlePriceChange}
              onBlur={() => validatePrice(price)}
              placeholder="0.00"
              className={`w-full bg-background border ${priceError ? 'border-error' : 'border-white/20'} rounded-md py-2 pl-9 pr-3 text-white focus:outline-none focus:border-primary`}
              aria-invalid={!!priceError}
              aria-describedby={priceError ? "price-error" : undefined}
            />
          </div>
          {priceError && (
            <p id="price-error" className="mt-1 text-xs text-error">
              {priceError}
            </p>
          )}
        </div>

        {/* Quantity Input */}
        <div>
          <div className="flex justify-between items-center mb-1 sm:mb-2">
            <label htmlFor="quantity-input" className="block text-xs sm:text-sm font-medium text-gray-300">
              Quantity
            </label>
            <div className="flex items-center space-x-1">
              <button
                type="button"
                onClick={() => adjustQuantity(-10)}
                className="p-1 rounded-md bg-background text-gray-400 hover:text-white"
                aria-label="Decrease quantity by 10"
              >
                <ArrowDown className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => adjustQuantity(10)}
                className="p-1 rounded-md bg-background text-gray-400 hover:text-white"
                aria-label="Increase quantity by 10"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
            </div>
          </div>
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              id="quantity-input"
              type="number"
              min="1"
              value={quantity}
              onChange={handleQuantityChange}
              onBlur={() => validateQuantity(quantity)}
              placeholder="0"
              className={`w-full bg-background border ${quantityError ? 'border-error' : 'border-white/20'} rounded-md py-2 pl-9 pr-3 text-white focus:outline-none focus:border-primary`}
              aria-invalid={!!quantityError}
              aria-describedby={quantityError ? "quantity-error" : undefined}
            />
          </div>
          {quantityError && (
            <p id="quantity-error" className="mt-1 text-xs text-error">
              {quantityError}
            </p>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-background rounded-md p-3 space-y-2">
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-gray-400">Total:</span>
            <span className="font-semibold">
              ${total.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-xs sm:text-sm">
            <div className="flex items-center">
              <span className="text-gray-400">Fee:</span>
              <div className="relative ml-1">
                <button
                  type="button"
                  className="text-gray-400 hover:text-white"
                  onMouseEnter={() => setShowTooltip(true)}
                  onMouseLeave={() => setShowTooltip(false)}
                  onClick={() => setShowTooltip(!showTooltip)}
                  aria-label="Fee information"
                >
                  <Info className="h-3 w-3" />
                </button>
                {showTooltip && (
                  <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-surface rounded-md shadow-popover text-xs z-10">
                    <p>$0.99 fee per filled order, $0.25 per cancelled order.</p>
                    <div className="absolute -bottom-1 left-1 w-2 h-2 bg-surface transform rotate-45"></div>
                  </div>
                )}
              </div>
            </div>
            <span className="text-warning">$0.99</span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!price || !quantity || !!priceError || !!quantityError || isSubmitting}
          className={`w-full py-2 sm:py-3 px-4 rounded-md text-sm font-medium transition-colors ${
            orderType === 'buy'
              ? 'bg-success hover:bg-success/80 disabled:bg-success/50'
              : 'bg-error hover:bg-error/80 disabled:bg-error/50'
          } text-white disabled:cursor-not-allowed relative`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : (
            hasPaid ? `Place ${orderType} Order` : `Pay $0.99 & Place Order`
          )}
        </button>
      </form>
    </div>
  );
}
