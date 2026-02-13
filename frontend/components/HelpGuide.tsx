"use client";

import { useState, useEffect } from "react";

interface HelpGuideProps {
  isConnected: boolean;
  chainId?: number;
  expectedChainId?: number;
}

export function HelpGuide({ isConnected, chainId, expectedChainId }: HelpGuideProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [copied, setCopied] = useState(false);

  // Auto-advance steps based on connection status
  useEffect(() => {
    if (!isConnected) {
      setActiveStep(1);
    } else if (isConnected && chainId !== expectedChainId) {
      setActiveStep(2);
    } else if (isConnected && chainId === expectedChainId) {
      setActiveStep(3);
    }
  }, [isConnected, chainId, expectedChainId]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="backdrop-blur-xl bg-white/20 rounded-3xl shadow-2xl p-8 border border-white/30 w-full max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">
        🚀 Quick Setup Guide
      </h2>

      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex-1 flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
              activeStep >= step 
                ? 'bg-green-500/80 border-2 border-green-300' 
                : 'bg-white/20 border-2 border-white/30'
            }`}>
              {activeStep > step ? (
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <span className="text-white font-semibold">{step}</span>
              )}
            </div>
            <span className="text-xs text-white/80 text-center">
              {step === 1 && "Connect Wallet"}
              {step === 2 && "Switch Network"}
              {step === 3 && "Start Using"}
            </span>
          </div>
        ))}
      </div>

      {/* Step 1: Install MetaMask */}
      {activeStep === 1 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">Step 1: Install MetaMask</h3>
            <span className="px-3 py-1 bg-blue-500/30 text-blue-100 rounded-full text-sm border border-blue-500/30">
              Required
            </span>
          </div>
          
          <p className="text-white/80">
            MetaMask is needed to interact with the blockchain. If you don't have it installed:
          </p>

          <a
            href="https://metamask.io/download/"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-blue-500/30 hover:bg-blue-500/40 text-white py-4 px-6 rounded-xl border border-blue-500/30 transition-all duration-200 text-center"
          >
            <div className="flex items-center justify-center space-x-3">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
              </svg>
              <span className="font-medium">Download MetaMask</span>
            </div>
          </a>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <p className="text-sm text-white/70 flex items-center">
              <svg className="w-5 h-5 mr-2 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              After installing, refresh this page and click the connect button above
            </p>
          </div>
        </div>
      )}

      {/* Step 2: Add & Switch to Hardhat Network */}
      {activeStep === 2 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">Step 2: Configure Network</h3>
            <span className="px-3 py-1 bg-yellow-500/30 text-yellow-100 rounded-full text-sm border border-yellow-500/30">
              Current: {chainId || 'Unknown'}
            </span>
          </div>

          <p className="text-white/80">
            Add the Hardhat local network to MetaMask and switch to it:
          </p>

          {/* Network Details Card */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-white/70">Network Name:</span>
              <code className="text-white bg-black/20 px-3 py-1 rounded-lg">Hardhat Local</code>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70">RPC URL:</span>
              <code className="text-white bg-black/20 px-3 py-1 rounded-lg flex items-center">
                http://127.0.0.1:8545
                <button
                  onClick={() => copyToClipboard("http://127.0.0.1:8545")}
                  className="ml-2 hover:text-blue-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                </button>
              </code>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70">Chain ID:</span>
              <code className="text-white bg-black/20 px-3 py-1 rounded-lg flex items-center">
                31337
                <button
                  onClick={() => copyToClipboard("31337")}
                  className="ml-2 hover:text-blue-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                </button>
              </code>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70">Currency:</span>
              <code className="text-white bg-black/20 px-3 py-1 rounded-lg">ETH</code>
            </div>
          </div>

          {copied && (
            <div className="bg-green-500/20 text-green-100 p-2 rounded-lg text-center text-sm border border-green-500/30">
              ✓ Copied to clipboard!
            </div>
          )}

          {/* Manual Steps */}
          <div className="space-y-3">
            <h4 className="text-white font-medium">Manual Setup:</h4>
            <ol className="space-y-2 text-white/80 text-sm">
              <li className="flex items-start space-x-2">
                <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
                <span>Open MetaMask, click network dropdown → "Add network"</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
                <span>Click "Add a network manually"</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
                <span>Fill in the details above and click "Save"</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">4</span>
                <span>Select "Hardhat Local" from the network dropdown</span>
              </li>
            </ol>
          </div>
        </div>
      )}

      {/* Step 3: Import Test Account */}
      {activeStep === 3 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">Step 3: Import Test Account</h3>
            <span className="px-3 py-1 bg-green-500/30 text-green-100 rounded-full text-sm border border-green-500/30">
              Almost done!
            </span>
          </div>

          <p className="text-white/80">
            Your Hardhat node provides test accounts with ETH. Import one to start:
          </p>

          <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <p className="text-sm text-white/70 mb-2">Sample Private Key (from Hardhat node):</p>
            <code className="block text-xs text-white/90 bg-black/40 p-3 rounded-lg overflow-x-auto">
              0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
            </code>
            <button
              onClick={() => copyToClipboard("0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80")}
              className="mt-3 text-sm text-blue-300 hover:text-blue-200 flex items-center"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              Copy Private Key
            </button>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-medium">How to import:</h4>
            <ol className="space-y-2 text-white/80 text-sm">
              <li className="flex items-start space-x-2">
                <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
                <span>Click the account circle in MetaMask (top right)</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
                <span>Click "Add account or hardware wallet"</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
                <span>Click "Import account"</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">4</span>
                <span>Select "Private Key" and paste the key above</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">5</span>
                <span>Click "Import" - you now have 10,000 test ETH!</span>
              </li>
            </ol>
          </div>

          <div className="bg-green-500/20 backdrop-blur-sm rounded-xl p-4 border border-green-500/30 mt-4">
            <p className="text-green-100 text-center">
              ✓ You're all set! Start using the counter above
            </p>
          </div>
        </div>
      )}

      {/* Help Footer */}
      <div className="mt-8 pt-4 border-t border-white/20">
        <p className="text-xs text-white/60 text-center">
          Need more help? Check the terminal where you're running 'npx hardhat node' for account details
        </p>
      </div>
    </div>
  );
}