import { NextResponse } from 'next/server';

const mockUsers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: '/placeholder-user.jpg',
    role: 'Organic Farmer',
    joinDate: '2023-01-15',
    posts: 45,
    reputation: 1250
  },
  {
    id: 2,
    name: 'Mike Chen',
    avatar: '/placeholder-user.jpg',
    role: 'Livestock Expert',
    joinDate: '2022-08-20',
    posts: 32,
    reputation: 890
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    avatar: '/placeholder-user.jpg',
    role: 'Crop Specialist',
    joinDate: '2023-03-10',
    posts: 28,
    reputation: 756
  },
  {
    id: 4,
    name: 'David Thompson',
    avatar: '/placeholder-user.jpg',
    role: 'Sustainable Farmer',
    joinDate: '2022-11-05',
    posts: 19,
    reputation: 634
  }
];

const mockPosts = [
  {
    id: 1,
    title: 'Best organic pest control for tomatoes?',
    content: 'I\'ve been struggling with aphids on my tomato plants this season. I\'m trying to stay organic and avoid chemical pesticides. Has anyone had success with natural methods like neem oil or companion planting? I\'d love to hear your experiences and recommendations.',
    author: mockUsers[0],
    category: 'Pest Control',
    tags: ['tomatoes', 'organic', 'pest-control'],
    createdAt: '2024-01-15T10:30:00Z',
    likes: 12,
    comments: [
      {
        id: 1,
        content: 'I\'ve had great success with ladybugs! You can order them online and release them in your garden. They\'re natural predators of aphids.',
        author: mockUsers[1],
        createdAt: '2024-01-15T11:15:00Z',
        likes: 8
      },
      {
        id: 2,
        content: 'Try planting marigolds around your tomatoes. They naturally repel many pests including aphids.',
        author: mockUsers[2],
        createdAt: '2024-01-15T12:00:00Z',
        likes: 6
      }
    ],
    isAnswered: true
  },
  {
    id: 2,
    title: 'Irrigation system recommendations for small farm',
    content: 'I\'m setting up irrigation for my 5-acre farm and looking for cost-effective solutions. Currently using manual watering but it\'s becoming too time-consuming. Any recommendations for automated systems that won\'t break the bank?',
    author: mockUsers[1],
    category: 'Technology & Tools',
    tags: ['irrigation', 'automation'],
    createdAt: '2024-01-14T14:20:00Z',
    likes: 8,
    comments: [
      {
        id: 3,
        content: 'I use a simple drip irrigation system with a timer. Cost me about $500 to set up and saves me hours every week.',
        author: mockUsers[3],
        createdAt: '2024-01-14T15:30:00Z',
        likes: 5
      }
    ],
    isAnswered: false
  },
  {
    id: 3,
    title: 'Composting tips for beginners',
    content: 'Just started composting and I\'m not sure if I\'m doing it right. My pile seems to be taking forever to break down. What\'s the ideal ratio of greens to browns, and how often should I turn it?',
    author: mockUsers[2],
    category: 'Organic Farming',
    tags: ['composting', 'soil-health'],
    createdAt: '2024-01-13T09:45:00Z',
    likes: 15,
    comments: [
      {
        id: 4,
        content: 'The ideal ratio is 2:1 browns to greens. Turn it every 2-3 weeks and keep it moist like a wrung-out sponge.',
        author: mockUsers[0],
        createdAt: '2024-01-13T10:20:00Z',
        likes: 12
      },
      {
        id: 5,
        content: 'Add some finished compost or garden soil to introduce beneficial microbes. This really speeds up the process!',
        author: mockUsers[1],
        createdAt: '2024-01-13T11:00:00Z',
        likes: 9
      }
    ],
    isAnswered: true
  },
  {
    id: 4,
    title: 'Weather impact on crop planning',
    content: 'With the changing weather patterns, I\'m finding it harder to plan my planting schedule. Anyone else experiencing this? How do you adapt your crop planning to unpredictable weather?',
    author: mockUsers[3],
    category: 'Weather & Climate',
    tags: ['weather', 'crop-planning'],
    createdAt: '2024-01-12T16:10:00Z',
    likes: 6,
    comments: [],
    isAnswered: false
  },
  {
    id: 5,
    title: 'Chicken feed alternatives',
    content: 'Looking to reduce my feed costs for my backyard chickens. What are some good alternatives to commercial feed? I\'ve heard about kitchen scraps and garden waste, but want to make sure they\'re getting proper nutrition.',
    author: mockUsers[0],
    category: 'Livestock Care',
    tags: ['chickens', 'feed'],
    createdAt: '2024-01-11T13:25:00Z',
    likes: 10,
    comments: [
      {
        id: 6,
        content: 'Kitchen scraps are great, but make sure to provide a balanced diet. I supplement with mealworms and fresh greens from the garden.',
        author: mockUsers[1],
        createdAt: '2024-01-11T14:15:00Z',
        likes: 7
      }
    ],
    isAnswered: false
  }
];

export async function GET() {
  return NextResponse.json({
    posts: mockPosts,
    users: mockUsers
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  
  // Mock creating a new post
  const newPost = {
    id: Date.now(),
    ...body,
    createdAt: new Date().toISOString(),
    likes: 0,
    comments: [],
    isAnswered: false
  };
  
  return NextResponse.json({ post: newPost });
} 