
import { useState, useEffect, useCallback, useRef, useMemo } from "react";

// ============================================================
// CONFIG: CHAINS
// ============================================================
const CHAINS = [
  { id: 1,        key: "ethereum",  name: "Ethereum",  symbol: "ETH",  color: "#627EEA", emoji: "⟠" },
  { id: 8453,     key: "base",      name: "Base",      symbol: "ETH",  color: "#0052FF", emoji: "🔵" },
  { id: 42161,    key: "arbitrum",  name: "Arbitrum",  symbol: "ETH",  color: "#28A0F0", emoji: "🔷" },
  { id: 10,       key: "optimism",  name: "Optimism",  symbol: "ETH",  color: "#FF0420", emoji: "🔴" },
  { id: 56,       key: "bsc",       name: "BNB Chain", symbol: "BNB",  color: "#F0B90B", emoji: "💛" },
  { id: 137,      key: "polygon",   name: "Polygon",   symbol: "MATIC",color: "#8247E5", emoji: "🟣" },
  { id: 43114,    key: "avalanche", name: "Avalanche", symbol: "AVAX", color: "#E84142", emoji: "🔺" },
  { id: "sui",    key: "sui",       name: "Sui",       symbol: "SUI",  color: "#6FBCF0", emoji: "💧" },
];

