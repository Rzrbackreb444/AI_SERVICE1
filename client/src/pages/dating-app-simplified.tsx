import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import TinderCard from 'react-tinder-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  HeartIcon,
  XMarkIcon,
  ChatBubbleLeftIcon,
  UserCircleIcon,
  MapPinIcon,
  AcademicCapIcon,
  BriefcaseIcon,
} from '@heroicons/react/24/outline';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import maaLogo from '@assets/maa logo 1_1755754876644.png';

interface Profile {
  id: string;
  userId: string;
  age: number;
  bio: string;
  location: string;
  photos: string[];
  interests: string[];
  occupation: string;
  education: string;
  height: string;
  lookingFor: string;
  user: {
    firstName: string;
    lastName: string;
    profileImageUrl: string;
  };
}

interface Match {
  id: string;
  user1Id: string;
  user2Id: string;
  createdAt: string;
  otherUser: {
    firstName: string;
    lastName: string;
    profileImageUrl: string;
  };
}

const DatingApp = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [newMatch, setNewMatch] = useState<Match | null>(null);
  const [activeTab, setActiveTab] = useState<'discover' | 'matches' | 'profile'>('discover');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock data for now - will be replaced with real API calls
  const mockProfiles = [
    {
      id: '1',
      userId: '1',
      age: 28,
      bio: 'Love exploring new places and trying different cuisines. Looking for someone to share adventures with!',
      location: 'New York, NY',
      photos: ['https://images.unsplash.com/photo-1494790108755-2616b69b2ab3?w=400'],
      interests: ['Travel', 'Food', 'Photography', 'Hiking'],
      occupation: 'Marketing Manager',
      education: 'NYU',
      height: '5\'6"',
      lookingFor: 'relationship',
      user: {
        firstName: 'Emma',
        lastName: 'Johnson',
        profileImageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b69b2ab3?w=400'
      }
    },
    {
      id: '2',
      userId: '2',
      age: 32,
      bio: 'Entrepreneur and fitness enthusiast. Always up for a good conversation over coffee.',
      location: 'Los Angeles, CA',
      photos: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'],
      interests: ['Fitness', 'Business', 'Coffee', 'Reading'],
      occupation: 'CEO',
      education: 'UCLA',
      height: '6\'0"',
      lookingFor: 'relationship',
      user: {
        firstName: 'Michael',
        lastName: 'Chen',
        profileImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
      }
    },
    {
      id: '3',
      userId: '3',
      age: 26,
      bio: 'Artist and dog lover. Looking for someone who appreciates creativity and good vibes.',
      location: 'Austin, TX',
      photos: ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'],
      interests: ['Art', 'Dogs', 'Music', 'Yoga'],
      occupation: 'Graphic Designer',
      education: 'UT Austin',
      height: '5\'4"',
      lookingFor: 'casual',
      user: {
        firstName: 'Sophia',
        lastName: 'Rodriguez',
        profileImageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'
      }
    }
  ];

  const [profiles] = useState(mockProfiles);
  const [matches] = useState<Match[]>([]);
  const [userProfile] = useState(null);

  const handleSwipe = (direction: string, profileIndex: number) => {
    if (profiles[profileIndex]) {
      console.log(`Swiped ${direction} on ${profiles[profileIndex].user.firstName}`);
      
      // Simulate match for right swipes
      if (direction === 'right' && Math.random() > 0.7) {
        const matchData = {
          id: Date.now().toString(),
          user1Id: 'current-user',
          user2Id: profiles[profileIndex].userId,
          createdAt: new Date().toISOString(),
          otherUser: profiles[profileIndex].user
        };
        setNewMatch(matchData);
        setShowMatchModal(true);
      }
    }
  };

  const handleCardLeftScreen = (profileIndex: number) => {
    setCurrentIndex(currentIndex + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img src={maaLogo} alt="MeetAnAmerican" className="h-8 w-8 rounded-full" />
              <h1 className="text-white text-2xl font-bold">MeetAnAmerican</h1>
            </div>
            <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-400/30">
              Live
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        {/* Tab Navigation */}
        <div className="flex mb-6 bg-white/10 rounded-xl p-1">
          {[
            { key: 'discover', label: 'Discover', icon: HeartIcon },
            { key: 'matches', label: 'Matches', icon: ChatBubbleLeftIcon },
            { key: 'profile', label: 'Profile', icon: UserCircleIcon },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all ${
                activeTab === key
                  ? 'bg-white text-pink-600 shadow-lg'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{label}</span>
            </button>
          ))}
        </div>

        {/* Discover Tab - Tinder Cards */}
        {activeTab === 'discover' && (
          <div className="relative h-[600px] flex items-center justify-center">
            {currentIndex >= profiles.length ? (
              <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
                <CardContent className="text-center py-12">
                  <HeartIcon className="h-16 w-16 mx-auto text-pink-500 mb-4" />
                  <CardTitle className="text-gray-700 mb-2">No more profiles!</CardTitle>
                  <p className="text-gray-500">Check back later for new matches</p>
                </CardContent>
              </Card>
            ) : (
              <div className="absolute inset-0">
                {profiles.slice(currentIndex).map((profile: Profile, index: number) => (
                  <TinderCard
                    key={profile.id}
                    onSwipe={(direction) => handleSwipe(direction, currentIndex + index)}
                    onCardLeftScreen={() => handleCardLeftScreen(currentIndex + index)}
                    preventSwipe={['up', 'down']}
                    className="absolute w-full h-full"
                  >
                    <Card className="h-full bg-white shadow-2xl rounded-2xl overflow-hidden border-0 relative">
                      {/* Profile Image */}
                      <div className="h-2/3 relative">
                        <img
                          src={profile.photos[0] || profile.user.profileImageUrl}
                          alt={`${profile.user.firstName} ${profile.user.lastName}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                          <h2 className="text-white text-2xl mb-1 font-bold">
                            {profile.user.firstName}, {profile.age}
                          </h2>
                          <div className="flex items-center text-white/90 mb-2">
                            <MapPinIcon className="h-4 w-4 mr-1" />
                            <span className="text-white/90">{profile.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Profile Details */}
                      <div className="h-1/3 p-6 overflow-y-auto">
                        <p className="text-gray-700 mb-3 leading-relaxed">
                          {profile.bio}
                        </p>
                        
                        <div className="space-y-2">
                          {profile.occupation && (
                            <div className="flex items-center text-gray-600">
                              <BriefcaseIcon className="h-4 w-4 mr-2" />
                              <span>{profile.occupation}</span>
                            </div>
                          )}
                          {profile.education && (
                            <div className="flex items-center text-gray-600">
                              <AcademicCapIcon className="h-4 w-4 mr-2" />
                              <span>{profile.education}</span>
                            </div>
                          )}
                        </div>

                        {profile.interests.length > 0 && (
                          <div className="mt-4">
                            <div className="flex flex-wrap gap-2">
                              {profile.interests.slice(0, 6).map((interest, idx) => (
                                <Badge key={idx} variant="secondary" className="bg-pink-100 text-pink-700">
                                  {interest}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </Card>
                  </TinderCard>
                ))}
              </div>
            )}

            {/* Swipe Action Buttons */}
            {currentIndex < profiles.length && (
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-6">
                <Button
                  onClick={() => handleSwipe('left', currentIndex)}
                  className="w-16 h-16 rounded-full bg-white shadow-xl border-0 hover:scale-110 transition-transform text-gray-600"
                  variant="outline"
                >
                  <XMarkIcon className="h-8 w-8" />
                </Button>
                <Button
                  onClick={() => handleSwipe('right', currentIndex)}
                  className="w-16 h-16 rounded-full bg-pink-500 shadow-xl border-0 hover:scale-110 transition-transform hover:bg-pink-600"
                >
                  <HeartIcon className="h-8 w-8 text-white" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Matches Tab */}
        {activeTab === 'matches' && (
          <div>
            <h2 className="text-white mb-6 text-xl font-bold">Your Matches</h2>
            {matches.length === 0 ? (
              <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
                <CardContent className="text-center py-12">
                  <ChatBubbleLeftIcon className="h-16 w-16 mx-auto text-pink-500 mb-4" />
                  <CardTitle className="text-gray-700 mb-2">No matches yet</CardTitle>
                  <p className="text-gray-500">Keep swiping to find your perfect match!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {matches.map((match: Match) => (
                  <Card key={match.id} className="bg-white/90 backdrop-blur-md border-0 shadow-xl hover:shadow-2xl transition-shadow cursor-pointer">
                    <CardContent className="text-center p-4">
                      <img
                        src={match.otherUser.profileImageUrl}
                        alt={`${match.otherUser.firstName} ${match.otherUser.lastName}`}
                        className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                      />
                      <CardTitle className="text-gray-800 text-lg">
                        {match.otherUser.firstName}
                      </CardTitle>
                      <p className="text-gray-600 text-sm">
                        Matched {new Date(match.createdAt).toLocaleDateString()}
                      </p>
                      <Button className="mt-3 w-full bg-pink-500 hover:bg-pink-600" size="sm">
                        <ChatBubbleLeftIcon className="h-4 w-4 mr-2" />
                        Chat
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-white text-xl font-bold">Your Profile</h2>
              <Button
                onClick={() => setShowProfileModal(true)}
                className="bg-white text-pink-600 hover:bg-gray-100"
                size="sm"
              >
                Edit Profile
              </Button>
            </div>
            
            {userProfile ? (
              <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <img
                      src="/api/placeholder/150/150"
                      alt="Profile"
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <CardTitle className="text-gray-800 text-xl mb-1">
                      Your Name, 25
                    </CardTitle>
                    <p className="text-gray-600">Your Location</p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
                <CardContent className="text-center py-12">
                  <UserCircleIcon className="h-16 w-16 mx-auto text-pink-500 mb-4" />
                  <CardTitle className="text-gray-700 mb-2">Complete Your Profile</CardTitle>
                  <p className="text-gray-500 mb-4">Add photos and info to start matching</p>
                  <Button
                    onClick={() => setShowProfileModal(true)}
                    className="bg-pink-500 hover:bg-pink-600"
                  >
                    Create Profile
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>

      {/* Match Modal */}
      <Dialog open={showMatchModal} onOpenChange={setShowMatchModal}>
        <DialogContent className="text-center p-6">
          <DialogHeader>
            <DialogTitle className="text-2xl mb-2 text-pink-600">It's a Match! 🎉</DialogTitle>
          </DialogHeader>
          <p className="text-gray-600 mb-6">
            You and {newMatch?.otherUser.firstName} liked each other
          </p>
          <div className="flex gap-4">
            <Button
              onClick={() => setShowMatchModal(false)}
              variant="outline"
              className="flex-1"
            >
              Keep Swiping
            </Button>
            <Button
              onClick={() => {
                setShowMatchModal(false);
                setActiveTab('matches');
              }}
              className="flex-1 bg-pink-500 hover:bg-pink-600"
            >
              Send Message
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Profile Edit Modal */}
      <Dialog open={showProfileModal} onOpenChange={setShowProfileModal}>
        <DialogContent className="p-6 max-w-lg mx-auto">
          <DialogHeader>
            <DialogTitle className="text-xl mb-6">Edit Profile</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Age" type="number" />
              <Input placeholder="Height (e.g., 5'8&quot;)" />
            </div>
            <Input placeholder="Location (City, State)" />
            <Input placeholder="Occupation" />
            <Input placeholder="Education" />
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Looking for..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relationship">Long-term Relationship</SelectItem>
                <SelectItem value="casual">Casual Dating</SelectItem>
                <SelectItem value="friends">Friends</SelectItem>
              </SelectContent>
            </Select>
            <Textarea placeholder="Tell us about yourself..." rows={3} />
            <Input placeholder="Interests (comma separated)" />
            <div className="flex gap-4 pt-4">
              <Button
                onClick={() => setShowProfileModal(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button className="flex-1 bg-pink-500 hover:bg-pink-600">
                Save Profile
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DatingApp;