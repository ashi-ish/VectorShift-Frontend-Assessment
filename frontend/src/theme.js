// theme.js
/**
 * Design System / Theme
 * Centralized styling constants for consistency across the application
 */

export const theme = {
  // Color Palette
  colors: {
    // Primary colors
    primary: '#6366f1',        // Indigo
    primaryHover: '#4f46e5',   // Darker indigo
    primaryLight: '#818cf8',   // Light indigo
    
    // Secondary colors
    secondary: '#8b5cf6',      // Purple
    secondaryHover: '#7c3aed', // Darker purple
    
    // Accent colors
    accent: '#06b6d4',         // Cyan
    accentHover: '#0891b2',    // Darker cyan
    
    // Neutral colors
    background: '#f8fafc',     // Very light gray
    surface: '#ffffff',        // White
    border: '#e2e8f0',         // Light gray
    borderDark: '#cbd5e1',     // Medium gray
    
    // Text colors
    textPrimary: '#1e293b',    // Dark slate
    textSecondary: '#64748b',  // Medium slate
    textMuted: '#94a3b8',      // Light slate
    
    // Status colors
    success: '#10b981',        // Green
    warning: '#f59e0b',        // Orange
    error: '#ef4444',          // Red
    info: '#3b82f6',           // Blue
    
    // Node-specific colors
    nodeInput: '#f0fdf4',      // Light green
    nodeOutput: '#fef3f2',     // Light red
    nodeLLM: '#fefce8',        // Light yellow
    nodeText: '#f0f9ff',       // Light blue
    nodeFilter: '#fdf4ff',     // Light purple
    nodeTransform: '#fff7ed',  // Light orange
    nodeAPI: '#f0fdfa',        // Light teal
    nodeConditional: '#fef2f2',// Light pink
    nodeAggregator: '#faf5ff', // Light violet
  },
  
  // Typography
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontSizeSm: '12px',
    fontSizeBase: '14px',
    fontSizeMd: '16px',
    fontSizeLg: '18px',
    fontSizeXl: '20px',
    fontWeightNormal: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    fontWeightHeavy: 700,
  },
  
  // Spacing
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    xxl: '32px',
  },
  
  // Border Radius
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },
  
  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  },
  
  // Transitions
  transitions: {
    fast: '0.15s ease',
    base: '0.2s ease',
    slow: '0.3s ease',
  },
  
  // Z-index layers
  zIndex: {
    base: 1,
    dropdown: 10,
    modal: 100,
    tooltip: 1000,
  },
};

// Node color mapping by type
export const nodeColors = {
  customInput: {
    background: theme.colors.nodeInput,
    border: '#bbf7d0',
    headerBg: '#10b981',
  },
  customOutput: {
    background: theme.colors.nodeOutput,
    border: '#fecaca',
    headerBg: '#ef4444',
  },
  llm: {
    background: theme.colors.nodeLLM,
    border: '#fef08a',
    headerBg: '#eab308',
  },
  text: {
    background: theme.colors.nodeText,
    border: '#bfdbfe',
    headerBg: '#3b82f6',
  },
  filter: {
    background: theme.colors.nodeFilter,
    border: '#f3e8ff',
    headerBg: '#a855f7',
  },
  transform: {
    background: theme.colors.nodeTransform,
    border: '#fed7aa',
    headerBg: '#f97316',
  },
  api: {
    background: theme.colors.nodeAPI,
    border: '#ccfbf1',
    headerBg: '#14b8a6',
  },
  conditional: {
    background: theme.colors.nodeConditional,
    border: '#fecdd3',
    headerBg: '#f43f5e',
  },
  aggregator: {
    background: theme.colors.nodeAggregator,
    border: '#e9d5ff',
    headerBg: '#8b5cf6',
  },
};