// ============================================================
// CONFIG: TOKENS
// ============================================================
const TOKENS_BY_CHAIN = {
  ethereum:  [
    { symbol: "ETH",  name: "Ethereum",      decimals: 18, logo: "⟠", address: "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" },
    { symbol: "USDC", name: "USD Coin",       decimals: 6,  logo: "💵", address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48" },
    { symbol: "USDT", name: "Tether USD",     decimals: 6,  logo: "💵", address: "0xdAC17F958D2ee523a2206206994597C13D831ec7" },
    { symbol: "WBTC", name: "Wrapped BTC",    decimals: 8,  logo: "₿",  address: "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599" },
    { symbol: "DAI",  name: "Dai Stablecoin", decimals: 18, logo: "🔶", address: "0x6B175474E89094C44Da98b954EedeAC495271d0F" },
    { symbol: "LINK", name: "Chainlink",      decimals: 18, logo: "🔗", address: "0x514910771AF9Ca656af840dff83E8264EcF986CA" },
    { symbol: "UNI",  name: "Uniswap",        decimals: 18, logo: "🦄", address: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984" },
    { symbol: "AAVE", name: "Aave",           decimals: 18, logo: "👻", address: "0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9" },
  ],
  base: [
    { symbol: "ETH",  name: "Ethereum",   decimals: 18, logo: "⟠", address: "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" },
    { symbol: "USDC", name: "USD Coin",   decimals: 6,  logo: "💵", address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" },
    { symbol: "DAI",  name: "Dai",        decimals: 18, logo: "🔶", address: "0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb" },
    { symbol: "WETH", name: "Wrapped ETH",decimals: 18, logo: "⟠", address: "0x4200000000000000000000000000000000000006" },
  ],
  arbitrum: [
    { symbol: "ETH",  name: "Ethereum", decimals: 18, logo: "⟠", address: "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" },
    { symbol: "USDC", name: "USD Coin", decimals: 6,  logo: "💵", address: "0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8" },
    { symbol: "ARB",  name: "Arbitrum", decimals: 18, logo: "🔷", address: "0x912CE59144191C1204E64559FE8253a0e49E6548" },
    { symbol: "GMX",  name: "GMX",      decimals: 18, logo: "📈", address: "0xfc5A1A6EB076a2C7aD06eD22C90d7E710E35ad0a" },
  ],
  optimism: [
    { symbol: "ETH",  name: "Ethereum", decimals: 18, logo: "⟠", address: "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" },
    { symbol: "USDC", name: "USD Coin", decimals: 6,  logo: "💵", address: "0x7F5c764cBc14f9669B88837ca1490cCa17c31607" },
    { symbol: "OP",   name: "Optimism", decimals: 18, logo: "🔴", address: "0x4200000000000000000000000000000000000042" },
  ],
  bsc: [
    { symbol: "BNB",  name: "BNB",       decimals: 18, logo: "💛", address: "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" },
    { symbol: "USDT", name: "Tether",    decimals: 18, logo: "💵", address: "0x55d398326f99059fF775485246999027B3197955" },
    { symbol: "USDC", name: "USD Coin",  decimals: 18, logo: "💵", address: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d" },
    { symbol: "CAKE", name: "PancakeSwap",decimals: 18,logo: "🥞", address: "0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82" },
  ],
  polygon: [
    { symbol: "MATIC",name: "Polygon",  decimals: 18, logo: "🟣", address: "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" },
    { symbol: "USDC", name: "USD Coin", decimals: 6,  logo: "💵", address: "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174" },
    { symbol: "WETH", name: "Wrapped ETH",decimals: 18,logo: "⟠", address: "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619" },
    { symbol: "AAVE", name: "Aave",     decimals: 18, logo: "👻", address: "0xD6DF932A45C0f255f85145f286eA0b292B21C90B" },
  ],
  avalanche: [
    { symbol: "AVAX", name: "Avalanche",decimals: 18, logo: "🔺", address: "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" },
    { symbol: "USDC", name: "USD Coin", decimals: 6,  logo: "💵", address: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E" },
    { symbol: "USDT", name: "Tether",   decimals: 6,  logo: "💵", address: "0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7" },
  ],
  sui: [
    { symbol: "SUI",  name: "Sui",       decimals: 9,  logo: "💧", address: "0x2::sui::SUI" },
    { symbol: "USDC", name: "USD Coin",  decimals: 6,  logo: "💵", address: "0x5d4b302506645c37ff133b98c4b50a406ae0294bb4ea74b4b33e22c1d24e9e8::coin::COIN" },
  ],
};

// ============================================================
// CONFIG: AGGREGATORS
// ============================================================
const AGGREGATORS = [
  { id: "lifi",     name: "LI.FI",    color: "#FF6B35", icon: "⚡", type: "bridge+swap" },
  { id: "socket",   name: "Socket",   color: "#9B5DE5", icon: "🔌", type: "bridge+swap" },
  { id: "rango",    name: "Rango",    color: "#00D9AA", icon: "🦅", type: "bridge+swap" },
  { id: "1inch",    name: "1inch",    color: "#1B314F", icon: "🔁", type: "swap" },
  { id: "paraswap", name: "Paraswap", color: "#0060FF", icon: "🌊", type: "swap" },
];

// ============================================================
// MOCK ROUTE GENERATOR (Simulates real aggregator API responses)
// ============================================================
function generateMockRoutes(fromChain, toChain, fromToken, toToken, amount) {
  if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) return [];
  const amountNum = parseFloat(amount);
  const isSameChain = fromChain.key === toChain.key;
  
  const routes = [];
  const activeAggregators = isSameChain
    ? AGGREGATORS.filter(a => a.type === "swap" || a.type === "bridge+swap")
    : AGGREGATORS.filter(a => a.type === "bridge+swap");

  activeAggregators.forEach((agg, i) => {
    const variance = 0.97 + Math.random() * 0.05;
    const priceImpact = Math.random() * 0.8;
    const gasUSD = isSameChain ? (2 + Math.random() * 5).toFixed(2) : (8 + Math.random() * 15).toFixed(2);
    const timeMin = isSameChain ? Math.floor(1 + Math.random() * 3) : Math.floor(3 + Math.random() * 12);
    const outputAmount = (amountNum * variance * (1 - priceImpact / 100)).toFixed(6);
    const isRisky = priceImpact > 0.5;
    const steps = isSameChain
      ? [{ type: "swap", protocol: agg.name, from: fromToken.symbol, to: toToken.symbol }]
      : [
          { type: "swap", protocol: agg.name, from: fromToken.symbol, to: "USDC" },
          { type: "bridge", protocol: agg.name, from: fromChain.name, to: toChain.name },
          { type: "swap", protocol: agg.name, from: "USDC", to: toToken.symbol },
        ];

    routes.push({
      id: `${agg.id}-${i}-${Date.now()}`,
      aggregator: agg,
      outputAmount,
      outputToken: toToken,
      gasUSD: parseFloat(gasUSD),
      timeMin,
      priceImpact,
      isRisky,
      steps,
      score: parseFloat(outputAmount) - parseFloat(gasUSD) * 0.01,
      fee: (parseFloat(outputAmount) * 0.002).toFixed(6),
      isBest: false,
    });
  });

  routes.sort((a, b) => b.score - a.score);
  if (routes.length > 0) routes[0].isBest = true;
  return routes.slice(0, 5);
}

// ============================================================
// AGGREGATOR HEALTH SIMULATION
// ============================================================
function useAggregatorHealth() {
  const [health, setHealth] = useState({});
  useEffect(() => {
    const initial = {};
    AGGREGATORS.forEach(a => { initial[a.id] = { status: "checking", latency: null }; });
    setHealth(initial);
    AGGREGATORS.forEach(agg => {
      const delay = 300 + Math.random() * 800;
      setTimeout(() => {
        const ok = Math.random() > 0.1;
        setHealth(prev => ({
          ...prev,
          [agg.id]: { status: ok ? "online" : "degraded", latency: Math.floor(delay) }
        }));
      }, delay);
    });
  }, []);
  return health;
}

// ============================================================
// ICONS
// ============================================================
const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const SwapIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/>
  </svg>
);
const SettingsIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);
const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const AlertIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const GasIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="2"/><line x1="10" y1="18" x2="10" y2="2"/><line x1="10" y1="2" x2="6" y2="2"/><path d="M10 7H19a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H10V7z"/>
  </svg>
);
const ClockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);

