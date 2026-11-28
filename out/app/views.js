// HTML rendering for the Household Budget Planner
// All views are built from data.js — no external dependencies

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// ============================================
// MAIN RENDER ENTRY POINT
// ============================================

export function renderApp(state) {
  const { currentMonth, view, categoryFilter, sortColumn, sortDirection, searchQuery } = state;
  window.__shotReady = false;
  
  const income = getIncomeForMonth(currentMonth);
  const planned = getPlannedForMonth(currentMonth);
  const actual = getActualForMonth(currentMonth);
  const transactions = getTransactionsForMonth(currentMonth);
  const savings = income.total - actual.total;
  const savingsRate = income.total > 0 ? (savings / income.total * 100).toFixed(1) : 0;
  
  document.title = `${monthNames[monthLabels.indexOf(currentMonth)]} | Rumah Tangga — Household Budget Planner`;
  
  const app = document.getElementById('app');
  app.innerHTML = `
    <header class="site-header">
      <div class="header-left">
        <a href="#/overview" class="logo" data-view="overview">🏠 Rumah Tangga</a>
        <span class="divider" aria-hidden="true">|</span>
        <nav class="main-nav" role="navigation" aria-label="Main sections">
          <button class="nav-btn ${view === 'overview' ? 'active' : ''}" data-view="overview">Overview</button>
          <button class="nav-btn ${view === 'breakdown' ? 'active' : ''}" data-view="breakdown">Budget Breakdown</button>
          <button class="nav-btn ${view === 'tracker' ? 'active' : ''}" data-view="tracker">Monthly Tracker</button>
          <button class="nav-btn ${view === 'goals' ? 'active' : ''}" data-view="goals">Savings Goals</button>
          <button class="nav-btn ${view === 'explorer' ? 'active' : ''}" data-view="explorer">Expense Explorer</button>
        </nav>
      </div>
      <div class="header-right">
        <div class="month-selector">
          <label for="monthSelect" class="visually-hidden">Select month</label>
          <select id="monthSelect" aria-label="Select month to view">
            ${monthLabels.map((m, i) => `<option value="${m}" ${m === currentMonth ? 'selected' : ''}>${monthNames[i]}</option>`).join('')}
          </select>
        </div>
        <div class="month-snapshot" aria-live="polite">
          <span class="snapshot-label">Money Left:</span>
          <span class="snapshot-value ${savings >= 0 ? 'positive' : 'negative'}">${formatIDR(savings)}</span>
        </div>
      </div>
    </header>
    
    <main id="content" role="main">
      ${renderView(view, currentMonth, { categoryFilter, sortColumn, sortDirection, searchQuery })}
    </main>
    
    <footer class="site-footer">
      <p>Rumah Tangga — Household Budget Planner | Built for make.fun | All figures in IDR</p>
    </footer>
  `;
  
  // Attach event listeners
  attachListeners(state);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// ============================================
// VIEW ROUTER
// ============================================

function renderView(view, monthKey, options) {
  switch (view) {
    case 'overview': return renderOverview(monthKey);
    case 'breakdown': return renderBreakdown(monthKey);
    case 'tracker': return renderTracker(monthKey);
    case 'goals': return renderGoals(monthKey);
    case 'explorer': return renderExplorer(monthKey, options);
    default: return renderOverview(monthKey);
  }
}

// ============================================
// OVERVIEW — Monthly Snapshot
// ============================================

function renderOverview(monthKey) {
  const income = getIncomeForMonth(monthKey);
  const actual = getActualForMonth(monthKey);
  const savings = income.total - actual.total;
  const savingsRate = income.total > 0 ? (savings / income.total * 100).toFixed(1) : 0;
  const monthName = monthNames[monthLabels.indexOf(monthKey)];
  
  // Income breakdown
  const incomeItems = [
    { label: 'Salary', value: income.salary, icon: '💼' },
    { label: 'Freelance', value: income.freelance, icon: '💻' },
    { label: 'Bonus', value: income.bonus, icon: '🎁' },
    { label: 'Other', value: income.other, icon: '📦' },
  ].filter(item => item.value > 0);
  
  // Spending by category
  const spendingItems = categories.map(cat => ({
    label: cat.label,
    value: actual[cat.key],
    icon: cat.icon,
    color: cat.color,
    planned: getCategoryPlanned(monthKey, cat.key),
  })).filter(item => item.value > 0);
  
  return `
    <section class="overview-section" aria-labelledby="overview-title">
      <h1 id="overview-title">${monthName} Overview</h1>
      
      <div class="hero-cards" role="region" aria-label="Key financial metrics">
        <div class="hero-card income">
          <div class="hero-icon" aria-hidden="true">💰</div>
          <div class="hero-info">
            <span class="hero-label">Household Income</span>
            <span class="hero-value">${formatIDR(income.total)}</span>
          </div>
        </div>
        <div class="hero-card spending">
          <div class="hero-icon" aria-hidden="true">💸</div>
          <div class="hero-info">
            <span class="hero-label">Total Spending</span>
            <span class="hero-value">${formatIDR(actual.total)}</span>
          </div>
        </div>
        <div class="hero-card savings">
          <div class="hero-icon" aria-hidden="true">🏦</div>
          <div class="hero-info">
            <span class="hero-label">Savings</span>
            <span class="hero-value ${savings >= 0 ? 'positive' : 'negative'}">${formatIDR(savings)}</span>
          </div>
        </div>
        <div class="hero-card rate">
          <div class="hero-icon" aria-hidden="true">📊</div>
          <div class="hero-info">
            <span class="hero-label">Savings Rate</span>
            <span class="hero-value ${savings >= 0 ? 'positive' : 'negative'}">${savingsRate}%</span>
          </div>
        </div>
      </div>
      
      <div class="money-left-hero" role="status" aria-live="polite">
        <span class="money-left-label">Money Left This Month</span>
        <span class="money-left-value ${savings >= 0 ? 'positive' : 'negative'}">${formatIDR(savings)}</span>
        <p class="money-left-subtext">${savings >= 0 ? 'Great job! You\'re living within your means.' : '⚠️ Over budget — review expenses.'}</p>
      </div>
      
      <div class="detail-grid">
        <section class="detail-card income-detail" aria-labelledby="income-detail-title">
          <h2 id="income-detail-title">Income Breakdown</h2>
          <ul class="breakdown-list">
            ${incomeItems.map(item => `
              <li>
                <span class="breakdown-icon" aria-hidden="true">${item.icon}</span>
                <span class="breakdown-label">${escape(item.label)}</span>
                <span class="breakdown-value">${formatIDR(item.value)}</span>
                <span class="breakdown-pct">${((item.value / income.total) * 100).toFixed(1)}%</span>
              </li>
            `).join('')}
            <li class="breakdown-total">
              <span class="breakdown-icon" aria-hidden="true"></span>
              <span class="breakdown-label"><strong>Total</strong></span>
              <span class="breakdown-value"><strong>${formatIDR(income.total)}</strong></span>
              <span class="breakdown-pct"><strong>100%</strong></span>
            </li>
          </ul>
        </section>
        
        <section class="detail-card spending-detail" aria-labelledby="spending-detail-title">
          <h2 id="spending-detail-title">Spending by Category</h2>
          <ul class="breakdown-list">
            ${spendingItems.map(item => `
              <li>
                <span class="breakdown-icon" aria-hidden="true">${item.icon}</span>
                <span class="breakdown-label">${escape(item.label)}</span>
                <span class="breakdown-value">${formatIDR(item.value)}</span>
                <span class="breakdown-pct">${((item.value / actual.total) * 100).toFixed(1)}%</span>
              </li>
            `).join('')}
            <li class="breakdown-total">
              <span class="breakdown-icon" aria-hidden="true"></span>
              <span class="breakdown-label"><strong>Total</strong></span>
              <span class="breakdown-value"><strong>${formatIDR(actual.total)}</strong></span>
              <span class="breakdown-pct"><strong>100%</strong></span>
            </li>
          </ul>
        </section>
      </div>
      
      <section class="detail-card variance-card" aria-labelledby="variance-title">
        <h2 id="variance-title">Planned vs Actual</h2>
        <table class="variance-table">
          <thead>
            <tr>
              <th scope="col">Category</th>
              <th scope="col">Planned</th>
              <th scope="col">Actual</th>
              <th scope="col">Variance</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            ${categories.map(cat => {
              const plannedVal = getCategoryPlanned(monthKey, cat.key);
              const actualVal = getCategoryActual(monthKey, cat.key);
              const variance = actualVal - plannedVal;
              const pct = plannedVal > 0 ? ((variance / plannedVal) * 100).toFixed(1) : 0;
              const status = variance <= 0 ? 'under' : 'over';
              return `
                <tr>
                  <td><span class="cat-icon" aria-hidden="true">${cat.icon}</span> ${escape(cat.label)}</td>
                  <td>${formatIDR(plannedVal)}</td>
                  <td>${formatIDR(actualVal)}</td>
                  <td class="${variance <= 0 ? 'positive' : 'negative'}">${variance >= 0 ? '+' : ''}${formatIDR(variance)} (${pct >= 0 ? '+' : ''}${pct}%)</td>
                  <td><span class="status-badge ${status}">${status === 'under' ? '✅ Under' : '⚠️ Over'}</span></td>
                </tr>
              `;
            }).join('')}
            <tr class="variance-total">
              <td><strong>Total</strong></td>
              <td><strong>${formatIDR(getPlannedForMonth(monthKey).total)}</strong></td>
              <td><strong>${formatIDR(actual.total)}</strong></td>
              <td class="${actual.total <= getPlannedForMonth(monthKey).total ? 'positive' : 'negative'}"><strong>${actual.total <= getPlannedForMonth(monthKey).total ? '+' : ''}${formatIDR(actual.total - getPlannedForMonth(monthKey).total)}</strong></td>
              <td><span class="status-badge ${actual.total <= getPlannedForMonth(monthKey).total ? 'under' : 'over'}">${actual.total <= getPlannedForMonth(monthKey).total ? '✅ Under Budget' : '⚠️ Over Budget'}</span></td>
            </tr>
          </tbody>
        </table>
      </section>
    </section>
  `;
}

// ============================================
// BUDGET BREAKDOWN — Bars + Donut
// ============================================

function renderBreakdown(monthKey) {
  const actual = getActualForMonth(monthKey);
  const planned = getPlannedForMonth(monthKey);
  const monthName = monthNames[monthLabels.indexOf(monthKey)];
  
  const categoryData = categories.map(cat => {
    const plannedVal = getCategoryPlanned(monthKey, cat.key);
    const actualVal = getCategoryActual(monthKey, cat.key);
    const variance = actualVal - plannedVal;
    const pctOfTotal = actual.total > 0 ? (actualVal / actual.total * 100).toFixed(1) : 0;
    const pctOfPlanned = plannedVal > 0 ? (actualVal / plannedVal * 100).toFixed(1) : 0;
    return {
      ...cat,
      planned: plannedVal,
      actual: actualVal,
      variance,
      pctOfTotal,
      pctOfPlanned,
    };
  }).filter(d => d.actual > 0 || d.planned > 0);
  
  const maxActual = Math.max(...categoryData.map(d => d.actual));
  const maxPlanned = Math.max(...categoryData.map(d => d.planned));
  const maxVal = Math.max(maxActual, maxPlanned);
  
  return `
    <section class="breakdown-section" aria-labelledby="breakdown-title">
      <h1 id="breakdown-title">${monthName} Budget Breakdown</h1>
      
      <div class="breakdown-controls">
        <div class="chart-type-toggle" role="tablist" aria-label="Chart type">
          <button role="tab" class="chart-tab active" data-chart="bars" aria-selected="true">Bar Chart</button>
          <button role="tab" class="chart-tab" data-chart="donut" aria-selected="false">Donut Chart</button>
        </div>
      </div>
      
      <div class="charts-container">
        <div class="chart-panel" id="barsChart" role="tabpanel" aria-labelledby="barsChart-title">
          <h2 id="barsChart-title" class="visually-hidden">Planned vs Actual Bar Chart</h2>
          <div class="bar-chart" role="img" aria-label="Planned vs actual spending by category">
            ${categoryData.map(d => `
              <div class="bar-group" data-category="${d.key}">
                <div class="bar-labels">
                  <span class="cat-name"><span class="cat-dot" style="background:${d.color}" aria-hidden="true"></span>${escape(d.label)}</span>
                  <span class="bar-legend">
                    <span class="legend-item planned" aria-label="Planned: ${formatIDR(d.planned)}"><span class="legend-color" style="background:var(--bar-planned)" aria-hidden="true"></span>Planned</span>
                    <span class="legend-item actual" aria-label="Actual: ${formatIDR(d.actual)}"><span class="legend-color" style="background:var(--bar-actual)" aria-hidden="true"></span>Actual</span>
                  </span>
                </div>
                <div class="bars-wrapper">
                  <div class="bar planned" style="width:${maxVal > 0 ? (d.planned / maxVal * 100) : 0}%; --bar-value:${d.planned}" title="Planned: ${formatIDR(d.planned)}" role="img" aria-label="Planned ${formatIDR(d.planned)}"></div>
                  <div class="bar actual" style="width:${maxVal > 0 ? (d.actual / maxVal * 100) : 0}%; --bar-value:${d.actual}" title="Actual: ${formatIDR(d.actual)}" role="img" aria-label="Actual ${formatIDR(d.actual)}"></div>
                </div>
                <div class="bar-values">
                  <span class="val planned">${formatIDRCompact(d.planned)}</span>
                  <span class="val actual">${formatIDRCompact(d.actual)}</span>
                  <span class="variance ${d.variance <= 0 ? 'positive' : 'negative'}">${d.variance >= 0 ? '+' : ''}${formatIDRCompact(d.variance)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        
        <div class="chart-panel hidden" id="donutChart" role="tabpanel" aria-labelledby="donutChart-title">
          <h2 id="donutChart-title" class="visually-hidden">Spending Distribution Donut Chart</h2>
          <div class="donut-chart-wrapper">
            <svg class="donut-svg" viewBox="0 0 200 200" role="img" aria-label="Spending distribution by category">
              <circle class="donut-bg" cx="100" cy="100" r="80" fill="none" stroke="#e5e7eb" stroke-width="16"></circle>
              ${(() => {
                let startAngle = -90;
                return categoryData.map(d => {
                  const angle = (d.pctOfTotal / 100) * 360;
                  const endAngle = startAngle + angle;
                  const startRad = (startAngle * Math.PI) / 180;
                  const endRad = (endAngle * Math.PI) / 180;
                  const x1 = 100 + 80 * Math.cos(startRad);
                  const y1 = 100 + 80 * Math.sin(startRad);
                  const x2 = 100 + 80 * Math.cos(endRad);
                  const y2 = 100 + 80 * Math.sin(endRad);
                  const largeArc = angle > 180 ? 1 : 0;
                  const path = `M ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2}`;
                  startAngle = endAngle;
                  return `<path class="donut-slice" d="${path}" fill="none" stroke="${d.color}" stroke-width="16" stroke-linecap="round" data-category="${d.key}" title="${escape(d.label)}: ${formatIDR(d.actual)} (${d.pctOfTotal}%)" role="img" aria-label="${escape(d.label)} ${d.pctOfTotal}%"></path>`;
                }).join('');
              })()}
              <circle class="donut-center" cx="100" cy="100" r="60" fill="white"></circle>
            </svg>
            <div class="donut-center-text" aria-hidden="true">
              <span class="donut-total-label">Total Spending</span>
              <span class="donut-total-value">${formatIDR(actual.total)}</span>
            </div>
            <div class="donut-legend" role="list" aria-label="Category legend">
              ${categoryData.map(d => `
                <div class="legend-row" role="listitem" data-category="${d.key}">
                  <span class="legend-color" style="background:${d.color}" aria-hidden="true"></span>
                  <span class="legend-label">${escape(d.label)}</span>
                  <span class="legend-value">${formatIDR(d.actual)}</span>
                  <span class="legend-pct">${d.pctOfTotal}%</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
      
      <section class="detail-card breakdown-table" aria-labelledby="breakdown-table-title">
        <h2 id="breakdown-table-title">Category Details</h2>
        <table class="data-table">
          <thead>
            <tr>
              <th scope="col">Category</th>
              <th scope="col">Planned</th>
              <th scope="col">Actual</th>
              <th scope="col">% of Total</th>
              <th scope="col">% of Planned</th>
              <th scope="col">Variance</th>
            </tr>
          </thead>
          <tbody>
            ${categoryData.map(d => `
              <tr data-category="${d.key}">
                <td><span class="cat-dot" style="background:${d.color}" aria-hidden="true"></span>${escape(d.label)}</td>
                <td>${formatIDR(d.planned)}</td>
                <td>${formatIDR(d.actual)}</td>
                <td>${d.pctOfTotal}%</td>
                <td>${d.pctOfPlanned}%</td>
                <td class="${d.variance <= 0 ? 'positive' : 'negative'}">${d.variance >= 0 ? '+' : ''}${formatIDR(d.variance)}</td>
              </tr>
            `).join('')}
            <tr class="table-total">
              <td><strong>Total</strong></td>
              <td><strong>${formatIDR(planned.total)}</strong></td>
              <td><strong>${formatIDR(actual.total)}</strong></td>
              <td><strong>100%</strong></td>
              <td><strong>${((actual.total / planned.total) * 100).toFixed(1)}%</strong></td>
              <td class="${actual.total <= planned.total ? 'positive' : 'negative'}"><strong>${actual.total >= planned.total ? '+' : ''}${formatIDR(actual.total - planned.total)}</strong></td>
            </tr>
          </tbody>
        </table>
      </section>
    </section>
  `;
}

// ============================================
// MONTHLY TRACKER — 12-Month Trend
// ============================================

function renderTracker(monthKey) {
  const currentIndex = monthLabels.indexOf(monthKey);
  
  // Prepare 12-month data
  const chartData = monthLabels.map((m, i) => {
    const income = getIncomeForMonth(m);
    const actual = getActualForMonth(m);
    const savings = income.total - actual.total;
    return {
      month: m,
      label: monthNames[i],
      income: income.total,
      spending: actual.total,
      savings,
      isCurrent: i === currentIndex,
    };
  });
  
  const maxVal = Math.max(...chartData.map(d => Math.max(d.income, d.spending, d.savings > 0 ? d.savings : 0)));
  const minVal = Math.min(...chartData.map(d => Math.min(d.income, d.spending, d.savings)));
  const chartHeight = 280;
  const chartWidth = 1000;
  const padding = 40;
  const plotHeight = chartHeight - 2 * padding;
  const plotWidth = chartWidth - 2 * padding;
  const stepX = plotWidth / (chartData.length - 1);
  
  // Scale function
  const yScale = (val) => {
    if (maxVal === minVal) return padding + plotHeight / 2;
    return padding + plotHeight - ((val - minVal) / (maxVal - minVal)) * plotHeight;
  };
  
  // Generate path for a line
  const linePath = (data, valueKey) => {
    return data.map((d, i) => {
      const x = padding + i * stepX;
      const y = yScale(d[valueKey]);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };
  
  // Current month detail
  const current = chartData[currentIndex];
  const currentIncome = getIncomeForMonth(current.month);
  const currentActual = getActualForMonth(current.month);
  
  return `
    <section class="tracker-section" aria-labelledby="tracker-title">
      <h1 id="tracker-title">Monthly Tracker — 12 Month Trend</h1>
      
      <div class="tracker-controls">
        <div class="month-picker" role="group" aria-label="Select month for detail view">
          <label for="trackerMonthSelect" class="visually-hidden">Select month</label>
          <select id="trackerMonthSelect" aria-label="Select month to highlight">
            ${monthLabels.map((m, i) => `<option value="${m}" ${m === monthKey ? 'selected' : ''}>${monthNames[i]}</option>`).join('')}
          </select>
        </div>
        <div class="series-toggle" role="group" aria-label="Toggle series visibility">
          <label class="toggle-label"><input type="checkbox" class="series-toggle-input" data-series="income" checked> <span class="toggle-color income" aria-hidden="true"></span> Income</label>
          <label class="toggle-label"><input type="checkbox" class="series-toggle-input" data-series="spending" checked> <span class="toggle-color spending" aria-hidden="true"></span> Spending</label>
          <label class="toggle-label"><input type="checkbox" class="series-toggle-input" data-series="savings" checked> <span class="toggle-color savings" aria-hidden="true"></span> Savings</label>
        </div>
      </div>
      
      <div class="chart-container" role="img" aria-label="12-month income, spending, and savings trend chart">
        <svg class="trend-chart" viewBox="0 0 ${chartWidth} ${chartHeight}" preserveAspectRatio="xMidYMid meet">
          <!-- Grid lines -->
          <defs>
            <linearGradient id="incomeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2563eb" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#2563eb" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="spendingGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#dc2626" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="savingsGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#16a34a" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#16a34a" stop-opacity="0"/>
            </linearGradient>
          </defs>
          
          <!-- Y-axis grid -->
          <g class="grid-lines" stroke="#e5e7eb" stroke-width="1">
            ${(() => {
              const steps = 5;
              return Array.from({ length: steps + 1 }, (_, i) => {
                const y = padding + (i / steps) * plotHeight;
                return `<line x1="${padding}" y1="${y}" x2="${padding + plotWidth}" y2="${y}"></line>`;
              }).join('');
            })()}
          </g>
          
          <!-- X-axis labels -->
          <g class="x-labels" font-size="11" fill="#64748b" text-anchor="middle">
            ${chartData.map((d, i) => {
              const x = padding + i * stepX;
              return `<text x="${x}" y="${chartHeight - 8}" class="${d.isCurrent ? 'current' : ''}">${escape(d.label)}</text>`;
            }).join('')}
          </g>
          
          <!-- Y-axis labels -->
          <g class="y-labels" font-size="11" fill="#64748b" text-anchor="end">
            ${(() => {
              const steps = 5;
              return Array.from({ length: steps + 1 }, (_, i) => {
                const val = maxVal - (i / steps) * (maxVal - minVal);
                const y = padding + (i / steps) * plotHeight;
                return `<text x="${padding - 8}" y="${y + 4}">${formatIDRCompact(val)}</text>`;
              }).join('');
            })()}
          </g>
          
          <!-- Area fills -->
          <path class="area income-area" d="${linePath(chartData, 'income')} L ${padding + plotWidth} ${padding + plotHeight} L ${padding} ${padding + plotHeight} Z" fill="url(#incomeGradient)" stroke="none"></path>
          <path class="area spending-area" d="${linePath(chartData, 'spending')} L ${padding + plotWidth} ${padding + plotHeight} L ${padding} ${padding + plotHeight} Z" fill="url(#spendingGradient)" stroke="none"></path>
          <path class="area savings-area" d="${linePath(chartData, 'savings')} L ${padding + plotWidth} ${padding + plotHeight} L ${padding} ${padding + plotHeight} Z" fill="url(#savingsGradient)" stroke="none"></path>
          
          <!-- Lines -->
          <path class="line income-line" d="${linePath(chartData, 'income')}" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
          <path class="line spending-line" d="${linePath(chartData, 'spending')}" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
          <path class="line savings-line" d="${linePath(chartData, 'savings')}" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
          
          <!-- Points for current month -->
          <g class="current-points" aria-hidden="true">
            ${chartData.map((d, i) => {
              if (!d.isCurrent) return '';
              const x = padding + i * stepX;
              return `
                <circle class="point income-point" cx="${x}" cy="${yScale(d.income)}" r="6" fill="#2563eb" stroke="white" stroke-width="2"></circle>
                <circle class="point spending-point" cx="${x}" cy="${yScale(d.spending)}" r="6" fill="#dc2626" stroke="white" stroke-width="2"></circle>
                <circle class="point savings-point" cx="${x}" cy="${yScale(d.savings)}" r="6" fill="#16a34a" stroke="white" stroke-width="2"></circle>
                <line class="current-indicator" x1="${x}" y1="${padding}" x2="${x}" y2="${padding + plotHeight}" stroke="#64748b" stroke-width="1" stroke-dasharray="4,4"></line>
              `;
            }).join('')}
          </g>
          
          <!-- Legend -->
          <g class="chart-legend" transform="translate(${chartWidth - 180}, 20)">
            <rect x="0" y="0" width="170" height="70" fill="white" fill-opacity="0.9" rx="4" stroke="#e5e7eb"></rect>
            <g font-size="12" fill="#1e293b">
              <g transform="translate(10, 20)">
                <circle cx="6" cy="0" r="4" fill="#2563eb"></circle>
                <text x="16" y="4">Income</text>
              </g>
              <g transform="translate(10, 40)">
                <circle cx="6" cy="0" r="4" fill="#dc2626"></circle>
                <text x="16" y="4">Spending</text>
              </g>
              <g transform="translate(10, 60)">
                <circle cx="6" cy="0" r="4" fill="#16a34a"></circle>
                <text x="16" y="4">Savings</text>
              </g>
            </g>
          </g>
        </svg>
      </div>
      
      <section class="detail-card current-month-detail" aria-labelledby="current-detail-title">
        <h2 id="current-detail-title">${current.label} Detail</h2>
        <div class="detail-grid">
          <div class="detail-card mini">
            <h3>Income</h3>
            <ul class="mini-breakdown">
              <li><span>Salary</span><span>${formatIDR(currentIncome.salary)}</span></li>
              <li><span>Freelance</span><span>${formatIDR(currentIncome.freelance)}</span></li>
              ${currentIncome.bonus > 0 ? `<li><span>Bonus</span><span>${formatIDR(currentIncome.bonus)}</span></li>` : ''}
              <li><span>Other</span><span>${formatIDR(currentIncome.other)}</span></li>
              <li class="total"><strong>Total</strong><strong>${formatIDR(currentIncome.total)}</strong></li>
            </ul>
          </div>
          <div class="detail-card mini">
            <h3>Spending</h3>
            <ul class="mini-breakdown">
              ${categories.map(cat => {
                const val = currentActual[cat.key];
                return val > 0 ? `<li><span>${cat.icon} ${escape(cat.label)}</span><span>${formatIDR(val)}</span></li>` : '';
              }).join('')}
              <li class="total"><strong>Total</strong><strong>${formatIDR(currentActual.total)}</strong></li>
            </ul>
          </div>
          <div class="detail-card mini savings-summary ${current.savings >= 0 ? 'positive' : 'negative'}">
            <h3>Savings</h3>
            <div class="savings-big">${formatIDR(current.savings)}</div>
            <div class="savings-rate">Rate: ${currentIncome.total > 0 ? (current.savings / currentIncome.total * 100).toFixed(1) : 0}%</div>
            <div class="savings-status">${current.savings >= 0 ? '✅ Surplus' : '⚠️ Deficit'}</div>
          </div>
        </div>
      </section>
      
      <section class="detail-card yearly-summary" aria-labelledby="yearly-title">
        <h2 id="yearly-title">Yearly Summary (2025)</h2>
        <table class="data-table">
          <thead>
            <tr>
              <th scope="col">Metric</th>
              <th scope="col">Total</th>
              <th scope="col">Average/Month</th>
              <th scope="col">Best Month</th>
              <th scope="col">Worst Month</th>
            </tr>
          </thead>
          <tbody>
            ${(() => {
              const totalIncome = chartData.reduce((s, d) => s + d.income, 0);
              const totalSpending = chartData.reduce((s, d) => s + d.spending, 0);
              const totalSavings = chartData.reduce((s, d) => s + d.savings, 0);
              const avgIncome = totalIncome / 12;
              const avgSpending = totalSpending / 12;
              const avgSavings = totalSavings / 12;
              const bestSavings = chartData.reduce((best, d) => d.savings > best.savings ? d : best, chartData[0]);
              const worstSavings = chartData.reduce((worst, d) => d.savings < worst.savings ? d : worst, chartData[0]);
              return `
                <tr>
                  <td>Income</td>
                  <td>${formatIDR(totalIncome)}</td>
                  <td>${formatIDR(avgIncome)}</td>
                  <td>${bestSavings.label} (${formatIDR(bestSavings.income)})</td>
                  <td>${worstSavings.label} (${formatIDR(worstSavings.income)})</td>
                </tr>
                <tr>
                  <td>Spending</td>
                  <td>${formatIDR(totalSpending)}</td>
                  <td>${formatIDR(avgSpending)}</td>
                  <td>${bestSavings.label} (${formatIDR(bestSavings.spending)})</td>
                  <td>${worstSavings.label} (${formatIDR(worstSavings.spending)})</td>
                </tr>
                <tr class="table-total">
                  <td>Savings</td>
                  <td>${formatIDR(totalSavings)}</td>
                  <td>${formatIDR(avgSavings)}</td>
                  <td>${bestSavings.label} (${formatIDR(bestSavings.savings)})</td>
                  <td>${worstSavings.label} (${formatIDR(worstSavings.savings)})</td>
                </tr>
              `;
            })()}
          </tbody>
        </table>
      </section>
    </section>
  `;
}

// ============================================
// SAVINGS GOALS — Progress Bars
// ============================================

function renderGoals(monthKey) {
  const income = getIncomeForMonth(monthKey);
  const actual = getActualForMonth(monthKey);
  const monthlySavings = income.total - actual.total;
  const monthName = monthNames[monthLabels.indexOf(monthKey)];
  
  // Calculate cumulative savings up to current month
  const currentIndex = monthLabels.indexOf(monthKey);
  let cumulativeSavings = 0;
  for (let i = 0; i <= currentIndex; i++) {
    const m = monthLabels[i];
    const inc = getIncomeForMonth(m);
    const act = getActualForMonth(m);
    cumulativeSavings += inc.total - act.total;
  }
  
  // Distribute cumulative savings to goals based on priority
  let remainingSavings = cumulativeSavings;
  const goalsWithProgress = savingsGoals.map(goal => {
    const allocated = Math.min(goal.current, remainingSavings);
    remainingSavings -= allocated;
    const progress = goal.target > 0 ? (allocated / goal.target * 100) : 0;
    const remaining = goal.target - allocated;
    const monthsToGo = monthlySavings > 0 ? Math.ceil(remaining / monthlySavings) : Infinity;
    return {
      ...goal,
      allocated,
      progress: Math.min(progress, 100),
      remaining,
      monthsToGo: monthsToGo === Infinity ? '—' : monthsToGo,
    };
  });
  
  return `
    <section class="goals-section" aria-labelledby="goals-title">
      <h1 id="goals-title">Savings Goals</h1>
      
      <div class="goals-header">
        <div class="goals-summary">
          <div class="summary-item">
            <span class="summary-label">Cumulative Savings</span>
            <span class="summary-value">${formatIDR(cumulativeSavings)}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">This Month's Savings</span>
            <span class="summary-value ${monthlySavings >= 0 ? 'positive' : 'negative'}">${formatIDR(monthlySavings)}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Total Goal Target</span>
            <span class="summary-value">${formatIDR(savingsGoals.reduce((s, g) => s + g.target, 0))}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Overall Progress</span>
            <span class="summary-value">${((cumulativeSavings / savingsGoals.reduce((s, g) => s + g.target, 0)) * 100).toFixed(1)}%</span>
          </div>
        </div>
      </div>
      
      <div class="goals-grid">
        ${goalsWithProgress.map(goal => `
          <article class="goal-card ${goal.progress >= 100 ? 'complete' : ''}" data-goal="${goal.id}">
            <div class="goal-header">
              <span class="goal-icon" aria-hidden="true">${goal.icon}</span>
              <h2 class="goal-name">${escape(goal.name)}</h2>
            </div>
            <div class="goal-progress" role="progressbar" aria-valuenow="${goal.progress.toFixed(1)}" aria-valuemin="0" aria-valuemax="100" aria-label="${escape(goal.name)} progress">
              <div class="progress-bar">
                <div class="progress-fill" style="width:${goal.progress}%; background:${goal.color}"></div>
              </div>
              <div class="progress-labels">
                <span class="progress-pct">${goal.progress.toFixed(1)}%</span>
                <span class="progress-amount">${formatIDR(goal.allocated)} / ${formatIDR(goal.target)}</span>
              </div>
            </div>
            <div class="goal-meta">
              <div class="meta-item">
                <span class="meta-label">Remaining</span>
                <span class="meta-value">${formatIDR(goal.remaining)}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">Est. Months</span>
                <span class="meta-value">${goal.monthsToGo}</span>
              </div>
            </div>
            ${goal.progress >= 100 ? '<div class="goal-complete-badge">🎉 Goal Achieved!</div>' : ''}
          </article>
        `).join('')}
      </div>
      
      <section class="detail-card goals-allocation" aria-labelledby="allocation-title">
        <h2 id="allocation-title">How This Month's Savings Are Allocated</h2>
        <p class="allocation-note">Savings flow to goals in priority order (1 → 4). Adjust by changing goal priorities.</p>
        <table class="data-table">
          <thead>
            <tr>
              <th scope="col">Priority</th>
              <th scope="col">Goal</th>
              <th scope="col">Target</th>
              <th scope="col">Already Saved</th>
              <th scope="col">This Month</th>
              <th scope="col">New Total</th>
              <th scope="col">Progress</th>
            </tr>
          </thead>
          <tbody>
            ${(() => {
              let remaining = monthlySavings > 0 ? monthlySavings : 0;
              return savingsGoals.map(goal => {
                const thisMonthAlloc = Math.min(goal.target - goal.current, remaining);
                remaining -= thisMonthAlloc;
                const newTotal = goal.current + thisMonthAlloc;
                const newProgress = goal.target > 0 ? (newTotal / goal.target * 100) : 0;
                return `
                  <tr>
                    <td><strong>${goal.priority}</strong></td>
                    <td><span class="goal-icon" aria-hidden="true">${goal.icon}</span>${escape(goal.name)}</td>
                    <td>${formatIDR(goal.target)}</td>
                    <td>${formatIDR(goal.current)}</td>
                    <td class="positive">+${formatIDR(thisMonthAlloc)}</td>
                    <td>${formatIDR(newTotal)}</td>
                    <td><div class="mini-progress"><div class="mini-fill" style="width:${newProgress}%; background:${goal.color}"></div></div> ${newProgress.toFixed(1)}%</td>
                  </tr>
                `;
              }).join('');
            })()}
          </tbody>
        </table>
      </section>
    </section>
  `;
}

// ============================================
// EXPENSE EXPLORER — Table + Add Form
// ============================================

function renderExplorer(monthKey, options) {
  const { categoryFilter, sortColumn, sortDirection, searchQuery } = options;
  const transactions = getTransactionsForMonth(monthKey);
  const monthName = monthNames[monthLabels.indexOf(monthKey)];
  const actual = getActualForMonth(monthKey);
  
  // Filter transactions
  let filtered = [...transactions];
  
  if (categoryFilter && categoryFilter !== 'all') {
    filtered = filtered.filter(t => t.category === categoryFilter);
  }
  
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(t => 
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      formatIDR(t.amount).includes(q)
    );
  }
  
  // Sort transactions
  if (sortColumn) {
    filtered.sort((a, b) => {
      let aVal = a[sortColumn];
      let bVal = b[sortColumn];
      if (sortColumn === 'date') {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      }
      if (sortColumn === 'amount') {
        aVal = Number(aVal);
        bVal = Number(bVal);
      }
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      const dir = sortDirection === 'asc' ? 1 : -1;
      if (aVal < bVal) return -1 * dir;
      if (aVal > bVal) return 1 * dir;
      return 0;
    });
  }
  
  // Category totals for filtered view
  const filteredTotals = {};
  categories.forEach(cat => {
    filteredTotals[cat.key] = filtered
      .filter(t => t.category === cat.key)
      .reduce((s, t) => s + t.amount, 0);
  });
  const filteredTotal = filtered.reduce((s, t) => s + t.amount, 0);
  
  return `
    <section class="explorer-section" aria-labelledby="explorer-title">
      <h1 id="explorer-title">${monthName} Expense Explorer</h1>
      
      <div class="explorer-toolbar">
        <div class="toolbar-group">
          <label for="categoryFilter" class="visually-hidden">Filter by category</label>
          <select id="categoryFilter" aria-label="Filter expenses by category">
            <option value="all" ${categoryFilter === 'all' || !categoryFilter ? 'selected' : ''}>All Categories</option>
            ${categories.map(cat => `<option value="${cat.key}" ${categoryFilter === cat.key ? 'selected' : ''}>${cat.icon} ${escape(cat.label)}</option>`).join('')}
          </select>
        </div>
        <div class="toolbar-group">
          <label for="searchInput" class="visually-hidden">Search expenses</label>
          <input type="search" id="searchInput" placeholder="Search description, category, amount..." value="${escape(searchQuery || '')}" aria-label="Search expenses">
        </div>
        <div class="toolbar-group">
          <button id="addExpenseBtn" class="btn primary" aria-haspopup="dialog">+ Add Expense</button>
        </div>
      </div>
      
      <div class="explorer-summary" aria-live="polite">
        <span class="summary-count">${filtered.length} expense${filtered.length !== 1 ? 's' : ''} found</span>
        <span class="summary-total">Total: ${formatIDR(filteredTotal)}</span>
        ${categoryFilter && categoryFilter !== 'all' ? `<span class="summary-note">(Full month total: ${formatIDR(actual.total)})</span>` : ''}
      </div>
      
      <div class="table-wrapper" role="region" aria-label="Expense table" tabindex="0">
        <table class="data-table expense-table" id="expenseTable">
          <thead>
            <tr>
              <th scope="col" data-sort="date" class="${sortColumn === 'date' ? `sorted ${sortDirection}` : ''}">
                Date <span class="sort-indicator" aria-hidden="true">${sortColumn === 'date' ? (sortDirection === 'asc' ? '▲' : '▼') : '⇅'}</span>
              </th>
              <th scope="col" data-sort="category" class="${sortColumn === 'category' ? `sorted ${sortDirection}` : ''}">
                Category <span class="sort-indicator" aria-hidden="true">${sortColumn === 'category' ? (sortDirection === 'asc' ? '▲' : '▼') : '⇅'}</span>
              </th>
              <th scope="col" data-sort="description" class="${sortColumn === 'description' ? `sorted ${sortDirection}` : ''}">
                Description <span class="sort-indicator" aria-hidden="true">${sortColumn === 'description' ? (sortDirection === 'asc' ? '▲' : '▼') : '⇅'}</span>
              </th>
              <th scope="col" data-sort="amount" class="${sortColumn === 'amount' ? `sorted ${sortDirection}` : ''}">
                Amount <span class="sort-indicator" aria-hidden="true">${sortColumn === 'amount' ? (sortDirection === 'asc' ? '▲' : '▼') : '⇅'}</span>
              </th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length === 0 ? `
              <tr>
                <td colspan="5" class="empty-state">No expenses match your filters.</td>
              </tr>
            ` : filtered.map(t => {
              const cat = categories.find(c => c.key === t.category);
              return `
                <tr data-id="${t.id}">
                  <td>${formatDate(t.date)}</td>
                  <td><span class="cat-badge" style="background:${cat?.color || '#64748b'}"><span class="cat-icon" aria-hidden="true">${cat?.icon || ''}</span>${escape(cat?.label || t.category)}</span></td>
                  <td>${escape(t.description)}</td>
                  <td class="amount">${formatIDR(t.amount)}</td>
                  <td><button class="btn-icon delete-btn" data-id="${t.id}" aria-label="Delete ${escape(t.description)}" title="Delete expense">🗑️</button></td>
                </tr>
              `;
            }).join('')}
            ${filtered.length > 0 ? `
              <tr class="table-total">
                <td colspan="3"><strong>Filtered Total</strong></td>
                <td class="amount"><strong>${formatIDR(filteredTotal)}</strong></td>
                <td></td>
              </tr>
            ` : ''}
          </tbody>
        </table>
      </div>
      
      ${filtered.length > 0 ? `
        <section class="detail-card category-summary" aria-labelledby="cat-summary-title">
          <h2 id="cat-summary-title">Category Summary (Filtered View)</h2>
          <table class="data-table">
            <thead>
              <tr>
                <th scope="col">Category</th>
                <th scope="col">Count</th>
                <th scope="col">Total</th>
                <th scope="col">% of Filtered</th>
              </tr>
            </thead>
            <tbody>
              ${categories.map(cat => {
                const total = filteredTotals[cat.key];
                const count = filtered.filter(t => t.category === cat.key).length;
                if (count === 0) return '';
                return `
                  <tr>
                    <td><span class="cat-dot" style="background:${cat.color}" aria-hidden="true"></span>${escape(cat.label)}</td>
                    <td>${count}</td>
                    <td>${formatIDR(total)}</td>
                    <td>${filteredTotal > 0 ? ((total / filteredTotal) * 100).toFixed(1) : 0}%</td>
                  </tr>
                `;
              }).join('')}
              <tr class="table-total">
                <td><strong>Total</strong></td>
                <td><strong>${filtered.length}</strong></td>
                <td><strong>${formatIDR(filteredTotal)}</strong></td>
                <td><strong>100%</strong></td>
              </tr>
            </tbody>
          </table>
        </section>
      ` : ''}
      
      <!-- Add Expense Modal -->
      <dialog id="addExpenseModal" class="modal">
        <form method="dialog" id="addExpenseForm">
          <header class="modal-header">
            <h2>Add New Expense</h2>
            <button type="button" class="modal-close" aria-label="Close dialog">×</button>
          </header>
          <div class="modal-body">
            <div class="form-group">
              <label for="expenseDate">Date</label>
              <input type="date" id="expenseDate" name="date" required value="${monthKey}-01">
            </div>
            <div class="form-group">
              <label for="expenseCategory">Category</label>
              <select id="expenseCategory" name="category" required>
                ${categories.map(cat => `<option value="${cat.key}">${cat.icon} ${escape(cat.label)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="expenseDescription">Description</label>
              <input type="text" id="expenseDescription" name="description" placeholder="e.g., Weekly groceries" required maxlength="100">
            </div>
            <div class="form-group">
              <label for="expenseAmount">Amount (IDR)</label>
              <input type="number" id="expenseAmount" name="amount" placeholder="e.g., 500000" required min="1" step="1000">
            </div>
          </div>
          <footer class="modal-footer">
            <button type="button" class="btn secondary modal-close">Cancel</button>
            <button type="submit" class="btn primary">Add Expense</button>
          </footer>
        </form>
      </dialog>
    </section>
  `;
}

// ============================================
// EVENT LISTENERS
// ============================================

function attachListeners(state) {
  // Navigation
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.view = btn.dataset.view;
      updateURL(state);
      renderApp(state);
    });
  });
  
  // Month selector (main)
  const monthSelect = document.getElementById('monthSelect');
  if (monthSelect) {
    monthSelect.addEventListener('change', (e) => {
      state.currentMonth = e.target.value;
      updateURL(state);
      renderApp(state);
    });
  }
  
  // Tracker month selector
  const trackerMonthSelect = document.getElementById('trackerMonthSelect');
  if (trackerMonthSelect) {
    trackerMonthSelect.addEventListener('change', (e) => {
      state.currentMonth = e.target.value;
      updateURL(state);
      renderApp(state);
    });
  }
  
  // Chart type toggle (breakdown)
  document.querySelectorAll('.chart-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.chart-tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      document.querySelectorAll('.chart-panel').forEach(p => p.classList.add('hidden'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.getElementById(`${tab.dataset.chart}Chart`).classList.remove('hidden');
    });
  });
  
  // Series toggle (tracker)
  document.querySelectorAll('.series-toggle-input').forEach(input => {
    input.addEventListener('change', () => {
      const series = input.dataset.series;
      document.querySelectorAll(`.${series}-line, .${series}-area, .${series}-point`).forEach(el => {
        el.style.display = input.checked ? '' : 'none';
      });
    });
  });
  
  // Category filter (explorer)
  const categoryFilter = document.getElementById('categoryFilter');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      state.categoryFilter = e.target.value;
      updateURL(state);
      renderApp(state);
    });
  }
  
  // Search (explorer)
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        state.searchQuery = e.target.value;
        updateURL(state);
        renderApp(state);
      }, 300);
    });
  }
  
  // Table sorting (explorer)
  document.querySelectorAll('.expense-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const column = th.dataset.sort;
      if (state.sortColumn === column) {
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortColumn = column;
        state.sortDirection = 'asc';
      }
      updateURL(state);
      renderApp(state);
    });
  });
  
  // Add expense button
  const addExpenseBtn = document.getElementById('addExpenseBtn');
  const modal = document.getElementById('addExpenseModal');
  if (addExpenseBtn && modal) {
    addExpenseBtn.addEventListener('click', () => {
      modal.showModal();
    });
  }
  
  // Modal close buttons
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      modal.close();
    });
  });
  
  // Modal backdrop click
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }
  
  // Add expense form submit
  const form = document.getElementById('addExpenseForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const newExpense = {
        id: Date.now(),
        date: formData.get('date'),
        category: formData.get('category'),
        description: formData.get('description'),
        amount: parseInt(formData.get('amount'), 10),
        month: formData.get('date').substring(0, 7),
      };
      
      // Add to transactions array
      expenseTransactions.push(newExpense);
      
      // Update monthlyActual for the month
      const actual = monthlyActual.find(m => m.month === newExpense.month);
      if (actual) {
        actual[newExpense.category] += newExpense.amount;
        // Recalculate total
        actual.total = actual.housing + actual.food + actual.transport + actual.education + 
                       actual.health + actual.leisure + actual.utilities + actual.other;
      }
      
      modal.close();
      form.reset();
      renderApp(state);
    });
  }
  
  // Delete expense buttons
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id, 10);
      const index = expenseTransactions.findIndex(t => t.id === id);
      if (index !== -1) {
        const expense = expenseTransactions[index];
        // Update monthlyActual
        const actual = monthlyActual.find(m => m.month === expense.month);
        if (actual) {
          actual[expense.category] -= expense.amount;
          actual.total = actual.housing + actual.food + actual.transport + actual.education + 
                         actual.health + actual.leisure + actual.utilities + actual.other;
        }
        expenseTransactions.splice(index, 1);
        renderApp(state);
      }
    });
  });
}

function updateURL(state) {
  const params = new URLSearchParams();
  params.set('view', state.view);
  params.set('month', state.currentMonth);
  if (state.categoryFilter && state.categoryFilter !== 'all') params.set('category', state.categoryFilter);
  if (state.sortColumn) params.set('sort', state.sortColumn);
  if (state.sortDirection !== 'asc') params.set('dir', state.sortDirection);
  if (state.searchQuery) params.set('q', state.searchQuery);
  window.history.replaceState(null, '', `#/${params.toString()}`);
}

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

// Import data functions (they'll be available via data.js module)
import { 
  monthLabels, monthNames, categories, savingsGoals, expenseTransactions, monthlyActual,
  getIncomeForMonth, getPlannedForMonth, getActualForMonth, getTransactionsForMonth,
  getCategoryPlanned, getCategoryActual, formatIDR, formatIDRCompact
} from './data.js';