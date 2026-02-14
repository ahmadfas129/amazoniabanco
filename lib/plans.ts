export const plans = {
  basic: {
    name: 'Basic Account',
    price: 9,
    priceId: 'price_basic',
    features: [
      'Free debit card',
      'Unlimited transfers',
      'Mobile banking app',
      '24/7 support',
      'Online bill payment',
    ],
  },
  premium: {
    name: 'Premium Account',
    price: 29,
    priceId: 'price_premium',
    features: [
      'All Basic features',
      'Premium credit card',
      'Cashback rewards (2%)',
      'No foreign transaction fees',
      'Travel insurance',
      'Priority support',
    ],
  },
  business: {
    name: 'Business Pro',
    price: 79,
    priceId: 'price_business',
    features: [
      'All Premium features',
      'Business checking account',
      'Expense management tools',
      'Invoice creation',
      'Multi-user access',
      'Dedicated account manager',
      'API access',
    ],
  },
};
