/**
 * Application runtime configuration & feature flags.
 *
 * When the Node.js + Express + MongoDB backend is ready, flip `DATA_SOURCE`
 * via environment variable `VITE_DATA_SOURCE=api` and set `VITE_API_BASE_URL`.
 * UI components do not need to change because all reads go through `src/services/`.
 */
export const appConfig = {
  dataSource: import.meta.env.VITE_DATA_SOURCE || 'static',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  features: {
    onlineClassesActive: true,
    showBackendRoadmapNotice: false,
  },
  // Background animation style: 'price-waves' | 'market-mesh' | 'particle-network' | 'candlestick-horizon'
  backgroundAnimation: 'price-waves',
};