// ============================================================
// CHAIN SELECTOR MODAL
// ============================================================
function ChainSelectorModal({ selected, onSelect, onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)"
    }} onClick={onClose}>
      <div style={{
        background: "#0F1117", border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 16, padding: 24, width: 360, maxHeight: "70vh", overflow: "auto",
        animation: "fadeUp 0.2s ease"
      }} onClick={e => e.stopPropagation()}>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 16, color: "#fff", marginBottom: 16 }}>
          Select Network
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {CHAINS.map(chain => (
            <button key={chain.key} onClick={() => { onSelect(chain); onClose(); }}
              style={{
                display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
                background: selected?.key === chain.key ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.04)",
                border: selected?.key === chain.key ? `1px solid ${chain.color}44` : "1px solid rgba(255,255,255,0.07)",
                borderRadius: 10, cursor: "pointer", transition: "all 0.15s",
                color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: 13,
              }}>
              <span style={{ fontSize: 18 }}>{chain.emoji}</span>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontWeight: 600 }}>{chain.name}</div>
                <div style={{ fontSize: 11, color: "#666" }}>{chain.symbol}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// TOKEN SELECTOR MODAL
// ============================================================
function TokenSelectorModal({ chain, selected, onSelect, onClose }) {
  const [search, setSearch] = useState("");
  const tokens = TOKENS_BY_CHAIN[chain?.key] || [];
  const filtered = tokens.filter(t =>
    t.symbol.toLowerCase().includes(search.toLowerCase()) ||
    t.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)"
    }} onClick={onClose}>
      <div style={{
        background: "#0F1117", border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 16, padding: 24, width: 380, maxHeight: "70vh",
        display: "flex", flexDirection: "column", animation: "fadeUp 0.2s ease"
      }} onClick={e => e.stopPropagation()}>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 16, color: "#fff", marginBottom: 16 }}>
          Select Token on {chain?.name}
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 8, padding: "10px 14px",
          background: "rgba(255,255,255,0.05)", borderRadius: 10, marginBottom: 12,
          border: "1px solid rgba(255,255,255,0.08)"
        }}>
          <SearchIcon />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tokens..."
            style={{ background: "none", border: "none", outline: "none", color: "#fff",
              fontFamily: "'Outfit', sans-serif", fontSize: 14, flex: 1 }} autoFocus />
        </div>
        <div style={{ overflow: "auto", flex: 1 }}>
          {filtered.map(token => (
            <button key={token.symbol} onClick={() => { onSelect(token); onClose(); }}
              style={{
                display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
                width: "100%", background: selected?.symbol === token.symbol ? "rgba(255,255,255,0.07)" : "transparent",
                border: "none", borderRadius: 10, cursor: "pointer", transition: "all 0.15s",
                color: "#fff", fontFamily: "'Outfit', sans-serif", marginBottom: 2,
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.07)"}
              onMouseLeave={e => e.currentTarget.style.background = selected?.symbol === token.symbol ? "rgba(255,255,255,0.07)" : "transparent"}>
              <span style={{ fontSize: 24, width: 36, textAlign: "center" }}>{token.logo}</span>
              <div style={{ textAlign: "left", flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{token.symbol}</div>
                <div style={{ fontSize: 12, color: "#666" }}>{token.name}</div>
              </div>
              {selected?.symbol === token.symbol && <CheckIcon />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SETTINGS PANEL
// ============================================================
function SettingsPanel({ slippage, setSlippage, gasless, setGasless, feeEnabled, setFeeEnabled, onClose }) {
  return (
    <div style={{
      background: "#0F1117", border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: 14, padding: 20, marginBottom: 12, animation: "fadeUp 0.2s ease"
    }}>
      <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 14, color: "#ccc", marginBottom: 16 }}>
        Transaction Settings
      </div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 13, color: "#888", marginBottom: 8, fontFamily: "'Outfit', sans-serif" }}>Slippage Tolerance</div>
        <div style={{ display: "flex", gap: 8 }}>
          {["0.1", "0.5", "1.0"].map(v => (
            <button key={v} onClick={() => setSlippage(v)}
              style={{
                flex: 1, padding: "8px 0", borderRadius: 8, cursor: "pointer",
                fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 600,
                background: slippage === v ? "rgba(100,200,255,0.15)" : "rgba(255,255,255,0.05)",
                border: slippage === v ? "1px solid rgba(100,200,255,0.4)" : "1px solid rgba(255,255,255,0.07)",
                color: slippage === v ? "#64C8FF" : "#888",
                transition: "all 0.15s"
              }}>{v}%</button>
          ))}
          <input value={slippage} onChange={e => setSlippage(e.target.value)}
            style={{
              flex: 1, padding: "8px 10px", borderRadius: 8, textAlign: "right",
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)",
              color: "#fff", fontFamily: "'Outfit', sans-serif", fontSize: 13, outline: "none"
            }} placeholder="Custom" />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 13, color: "#ccc", fontFamily: "'Outfit', sans-serif" }}>Protocol Fee (0.2%)</div>
          <div style={{ fontSize: 11, color: "#555", fontFamily: "'Outfit', sans-serif" }}>Support development</div>
        </div>
        <button onClick={() => setFeeEnabled(!feeEnabled)}
          style={{
            width: 40, height: 22, borderRadius: 11, cursor: "pointer", border: "none",
            background: feeEnabled ? "#64C8FF" : "rgba(255,255,255,0.1)",
            position: "relative", transition: "all 0.2s"
          }}>
          <span style={{
            position: "absolute", top: 3, left: feeEnabled ? 21 : 3, width: 16, height: 16,
            background: "#fff", borderRadius: "50%", transition: "left 0.2s"
          }} />
        </button>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 13, color: "#ccc", fontFamily: "'Outfit', sans-serif" }}>Gasless Mode</div>
          <div style={{ fontSize: 11, color: "#555", fontFamily: "'Outfit', sans-serif" }}>Deducted from output</div>
        </div>
        <button onClick={() => setGasless(!gasless)}
          style={{
            width: 40, height: 22, borderRadius: 11, cursor: "pointer", border: "none",
            background: gasless ? "#64C8FF" : "rgba(255,255,255,0.1)",
            position: "relative", transition: "all 0.2s"
          }}>
          <span style={{
            position: "absolute", top: 3, left: gasless ? 21 : 3, width: 16, height: 16,
            background: "#fff", borderRadius: "50%", transition: "left 0.2s"
          }} />
        </button>
      </div>
    </div>
  );
}

