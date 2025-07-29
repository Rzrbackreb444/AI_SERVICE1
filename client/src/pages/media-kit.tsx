import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DownloadIcon, CameraIcon, VideoIcon, FileTextIcon, MicIcon, ShareIcon } from "lucide-react";

export default function MediaKit() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10 bg-grid-16 [mask-image:radial-gradient(white,transparent_70%)]" />
        <div className="relative px-6 py-24">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 bg-orange-500/10 text-orange-400 border-orange-500/20">
              OFFICIAL MEDIA KIT
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              The Stroked Out Sasquatch
              <span className="block text-orange-400">Media Assets</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-slate-300">
              Professional media kit for journalists, podcasters, and content creators covering 
              the impossible journey from craniotomy to AI empire.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
                <DownloadIcon className="mr-2 h-5 w-5" />
                Download Complete Kit
              </Button>
              <Button size="lg" variant="outline" className="border-slate-600 text-slate-300">
                Request Interview
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Story Overview */}
      <div className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <Card className="bg-slate-800/50 border-slate-700 mb-12">
            <CardHeader>
              <CardTitle className="text-white">The Complete Story</CardTitle>
              <CardDescription>From wheelchair to AI empire - an impossible transformation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <h4 className="font-semibold text-orange-400">The Medical Crisis</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>• Stroke at age 36 requiring craniotomy (skull sawed almost in half)</li>
                    <li>• 2.5 years wheelchair-bound</li>
                    <li>• Insurance discharged while still disabled after only 3 days</li>
                    <li>• Self-educated recovery achieving 90%+ improvement through grit</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-blue-400">The Business Empire</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>• Built LaundryIQ AI platform with "knowledge and pocket change"</li>
                    <li>• 92% diagnostic accuracy saving customers $2,400+ annually</li>
                    <li>• Revolutionizing $5 billion commercial laundry industry</li>
                    <li>• Father's mission: Building empire with son inseparable by his side</li>
                  </ul>
                </div>
              </div>
              <div className="rounded-lg bg-slate-900/50 p-4">
                <h5 className="mb-2 font-semibold text-white">The Turning Point:</h5>
                <p className="text-slate-300 italic">
                  "Watching my son's birth from a wheelchair changed everything. It took seeing my son to find my purpose - 
                  we've been inseparable since. Now at 43, I'm on an unstoppable mission to build the quality life he deserves."
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Media Assets */}
      <div className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">Professional Media Assets</h2>
            <p className="text-xl text-slate-300">High-quality content ready for immediate use</p>
          </div>

          <Tabs defaultValue="photos" className="space-y-8">
            <TabsList className="grid w-full grid-cols-5 bg-slate-800/50">
              <TabsTrigger value="photos" className="data-[state=active]:bg-orange-500">
                <CameraIcon className="mr-2 h-4 w-4" />
                Photos
              </TabsTrigger>
              <TabsTrigger value="videos" className="data-[state=active]:bg-blue-500">
                <VideoIcon className="mr-2 h-4 w-4" />
                Videos
              </TabsTrigger>
              <TabsTrigger value="documents" className="data-[state=active]:bg-green-500">
                <FileTextIcon className="mr-2 h-4 w-4" />
                Documents
              </TabsTrigger>
              <TabsTrigger value="audio" className="data-[state=active]:bg-purple-500">
                <MicIcon className="mr-2 h-4 w-4" />
                Audio
              </TabsTrigger>
              <TabsTrigger value="social" className="data-[state=active]:bg-pink-500">
                <ShareIcon className="mr-2 h-4 w-4" />
                Social
              </TabsTrigger>
            </TabsList>

            <TabsContent value="photos" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-sm text-orange-400">Professional Headshots</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="rounded-lg bg-slate-900/50 p-3">
                      <div className="text-xs text-slate-400 mb-2">Available Assets:</div>
                      <ul className="text-xs text-slate-300 space-y-1">
                        <li>• IMG_9187 - Professional business portrait</li>
                        <li>• IMG_1298 - Casual father-entrepreneur shot</li>
                        <li>• IMG_1750 - Behind-the-scenes building</li>
                        <li>• IMG_9875 - Recovery journey documentation</li>
                      </ul>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <DownloadIcon className="mr-2 h-4 w-4" />
                      Download Photos
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-sm text-blue-400">Father-Son Content</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="rounded-lg bg-slate-900/50 p-3">
                      <div className="text-xs text-slate-400 mb-2">Emotional Connection:</div>
                      <ul className="text-xs text-slate-300 space-y-1">
                        <li>• Building empire with son in arms</li>
                        <li>• Father-son business partnership</li>
                        <li>• Inseparable bond documentation</li>
                        <li>• Legacy building moments</li>
                      </ul>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <DownloadIcon className="mr-2 h-4 w-4" />
                      Download Father-Son
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-sm text-green-400">Platform Screenshots</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="rounded-lg bg-slate-900/50 p-3">
                      <div className="text-xs text-slate-400 mb-2">LaundryIQ Interface:</div>
                      <ul className="text-xs text-slate-300 space-y-1">
                        <li>• AI diagnostic interface</li>
                        <li>• Customer success dashboards</li>
                        <li>• 92% accuracy demonstrations</li>
                        <li>• Business intelligence views</li>
                      </ul>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <DownloadIcon className="mr-2 h-4 w-4" />
                      Download Screenshots
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="videos" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Documentary Footage</CardTitle>
                    <CardDescription>"Nick's Journey: Life After a Stroke"</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-lg bg-slate-900/50 p-4">
                      <h5 className="font-medium text-orange-400 mb-2">Recovery Documentation</h5>
                      <ul className="text-sm text-slate-300 space-y-1">
                        <li>• Complete recovery journey from wheelchair</li>
                        <li>• Self-education methodology in action</li>
                        <li>• 90%+ recovery achievement documentation</li>
                        <li>• Medical system abandonment story</li>
                      </ul>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <VideoIcon className="mr-2 h-4 w-4" />
                        Preview
                      </Button>
                      <Button size="sm" variant="outline">
                        <DownloadIcon className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Empire Building Content</CardTitle>
                    <CardDescription>Behind-the-scenes AI platform development</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-lg bg-slate-900/50 p-4">
                      <h5 className="font-medium text-blue-400 mb-2">Business Development</h5>
                      <ul className="text-sm text-slate-300 space-y-1">
                        <li>• "Knowledge and pocket change" methodology</li>
                        <li>• AI platform development process</li>
                        <li>• Father-son collaboration moments</li>
                        <li>• Customer success testimonials</li>
                      </ul>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <VideoIcon className="mr-2 h-4 w-4" />
                        Preview
                      </Button>
                      <Button size="sm" variant="outline">
                        <DownloadIcon className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="documents" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-sm text-white">Press Release</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-300">
                      Official press release: "Stroke Survivor Builds AI Empire with Knowledge and Pocket Change"
                    </p>
                    <Button size="sm" variant="outline" className="w-full">
                      <FileTextIcon className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-sm text-white">Biography</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-300">
                      Complete biography covering medical crisis, recovery, and business success
                    </p>
                    <Button size="sm" variant="outline" className="w-full">
                      <FileTextIcon className="mr-2 h-4 w-4" />
                      Download Bio
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-sm text-white">Case Studies</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-300">
                      Customer success stories with specific ROI data and testimonials
                    </p>
                    <Button size="sm" variant="outline" className="w-full">
                      <FileTextIcon className="mr-2 h-4 w-4" />
                      Download Studies
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="audio" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Interview Sound Bites</CardTitle>
                    <CardDescription>Key quotes ready for broadcast</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="rounded-lg bg-slate-900/50 p-3">
                        <h6 className="font-medium text-orange-400 mb-1">The Turning Point</h6>
                        <p className="text-xs text-slate-300 italic">
                          "It took seeing my son to find my purpose - we've been inseparable since"
                        </p>
                      </div>
                      <div className="rounded-lg bg-slate-900/50 p-3">
                        <h6 className="font-medium text-blue-400 mb-1">Recovery Method</h6>
                        <p className="text-xs text-slate-300 italic">
                          "Insurance discharged me from wheelchair. I had to educate myself and find my own way to 90% recovery"
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <MicIcon className="mr-2 h-4 w-4" />
                      Download Audio
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Podcast Intro</CardTitle>
                    <CardDescription>Professional introduction for shows</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-lg bg-slate-900/50 p-3">
                      <p className="text-xs text-slate-300 italic">
                        "Today we have an incredible guest - the 'Stroked Out Sasquatch' who went from skull surgery 
                        and 2.5 years in a wheelchair to building an AI empire that's revolutionizing a $5 billion industry..."
                      </p>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <MicIcon className="mr-2 h-4 w-4" />
                      Download Intro
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="social" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-sm text-white">Social Media Graphics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-sm text-slate-300">
                      Quote cards, story highlights, and shareable graphics optimized for each platform
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <ShareIcon className="mr-2 h-4 w-4" />
                      Download Graphics
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-sm text-white">Hashtag Strategy</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-xs text-slate-300 space-y-1">
                      <div>#StrokedOutSasquatch #OneArmedEntrepreneur</div>
                      <div>#DisabilityEntrepreneur #StrokeRecovery</div>
                      <div>#BootstrapAI #FathersLove #AIRevolution</div>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <ShareIcon className="mr-2 h-4 w-4" />
                      Copy Hashtags
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-sm text-white">Share Templates</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-sm text-slate-300">
                      Pre-written social media posts for LinkedIn, Twitter, and Facebook
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <ShareIcon className="mr-2 h-4 w-4" />
                      Download Templates
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Contact Information */}
      <div className="px-6 py-16 bg-slate-900/50">
        <div className="mx-auto max-w-4xl">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Media Contact Information</CardTitle>
              <CardDescription>Ready for interviews, features, and speaking engagements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <h4 className="font-semibold text-orange-400">Available for:</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>• Podcast interviews (video/audio)</li>
                    <li>• Magazine and blog features</li>
                    <li>• Speaking engagements</li>
                    <li>• Documentary participation</li>
                    <li>• Recovery and business consulting</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-blue-400">Expertise Areas:</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>• Stroke recovery and self-directed rehabilitation</li>
                    <li>• Bootstrap AI platform development</li>
                    <li>• Disability entrepreneurship</li>
                    <li>• Father-entrepreneur dynamics</li>
                    <li>• Commercial laundry industry disruption</li>
                  </ul>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button className="bg-orange-500 hover:bg-orange-600">
                  Schedule Interview
                </Button>
                <Button variant="outline" className="border-slate-600 text-slate-300">
                  Request Custom Assets
                </Button>
                <Button variant="outline" className="border-slate-600 text-slate-300">
                  Download Complete Kit
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}