import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Leaf, BarChart3, Calendar, DollarSign, Cloud, Users, BookOpen, Trophy, Globe, Bot } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI Disease Predictor",
    description: "Instantly diagnose crop issues via image analysis with organic, eco-friendly treatment suggestions.",
    badge: "AI-Powered",
  },
  {
    icon: Leaf,
    title: "Sustainable Farm Planner",
    description: "Generate tailored, data-driven plans based on your farm's soil, crops, and environmental profile.",
    badge: "Eco-Friendly",
  },
  {
    icon: BarChart3,
    title: "Farm Management Hub",
    description: "Track crops, livestock, inventory, and labor from a single intelligent dashboard.",
    badge: "All-in-One",
  },
  {
    icon: Calendar,
    title: "Task Orchestration",
    description: "Manage field operations and seasonality using Kanban boards and shared calendars.",
    badge: "Organized",
  },
  {
    icon: DollarSign,
    title: "Financial Insights",
    description: "Visualize expenses, revenue, and ROI to make confident, profitable decisions.",
    badge: "Profitable",
  },
  {
    icon: Cloud,
    title: "Hyperlocal Weather",
    description: "Get real-time weather and micro-climate forecasts to optimize planting and irrigation.",
    badge: "Real-Time",
  },
  {
    icon: Users,
    title: "Farmer Community",
    description: "Connect with peers worldwide to share practices, ask questions, and grow together.",
    badge: "Global",
  },
  {
    icon: BookOpen,
    title: "Expert Blog",
    description: "Learn from agronomists, sustainability leaders, and fellow farmers through stories and tips.",
    badge: "Educational",
  },
  {
    icon: Trophy,
    title: "Gamified Sustainability",
    description: "Track and reward eco-practices to foster measurable, verified climate impact.",
    badge: "Rewarding",
  },
  {
    icon: Globe,
    title: "Multi-Language AI",
    description: "Seamless AI-powered translation for inclusive global access.",
    badge: "Inclusive",
  },
  {
    icon: Bot,
    title: "AI Agri-Bot",
    description: "Your always-on assistant for smart farming queries—fertilizers, water use, pest control, and more.",
    badge: "24/7 Support",
  },
]

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">Everything You Need to Farm Smarter</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform combines cutting-edge AI with practical farming tools to help you grow more
            sustainably and profitably.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-green-100 hover:border-green-300 transition-colors hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <feature.icon className="w-8 h-8 text-green-600" />
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-gray-900">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
