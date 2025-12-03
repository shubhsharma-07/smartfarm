import { NextResponse } from 'next/server';

const mockPosts = [
  {
    id: 1,
    title: 'The Complete Guide to Organic Pest Control',
    excerpt: 'Discover natural methods to protect your crops without harmful chemicals. Learn about companion planting, beneficial insects, and organic sprays that really work.',
    content: `# The Complete Guide to Organic Pest Control

Organic pest control is essential for sustainable farming. Here are proven methods that work:

## Companion Planting
Plant marigolds around tomatoes to repel nematodes. Basil near tomatoes deters whiteflies.

## Beneficial Insects
Release ladybugs for aphid control. Lacewings eat many soft-bodied pests.

## Organic Sprays
Neem oil is effective against many pests. Garlic spray repels insects naturally.

## Physical Barriers
Use row covers to protect young plants. Sticky traps catch flying insects.

## Soil Health
Healthy soil produces stronger plants that resist pests better.`,
    author: {
      name: 'Dr. Sarah Johnson',
      avatar: '/placeholder-user.jpg',
      role: 'Organic Farming Expert'
    },
    category: 'Sustainable Farming',
    tags: ['organic', 'pest-control', 'tips'],
    publishedAt: '2024-01-15T10:00:00Z',
    readTime: 8,
    views: 1247,
    likes: 89,
    featured: true,
    image: '/placeholder.jpg'
  },
  {
    id: 2,
    title: 'Smart Irrigation Systems for Modern Farms',
    excerpt: 'How technology is revolutionizing water management in agriculture. From soil sensors to automated drip systems, discover the latest innovations.',
    content: `# Smart Irrigation Systems for Modern Farms

Modern irrigation technology can save water and improve crop yields.

## Soil Moisture Sensors
Monitor soil moisture in real-time. Automate watering based on actual needs.

## Drip Irrigation
Deliver water directly to plant roots. Reduce evaporation and runoff.

## Weather Integration
Connect to weather forecasts. Adjust irrigation based on predicted rainfall.

## Mobile Control
Control your irrigation system from anywhere. Monitor and adjust remotely.

## Cost Benefits
Reduce water usage by 30-50%. Improve crop yields and quality.`,
    author: {
      name: 'Mike Chen',
      avatar: '/placeholder-user.jpg',
      role: 'Agricultural Technology Specialist'
    },
    category: 'Technology & Innovation',
    tags: ['technology', 'irrigation', 'innovation'],
    publishedAt: '2024-01-14T14:30:00Z',
    readTime: 6,
    views: 892,
    likes: 67,
    featured: true,
    image: '/placeholder.jpg'
  },
  {
    id: 3,
    title: 'Seasonal Crop Planning: Spring Edition',
    excerpt: 'Plan your spring planting with confidence. Learn which crops to plant when, and how to maximize your growing season.',
    content: `# Seasonal Crop Planning: Spring Edition

Spring is the most exciting time for farmers. Here's how to plan effectively:

## Early Spring (March-April)
- Peas and spinach can be planted as soon as soil is workable
- Start tomatoes and peppers indoors
- Plant cool-weather crops like lettuce and radishes

## Mid Spring (April-May)
- Transplant tomatoes and peppers after last frost
- Plant beans, corn, and squash
- Direct sow warm-weather crops

## Late Spring (May-June)
- Plant heat-loving crops like okra and sweet potatoes
- Succession plant for continuous harvest
- Prepare for summer maintenance

## Tips for Success
- Use a soil thermometer to check temperatures
- Keep a planting calendar
- Plan for crop rotation`,
    author: {
      name: 'Emma Rodriguez',
      avatar: '/placeholder-user.jpg',
      role: 'Crop Specialist'
    },
    category: 'Seasonal Tips',
    tags: ['seasonal', 'crops', 'tips'],
    publishedAt: '2024-01-13T09:15:00Z',
    readTime: 7,
    views: 756,
    likes: 54,
    featured: false,
    image: '/placeholder.jpg'
  },
  {
    id: 4,
    title: 'From Farm to Market: Selling Your Produce',
    excerpt: 'Learn the ins and outs of selling your farm products. From farmers markets to CSA programs, discover the best strategies for your business.',
    content: `# From Farm to Market: Selling Your Produce

Marketing your farm products effectively is crucial for success.

## Farmers Markets
- Research local markets and requirements
- Prepare attractive displays
- Build relationships with customers
- Price competitively

## CSA Programs
- Offer subscription boxes
- Provide variety and quality
- Communicate with members
- Plan your harvest schedule

## Direct Sales
- Sell from your farm
- Offer pick-your-own options
- Create value-added products
- Build a loyal customer base

## Online Marketing
- Use social media effectively
- Create a website
- Offer online ordering
- Share your farm story`,
    author: {
      name: 'David Thompson',
      avatar: '/placeholder-user.jpg',
      role: 'Market Development Expert'
    },
    category: 'Market Trends',
    tags: ['market', 'sales', 'business'],
    publishedAt: '2024-01-12T16:45:00Z',
    readTime: 9,
    views: 634,
    likes: 42,
    featured: false,
    image: '/placeholder.jpg'
  },
  {
    id: 5,
    title: 'Sustainable Livestock Management Practices',
    excerpt: 'How to raise healthy animals while protecting the environment. Learn about rotational grazing, natural feed, and humane practices.',
    content: `# Sustainable Livestock Management Practices

Sustainable livestock management benefits animals, environment, and your bottom line.

## Rotational Grazing
- Move animals between pastures
- Allow grass to recover
- Improve soil health
- Reduce feed costs

## Natural Feed
- Use pasture as primary feed
- Supplement with local grains
- Avoid antibiotics and hormones
- Focus on animal health

## Humane Practices
- Provide adequate space
- Ensure clean water and shelter
- Handle animals gently
- Monitor health regularly

## Environmental Benefits
- Improve soil fertility
- Reduce erosion
- Enhance biodiversity
- Sequester carbon`,
    author: {
      name: 'Lisa Wang',
      avatar: '/placeholder-user.jpg',
      role: 'Livestock Management Specialist'
    },
    category: 'Livestock Care',
    tags: ['livestock', 'sustainability', 'management'],
    publishedAt: '2024-01-11T11:20:00Z',
    readTime: 10,
    views: 523,
    likes: 38,
    featured: false,
    image: '/placeholder.jpg'
  },
  {
    id: 6,
    title: 'Success Story: Converting to Organic Farming',
    excerpt: 'Follow one farmer\'s journey from conventional to organic farming. Learn the challenges, rewards, and lessons learned along the way.',
    content: `# Success Story: Converting to Organic Farming

John Martinez shares his three-year journey to organic certification.

## Year 1: Planning and Preparation
- Studied organic methods
- Improved soil health
- Reduced chemical inputs gradually
- Built relationships with organic farmers

## Year 2: Implementation
- Started crop rotation
- Introduced cover crops
- Began composting program
- Faced initial yield challenges

## Year 3: Certification and Growth
- Achieved organic certification
- Improved yields through better soil
- Developed new markets
- Increased profitability

## Key Lessons
- Patience is essential
- Soil health is the foundation
- Community support is valuable
- The transition takes time but pays off`,
    author: {
      name: 'John Martinez',
      avatar: '/placeholder-user.jpg',
      role: 'Organic Farmer'
    },
    category: 'Success Stories',
    tags: ['success', 'organic', 'transition'],
    publishedAt: '2024-01-10T13:30:00Z',
    readTime: 12,
    views: 445,
    likes: 31,
    featured: false,
    image: '/placeholder.jpg'
  }
];

export async function GET() {
  return NextResponse.json({
    posts: mockPosts
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  
  // Mock creating a new post
  const newPost = {
    id: Date.now(),
    ...body,
    publishedAt: new Date().toISOString(),
    readTime: Math.ceil((body.content || '').split(' ').length / 200),
    views: 0,
    likes: 0,
    featured: false
  };
  
  return NextResponse.json({ post: newPost });
} 