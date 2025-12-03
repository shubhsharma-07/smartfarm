import { NextResponse } from 'next/server';

const ecoActions = [
  {
    id: 1,
    name: 'Use Organic Fertilizer',
    description: 'Replace chemical fertilizers with organic alternatives like compost or manure.',
    points: 25,
    category: 'Soil Health',
    icon: '🌱',
    completed: false,
    streak: 0
  },
  {
    id: 2,
    name: 'Install Drip Irrigation',
    description: 'Set up a drip irrigation system to conserve water and improve efficiency.',
    points: 50,
    category: 'Water Conservation',
    icon: '💧',
    completed: false,
    streak: 0
  },
  {
    id: 3,
    name: 'Plant Cover Crops',
    description: 'Plant cover crops to improve soil health and prevent erosion.',
    points: 30,
    category: 'Soil Health',
    icon: '🌿',
    completed: false,
    streak: 0
  },
  {
    id: 4,
    name: 'Use Solar Power',
    description: 'Install solar panels to power farm equipment and reduce energy costs.',
    points: 75,
    category: 'Energy',
    icon: '☀️',
    completed: false,
    streak: 0
  },
  {
    id: 5,
    name: 'Compost Food Waste',
    description: 'Start composting kitchen and garden waste to create nutrient-rich soil.',
    points: 20,
    category: 'Waste Reduction',
    icon: '♻️',
    completed: false,
    streak: 0
  },
  {
    id: 6,
    name: 'Plant Native Species',
    description: 'Add native plants to attract beneficial insects and support local biodiversity.',
    points: 35,
    category: 'Biodiversity',
    icon: '🦋',
    completed: false,
    streak: 0
  },
  {
    id: 7,
    name: 'Use Rainwater Harvesting',
    description: 'Collect and store rainwater for irrigation and other farm uses.',
    points: 40,
    category: 'Water Conservation',
    icon: '🌧️',
    completed: false,
    streak: 0
  },
  {
    id: 8,
    name: 'Practice Crop Rotation',
    description: 'Implement crop rotation to improve soil health and reduce pest problems.',
    points: 30,
    category: 'Soil Health',
    icon: '🔄',
    completed: false,
    streak: 0
  },
  {
    id: 9,
    name: 'Use Natural Pest Control',
    description: 'Replace chemical pesticides with natural alternatives like neem oil or beneficial insects.',
    points: 45,
    category: 'Biodiversity',
    icon: '🐞',
    completed: false,
    streak: 0
  },
  {
    id: 10,
    name: 'Reduce Plastic Use',
    description: 'Minimize plastic packaging and use biodegradable alternatives.',
    points: 25,
    category: 'Waste Reduction',
    icon: '🚫',
    completed: false,
    streak: 0
  },
  {
    id: 11,
    name: 'Install Wind Turbines',
    description: 'Use wind energy to power farm operations and reduce carbon footprint.',
    points: 80,
    category: 'Energy',
    icon: '💨',
    completed: false,
    streak: 0
  },
  {
    id: 12,
    name: 'Create Wildlife Corridors',
    description: 'Designate areas for wildlife to move freely through your farm.',
    points: 60,
    category: 'Biodiversity',
    icon: '🦌',
    completed: false,
    streak: 0
  }
];

const badges = [
  {
    id: 1,
    name: 'Green Thumb',
    description: 'Complete your first eco-action',
    icon: '🌱',
    pointsRequired: 25,
    unlocked: true,
    unlockedAt: '2024-01-10T10:00:00Z',
    rarity: 'common'
  },
  {
    id: 2,
    name: 'Water Guardian',
    description: 'Complete 3 water conservation actions',
    icon: '💧',
    pointsRequired: 100,
    unlocked: true,
    unlockedAt: '2024-01-12T14:30:00Z',
    rarity: 'rare'
  },
  {
    id: 3,
    name: 'Soil Master',
    description: 'Complete 5 soil health actions',
    icon: '🌿',
    pointsRequired: 150,
    unlocked: true,
    unlockedAt: '2024-01-14T09:15:00Z',
    rarity: 'rare'
  },
  {
    id: 4,
    name: 'Energy Pioneer',
    description: 'Complete renewable energy actions worth 100 points',
    icon: '⚡',
    pointsRequired: 200,
    unlocked: false,
    rarity: 'epic'
  },
  {
    id: 5,
    name: 'Biodiversity Champion',
    description: 'Complete all biodiversity actions',
    icon: '🦋',
    pointsRequired: 300,
    unlocked: false,
    rarity: 'epic'
  },
  {
    id: 6,
    name: 'Zero Waste Hero',
    description: 'Complete all waste reduction actions',
    icon: '♻️',
    pointsRequired: 250,
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 7,
    name: 'Sustainability Legend',
    description: 'Earn 1000 total points',
    icon: '🏆',
    pointsRequired: 1000,
    unlocked: false,
    rarity: 'legendary'
  },
  {
    id: 8,
    name: 'Streak Master',
    description: 'Maintain a 30-day activity streak',
    icon: '🔥',
    pointsRequired: 600,
    unlocked: false,
    rarity: 'legendary'
  },
  {
    id: 9,
    name: 'Eco Innovator',
    description: 'Complete actions from all 6 categories',
    icon: '💡',
    pointsRequired: 400,
    unlocked: false,
    rarity: 'epic'
  }
];

