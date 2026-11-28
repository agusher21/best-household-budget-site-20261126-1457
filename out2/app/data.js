// Household Budget Planner — "Rumah Tangga" data
// Realistic Indonesian family of 4 (2 adults, 2 children), all figures in IDR
// Every total shown MUST equal the sum of its parts — internally consistent everywhere

// ============================================
// CORE DATA: 12 months of income, expenses, savings
// ============================================

// Monthly income breakdown (consistent across all sections)
export const monthlyIncome = [
  { month: '2025-01', salary: 12_500_000, freelance: 2_000_000, bonus: 0, other: 500_000 },
  { month: '2025-02', salary: 12_500_000, freelance: 1_500_000, bonus: 0, other: 500_000 },
  { month: '2025-03', salary: 12_500_000, freelance: 3_000_000, bonus: 5_000_000, other: 500_000 },
  { month: '2025-04', salary: 12_500_000, freelance: 2_500_000, bonus: 0, other: 500_000 },
  { month: '2025-05', salary: 12_500_000, freelance: 2_000_000, bonus: 0, other: 500_000 },
  { month: '2025-06', salary: 12_500_000, freelance: 1_500_000, bonus: 10_000_000, other: 500_000 }, // Lebaran bonus
  { month: '2025-07', salary: 13_000_000, freelance: 2_000_000, bonus: 0, other: 500_000 }, // Salary raise
  { month: '2025-08', salary: 13_000_000, freelance: 2_500_000, bonus: 0, other: 500_000 },
  { month: '2025-09', salary: 13_000_000, freelance: 3_000_000, bonus: 0, other: 500_000 },
  { month: '2025-10', salary: 13_000_000, freelance: 2_000_000, bonus: 0, other: 500_000 },
  { month: '2025-11', salary: 13_000_000, freelance: 2_500_000, bonus: 0, other: 500_000 },
  { month: '2025-12', salary: 13_000_000, freelance: 3_000_000, bonus: 13_000_000, other: 500_000 }, // THR + bonus
];

// Monthly planned budget per category
export const monthlyPlanned = [
  { month: '2025-01', housing: 3_500_000, food: 3_000_000, transport: 1_200_000, education: 2_000_000, health: 800_000, leisure: 600_000, utilities: 1_000_000, other: 500_000 },
  { month: '2025-02', housing: 3_500_000, food: 3_000_000, transport: 1_200_000, education: 2_000_000, health: 800_000, leisure: 600_000, utilities: 1_000_000, other: 500_000 },
  { month: '2025-03', housing: 3_500_000, food: 3_500_000, transport: 1_200_000, education: 2_000_000, health: 1_000_000, leisure: 800_000, utilities: 1_000_000, other: 500_000 },
  { month: '2025-04', housing: 3_500_000, food: 3_000_000, transport: 1_200_000, education: 2_000_000, health: 800_000, leisure: 600_000, utilities: 1_100_000, other: 500_000 },
  { month: '2025-05', housing: 3_500_000, food: 3_000_000, transport: 1_300_000, education: 2_000_000, health: 800_000, leisure: 600_000, utilities: 1_000_000, other: 500_000 },
  { month: '2025-06', housing: 3_500_000, food: 4_500_000, transport: 2_000_000, education: 2_000_000, health: 1_000_000, leisure: 1_500_000, utilities: 1_200_000, other: 1_000_000 }, // Lebaran month
  { month: '2025-07', housing: 3_500_000, food: 3_200_000, transport: 1_300_000, education: 2_200_000, health: 800_000, leisure: 700_000, utilities: 1_100_000, other: 500_000 },
  { month: '2025-08', housing: 3_500_000, food: 3_200_000, transport: 1_300_000, education: 2_200_000, health: 800_000, leisure: 700_000, utilities: 1_100_000, other: 500_000 },
  { month: '2025-09', housing: 3_500_000, food: 3_200_000, transport: 1_300_000, education: 2_200_000, health: 900_000, leisure: 700_000, utilities: 1_100_000, other: 500_000 },
  { month: '2025-10', housing: 3_500_000, food: 3_200_000, transport: 1_300_000, education: 2_200_000, health: 800_000, leisure: 700_000, utilities: 1_100_000, other: 500_000 },
  { month: '2025-11', housing: 3_500_000, food: 3_200_000, transport: 1_300_000, education: 2_200_000, health: 800_000, leisure: 700_000, utilities: 1_100_000, other: 500_000 },
  { month: '2025-12', housing: 3_500_000, food: 5_000_000, transport: 2_500_000, education: 2_200_000, health: 1_000_000, leisure: 2_000_000, utilities: 1_300_000, other: 1_500_000 }, // Holiday season
];

