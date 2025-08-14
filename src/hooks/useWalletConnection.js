import { useAccount, useConnect, useDisconnect, useNetwork, useSwitchNetwork } from 'wagmi';
import { useCallback, useEffect, useState } from 'react';
import { useToast } from './useToast';

export function useWalletConnection() {
  const { address, isConnected, isConnecting } = useAccount();
  const { connect, connectors, error: connectError, isLoading: isConnectLoading } = useConnect();
  const { disconnect } = useDisconnect();
  const { chain } = useNetwork();
  const { switchNetwork, isLoading: isSwitchingNetwork } = useSwitchNetwork();
  
  const [hasAttemptedConnection, setHasAttemptedConnection] = useState(false);
  const { error: toastError, success } = useToast();
  
  // Handle connection errors
  useEffect(() => {
    if (connectError && hasAttemptedConnection) {
      toastError(connectError.message || 'Failed to connect wallet');
    }
  }, [connectError, hasAttemptedConnection, toastError]);
  
  // Auto-connect to the last used connector
  useEffect(() => {
    const lastConnector = localStorage.getItem('lastConnector');
    if (lastConnector && !isConnected && !hasAttemptedConnection) {
      const connector = connectors.find(c => c.id === lastConnector);
      if (connector) {
        connect({ connector });
        setHasAttemptedConnection(true);
      }
    }
  }, [connect, connectors, isConnected, hasAttemptedConnection]);
  
  // Save the last used connector
  useEffect(() => {
    if (isConnected && address) {
      const activeConnector = connectors.find(c => c.connected);
      if (activeConnector) {
        localStorage.setItem('lastConnector', activeConnector.id);
      }
    }
  }, [isConnected, address, connectors]);
  
  const handleConnect = useCallback((connector) => {
    setHasAttemptedConnection(true);
    connect({ connector });
  }, [connect]);
  
  const handleDisconnect = useCallback(() => {
    disconnect();
    localStorage.removeItem('lastConnector');
    success('Wallet disconnected');
  }, [disconnect, success]);
  
  const handleSwitchNetwork = useCallback((chainId) => {
    if (switchNetwork) {
      switchNetwork(chainId);
    }
  }, [switchNetwork]);
  
  return {
    address,
    isConnected,
    isConnecting: isConnecting || isConnectLoading,
    isSwitchingNetwork,
    chain,
    connectors,
    connectError,
    connect: handleConnect,
    disconnect: handleDisconnect,
    switchNetwork: handleSwitchNetwork,
  };
}

