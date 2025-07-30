import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Brain, Trophy, Dna, PawPrint, Target, Users, DollarSign } from "lucide-react";

export default function DogBreedingAI() {
  const [breedingData, setBreedingData] = useState({
    breed: "",
    maleTraits: "",
    femaleTraits: "",
    goals: "",
    experience: ""
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-red-900 to-pink-900">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge className="bg-red-600 text-white px-6 py-2 text-lg mb-4">
            Revolutionary AI Breeding Intelligence
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            AI Breed Optimizer
          </h1>
          <h2 className="text-2xl text-pink-300 mb-6">
            Smart breeding decisions powered by AI + your expertise
          </h2>
          <div className="flex justify-center gap-8 text-white">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-400">$2.1B</div>
              <div className="text-sm">Breeding Market</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-400">$136B</div>
              <div className="text-sm">Pet Industry</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">24/7</div>
              <div className="text-sm">AI Analysis</div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="p-6">
              <Dna className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Genetic Analysis</h3>
              <p className="text-pink-200 text-sm">
                AI analyzes breeding combinations for optimal genetic outcomes
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="p-6">
              <PawPrint className="h-12 w-12 text-pink-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Health Predictions</h3>
              <p className="text-pink-200 text-sm">
                Predict potential health issues and breeding success rates
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="p-6">
              <Users className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Buyer Matching</h3>
              <p className="text-pink-200 text-sm">
                AI matches puppies with perfect families based on lifestyle
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Breeding Analysis Form */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="bg-white/10 border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Brain className="h-6 w-6 text-red-400" />
                Smart Breeding Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-white text-sm font-medium mb-2 block">Dog Breed</label>
                <Select value={breedingData.breed} onValueChange={(value) => setBreedingData({...breedingData, breed: value})}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select breed" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="golden-retriever">Golden Retriever</SelectItem>
                    <SelectItem value="labrador">Labrador</SelectItem>
                    <SelectItem value="german-shepherd">German Shepherd</SelectItem>
                    <SelectItem value="bulldog">Bulldog</SelectItem>
                    <SelectItem value="poodle">Poodle</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Male Traits & Health</label>
                <Textarea
                  placeholder="Describe the male's characteristics, health history, lineage..."
                  value={breedingData.maleTraits}
                  onChange={(e) => setBreedingData({...breedingData, maleTraits: e.target.value})}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Female Traits & Health</label>
                <Textarea
                  placeholder="Describe the female's characteristics, health history, lineage..."
                  value={breedingData.femaleTraits}
                  onChange={(e) => setBreedingData({...breedingData, femaleTraits: e.target.value})}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Breeding Goals</label>
                <Textarea
                  placeholder="What are you hoping to achieve with this breeding?"
                  value={breedingData.goals}
                  onChange={(e) => setBreedingData({...breedingData, goals: e.target.value})}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
              </div>

              <Button className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white">
                <Brain className="h-4 w-4 mr-2" />
                Analyze Breeding Potential
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Target className="h-6 w-6 text-pink-400" />
                AI Breeding Intelligence
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <PawPrint className="h-16 w-16 text-white/30 mx-auto mb-4" />
                <p className="text-white/60">Complete the breeding analysis to receive AI-powered recommendations</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Model */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="p-6">
              <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Breeder Pro</h3>
              <div className="text-3xl font-bold text-green-400 mb-2">$99</div>
              <div className="text-green-300 text-sm mb-4">/month</div>
              <ul className="text-pink-200 text-sm space-y-1">
                <li>• AI breeding analysis</li>
                <li>• Health predictions</li>
                <li>• Genetic compatibility</li>
                <li>• Basic buyer matching</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-600 to-pink-600 text-center transform scale-105">
            <CardContent className="p-6">
              <Trophy className="h-12 w-12 text-white mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Breeding Empire</h3>
              <div className="text-3xl font-bold text-white mb-2">$299</div>
              <div className="text-pink-100 text-sm mb-4">/month</div>
              <ul className="text-white text-sm space-y-1">
                <li>• Everything in Pro</li>
                <li>• Advanced buyer marketplace</li>
                <li>• Breeding calendar optimization</li>
                <li>• Premium support</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="p-6">
              <Heart className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Kennel Master</h3>
              <div className="text-3xl font-bold text-purple-400 mb-2">$599</div>
              <div className="text-purple-300 text-sm mb-4">/month</div>
              <ul className="text-pink-200 text-sm space-y-1">
                <li>• Everything in Empire</li>
                <li>• Multi-breed management</li>
                <li>• Custom breeding protocols</li>
                <li>• White-label options</li>
              </ul>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}