// Actual expenses per month (with some variance from planned)
export const monthlyActual = [
  { month: '2025-01', housing: 3_500_000, food: 3_150_000, transport: 1_180_000, education: 2_000_000, health: 750_000, leisure: 580_000, utilities: 980_000, other: 520_000 },
  { month: '2025-02', housing: 3_500_000, food: 2_950_000, transport: 1_250_000, education: 2_000_000, health: 820_000, leisure: 620_000, utilities: 1_020_000, other: 480_000 },
  { month: '2025-03', housing: 3_500_000, food: 3_620_000, transport: 1_190_000, education: 2_000_000, health: 1_050_000, leisure: 850_000, utilities: 1_010_000, other: 490_000 },
  { month: '2025-04', housing: 3_500_000, food: 2_980_000, transport: 1_210_000, education: 2_000_000, health: 780_000, leisure: 590_000, utilities: 1_120_000, other: 510_000 },
  { month: '2025-05', housing: 3_500_000, food: 3_100_000, transport: 1_350_000, education: 2_000_000, health: 810_000, leisure: 610_000, utilities: 990_000, other: 490_000 },
  { month: '2025-06', housing: 3_500_000, food: 4_800_000, transport: 2_200_000, education: 2_000_000, health: 1_100_000, leisure: 1_600_000, utilities: 1_250_000, other: 1_100_000 },
  { month: '2025-07', housing: 3_500_000, food: 3_350_000, transport: 1_280_000, education: 2_200_000, health: 790_000, leisure: 680_000, utilities: 1_080_000, other: 520_000 },
  { month: '2025-08', housing: 3_500_000, food: 3_180_000, transport: 1_320_000, education: 2_200_000, health: 830_000, leisure: 720_000, utilities: 1_090_000, other: 480_000 },
  { month: '2025-09', housing: 3_500_000, food: 3_250_000, transport: 1_290_000, education: 2_200_000, health: 920_000, leisure: 710_000, utilities: 1_110_000, other: 500_000 },
  { month: '2025-10', housing: 3_500_000, food: 3_150_000, transport: 1_330_000, education: 2_200_000, health: 780_000, leisure: 690_000, utilities: 1_120_000, other: 510_000 },
  { month: '2025-11', housing: 3_500_000, food: 3_300_000, transport: 1_280_000, education: 2_200_000, health: 810_000, leisure: 730_000, utilities: 1_080_000, other: 490_000 },
  { month: '2025-12', housing: 3_500_000, food: 5_300_000, transport: 2_700_000, education: 2_200_000, health: 1_050_000, leisure: 2_200_000, utilities: 1_350_000, other: 1_600_000 },
];

// Category metadata
export const categories = [
  { key: 'housing', label: 'Housing', icon: '🏠', color: '#2563eb' },
  { key: 'food', label: 'Food & Groceries', icon: '🍚', color: '#16a34a' },
  { key: 'transport', label: 'Transport', icon: '🛵', color: '#ea580c' },
  { key: 'education', label: 'Education', icon: '📚', color: '#7c3aed' },
  { key: 'health', label: 'Healthcare', icon: '🏥', color: '#dc2626' },
  { key: 'leisure', label: 'Leisure & Fun', icon: '🎮', color: '#eab308' },
  { key: 'utilities', label: 'Utilities', icon: '💡', color: '#0891b2' },
  { key: 'other', label: 'Other', icon: '📦', color: '#64748b' },
];

