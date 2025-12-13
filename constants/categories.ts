export type CategoryType = {
  id: string;
  name: string;
  icon: string;
  color: string;
  subcategories?: string[];
};

export const EXPENSE_CATEGORIES: CategoryType[] = [
  {
    id: 'food',
    name: 'Food',
    icon: 'UtensilsCrossed',
    color: '#F59E0B',
    subcategories: ['Breakfast', 'Lunch', 'Dinner', 'Snacks'],
  },
  {
    id: 'travel',
    name: 'Travel',
    icon: 'Train',
    color: '#3B82F6',
    subcategories: ['Train', 'Bus', 'Auto', 'Metro', 'Cab'],
  },
  {
    id: 'rent',
    name: 'Rent',
    icon: 'Home',
    color: '#8B5CF6',
  },
  {
    id: 'utilities',
    name: 'Utilities',
    icon: 'Zap',
    color: '#10B981',
    subcategories: ['Electricity', 'Water', 'Internet', 'Mobile'],
  },
  {
    id: 'shopping',
    name: 'Shopping',
    icon: 'ShoppingBag',
    color: '#EC4899',
    subcategories: ['Clothes', 'Electronics', 'Books', 'Others'],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    icon: 'Film',
    color: '#EF4444',
    subcategories: ['Movies', 'Games', 'Music', 'Events'],
  },
  {
    id: 'education',
    name: 'Education',
    icon: 'GraduationCap',
    color: '#06B6D4',
    subcategories: ['Fees', 'Books', 'Courses', 'Stationery'],
  },
  {
    id: 'health',
    name: 'Health',
    icon: 'Heart',
    color: '#F43F5E',
    subcategories: ['Medicine', 'Doctor', 'Gym', 'Insurance'],
  },
  {
    id: 'investment',
    name: 'Investment',
    icon: 'TrendingUp',
    color: '#14B8A6',
    subcategories: ['Mutual Funds', 'Stocks', 'Fixed Deposit', 'Crypto'],
  },
  {
    id: 'chit',
    name: 'Chit Amount',
    icon: 'Coins',
    color: '#F97316',
  },
  {
    id: 'other',
    name: 'Other',
    icon: 'MoreHorizontal',
    color: '#6B7280',
  },
];

export const INCOME_CATEGORIES: CategoryType[] = [
  {
    id: 'salary',
    name: 'Salary',
    icon: 'Wallet',
    color: '#10B981',
  },
  {
    id: 'freelance',
    name: 'Freelance',
    icon: 'Briefcase',
    color: '#3B82F6',
  },
  {
    id: 'scholarship',
    name: 'Scholarship',
    icon: 'Award',
    color: '#8B5CF6',
  },
  {
    id: 'allowance',
    name: 'Allowance',
    icon: 'Gift',
    color: '#EC4899',
  },
  {
    id: 'refund',
    name: 'Refund',
    icon: 'ArrowLeftRight',
    color: '#06B6D4',
  },
  {
    id: 'investment_return',
    name: 'Investment Return',
    icon: 'TrendingUp',
    color: '#14B8A6',
  },
  {
    id: 'other_income',
    name: 'Other',
    icon: 'Plus',
    color: '#6B7280',
  },
];

export function getCategoryById(id: string, type: 'expense' | 'income' = 'expense'): CategoryType | undefined {
  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  return categories.find(cat => cat.id === id);
}
