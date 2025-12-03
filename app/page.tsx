import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Dashboard } from "@/components/dashboard"
import { Community } from "@/components/community"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Hero />
      <Features />
      <Dashboard />
      <Community />
      <Footer />
    </div>
  )
}
