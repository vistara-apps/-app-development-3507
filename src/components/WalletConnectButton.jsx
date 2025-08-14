import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Wallet, ChevronDown, ExternalLink, Copy, Check } from 'lucide-react';

export function WalletConnectButton({ variant = 'default' }) {
  const [isCopied, setIsCopied] = useState(false);
  
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  
  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openChainModal,
        openConnectModal,
        authenticationStatus,
        mounted,
      }) => {
        const ready = mounted && authenticationStatus !== 'loading';
        const connected = ready && account && chain;
        
        return (
          <div
            {...(!ready && {
              'aria-hidden': true,
              style: {
                opacity: 0,
                pointerEvents: 'none',
                userSelect: 'none',
              },
            })}
          >
            {(() => {
              if (!connected) {
                return (
                  <button
                    onClick={openConnectModal}
                    type="button"
                    className={`${
                      variant === 'compact' 
                        ? 'px-3 py-1.5 text-xs' 
                        : 'px-4 py-2 text-sm'
                    } rounded-md bg-primary hover:bg-primary/90 text-white font-medium flex items-center transition-colors`}
                    aria-label="Connect wallet"
                  >
                    <Wallet className={`${variant === 'compact' ? 'h-3.5 w-3.5 mr-1.5' : 'h-4 w-4 mr-2'}`} />
                    Connect Wallet
                  </button>
                );
              }
              
              if (chain.unsupported) {
                return (
                  <button
                    onClick={openChainModal}
                    type="button"
                    className="px-4 py-2 rounded-md bg-error hover:bg-error/90 text-white text-sm font-medium"
                  >
                    Wrong network
                  </button>
                );
              }
              
              return (
                <div className="flex items-center gap-2">
                  <button
                    onClick={openChainModal}
                    type="button"
                    className={`flex items-center ${
                      variant === 'compact' 
                        ? 'px-2 py-1 text-xs' 
                        : 'px-3 py-1.5 text-sm'
                    } rounded-md bg-background hover:bg-background/80 border border-white/10 transition-colors`}
                    aria-label="Change network"
                  >
                    {chain.hasIcon && (
                      <div
                        className={`${variant === 'compact' ? 'h-3.5 w-3.5 mr-1.5' : 'h-4 w-4 mr-2'}`}
                        style={{
                          background: chain.iconBackground,
                          borderRadius: 999,
                          overflow: 'hidden',
                        }}
                      >
                        {chain.iconUrl && (
                          <img
                            alt={chain.name ?? 'Chain icon'}
                            src={chain.iconUrl}
                            className="h-full w-full"
                          />
                        )}
                      </div>
                    )}
                    {variant !== 'compact' && chain.name}
                    <ChevronDown className={`${variant === 'compact' ? 'h-3.5 w-3.5 ml-1' : 'h-4 w-4 ml-2'}`} />
                  </button>
                  
                  <button
                    onClick={openAccountModal}
                    type="button"
                    className={`flex items-center ${
                      variant === 'compact' 
                        ? 'px-2 py-1 text-xs' 
                        : 'px-3 py-1.5 text-sm'
                    } rounded-md bg-background hover:bg-background/80 border border-white/10 transition-colors`}
                    aria-label="Account details"
                  >
                    <div className="flex items-center gap-2 max-w-[150px]">
                      <div className="flex items-center gap-1">
                        <div className={`h-2 w-2 rounded-full bg-success`} />
                        {variant !== 'compact' && (
                          <span className="text-success">Connected</span>
                        )}
                      </div>
                      <span className="truncate">
                        {account.displayName}
                      </span>
                      <ChevronDown className={`${variant === 'compact' ? 'h-3.5 w-3.5' : 'h-4 w-4'}`} />
                    </div>
                  </button>
                </div>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}

