// Household Budget Planner — Main entry point
// Handles routing, state management, and coordinates views

import { monthLabels, monthNames, validateDataConsistency } from './data.js';
import { renderApp } from './views.js';

// Default state
const defaultState = {
  currentMonth: monthLabels[monthLabels.length - 1], // Latest month (Dec 2025)
  view: 'overview',
  categoryFilter: 'all',
  sortColumn: 'date',
  sortDirection: 'desc',
  searchQuery: '',
};

// Parse URL hash for initial state
function parseHash() {
  const hash = location.hash.slice(1); // Remove #
  if (!hash) return { ...defaultState };
  
  const params = new URLSearchParams(hash);
  const state = { ...defaultState };
  
  if (params.has('view')) state.view = params.get('view');
  if (params.has('month') && monthLabels.includes(params.get('month'))) {
    state.currentMonth = params.get('month');
  }
  if (params.has('category')) state.categoryFilter = params.get('category');
  if (params.has('sort')) state.sortColumn = params.get('sort');
  if (params.has('dir')) state.sortDirection = params.get('dir');
  if (params.has('q')) state.searchQuery = params.get('q');
  
  return state;
}

// Global state (will be mutated by views)
let state = parseHash();

// Validate data on startup
validateDataConsistency();

// Main render function
function render() {
  renderApp(state);
}

// Handle hash changes
window.addEventListener('hashchange', () => {
  state = parseHash();
  render();
});

// Initial render
render();

// Export state for debugging (optional)
window.__budgetState = state;