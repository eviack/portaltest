// Prize tiers and awards
export const prizes = [
  {
    id: 'first-place',
    rank: 1,
    title: '1st Place',
    amount: '$10,000',
    icon: '🏆',
    color: 'from-yellow-500 to-orange-500',
    perks: [
      'Cash prize of $10,000',
      'Mentorship from industry leaders',
      'Featured on CodeCatalyst homepage',
      'Interview opportunities with sponsors',
      'Free access to premium tools for 1 year'
    ]
  },
  {
    id: 'second-place',
    rank: 2,
    title: '2nd Place',
    amount: '$5,000',
    icon: '🥈',
    color: 'from-gray-400 to-gray-600',
    perks: [
      'Cash prize of $5,000',
      'Mentorship sessions',
      'Featured in newsletter',
      'Premium tool access for 6 months'
    ]
  },
  {
    id: 'third-place',
    rank: 3,
    title: '3rd Place',
    amount: '$2,500',
    icon: '🥉',
    color: 'from-amber-600 to-amber-800',
    perks: [
      'Cash prize of $2,500',
      'Community recognition',
      'Premium tool access for 3 months'
    ]
  }
];

export const specialPrizes = [
  {
    id: 'best-ai',
    title: 'Best AI Innovation',
    amount: '$1,500',
    sponsor: 'Google Cloud',
    icon: '🤖'
  },
  {
    id: 'best-design',
    title: 'Best UI/UX Design',
    amount: '$1,000',
    sponsor: 'Figma',
    icon: '🎨'
  },
  {
    id: 'best-social-impact',
    title: 'Best Social Impact',
    amount: '$1,500',
    sponsor: 'Microsoft',
    icon: '🌍'
  },
  {
    id: 'best-beginner',
    title: 'Best Beginner Project',
    amount: '$500',
    sponsor: 'GitHub',
    icon: '⭐'
  }
];

export const totalPrizePool = '$25,000+';
