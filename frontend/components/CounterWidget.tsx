"use client";

import { useAccount, useConnect, useDisconnect, useConnectors } from "wagmi";
import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { COUNTER_ABI } from "@/lib/contract";
import { useAppConfig } from "@/lib/useAppConfig";
import { useEffect, useState } from "react";

export function CounterWidget() {
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors, isPending: isConnectPending, error: connectError } = useConnect();
  const { disconnect } = useDisconnect();
  const configState = useAppConfig();
  const [txStatus, setTxStatus] = useState<{ type: 'success' | 'error' | 'pending', message: string } | null>(null);

  const contractAddress = configState.status === "ready" ? configState.config?.contractAddress ?? null : null;

  const { data: count, refetch: refetchCount, error: readError, isLoading: isCountLoading } = useReadContract({
    address: contractAddress ?? undefined,
    abi: COUNTER_ABI,
    functionName: "getCount",
    query: {
      enabled: !!contractAddress && isConnected,
    },
  });

  const {
    writeContract: writeIncrement,
    isPending: isIncrementPending,
    data: incrementTxHash,
    error: incrementError,
  } = useWriteContract();
  const {
    writeContract: writeDecrement,
    isPending: isDecrementPending,
    data: decrementTxHash,
    error: decrementError,
  } = useWriteContract();

  useWaitForTransactionReceipt({
    hash: incrementTxHash,
    onSuccess: () => {
      refetchCount();
      setTxStatus({ type: 'success', message: 'Successfully incremented!' });
      setTimeout(() => setTxStatus(null), 3000);
    },
    onError: () => {
      setTxStatus({ type: 'error', message: 'Transaction failed' });
      setTimeout(() => setTxStatus(null), 3000);
    },
  });

  useWaitForTransactionReceipt({
    hash: decrementTxHash,
    onSuccess: () => {
      refetchCount();
      setTxStatus({ type: 'success', message: 'Successfully decremented!' });
      setTimeout(() => setTxStatus(null), 3000);
    },
    onError: () => {
      setTxStatus({ type: 'error', message: 'Transaction failed' });
      setTimeout(() => setTxStatus(null), 3000);
    },
  });

  const isTxPending = isIncrementPending || isDecrementPending;

  useEffect(() => {
    if (incrementError || decrementError) {
      setTxStatus({ 
        type: 'error', 
        message: incrementError?.message || decrementError?.message || 'Transaction failed' 
      });
      setTimeout(() => setTxStatus(null), 5000);
    }
  }, [incrementError, decrementError]);

  if (configState.status === "loading") {
    return (
      <div className="backdrop-blur-xl bg-white/20 rounded-3xl shadow-2xl p-8 border border-white/30">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4"></div>
          <p className="text-white/90">Loading configuration...</p>
        </div>
      </div>
    );
  }

  if (configState.status === "error") {
    return (
      <div className="backdrop-blur-xl bg-white/20 rounded-3xl shadow-2xl p-8 border border-white/30">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-500/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/30">
            <svg className="w-8 h-8 text-red-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Configuration Error</h3>
          <p className="text-sm text-white/80 mb-4">{configState.message}</p>
          <p className="text-xs text-white/60">Ensure backend is running with CONTRACT_ADDRESS set</p>
        </div>
      </div>
    );
  }

  if (!contractAddress) {
    return (
      <div className="backdrop-blur-xl bg-white/20 rounded-3xl shadow-2xl p-8 border border-white/30">
        <div className="text-center">
          <div className="w-16 h-16 bg-yellow-500/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border border-yellow-500/30">
            <svg className="w-8 h-8 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Contract Address Not Set</h3>
          <p className="text-sm text-white/80 mb-4">Please set NEXT_PUBLIC_CONTRACT_ADDRESS in your .env file</p>
          <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3 border border-white/20">
            <code className="text-xs text-white/90">NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3</code>
          </div>
        </div>
      </div>
    );
  }

  const isWrongNetwork = chain?.id !== configState.config?.chainId;

  return (
    <div className="backdrop-blur-xl bg-white/20 rounded-3xl shadow-2xl p-8 border border-white/30">
      {/* Status Toast */}
      {txStatus && (
        <div className={`mb-4 p-3 rounded-xl backdrop-blur-sm ${
          txStatus.type === 'success' ? 'bg-green-500/20 border border-green-500/30 text-green-100' :
          txStatus.type === 'error' ? 'bg-red-500/20 border border-red-500/30 text-red-100' :
          'bg-blue-500/20 border border-blue-500/30 text-blue-100'
        }`}>
          <div className="flex items-center">
            {txStatus.type === 'success' && (
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {txStatus.type === 'error' && (
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
            {txStatus.message}
          </div>
        </div>
      )}

      {!isConnected ? (
        <div className="text-center">
          {/* Features Section */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20">
              <div className="w-8 h-8 bg-indigo-400/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <svg className="w-4 h-4 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <p className="text-xs text-white/80">Secure</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20">
              <div className="w-8 h-8 bg-purple-400/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <svg className="w-4 h-4 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <p className="text-xs text-white/80">Instant</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20">
              <div className="w-8 h-8 bg-pink-400/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <svg className="w-4 h-4 text-pink-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <p className="text-xs text-white/80">Transparent</p>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-white mb-2">Connect Your Wallet</h3>
          <p className="text-white/80 mb-6">Connect your MetaMask wallet to interact with the counter</p>
          <div className="space-y-3">
            {connectors.map((c) => (
              <button
                key={c.uid}
                onClick={() => connect({ connector: c })}
                disabled={isConnectPending}
                className="w-full bg-white/20 backdrop-blur-sm text-white py-3 px-4 rounded-xl hover:bg-white/30 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed border border-white/30"
              >
                {isConnectPending ? 'Connecting...' : `Connect with ${c.name}`}
              </button>
            ))}
          </div>
          {connectError && (
            <p className="mt-4 text-sm text-red-200 bg-red-500/20 backdrop-blur-sm p-2 rounded-lg border border-red-500/30">
              {connectError.message}
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Wallet Info */}
          <div className="flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm rounded-xl border border-white/20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {address?.slice(2, 4).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </p>
                <p className="text-xs text-white/70">
                  Connected to {chain?.name || 'Unknown Network'}
                </p>
              </div>
            </div>
            <button
              onClick={() => disconnect()}
              className="text-sm text-white/80 hover:text-white bg-white/10 px-3 py-1 rounded-lg border border-white/20 hover:bg-white/20 transition-colors"
            >
              Disconnect
            </button>
          </div>

          {/* Network Warning */}
          {isWrongNetwork && (
            <div className="bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 rounded-xl p-4">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-yellow-300 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-yellow-100">Wrong Network</p>
                  <p className="text-xs text-yellow-200/80 mt-1">
                    Please switch to network with Chain ID: {configState.config?.chainId} (Hardhat Local)
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Counter Display */}
          <div className="text-center py-8">
            <div className="text-sm text-white/70 mb-2">Current Counter Value</div>
            <div className="text-6xl font-bold text-white">
              {isCountLoading ? (
                <div className="flex justify-center">
                  <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                </div>
              ) : (
                count?.toString() || '0'
              )}
            </div>
          </div>

          {/* Action Buttons */}
          {!isWrongNetwork && (
            <div className="space-y-3">
              <button
                onClick={() => {
                  setTxStatus({ type: 'pending', message: 'Transaction pending...' });
                  writeIncrement({ address: contractAddress!, abi: COUNTER_ABI, functionName: "increment" });
                }}
                disabled={isTxPending}
                className="w-full bg-green-500/30 backdrop-blur-sm text-white py-3 px-4 rounded-xl hover:bg-green-500/40 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed border border-green-500/30 flex items-center justify-center"
              >
                {isIncrementPending ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Processing...
                  </>
                ) : (
                  'Increment +'
                )}
              </button>
              <button
                onClick={() => {
                  setTxStatus({ type: 'pending', message: 'Transaction pending...' });
                  writeDecrement({ address: contractAddress!, abi: COUNTER_ABI, functionName: "decrement" });
                }}
                disabled={isTxPending || (count === 0n)}
                className={`w-full bg-red-500/30 backdrop-blur-sm text-white py-3 px-4 rounded-xl hover:bg-red-500/40 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed border border-red-500/30 flex items-center justify-center ${
                  count === 0n ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isDecrementPending ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Processing...
                  </>
                ) : (
                  'Decrement -'
                )}
              </button>
            </div>
          )}

          {/* Contract Info */}
          <div className="mt-6 pt-4 border-t border-white/20">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/60">Contract</span>
              <code className="text-white/90 bg-black/20 px-2 py-1 rounded border border-white/20">
                {contractAddress.slice(0, 8)}...{contractAddress.slice(-6)}
              </code>
            </div>
            <div className="flex items-center justify-between text-xs mt-2">
              <span className="text-white/60">Network</span>
              <span className="text-white/90">Hardhat Local (Chain ID: {configState.config?.chainId})</span>
            </div>
          </div>

          {/* Read Error */}
          {readError && (
            <p className="text-sm text-red-200 bg-red-500/20 backdrop-blur-sm p-3 rounded-lg border border-red-500/30">
              Error reading counter: {readError.message}
            </p>
          )}
        </div>
      )}
    </div>
  );
}