// ============================================================
// ROUTE CARD
// ============================================================
function RouteCard({ route, selected, onSelect, expanded, onToggleExpand }) {
  return (
    <div onClick={() => onSelect(route.id)}
      style={{
        border: selected ? "1px solid rgba(100,200,255,0.4)" : "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12, padding: "14px 16px", cursor: "pointer",
        background: selected ? "rgba(100,200,255,0.05)" : "rgba(255,255,255,0.02)",
        transition: "all 0.2s", position: "relative", marginBottom: 8
      }}>
      {/* Best Badge */}
      {route.isBest && (
        <div style={{
          position: "absolute", top: -1, right: 14,
          background: "linear-gradient(90deg, #64C8FF, #A78BFA)",
          color: "#000", fontSize: 10, fontWeight: 700, padding: "3px 8px",
          borderRadius: "0 0 6px 6px", fontFamily: "'Outfit', sans-serif", letterSpacing: "0.05em"
        }}>BEST RATE</div>
      )}
      {/* Risk Warning */}
      {route.isRisky && (
        <div style={{
          display: "flex", alignItems: "center", gap: 5, marginBottom: 8,
          color: "#F59E0B", fontSize: 11, fontFamily: "'Outfit', sans-serif"
        }}>
          <AlertIcon /><span>High price impact ({route.priceImpact.toFixed(2)}%)</span>
        </div>
      )}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Left: Aggregator + Output */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: route.aggregator.color + "22",
            border: `1px solid ${route.aggregator.color}44`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16
          }}>{route.aggregator.icon}</div>
          <div>
            <div style={{ fontSize: 11, color: "#666", fontFamily: "'Outfit', sans-serif" }}>{route.aggregator.name}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#fff", fontFamily: "'Outfit', sans-serif" }}>
              {parseFloat(route.outputAmount).toFixed(4)}
              <span style={{ fontSize: 13, fontWeight: 400, color: "#888", marginLeft: 4 }}>{route.outputToken.symbol}</span>
            </div>
          </div>
        </div>
        {/* Right: Gas + Time */}
        <div style={{ textAlign: "right" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end", color: "#888", fontSize: 12, fontFamily: "'Outfit', sans-serif" }}>
            <GasIcon /><span>${route.gasUSD.toFixed(2)}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end", color: "#888", fontSize: 12, fontFamily: "'Outfit', sans-serif", marginTop: 2 }}>
            <ClockIcon /><span>~{route.timeMin}m</span>
          </div>
        </div>
      </div>
      {/* Expand steps */}
      <button onClick={e => { e.stopPropagation(); onToggleExpand(route.id); }}
        style={{
          display: "flex", alignItems: "center", gap: 4, marginTop: 10,
          background: "none", border: "none", cursor: "pointer", padding: 0,
          color: "#666", fontSize: 11, fontFamily: "'Outfit', sans-serif",
          transition: "color 0.15s"
        }}>
        <span>{route.steps.length} step{route.steps.length > 1 ? "s" : ""}</span>
        <span style={{ transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.2s", display: "inline-flex" }}>
          <ChevronDownIcon />
        </span>
      </button>
      {expanded && (
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {route.steps.map((step, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{
                width: 22, height: 22, borderRadius: 6, fontSize: 11,
                background: step.type === "bridge" ? "rgba(155,93,229,0.2)" : "rgba(100,200,255,0.2)",
                color: step.type === "bridge" ? "#9B5DE5" : "#64C8FF",
                display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700,
                fontFamily: "'Outfit', sans-serif", flexShrink: 0
              }}>{step.type === "bridge" ? "🌉" : "🔄"}</div>
              <div style={{ fontSize: 12, color: "#aaa", fontFamily: "'Outfit', sans-serif" }}>
                <span style={{ color: "#fff", fontWeight: 600, textTransform: "capitalize" }}>{step.type}</span>
                {" "}{step.from} → {step.to}
                {step.type === "bridge" && <span style={{ color: "#666" }}> (via {step.protocol})</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// SKELETON LOADER
// ============================================================
function RouteSkeleton() {
  return (
    <div style={{ border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: "14px 16px", marginBottom: 8 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s infinite" }} />
          <div>
            <div style={{ width: 60, height: 10, borderRadius: 4, background: "rgba(255,255,255,0.06)", marginBottom: 6, animation: "pulse 1.5s infinite" }} />
            <div style={{ width: 100, height: 16, borderRadius: 4, background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s infinite" }} />
          </div>
        </div>
        <div>
          <div style={{ width: 50, height: 12, borderRadius: 4, background: "rgba(255,255,255,0.06)", marginBottom: 6, animation: "pulse 1.5s infinite" }} />
          <div style={{ width: 40, height: 12, borderRadius: 4, background: "rgba(255,255,255,0.06)", animation: "pulse 1.5s infinite" }} />
        </div>
      </div>
    </div>
  );
}

// ============================================================
// AGGREGATOR STATUS BAR
// ============================================================
function AggregatorStatusBar({ health }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
      {AGGREGATORS.map(agg => {
        const h = health[agg.id] || { status: "checking" };
        const color = h.status === "online" ? "#22C55E" : h.status === "degraded" ? "#F59E0B" : "#666";
        return (
          <div key={agg.id} style={{
            display: "flex", alignItems: "center", gap: 5, padding: "4px 8px",
            borderRadius: 6, background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)"
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: color,
              boxShadow: h.status === "online" ? `0 0 6px ${color}` : "none",
              animation: h.status === "checking" ? "pulse 1s infinite" : "none"
            }} />
            <span style={{ fontSize: 11, color: "#888", fontFamily: "'Outfit', sans-serif" }}>{agg.name}</span>
            {h.latency && <span style={{ fontSize: 10, color: "#555", fontFamily: "'Outfit', sans-serif" }}>{h.latency}ms</span>}
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// CHAIN + TOKEN PICKER COMPONENT
// ============================================================
function TokenChainPicker({ label, chain, token, amount, onChainChange, onTokenChange, onAmountChange, readOnly }) {
  const [showChainModal, setShowChainModal] = useState(false);
  const [showTokenModal, setShowTokenModal] = useState(false);
  return (
    <>
      <div style={{
        background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 14, padding: "14px 16px"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 12, color: "#666", fontFamily: "'Outfit', sans-serif" }}>{label}</span>
          {/* Chain selector */}
          <button onClick={() => setShowChainModal(true)}
            style={{
              display: "flex", alignItems: "center", gap: 6, padding: "5px 10px",
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8, cursor: "pointer", color: "#fff",
              fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 600,
              transition: "all 0.15s"
            }}>
            <span style={{ fontSize: 14 }}>{chain?.emoji}</span>
            <span>{chain?.name}</span>
            <ChevronDownIcon />
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Amount input */}
          <input value={amount} onChange={e => onAmountChange && onAmountChange(e.target.value)}
            readOnly={readOnly}
            placeholder={readOnly ? "—" : "0.0"}
            style={{
              flex: 1, background: "none", border: "none", outline: "none",
              color: readOnly ? "#aaa" : "#fff",
              fontFamily: "'Outfit', sans-serif", fontSize: 26, fontWeight: 700,
              minWidth: 0
            }} />
          {/* Token selector */}
          <button onClick={() => setShowTokenModal(true)}
            style={{
              display: "flex", alignItems: "center", gap: 8, padding: "8px 12px",
              background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 10, cursor: "pointer", color: "#fff",
              fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700,
              flexShrink: 0, transition: "all 0.15s"
            }}>
            <span style={{ fontSize: 20 }}>{token?.logo}</span>
            <span>{token?.symbol || "Select"}</span>
            <ChevronDownIcon />
          </button>
        </div>
      </div>
      {showChainModal && <ChainSelectorModal selected={chain} onSelect={onChainChange} onClose={() => setShowChainModal(false)} />}
      {showTokenModal && <TokenSelectorModal chain={chain} selected={token} onSelect={onTokenChange} onClose={() => setShowTokenModal(false)} />}
    </>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function CrossChainSwap() {
  const [fromChain, setFromChain] = useState(CHAINS[0]);
  const [toChain, setToChain] = useState(CHAINS[2]);
  const [fromToken, setFromToken] = useState(TOKENS_BY_CHAIN.ethereum[0]);
  const [toToken, setToToken] = useState(TOKENS_BY_CHAIN.arbitrum[1]);
  const [amount, setAmount] = useState("");
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRouteId, setSelectedRouteId] = useState(null);
  const [expandedRoutes, setExpandedRoutes] = useState({});
  const [showSettings, setShowSettings] = useState(false);
  const [slippage, setSlippage] = useState("0.5");
  const [gasless, setGasless] = useState(false);
  const [feeEnabled, setFeeEnabled] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [txStatus, setTxStatus] = useState(null); // null | "approving" | "swapping" | "pending" | "success" | "error"
  const debounceRef = useRef(null);
  const health = useAggregatorHealth();

  // Auto-fetch routes on input change
  useEffect(() => {
    if (!amount || !fromToken || !toToken || parseFloat(amount) <= 0) {
      setRoutes([]);
      setSelectedRouteId(null);
      return;
    }
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setLoading(true);
      setRoutes([]);
      // Simulate API call with realistic delay
      setTimeout(() => {
        const newRoutes = generateMockRoutes(fromChain, toChain, fromToken, toToken, amount);
        setRoutes(newRoutes);
        if (newRoutes.length > 0) setSelectedRouteId(newRoutes[0].id);
        setLoading(false);
      }, 1200 + Math.random() * 600);
    }, 600);
    return () => clearTimeout(debounceRef.current);
  }, [amount, fromChain, toChain, fromToken, toToken]);

  // Swap chains
  const handleSwapChains = () => {
    setFromChain(toChain);
    setToChain(fromChain);
    setFromToken(toToken);
    setToToken(fromToken);
  };

  // Connect wallet (mock)
  const handleConnectWallet = () => {
    setWalletConnected(true);
    setWalletAddress("0x1a2b...9f3c");
  };

  // Execute swap (mock)
  const handleExecute = async () => {
    if (!walletConnected) { handleConnectWallet(); return; }
    if (!selectedRouteId) return;
    setTxStatus("approving");
    await new Promise(r => setTimeout(r, 1500));
    setTxStatus("swapping");
    await new Promise(r => setTimeout(r, 2000));
    setTxStatus("pending");
    await new Promise(r => setTimeout(r, 2500));
    setTxStatus("success");
    setTimeout(() => setTxStatus(null), 4000);
  };

  const selectedRoute = routes.find(r => r.id === selectedRouteId);
  const outputAmount = selectedRoute ? parseFloat(selectedRoute.outputAmount).toFixed(6) : "";
  const isCrossChain = fromChain.key !== toChain.key;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#070A0F",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "24px 16px 80px",
      fontFamily: "'Outfit', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin { to{transform:rotate(360deg)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
      `}</style>

      {/* HEADER */}
      <div style={{
        width: "100%", maxWidth: 520,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        marginBottom: 28
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: "linear-gradient(135deg, #64C8FF, #A78BFA)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16
          }}>⚡</div>
          <span style={{ fontSize: 18, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>
            OmniSwap
          </span>
          <span style={{
            fontSize: 10, fontWeight: 700, color: "#64C8FF",
            background: "rgba(100,200,255,0.12)", border: "1px solid rgba(100,200,255,0.25)",
            borderRadius: 4, padding: "2px 6px", letterSpacing: "0.05em"
          }}>BETA</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {walletConnected ? (
            <div style={{
              padding: "7px 14px", borderRadius: 10,
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              fontSize: 13, color: "#aaa", display: "flex", alignItems: "center", gap: 6
            }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 6px #22C55E" }} />
              {walletAddress}
            </div>
          ) : (
            <button onClick={handleConnectWallet} style={{
              padding: "7px 16px", borderRadius: 10, cursor: "pointer",
              background: "rgba(100,200,255,0.12)", border: "1px solid rgba(100,200,255,0.25)",
              color: "#64C8FF", fontSize: 13, fontWeight: 600, fontFamily: "'Outfit', sans-serif",
              transition: "all 0.15s"
            }}>Connect Wallet</button>
          )}
        </div>
      </div>

      {/* MAIN CARD */}
      <div style={{
        width: "100%", maxWidth: 520,
        background: "#0C0E14",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 20, padding: 20,
        boxShadow: "0 0 60px rgba(100,200,255,0.03), 0 20px 60px rgba(0,0,0,0.5)"
      }}>
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 4 }}>
            {["Swap", "Bridge", "History"].map((tab, i) => (
              <button key={tab} style={{
                padding: "6px 14px", borderRadius: 8, cursor: "pointer",
                background: i === 0 ? "rgba(100,200,255,0.12)" : "transparent",
                border: "none",
                color: i === 0 ? "#64C8FF" : "#555",
                fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 600,
                transition: "all 0.15s"
              }}>{tab}</button>
            ))}
          </div>
          <button onClick={() => setShowSettings(!showSettings)}
            style={{
              padding: 8, borderRadius: 8, cursor: "pointer", border: "none",
              background: showSettings ? "rgba(100,200,255,0.12)" : "rgba(255,255,255,0.05)",
              color: showSettings ? "#64C8FF" : "#666",
              display: "flex", alignItems: "center", transition: "all 0.15s"
            }}>
            <SettingsIcon />
          </button>
        </div>

        {/* Settings */}
        {showSettings && (
          <SettingsPanel
            slippage={slippage} setSlippage={setSlippage}
            gasless={gasless} setGasless={setGasless}
            feeEnabled={feeEnabled} setFeeEnabled={setFeeEnabled}
            onClose={() => setShowSettings(false)}
          />
        )}

        {/* FROM */}
        <TokenChainPicker
          label="You send"
          chain={fromChain} token={fromToken} amount={amount}
          onChainChange={c => { setFromChain(c); setFromToken(TOKENS_BY_CHAIN[c.key]?.[0]); }}
          onTokenChange={setFromToken}
          onAmountChange={setAmount}
        />

        {/* SWAP DIRECTION BUTTON */}
        <div style={{ display: "flex", justifyContent: "center", margin: "8px 0", position: "relative" }}>
          <button onClick={handleSwapChains}
            style={{
              width: 38, height: 38, borderRadius: 10, cursor: "pointer",
              background: "#0C0E14",
              border: "2px solid rgba(255,255,255,0.1)",
              color: "#aaa", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s", zIndex: 1
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(100,200,255,0.4)"; e.currentTarget.style.color = "#64C8FF"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#aaa"; }}>
            <SwapIcon />
          </button>
          {isCrossChain && (
            <div style={{
              position: "absolute", left: "50%", transform: "translateX(-50%)",
              top: "50%", marginTop: -6,
              fontSize: 9, color: "#9B5DE5", background: "rgba(155,93,229,0.12)",
              border: "1px solid rgba(155,93,229,0.25)",
              borderRadius: 4, padding: "1px 6px", whiteSpace: "nowrap",
              fontFamily: "'Outfit', sans-serif", fontWeight: 700, letterSpacing: "0.06em",
              marginLeft: 28
            }}>BRIDGE</div>
          )}
        </div>

        {/* TO */}
        <TokenChainPicker
          label="You receive"
          chain={toChain} token={toToken}
          amount={loading ? "..." : outputAmount}
          onChainChange={c => { setToChain(c); setToToken(TOKENS_BY_CHAIN[c.key]?.[0]); }}
          onTokenChange={setToToken}
          readOnly
        />

        {/* Slippage info */}
        {amount && parseFloat(amount) > 0 && (
          <div style={{
            display: "flex", justifyContent: "space-between",
            padding: "8px 4px", marginTop: 8,
            fontSize: 12, color: "#555", fontFamily: "'Outfit', sans-serif"
          }}>
            <span>Slippage: {slippage}%</span>
            {selectedRoute && <span>Price impact: {selectedRoute.priceImpact.toFixed(2)}%</span>}
            {feeEnabled && <span>Protocol fee: 0.2%</span>}
          </div>
        )}

        {/* EXECUTE BUTTON */}
        <button onClick={handleExecute} disabled={!amount || parseFloat(amount) <= 0 || loading || routes.length === 0}
          style={{
            width: "100%", padding: "16px 0", marginTop: 14, borderRadius: 14, cursor:
              (!amount || parseFloat(amount) <= 0 || loading || routes.length === 0) ? "not-allowed" : "pointer",
            background: (!amount || parseFloat(amount) <= 0) ? "rgba(255,255,255,0.05)"
              : txStatus === "success" ? "#22C55E"
              : txStatus === "error" ? "#EF4444"
              : "linear-gradient(135deg, #64C8FF, #A78BFA)",
            border: "none",
            color: (!amount || parseFloat(amount) <= 0) ? "#444" : "#000",
            fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 800,
            letterSpacing: "0.01em",
            transition: "all 0.2s",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            opacity: loading || routes.length === 0 && amount ? 0.7 : 1
          }}>
          {txStatus === "approving" ? (
            <><span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid #000", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Approving...</>
          ) : txStatus === "swapping" ? (
            <><span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid #000", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Swapping...</>
          ) : txStatus === "pending" ? (
            <><span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid #000", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Pending on-chain...</>
          ) : txStatus === "success" ? (
            <><CheckIcon /> Transaction Confirmed!</>
          ) : !walletConnected ? "Connect Wallet to Swap"
          : !amount || parseFloat(amount) <= 0 ? "Enter an amount"
          : loading ? "Fetching routes..."
          : routes.length === 0 ? "No routes available"
          : isCrossChain ? `Bridge ${fromToken?.symbol} → ${toToken?.symbol}`
          : `Swap ${fromToken?.symbol} → ${toToken?.symbol}`}
        </button>
      </div>

      {/* ROUTES PANEL */}
      {(routes.length > 0 || loading) && (
        <div style={{
          width: "100%", maxWidth: 520, marginTop: 16,
          background: "#0C0E14",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 20, padding: 20,
          animation: "fadeUp 0.3s ease"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", fontFamily: "'Outfit', sans-serif" }}>
                {loading ? "Finding best routes…" : `${routes.length} Routes Found`}
              </span>
              {!loading && routes.length > 0 && (
                <span style={{ fontSize: 12, color: "#555", fontFamily: "'Outfit', sans-serif", marginLeft: 8 }}>
                  sorted by best output
                </span>
              )}
            </div>
            {!loading && routes.length > 0 && (
              <button onClick={() => {
                const allExpanded = routes.every(r => expandedRoutes[r.id]);
                const next = {};
                routes.forEach(r => { next[r.id] = !allExpanded; });
                setExpandedRoutes(next);
              }}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: "#555", fontFamily: "'Outfit', sans-serif", fontSize: 12
              }}>
                {routes.every(r => expandedRoutes[r.id]) ? "Collapse all" : "Expand all"}
              </button>
            )}
          </div>

          {/* Aggregator Health */}
          <AggregatorStatusBar health={health} />

          {/* Routes */}
          {loading ? (
            [1,2,3].map(i => <RouteSkeleton key={i} />)
          ) : (
            routes.map(route => (
              <RouteCard
                key={route.id}
                route={route}
                selected={selectedRouteId === route.id}
                onSelect={setSelectedRouteId}
                expanded={!!expandedRoutes[route.id]}
                onToggleExpand={id => setExpandedRoutes(prev => ({ ...prev, [id]: !prev[id] }))}
              />
            ))
          )}

          {/* Summary row */}
          {!loading && selectedRoute && (
            <div style={{
              display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap"
            }}>
              {[
                { label: "Best output", value: `${parseFloat(selectedRoute.outputAmount).toFixed(4)} ${toToken?.symbol}`, color: "#22C55E" },
                { label: "Gas cost", value: `$${selectedRoute.gasUSD.toFixed(2)}`, color: "#F59E0B" },
                { label: "Est. time", value: `~${selectedRoute.timeMin}m`, color: "#64C8FF" },
                { label: "Via", value: selectedRoute.aggregator.name, color: selectedRoute.aggregator.color },
              ].map(item => (
                <div key={item.label} style={{
                  flex: "1 1 auto", padding: "10px 12px", borderRadius: 10,
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)"
                }}>
                  <div style={{ fontSize: 11, color: "#555", fontFamily: "'Outfit', sans-serif", marginBottom: 2 }}>{item.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: item.color, fontFamily: "'Outfit', sans-serif" }}>{item.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* FOOTER */}
      <div style={{
        marginTop: 24, textAlign: "center",
        fontSize: 11, color: "#333", fontFamily: "'Outfit', sans-serif", lineHeight: 1.7
      }}>
        Powered by LI.FI · Socket · Rango · 1inch · Paraswap<br />
        <span style={{ color: "#222" }}>Routes cached 15s · Always verify before signing</span>
      </div>
    </div>
  );
}