// Detailed expense transactions for the Expense Explorer
// These MUST sum to match monthlyActual for each month
export const expenseTransactions = [
  // January 2025
  { id: 1, date: '2025-01-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-01' },
  { id: 2, date: '2025-01-03', category: 'food', description: 'Weekly groceries (week 1)', amount: 750_000, month: '2025-01' },
  { id: 3, date: '2025-01-10', category: 'food', description: 'Weekly groceries (week 2)', amount: 780_000, month: '2025-01' },
  { id: 4, date: '2025-01-15', category: 'transport', description: 'Fuel & toll', amount: 600_000, month: '2025-01' },
  { id: 5, date: '2025-01-17', category: 'food', description: 'Weekly groceries (week 3)', amount: 820_000, month: '2025-01' },
  { id: 6, date: '2025-01-20', category: 'education', description: 'School fees', amount: 2_000_000, month: '2025-01' },
  { id: 7, date: '2025-01-22', category: 'health', description: 'Doctor visit + meds', amount: 750_000, month: '2025-01' },
  { id: 8, date: '2025-01-24', category: 'food', description: 'Weekly groceries (week 4)', amount: 800_000, month: '2025-01' },
  { id: 9, date: '2025-01-25', category: 'leisure', description: 'Family movie night', amount: 350_000, month: '2025-01' },
  { id: 10, date: '2025-01-28', category: 'transport', description: 'Motorcycle service', amount: 580_000, month: '2025-01' },
  { id: 11, date: '2025-01-30', category: 'utilities', description: 'Electricity bill', amount: 650_000, month: '2025-01' },
  { id: 12, date: '2025-01-30', category: 'utilities', description: 'Water & internet', amount: 330_000, month: '2025-01' },
  { id: 13, date: '2025-01-31', category: 'leisure', description: 'Kids toys', amount: 230_000, month: '2025-01' },
  { id: 14, date: '2025-01-31', category: 'other', description: 'Household supplies', amount: 520_000, month: '2025-01' },

  // February 2025
  { id: 15, date: '2025-02-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-02' },
  { id: 16, date: '2025-02-05', category: 'food', description: 'Weekly groceries (week 1)', amount: 720_000, month: '2025-02' },
  { id: 17, date: '2025-02-12', category: 'food', description: 'Weekly groceries (week 2)', amount: 740_000, month: '2025-02' },
  { id: 18, date: '2025-02-14', category: 'transport', description: 'Fuel & toll', amount: 650_000, month: '2025-02' },
  { id: 19, date: '2025-02-19', category: 'food', description: 'Weekly groceries (week 3)', amount: 760_000, month: '2025-02' },
  { id: 20, date: '2025-02-20', category: 'education', description: 'School fees', amount: 2_000_000, month: '2025-02' },
  { id: 21, date: '2025-02-22', category: 'health', description: 'Dental checkup', amount: 820_000, month: '2025-02' },
  { id: 22, date: '2025-02-26', category: 'food', description: 'Weekly groceries (week 4)', amount: 730_000, month: '2025-02' },
  { id: 23, date: '2025-02-27', category: 'leisure', description: 'Weekend trip', amount: 420_000, month: '2025-02' },
  { id: 24, date: '2025-02-28', category: 'transport', description: 'Parking & minor repairs', amount: 600_000, month: '2025-02' },
  { id: 25, date: '2025-02-28', category: 'utilities', description: 'Electricity bill', amount: 680_000, month: '2025-02' },
  { id: 26, date: '2025-02-28', category: 'utilities', description: 'Water & internet', amount: 340_000, month: '2025-02' },
  { id: 27, date: '2025-02-28', category: 'leisure', description: 'Streaming subscriptions', amount: 200_000, month: '2025-02' },
  { id: 28, date: '2025-02-28', category: 'other', description: 'Household supplies', amount: 480_000, month: '2025-02' },

  // March 2025
  { id: 29, date: '2025-03-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-03' },
  { id: 30, date: '2025-03-04', category: 'food', description: 'Weekly groceries (week 1)', amount: 850_000, month: '2025-03' },
  { id: 31, date: '2025-03-08', category: 'transport', description: 'Fuel & toll', amount: 580_000, month: '2025-03' },
  { id: 32, date: '2025-03-11', category: 'food', description: 'Weekly groceries (week 2)', amount: 900_000, month: '2025-03' },
  { id: 33, date: '2025-03-15', category: 'education', description: 'School fees + books', amount: 2_000_000, month: '2025-03' },
  { id: 34, date: '2025-03-18', category: 'health', description: 'Specialist consultation', amount: 1_050_000, month: '2025-03' },
  { id: 35, date: '2025-03-19', category: 'food', description: 'Weekly groceries (week 3)', amount: 920_000, month: '2025-03' },
  { id: 36, date: '2025-03-22', category: 'leisure', description: 'Family outing', amount: 450_000, month: '2025-03' },
  { id: 37, date: '2025-03-25', category: 'food', description: 'Weekly groceries (week 4)', amount: 950_000, month: '2025-03' },
  { id: 38, date: '2025-03-27', category: 'transport', description: 'Motorcycle tires', amount: 610_000, month: '2025-03' },
  { id: 39, date: '2025-03-29', category: 'utilities', description: 'Electricity bill', amount: 670_000, month: '2025-03' },
  { id: 40, date: '2025-03-29', category: 'utilities', description: 'Water & internet', amount: 340_000, month: '2025-03' },
  { id: 41, date: '2025-03-30', category: 'leisure', description: 'Games & apps', amount: 400_000, month: '2025-03' },
  { id: 42, date: '2025-03-31', category: 'other', description: 'Household supplies', amount: 490_000, month: '2025-03' },

  // April 2025
  { id: 43, date: '2025-04-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-04' },
  { id: 44, date: '2025-04-05', category: 'food', description: 'Weekly groceries (week 1)', amount: 720_000, month: '2025-04' },
  { id: 45, date: '2025-04-10', category: 'transport', description: 'Fuel & toll', amount: 620_000, month: '2025-04' },
  { id: 46, date: '2025-04-12', category: 'food', description: 'Weekly groceries (week 2)', amount: 750_000, month: '2025-04' },
  { id: 47, date: '2025-04-15', category: 'education', description: 'School fees', amount: 2_000_000, month: '2025-04' },
  { id: 48, date: '2025-04-18', category: 'health', description: 'Pharmacy', amount: 780_000, month: '2025-04' },
  { id: 49, date: '2025-04-19', category: 'food', description: 'Weekly groceries (week 3)', amount: 760_000, month: '2025-04' },
  { id: 50, date: '2025-04-22', category: 'leisure', description: 'Kids activity class', amount: 350_000, month: '2025-04' },
  { id: 51, date: '2025-04-26', category: 'food', description: 'Weekly groceries (week 4)', amount: 750_000, month: '2025-04' },
  { id: 52, date: '2025-04-28', category: 'transport', description: 'Oil change', amount: 590_000, month: '2025-04' },
  { id: 53, date: '2025-04-30', category: 'utilities', description: 'Electricity bill', amount: 750_000, month: '2025-04' },
  { id: 54, date: '2025-04-30', category: 'utilities', description: 'Water & internet', amount: 370_000, month: '2025-04' },
  { id: 55, date: '2025-04-30', category: 'leisure', description: 'Streaming subscriptions', amount: 240_000, month: '2025-04' },
  { id: 56, date: '2025-04-30', category: 'other', description: 'Household supplies', amount: 510_000, month: '2025-04' },

  // May 2025
  { id: 57, date: '2025-05-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-05' },
  { id: 58, date: '2025-05-03', category: 'food', description: 'Weekly groceries (week 1)', amount: 750_000, month: '2025-05' },
  { id: 59, date: '2025-05-08', category: 'transport', description: 'Fuel & toll', amount: 680_000, month: '2025-05' },
  { id: 60, date: '2025-05-10', category: 'food', description: 'Weekly groceries (week 2)', amount: 780_000, month: '2025-05' },
  { id: 61, date: '2025-05-15', category: 'education', description: 'School fees', amount: 2_000_000, month: '2025-05' },
  { id: 62, date: '2025-05-17', category: 'health', description: 'Vaccinations', amount: 810_000, month: '2025-05' },
  { id: 63, date: '2025-05-19', category: 'food', description: 'Weekly groceries (week 3)', amount: 790_000, month: '2025-05' },
  { id: 64, date: '2025-05-22', category: 'leisure', description: 'Family dinner out', amount: 380_000, month: '2025-05' },
  { id: 65, date: '2025-05-24', category: 'food', description: 'Weekly groceries (week 4)', amount: 780_000, month: '2025-05' },
  { id: 66, date: '2025-05-27', category: 'transport', description: 'Brake pads', amount: 670_000, month: '2025-05' },
  { id: 67, date: '2025-05-31', category: 'utilities', description: 'Electricity bill', amount: 660_000, month: '2025-05' },
  { id: 68, date: '2025-05-31', category: 'utilities', description: 'Water & internet', amount: 330_000, month: '2025-05' },
  { id: 69, date: '2025-05-31', category: 'leisure', description: 'Streaming subscriptions', amount: 230_000, month: '2025-05' },
  { id: 70, date: '2025-05-31', category: 'other', description: 'Household supplies', amount: 490_000, month: '2025-05' },

  // June 2025 (Lebaran)
  { id: 71, date: '2025-06-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-06' },
  { id: 72, date: '2025-06-04', category: 'food', description: 'Lebaran groceries (week 1)', amount: 1_200_000, month: '2025-06' },
  { id: 73, date: '2025-06-06', category: 'transport', description: 'Mudik fuel & toll', amount: 1_200_000, month: '2025-06' },
  { id: 74, date: '2025-06-09', category: 'food', description: 'Lebaran groceries (week 2)', amount: 1_300_000, month: '2025-06' },
  { id: 75, date: '2025-06-12', category: 'education', description: 'School fees', amount: 2_000_000, month: '2025-06' },
  { id: 76, date: '2025-06-15', category: 'health', description: 'Clinic visit', amount: 1_100_000, month: '2025-06' },
  { id: 77, date: '2025-06-16', category: 'food', description: 'Lebaran feast supplies', amount: 1_200_000, month: '2025-06' },
  { id: 78, date: '2025-06-18', category: 'leisure', description: 'THR for family & helpers', amount: 1_000_000, month: '2025-06' },
  { id: 79, date: '2025-06-20', category: 'food', description: 'Post-Lebaran groceries', amount: 1_100_000, month: '2025-06' },
  { id: 80, date: '2025-06-22', category: 'transport', description: 'Return trip fuel', amount: 1_000_000, month: '2025-06' },
  { id: 81, date: '2025-06-25', category: 'utilities', description: 'Electricity bill (high AC)', amount: 800_000, month: '2025-06' },
  { id: 82, date: '2025-06-25', category: 'utilities', description: 'Water & internet', amount: 450_000, month: '2025-06' },
  { id: 83, date: '2025-06-28', category: 'leisure', description: 'Family recreation', amount: 600_000, month: '2025-06' },
  { id: 84, date: '2025-06-30', category: 'other', description: 'Gifts & donations', amount: 1_100_000, month: '2025-06' },

  // July 2025
  { id: 85, date: '2025-07-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-07' },
  { id: 86, date: '2025-07-04', category: 'food', description: 'Weekly groceries (week 1)', amount: 800_000, month: '2025-07' },
  { id: 87, date: '2025-07-09', category: 'transport', description: 'Fuel & toll', amount: 620_000, month: '2025-07' },
  { id: 88, date: '2025-07-11', category: 'food', description: 'Weekly groceries (week 2)', amount: 850_000, month: '2025-07' },
  { id: 89, date: '2025-07-15', category: 'education', description: 'School fees + uniform', amount: 2_200_000, month: '2025-07' },
  { id: 90, date: '2025-07-18', category: 'health', description: 'Checkup', amount: 790_000, month: '2025-07' },
  { id: 91, date: '2025-07-19', category: 'food', description: 'Weekly groceries (week 3)', amount: 850_000, month: '2025-07' },
  { id: 92, date: '2025-07-22', category: 'leisure', description: 'Weekend getaway', amount: 400_000, month: '2025-07' },
  { id: 93, date: '2025-07-25', category: 'food', description: 'Weekly groceries (week 4)', amount: 850_000, month: '2025-07' },
  { id: 94, date: '2025-07-28', category: 'transport', description: 'Service & parts', amount: 660_000, month: '2025-07' },
  { id: 95, date: '2025-07-31', category: 'utilities', description: 'Electricity bill', amount: 720_000, month: '2025-07' },
  { id: 96, date: '2025-07-31', category: 'utilities', description: 'Water & internet', amount: 360_000, month: '2025-07' },
  { id: 97, date: '2025-07-31', category: 'leisure', description: 'Streaming & apps', amount: 280_000, month: '2025-07' },
  { id: 98, date: '2025-07-31', category: 'other', description: 'Household supplies', amount: 520_000, month: '2025-07' },

  // August 2025
  { id: 99, date: '2025-08-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-08' },
  { id: 100, date: '2025-08-04', category: 'food', description: 'Weekly groceries (week 1)', amount: 780_000, month: '2025-08' },
  { id: 101, date: '2025-08-07', category: 'transport', description: 'Fuel & toll', amount: 650_000, month: '2025-08' },
  { id: 102, date: '2025-08-11', category: 'food', description: 'Weekly groceries (week 2)', amount: 800_000, month: '2025-08' },
  { id: 103, date: '2025-08-15', category: 'education', description: 'School fees', amount: 2_200_000, month: '2025-08' },
  { id: 104, date: '2025-08-18', category: 'health', description: 'Dental cleaning', amount: 830_000, month: '2025-08' },
  { id: 105, date: '2025-08-19', category: 'food', description: 'Weekly groceries (week 3)', amount: 800_000, month: '2025-08' },
  { id: 106, date: '2025-08-22', category: 'leisure', description: 'Independence day celebration', amount: 450_000, month: '2025-08' },
  { id: 107, date: '2025-08-25', category: 'food', description: 'Weekly groceries (week 4)', amount: 800_000, month: '2025-08' },
  { id: 108, date: '2025-08-28', category: 'transport', description: 'Tire rotation', amount: 670_000, month: '2025-08' },
  { id: 109, date: '2025-08-31', category: 'utilities', description: 'Electricity bill', amount: 730_000, month: '2025-08' },
  { id: 110, date: '2025-08-31', category: 'utilities', description: 'Water & internet', amount: 360_000, month: '2025-08' },
  { id: 111, date: '2025-08-31', category: 'leisure', description: 'Streaming & games', amount: 270_000, month: '2025-08' },
  { id: 112, date: '2025-08-31', category: 'other', description: 'Household supplies', amount: 480_000, month: '2025-08' },

  // September 2025
  { id: 113, date: '2025-09-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-09' },
  { id: 114, date: '2025-09-04', category: 'food', description: 'Weekly groceries (week 1)', amount: 800_000, month: '2025-09' },
  { id: 115, date: '2025-09-08', category: 'transport', description: 'Fuel & toll', amount: 630_000, month: '2025-09' },
  { id: 116, date: '2025-09-11', category: 'food', description: 'Weekly groceries (week 2)', amount: 820_000, month: '2025-09' },
  { id: 117, date: '2025-09-15', category: 'education', description: 'School fees + exam fees', amount: 2_200_000, month: '2025-09' },
  { id: 118, date: '2025-09-18', category: 'health', description: 'Eye checkup + glasses', amount: 920_000, month: '2025-09' },
  { id: 119, date: '2025-09-19', category: 'food', description: 'Weekly groceries (week 3)', amount: 830_000, month: '2025-09' },
  { id: 120, date: '2025-09-22', category: 'leisure', description: 'Family picnic', amount: 420_000, month: '2025-09' },
  { id: 121, date: '2025-09-25', category: 'food', description: 'Weekly groceries (week 4)', amount: 800_000, month: '2025-09' },
  { id: 122, date: '2025-09-28', category: 'transport', description: 'Brake fluid', amount: 660_000, month: '2025-09' },
  { id: 123, date: '2025-09-30', category: 'utilities', description: 'Electricity bill', amount: 740_000, month: '2025-09' },
  { id: 124, date: '2025-09-30', category: 'utilities', description: 'Water & internet', amount: 370_000, month: '2025-09' },
  { id: 125, date: '2025-09-30', category: 'leisure', description: 'Streaming subscriptions', amount: 290_000, month: '2025-09' },
  { id: 126, date: '2025-09-30', category: 'other', description: 'Household supplies', amount: 500_000, month: '2025-09' },

  // October 2025
  { id: 127, date: '2025-10-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-10' },
  { id: 128, date: '2025-10-04', category: 'food', description: 'Weekly groceries (week 1)', amount: 780_000, month: '2025-10' },
  { id: 129, date: '2025-10-08', category: 'transport', description: 'Fuel & toll', amount: 660_000, month: '2025-10' },
  { id: 130, date: '2025-10-11', category: 'food', description: 'Weekly groceries (week 2)', amount: 790_000, month: '2025-10' },
  { id: 131, date: '2025-10-15', category: 'education', description: 'School fees', amount: 2_200_000, month: '2025-10' },
  { id: 132, date: '2025-10-18', category: 'health', description: 'Flu meds', amount: 780_000, month: '2025-10' },
  { id: 133, date: '2025-10-19', category: 'food', description: 'Weekly groceries (week 3)', amount: 790_000, month: '2025-10' },
  { id: 134, date: '2025-10-22', category: 'leisure', description: 'Halloween party', amount: 380_000, month: '2025-10' },
  { id: 135, date: '2025-10-25', category: 'food', description: 'Weekly groceries (week 4)', amount: 790_000, month: '2025-10' },
  { id: 136, date: '2025-10-28', category: 'transport', description: 'Battery replacement', amount: 670_000, month: '2025-10' },
  { id: 137, date: '2025-10-31', category: 'utilities', description: 'Electricity bill', amount: 750_000, month: '2025-10' },
  { id: 138, date: '2025-10-31', category: 'utilities', description: 'Water & internet', amount: 370_000, month: '2025-10' },
  { id: 139, date: '2025-10-31', category: 'leisure', description: 'Streaming & apps', amount: 310_000, month: '2025-10' },
  { id: 140, date: '2025-10-31', category: 'other', description: 'Household supplies', amount: 510_000, month: '2025-10' },

  // November 2025
  { id: 141, date: '2025-11-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-11' },
  { id: 142, date: '2025-11-04', category: 'food', description: 'Weekly groceries (week 1)', amount: 800_000, month: '2025-11' },
  { id: 143, date: '2025-11-08', category: 'transport', description: 'Fuel & toll', amount: 630_000, month: '2025-11' },
  { id: 144, date: '2025-11-11', category: 'food', description: 'Weekly groceries (week 2)', amount: 830_000, month: '2025-11' },
  { id: 145, date: '2025-11-15', category: 'education', description: 'School fees + field trip', amount: 2_200_000, month: '2025-11' },
  { id: 146, date: '2025-11-18', category: 'health', description: 'Checkup + vitamins', amount: 810_000, month: '2025-11' },
  { id: 147, date: '2025-11-19', category: 'food', description: 'Weekly groceries (week 3)', amount: 840_000, month: '2025-11' },
  { id: 148, date: '2025-11-22', category: 'leisure', description: 'Kids birthday party', amount: 450_000, month: '2025-11' },
  { id: 149, date: '2025-11-25', category: 'food', description: 'Weekly groceries (week 4)', amount: 830_000, month: '2025-11' },
  { id: 150, date: '2025-11-28', category: 'transport', description: 'Service', amount: 650_000, month: '2025-11' },
  { id: 151, date: '2025-11-30', category: 'utilities', description: 'Electricity bill', amount: 720_000, month: '2025-11' },
  { id: 152, date: '2025-11-30', category: 'utilities', description: 'Water & internet', amount: 360_000, month: '2025-11' },
  { id: 153, date: '2025-11-30', category: 'leisure', description: 'Streaming subscriptions', amount: 280_000, month: '2025-11' },
  { id: 154, date: '2025-11-30', category: 'other', description: 'Household supplies', amount: 490_000, month: '2025-11' },

  // December 2025 (Holidays)
  { id: 155, date: '2025-12-02', category: 'housing', description: 'Monthly rent', amount: 3_500_000, month: '2025-12' },
  { id: 156, date: '2025-12-04', category: 'food', description: 'Holiday groceries (week 1)', amount: 1_200_000, month: '2025-12' },
  { id: 157, date: '2025-12-06', category: 'transport', description: 'Travel to hometown', amount: 1_300_000, month: '2025-12' },
  { id: 158, date: '2025-12-09', category: 'food', description: 'Holiday groceries (week 2)', amount: 1_300_000, month: '2025-12' },
  { id: 159, date: '2025-12-12', category: 'education', description: 'School fees + graduation', amount: 2_200_000, month: '2025-12' },
  { id: 160, date: '2025-12-15', category: 'health', description: 'Checkup + supplements', amount: 1_050_000, month: '2025-12' },
  { id: 161, date: '2025-12-16', category: 'food', description: 'Christmas feast prep', amount: 1_300_000, month: '2025-12' },
  { id: 162, date: '2025-12-19', category: 'leisure', description: 'Gifts & decorations', amount: 1_000_000, month: '2025-12' },
  { id: 163, date: '2025-12-22', category: 'food', description: 'New Year groceries', amount: 1_500_000, month: '2025-12' },
  { id: 164, date: '2025-12-24', category: 'transport', description: 'Return travel', amount: 1_400_000, month: '2025-12' },
  { id: 165, date: '2025-12-28', category: 'utilities', description: 'Electricity bill (high)', amount: 850_000, month: '2025-12' },
  { id: 166, date: '2025-12-28', category: 'utilities', description: 'Water & internet', amount: 500_000, month: '2025-12' },
  { id: 167, date: '2025-12-30', category: 'leisure', description: 'Year-end family trip', amount: 1_200_000, month: '2025-12' },
  { id: 168, date: '2025-12-31', category: 'other', description: 'Year-end donations & gifts', amount: 1_600_000, month: '2025-12' },
];

