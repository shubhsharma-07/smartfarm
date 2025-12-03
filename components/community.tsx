import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MessageCircle, Heart, Share, Users, Globe, BookOpen } from "lucide-react"

const communityPosts = [
  {
    author: "Maria Santos",
    location: "Brazil",
    avatar: "/placeholder.svg?height=40&width=40",
    time: "2 hours ago",
    content:
      "Just implemented the AI disease predictor on my coffee plantation. Detected early blight 3 days before I would have noticed! Saved my entire crop. 🙏",
    likes: 24,
    comments: 8,
    badge: "Coffee Expert",
  },
  {
    author: "John Mitchell",
    location: "Iowa, USA",
    avatar: "/placeholder.svg?height=40&width=40",
    time: "5 hours ago",
    content:
      "The sustainable farm planner suggested companion planting corn with beans. Increased my yield by 15% and improved soil health naturally!",
    likes: 31,
    comments: 12,
    badge: "Corn Specialist",
  },
  {
    author: "Priya Sharma",
    location: "Punjab, India",
    avatar: "/placeholder.svg?height=40&width=40",
    time: "1 day ago",
    content:
      "Weather predictions were spot-on! Adjusted irrigation schedule based on the hyperlocal forecasts and saved 30% water this month. 💧",
    likes: 45,
    comments: 15,
    badge: "Water Conservation",
  },
]

const blogPosts = [
  {
    title: "5 Organic Pest Control Methods That Actually Work",
    author: "Dr. Emily Chen",
    category: "Pest Management",
    readTime: "8 min read",
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    title: "Maximizing Crop Rotation for Soil Health",
    author: "Prof. Michael Green",
    category: "Soil Science",
    readTime: "12 min read",
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    title: "Climate-Smart Agriculture: Adapting to Change",
    author: "Sarah Williams",
    category: "Climate",
    readTime: "15 min read",
    image: "/placeholder.svg?height=200&width=300",
  },
]

export function Community() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
            Join a Global Community of Smart Farmers
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect, learn, and grow with farmers worldwide. Share experiences, get expert advice, and stay updated with
            the latest in sustainable agriculture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Community Feed */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Users className="w-6 h-6 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">Community Feed</h3>
              <Badge className="bg-green-100 text-green-700">
                <Globe className="w-3 h-3 mr-1" />
                Global
              </Badge>
            </div>

            <div className="space-y-6">
              {communityPosts.map((post, index) => (
                <Card key={index} className="border-green-100">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={post.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {post.author
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-gray-900">{post.author}</h4>
                          <Badge variant="secondary" className="text-xs">
                            {post.badge}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-500">
                          {post.location} • {post.time}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-gray-700 mb-4">{post.content}</p>
                    <div className="flex items-center gap-6 text-gray-500">
                      <button className="flex items-center gap-2 hover:text-red-500 transition-colors">
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments}</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-green-500 transition-colors">
                        <Share className="w-4 h-4" />
                        <span>Share</span>
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Expert Blog */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-6 h-6 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">Expert Blog</h3>
              <Badge className="bg-blue-100 text-blue-700">Latest Insights</Badge>
            </div>

            <div className="space-y-6">
              {blogPosts.map((post, index) => (
                <Card key={index} className="border-green-100 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="aspect-video bg-gray-100 rounded-t-lg overflow-hidden">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {post.category}
                      </Badge>
                      <span className="text-xs text-gray-500">{post.readTime}</span>
                    </div>
                    <CardTitle className="text-lg leading-tight hover:text-green-600 transition-colors">
                      {post.title}
                    </CardTitle>
                    <CardDescription>By {post.author}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>

            <div className="mt-8">
              <Button
                variant="outline"
                className="w-full border-green-300 text-green-700 hover:bg-green-50 bg-transparent"
              >
                View All Articles
              </Button>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Join the Community?</h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Connect with over 50,000 farmers worldwide. Share your knowledge, learn from experts, and grow your
              sustainable farming practices together. Always free, always open.
            </p>
            <Button size="lg" className="bg-white text-green-600 hover:bg-green-50">
              Join Free Community
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