const leaderboard = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: '/placeholder-user.jpg',
    level: 8,
    points: 1850,
    streak: 15,
    badges: 12,
    rank: 1
  },
  {
    id: 2,
    name: 'Mike Chen',
    avatar: '/placeholder-user.jpg',
    level: 7,
    points: 1620,
    streak: 12,
    badges: 10,
    rank: 2
  },
  {
    id: 3,
    name: 'Farmer John',
    avatar: '/placeholder-user.jpg',
    level: 5,
    points: 1250,
    streak: 7,
    badges: 8,
    rank: 3
  },
  {
    id: 4,
    name: 'Emma Rodriguez',
    avatar: '/placeholder-user.jpg',
    level: 6,
    points: 1180,
    streak: 9,
    badges: 7,
    rank: 4
  },
  {
    id: 5,
    name: 'David Thompson',
    avatar: '/placeholder-user.jpg',
    level: 4,
    points: 890,
    streak: 5,
    badges: 6,
    rank: 5
  },
  {
    id: 6,
    name: 'Lisa Wang',
    avatar: '/placeholder-user.jpg',
    level: 5,
    points: 820,
    streak: 8,
    badges: 5,
    rank: 6
  },
  {
    id: 7,
    name: 'Alex Martinez',
    avatar: '/placeholder-user.jpg',
    level: 3,
    points: 650,
    streak: 3,
    badges: 4,
    rank: 7
  },
  {
    id: 8,
    name: 'Rachel Green',
    avatar: '/placeholder-user.jpg',
    level: 4,
    points: 580,
    streak: 6,
    badges: 3,
    rank: 8
  }
];

const challenges = [
  {
    id: 1,
    title: 'Water Conservation Week',
    description: 'Complete 5 water conservation actions within 7 days to earn bonus points.',
    points: 100,
    duration: 7,
    progress: 3,
    target: 5,
    completed: false,
    expiresAt: '2024-01-22T23:59:59Z'
  },
  {
    id: 2,
    title: 'Soil Health Month',
    description: 'Improve your soil health by completing 8 soil-related actions this month.',
    points: 200,
    duration: 30,
    progress: 6,
    target: 8,
    completed: false,
    expiresAt: '2024-02-10T23:59:59Z'
  },
  {
    id: 3,
    title: 'Energy Independence',
    description: 'Reduce your farm\'s energy footprint by implementing 3 renewable energy solutions.',
    points: 150,
    duration: 14,
    progress: 1,
    target: 3,
    completed: false,
    expiresAt: '2024-01-25T23:59:59Z'
  },
  {
    id: 4,
    title: 'Biodiversity Boost',
    description: 'Create a more diverse ecosystem by completing all biodiversity actions.',
    points: 120,
    duration: 21,
    progress: 2,
    target: 3,
    completed: false,
    expiresAt: '2024-01-31T23:59:59Z'
  },
  {
    id: 5,
    title: 'Zero Waste Challenge',
    description: 'Achieve zero waste status by completing all waste reduction actions.',
    points: 180,
    duration: 30,
    progress: 1,
    target: 2,
    completed: false,
    expiresAt: '2024-02-10T23:59:59Z'
  },
  {
    id: 6,
    title: 'Sustainability Master',
    description: 'Complete actions from all 6 categories to become a sustainability master.',
    points: 300,
    duration: 60,
    progress: 4,
    target: 6,
    completed: false,
    expiresAt: '2024-03-10T23:59:59Z'
  }
];

export async function GET() {
  return NextResponse.json({
    ecoActions,
    badges,
    leaderboard,
    challenges
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  
  // Mock updating user progress
  return NextResponse.json({ 
    success: true, 
    message: 'Progress updated successfully' 
  });
} 