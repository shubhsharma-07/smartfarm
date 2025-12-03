import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Leaf, Brain, Users } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 text-white">
      <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] opacity-10" />

      <div className="relative container mx-auto px-4 py-24 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-6 bg-green-600/20 text-green-100 border-green-500/30">
            <Leaf className="w-4 h-4 mr-2" />
            AI-Powered Sustainable Agriculture
          </Badge>

          <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-green-200 to-emerald-200 bg-clip-text text-transparent">
            🌾 SmartFarm OS
          </h1>

          <p className="text-xl lg:text-2xl mb-4 text-green-100">Your AI Co-Pilot for Sustainable Agriculture</p>

          <p className="text-lg mb-8 text-green-200 max-w-3xl mx-auto">
            Revolutionize your farming with AI-driven insights, sustainable practices, and a global community. From crop
            disease prediction to financial planning—everything you need in one intelligent platform. Completely free.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-green-400 text-green-100 hover:bg-green-800/50 bg-transparent"
            >
              Watch Demo
            </Button>
          </div>

          <div className="mt-12 flex justify-center items-center gap-8 text-green-200">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5" />
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5" />
              <span>Sustainable</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Community-Driven</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