// Savings goals
export const savingsGoals = [
  { id: 1, name: 'Emergency Fund', target: 50_000_000, current: 35_000_000, icon: '🛡️', color: '#2563eb', priority: 1 },
  { id: 2, name: 'Motorbike', target: 25_000_000, current: 15_000_000, icon: '🏍️', color: '#ea580c', priority: 2 },
  { id: 3, name: 'Umrah Pilgrimage', target: 100_000_000, current: 40_000_000, icon: '🕋', color: '#16a34a', priority: 3 },
  { id: 4, name: 'Children Education', target: 200_000_000, current: 60_000_000, icon: '🎓', color: '#7c3aed', priority: 4 },
];

// Month labels for display
export const monthLabels = [
  '2025-01', '2025-02', '2025-03', '2025-04', '2025-05', '2025-06',
  '2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12'
];

export const monthNames = [
  'Jan 2025', 'Feb 2025', 'Mar 2025', 'Apr 2025', 'May 2025', 'Jun 2025',
  'Jul 2025', 'Aug 2025', 'Sep 2025', 'Oct 2025', 'Nov 2025', 'Dec 2025'
];

// Utility functions
export function formatIDR(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatIDRCompact(amount) {
  if (amount >= 1_000_000_000) {
    return (amount / 1_000_000_000).toFixed(1) + ' M';
  }
  if (amount >= 1_000_000) {
    return (amount / 1_000_000).toFixed(1) + ' Jt';
  }
  if (amount >= 1_000) {
    return (amount / 1_000).toFixed(0) + ' Rb';
  }
  return amount.toString();
}

export function getMonthIndex(monthKey) {
  return monthLabels.indexOf(monthKey);
}

export function getIncomeForMonth(monthKey) {
  const m = monthlyIncome.find(x => x.month === monthKey);
  if (!m) return { salary: 0, freelance: 0, bonus: 0, other: 0, total: 0 };
  const total = m.salary + m.freelance + m.bonus + m.other;
  return { ...m, total };
}

export function getPlannedForMonth(monthKey) {
  const m = monthlyPlanned.find(x => x.month === monthKey);
  if (!m) return { housing: 0, food: 0, transport: 0, education: 0, health: 0, leisure: 0, utilities: 0, other: 0, total: 0 };
  const total = m.housing + m.food + m.transport + m.education + m.health + m.leisure + m.utilities + m.other;
  return { ...m, total };
}

export function getActualForMonth(monthKey) {
  const m = monthlyActual.find(x => x.month === monthKey);
  if (!m) return { housing: 0, food: 0, transport: 0, education: 0, health: 0, leisure: 0, utilities: 0, other: 0, total: 0 };
  const total = m.housing + m.food + m.transport + m.education + m.health + m.leisure + m.utilities + m.other;
  return { ...m, total };
}

export function getTransactionsForMonth(monthKey) {
  return expenseTransactions.filter(t => t.month === monthKey);
}

export function getCategoryTotal(transactions, category) {
  return transactions
    .filter(t => t.category === category)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getCategoryPlanned(monthKey, category) {
  const m = monthlyPlanned.find(x => x.month === monthKey);
  return m ? m[category] : 0;
}

export function getCategoryActual(monthKey, category) {
  const m = monthlyActual.find(x => x.month === monthKey);
  return m ? m[category] : 0;
}

// Validation function to verify data consistency
export function validateDataConsistency() {
  const errors = [];
  
  for (const monthKey of monthLabels) {
    const income = getIncomeForMonth(monthKey);
    const planned = getPlannedForMonth(monthKey);
    const actual = getActualForMonth(monthKey);
    const transactions = getTransactionsForMonth(monthKey);
    
    // Check income sum
    const incomeSum = income.salary + income.freelance + income.bonus + income.other;
    if (incomeSum !== income.total) {
      errors.push(`${monthKey}: Income sum mismatch: ${incomeSum} vs ${income.total}`);
    }
    
    // Check planned sum
    const plannedSum = planned.housing + planned.food + planned.transport + planned.education + 
                       planned.health + planned.leisure + planned.utilities + planned.other;
    if (plannedSum !== planned.total) {
      errors.push(`${monthKey}: Planned sum mismatch: ${plannedSum} vs ${planned.total}`);
    }
    
    // Check actual sum
    const actualSum = actual.housing + actual.food + actual.transport + actual.education + 
                      actual.health + actual.leisure + actual.utilities + actual.other;
    if (actualSum !== actual.total) {
      errors.push(`${monthKey}: Actual sum mismatch: ${actualSum} vs ${actual.total}`);
    }
    
    // Check transactions sum matches actual per category
    for (const cat of categories) {
      const transTotal = getCategoryTotal(transactions, cat.key);
      const actualCat = getCategoryActual(monthKey, cat.key);
      if (transTotal !== actualCat) {
        errors.push(`${monthKey} ${cat.label}: Transactions ${transTotal} != Actual ${actualCat}`);
      }
    }
    
    // Check total transactions matches actual total
    const transTotal = transactions.reduce((sum, t) => sum + t.amount, 0);
    if (transTotal !== actual.total) {
      errors.push(`${monthKey}: Total transactions ${transTotal} != Actual total ${actual.total}`);
    }
  }
  
  return errors;
}

// Run validation on load
const validationErrors = validateDataConsistency();
if (validationErrors.length > 0) {
  console.error('DATA CONSISTENCY ERRORS:', validationErrors);
} else {
  console.log('✅ All data consistency checks passed');
}