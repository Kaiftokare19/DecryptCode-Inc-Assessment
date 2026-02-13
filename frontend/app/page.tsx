"use client";

import { CounterWidget } from "@/components/CounterWidget";
import { HelpGuide } from "@/components/HelpGuide";
import { useAccount } from "wagmi";
import { useState, useEffect } from "react";
import Head from "next/head";
import { useAppConfig } from "@/lib/useAppConfig";

const BACKGROUND_IMAGES = [
  "https://silver-familiar-mackerel-414.mypinata.cloud/ipfs/bafkreialke5wbq4kf55cphpugg4ynjhfooyt3krvfwa3sdpfmtgt5hm7rq",
  "https://silver-familiar-mackerel-414.mypinata.cloud/ipfs/bafkreidwlugan3red6nynzttxh5ogkuk45f2irfj4ziqowzzjsbwt23nzu"
];

export default function Home() {
  const { isConnected, chain } = useAccount();
  const configState = useAppConfig();
  const [bgIndex, setBgIndex] = useState(0);

  // Alternate background images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Head>
        <link 
          rel="icon" 
          href="https://silver-familiar-mackerel-414.mypinata.cloud/ipfs/bafkreib7b55c4efd6iqhkiq5njqeh2dtieetspe76iwlkuo7na6ow2kroe" 
        />
        <title>Kaif's Assignment - Web3 Counter dApp</title>
      </Head>
      <main 
        className="min-h-screen relative flex flex-col items-center p-4 overflow-y-auto"
        style={{
          backgroundImage: `url(${BACKGROUND_IMAGES[bgIndex]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transition: 'background-image 1s ease-in-out',
        }}
      >
        {/* Glass overlay */}
        <div className="absolute inset-0 backdrop-blur-md bg-white/10"></div>
        
        {/* Content */}
        <div className="relative z-10 w-full max-w-4xl py-8">
          {/* Header with Logo and Title */}
          <div className="flex flex-col items-center mb-8">
            <img 
              src="https://silver-familiar-mackerel-414.mypinata.cloud/ipfs/bafkreib7b55c4efd6iqhkiq5njqeh2dtieetspe76iwlkuo7na6ow2kroe"
              alt="Logo"
              className="w-20 h-20 object-contain drop-shadow-2xl mb-4"
            />
            <h1 className="text-3xl font-bold text-white text-center drop-shadow-lg">
              Kaif's Assignment
            </h1>
            <p className="text-white/80 text-center mt-2">
              Web3 Counter dApp
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Counter Widget */}
            <div>
              <CounterWidget />
            </div>

            {/* Right Column - Help Guide */}
            <div>
              <HelpGuide 
                isConnected={isConnected}
                chainId={chain?.id}
                expectedChainId={configState.status === "ready" ? configState.config?.chainId : undefined}
              />
            </div>
          </div>

          {/* Network Status Bar */}
          <div className="mt-6 backdrop-blur-xl bg-white/10 rounded-xl p-3 border border-white/20">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                }`}></div>
                <span className="text-white/80">
                  {isConnected ? 'Connected' : 'Disconnected'}
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-white/60">
                  Network: {chain?.name || 'Not connected'}
                </span>
                {configState.status === "ready" && configState.config && (
                  <span className="text-white/60">
                    Expected: Chain ID {configState.config.chainId}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

// frontend/app/page.tsx - TEMPORARY
// import DebugPage from "./debug";

// export default function Home() {
//   return <DebugPage />;
// }