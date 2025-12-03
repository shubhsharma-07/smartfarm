import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  TrendingUp,
  Droplets,
  Thermometer,
  Leaf,
  AlertTriangle,
  CheckCircle,
  Calendar,
  DollarSign,
  Cloud,
} from "lucide-react"

export function Dashboard() {
  return (
    <section className="py-24 bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">Your Farm at a Glance</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get real-time insights and manage every aspect of your farm from one intelligent dashboard.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Dashboard Preview */}
          <div className="bg-white rounded-2xl shadow-2xl border border-green-100 overflow-hidden">
            {/* Dashboard Header */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">Green Valley Farm</h3>
                  <p className="text-green-100">Welcome back, Sarah! 🌱</p>
                </div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Weather & Conditions */}
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Cloud className="w-5 h-5 text-blue-500" />
                      Weather & Conditions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-4 h-4 text-orange-500" />
                        <span>Temperature</span>
                      </div>
                      <span className="font-semibold">24°C</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-blue-500" />
                        <span>Humidity</span>
                      </div>
                      <span className="font-semibold">68%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Leaf className="w-4 h-4 text-green-500" />
                        <span>Soil Moisture</span>
                      </div>
                      <span className="font-semibold">Good</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Crop Health */}
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-500" />
                      Crop Health
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Tomatoes</span>
                        <span className="text-green-600 font-semibold">95%</span>
                      </div>
                      <Progress value={95} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Corn</span>
                        <span className="text-green-600 font-semibold">88%</span>
                      </div>
                      <Progress value={88} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Lettuce</span>
                        <span className="text-yellow-600 font-semibold">72%</span>
                      </div>
                      <Progress value={72} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                {/* Financial Overview */}
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-green-500" />
                      Financial Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Monthly Revenue</span>
                      <span className="font-semibold text-green-600">$12,450</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Monthly Expenses</span>
                      <span className="font-semibold text-red-600">$8,200</span>
                    </div>
                    <div className="flex items-center justify-between border-t pt-2">
                      <span className="font-semibold">Net Profit</span>
                      <span className="font-bold text-green-600">$4,250</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Alerts & Tasks */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-500" />
                      Recent Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                      <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      <div>
                        <p className="font-medium">Irrigation Needed</p>
                        <p className="text-sm text-gray-600">Field B moisture below optimal</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <div>
                        <p className="font-medium">Harvest Ready</p>
                        <p className="text-sm text-gray-600">Tomatoes in Field A ready for harvest</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-500" />
                      Today's Tasks
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="rounded" defaultChecked={false} />
                      <span>Water greenhouse plants</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="rounded" defaultChecked={true} />
                      <span className="line-through text-gray-500">Check soil pH levels</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="rounded" defaultChecked={false} />
                      <span>Apply organic fertilizer to Field C</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="rounded" defaultChecked={false} />
                      <span>Inspect pest traps</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
              Try Dashboard Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
