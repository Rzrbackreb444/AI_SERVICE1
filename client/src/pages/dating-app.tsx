import { useState, useEffect } from 'react';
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
  CameraIcon,
  MapPinIcon,
  AcademicCapIcon,
  BriefcaseIcon,
} from '@heroicons/react/24/outline';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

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

  // Get potential matches
  const { data: profiles = [], isLoading } = useQuery({
    queryKey: ['/api/dating/discover'],
    retry: false,
  });

  // Get user's matches
  const { data: matches = [] } = useQuery({
    queryKey: ['/api/dating/matches'],
    retry: false,
  });

  // Get user's profile
  const { data: userProfile } = useQuery({
    queryKey: ['/api/dating/profile'],
    retry: false,
  });

  // Swipe mutation
  const swipeMutation = useMutation({
    mutationFn: async ({ targetUserId, direction }: { targetUserId: string; direction: string }) => {
      return apiRequest('POST', '/api/dating/swipe', { targetUserId, direction });
    },
    onSuccess: (data) => {
      if (data.matched) {
        setNewMatch(data.match);
        setShowMatchModal(true);
        queryClient.invalidateQueries({ queryKey: ['/api/dating/matches'] });
      }
      queryClient.invalidateQueries({ queryKey: ['/api/dating/discover'] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Profile update mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (profileData: any) => {
      return apiRequest('PUT', '/api/dating/profile', profileData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/dating/profile'] });
      setShowProfileModal(false);
      toast({
        title: "Success",
        description: "Profile updated successfully!",
      });
    },
  });

  const handleSwipe = (direction: string, profileIndex: number) => {
    if (profiles[profileIndex]) {
      swipeMutation.mutate({
        targetUserId: profiles[profileIndex].userId,
        direction,
      });
    }
  };

  const handleCardLeftScreen = (profileIndex: number) => {
    setCurrentIndex(currentIndex + 1);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 flex items-center justify-center">
        <div className="animate-pulse text-white text-xl">Finding your perfect match...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-md mx-auto px-4 py-4">
          <Flex justifyContent="between" alignItems="center">
            <Title className="text-white text-2xl font-bold">MeetAnAmerican</Title>
            <Badge size="lg" color="emerald" className="bg-emerald-500/20 text-emerald-300 border-emerald-400/30">
              Live
            </Badge>
          </Flex>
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
            {profiles.length === 0 ? (
              <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
                <div className="text-center py-12">
                  <HeartIcon className="h-16 w-16 mx-auto text-pink-500 mb-4" />
                  <Title className="text-gray-700 mb-2">No more profiles!</Title>
                  <Text className="text-gray-500">Check back later for new matches</Text>
                </div>
              </Card>
            ) : (
              <div className="absolute inset-0">
                {profiles.map((profile: Profile, index: number) => (
                  <TinderCard
                    key={profile.id}
                    onSwipe={(direction) => handleSwipe(direction, index)}
                    onCardLeftScreen={() => handleCardLeftScreen(index)}
                    preventSwipe={['up', 'down']}
                    className="absolute w-full h-full"
                  >
                    <Card className="h-full bg-white shadow-2xl rounded-2xl overflow-hidden border-0 relative">
                      {/* Profile Image */}
                      <div className="h-2/3 relative">
                        <img
                          src={profile.photos[0] || profile.user.profileImageUrl || '/api/placeholder/400/600'}
                          alt={`${profile.user.firstName} ${profile.user.lastName}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/api/placeholder/400/600';
                          }}
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                          <Title className="text-white text-2xl mb-1">
                            {profile.user.firstName}, {profile.age}
                          </Title>
                          <div className="flex items-center text-white/90 mb-2">
                            <MapPinIcon className="h-4 w-4 mr-1" />
                            <Text className="text-white/90">{profile.location}</Text>
                          </div>
                        </div>
                      </div>

                      {/* Profile Details */}
                      <div className="h-1/3 p-6 overflow-y-auto">
                        <Text className="text-gray-700 mb-3 leading-relaxed">
                          {profile.bio || "No bio available"}
                        </Text>
                        
                        <div className="space-y-2">
                          {profile.occupation && (
                            <div className="flex items-center text-gray-600">
                              <BriefcaseIcon className="h-4 w-4 mr-2" />
                              <Text>{profile.occupation}</Text>
                            </div>
                          )}
                          {profile.education && (
                            <div className="flex items-center text-gray-600">
                              <AcademicCapIcon className="h-4 w-4 mr-2" />
                              <Text>{profile.education}</Text>
                            </div>
                          )}
                        </div>

                        {profile.interests.length > 0 && (
                          <div className="mt-4">
                            <div className="flex flex-wrap gap-2">
                              {profile.interests.slice(0, 6).map((interest, idx) => (
                                <Badge key={idx} size="xs" color="pink" className="bg-pink-100 text-pink-700">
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
            {profiles.length > 0 && (
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-6">
                <Button
                  onClick={() => handleSwipe('left', currentIndex)}
                  className="w-16 h-16 rounded-full bg-white shadow-xl border-0 hover:scale-110 transition-transform"
                  color="gray"
                >
                  <XMarkIcon className="h-8 w-8 text-gray-600" />
                </Button>
                <Button
                  onClick={() => handleSwipe('right', currentIndex)}
                  className="w-16 h-16 rounded-full bg-pink-500 shadow-xl border-0 hover:scale-110 transition-transform"
                  color="pink"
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
            <Title className="text-white mb-6">Your Matches</Title>
            {matches.length === 0 ? (
              <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
                <div className="text-center py-12">
                  <ChatBubbleLeftIcon className="h-16 w-16 mx-auto text-pink-500 mb-4" />
                  <Title className="text-gray-700 mb-2">No matches yet</Title>
                  <Text className="text-gray-500">Keep swiping to find your perfect match!</Text>
                </div>
              </Card>
            ) : (
              <Grid numItemsSm={2} className="gap-4">
                {matches.map((match: Match) => (
                  <Card key={match.id} className="bg-white/90 backdrop-blur-md border-0 shadow-xl hover:shadow-2xl transition-shadow cursor-pointer">
                    <div className="text-center p-4">
                      <img
                        src={match.otherUser.profileImageUrl || '/api/placeholder/150/150'}
                        alt={`${match.otherUser.firstName} ${match.otherUser.lastName}`}
                        className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/api/placeholder/150/150';
                        }}
                      />
                      <Title className="text-gray-800 text-lg">
                        {match.otherUser.firstName}
                      </Title>
                      <Text className="text-gray-600 text-sm">
                        Matched {new Date(match.createdAt).toLocaleDateString()}
                      </Text>
                      <Button className="mt-3 w-full bg-pink-500 hover:bg-pink-600" size="sm">
                        <ChatBubbleLeftIcon className="h-4 w-4 mr-2" />
                        Chat
                      </Button>
                    </div>
                  </Card>
                ))}
              </Grid>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div>
            <Flex justifyContent="between" alignItems="center" className="mb-6">
              <Title className="text-white">Your Profile</Title>
              <Button
                onClick={() => setShowProfileModal(true)}
                className="bg-white text-pink-600 hover:bg-gray-100"
                size="sm"
              >
                Edit Profile
              </Button>
            </Flex>
            
            {userProfile ? (
              <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
                <div className="p-6">
                  <div className="text-center mb-6">
                    <img
                      src={userProfile.user?.profileImageUrl || '/api/placeholder/150/150'}
                      alt="Profile"
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/api/placeholder/150/150';
                      }}
                    />
                    <Title className="text-gray-800 text-xl mb-1">
                      {userProfile.user?.firstName} {userProfile.user?.lastName}, {userProfile.age}
                    </Title>
                    <Text className="text-gray-600">{userProfile.location}</Text>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Text className="font-semibold text-gray-700 mb-2">Bio</Text>
                      <Text className="text-gray-600">{userProfile.bio || "No bio added yet"}</Text>
                    </div>
                    
                    {userProfile.interests?.length > 0 && (
                      <div>
                        <Text className="font-semibold text-gray-700 mb-2">Interests</Text>
                        <div className="flex flex-wrap gap-2">
                          {userProfile.interests.map((interest: string, idx: number) => (
                            <Badge key={idx} size="sm" color="pink" className="bg-pink-100 text-pink-700">
                              {interest}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="bg-white/90 backdrop-blur-md border-0 shadow-xl">
                <div className="text-center py-12">
                  <UserCircleIcon className="h-16 w-16 mx-auto text-pink-500 mb-4" />
                  <Title className="text-gray-700 mb-2">Complete Your Profile</Title>
                  <Text className="text-gray-500 mb-4">Add photos and info to start matching</Text>
                  <Button
                    onClick={() => setShowProfileModal(true)}
                    className="bg-pink-500 hover:bg-pink-600"
                  >
                    Create Profile
                  </Button>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>

      {/* Match Modal */}
      <Modal open={showMatchModal} onClose={() => setShowMatchModal(false)}>
        <div className="text-center p-6">
          <div className="text-6xl mb-4">🎉</div>
          <Title className="text-2xl mb-2 text-pink-600">It's a Match!</Title>
          <Text className="text-gray-600 mb-6">
            You and {newMatch?.otherUser.firstName} liked each other
          </Text>
          <div className="flex gap-4">
            <Button
              onClick={() => setShowMatchModal(false)}
              variant="secondary"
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
        </div>
      </Modal>

      {/* Profile Edit Modal */}
      <Modal open={showProfileModal} onClose={() => setShowProfileModal(false)}>
        <div className="p-6 max-w-lg mx-auto">
          <Title className="text-xl mb-6">Edit Profile</Title>
          <ProfileEditForm
            profile={userProfile}
            onSubmit={(data) => updateProfileMutation.mutate(data)}
            onCancel={() => setShowProfileModal(false)}
            isLoading={updateProfileMutation.isPending}
          />
        </div>
      </Modal>
    </div>
  );
};

// Profile Edit Form Component
const ProfileEditForm = ({ profile, onSubmit, onCancel, isLoading }: any) => {
  const [formData, setFormData] = useState({
    age: profile?.age || 25,
    bio: profile?.bio || '',
    location: profile?.location || '',
    occupation: profile?.occupation || '',
    education: profile?.education || '',
    height: profile?.height || '',
    lookingFor: profile?.lookingFor || 'relationship',
    interests: profile?.interests?.join(', ') || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      interests: formData.interests.split(',').map(s => s.trim()).filter(Boolean),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <NumberInput
          placeholder="Age"
          value={formData.age}
          onValueChange={(value) => setFormData(prev => ({ ...prev, age: value || 25 }))}
          min={18}
          max={100}
        />
        <TextInput
          placeholder="Height (e.g., 5'8\")"
          value={formData.height}
          onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
        />
      </div>

      <TextInput
        placeholder="Location (City, State)"
        value={formData.location}
        onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
      />

      <TextInput
        placeholder="Occupation"
        value={formData.occupation}
        onChange={(e) => setFormData(prev => ({ ...prev, occupation: e.target.value }))}
      />

      <TextInput
        placeholder="Education"
        value={formData.education}
        onChange={(e) => setFormData(prev => ({ ...prev, education: e.target.value }))}
      />

      <Select value={formData.lookingFor} onValueChange={(value) => setFormData(prev => ({ ...prev, lookingFor: value }))}>
        <SelectItem value="relationship">Long-term Relationship</SelectItem>
        <SelectItem value="casual">Casual Dating</SelectItem>
        <SelectItem value="friends">Friends</SelectItem>
      </Select>

      <Textarea
        placeholder="Tell us about yourself..."
        value={formData.bio}
        onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
        rows={3}
      />

      <TextInput
        placeholder="Interests (comma separated)"
        value={formData.interests}
        onChange={(e) => setFormData(prev => ({ ...prev, interests: e.target.value }))}
      />

      <div className="flex gap-4 pt-4">
        <Button
          type="button"
          onClick={onCancel}
          variant="secondary"
          className="flex-1"
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1 bg-pink-500 hover:bg-pink-600"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : 'Save Profile'}
        </Button>
      </div>
    </form>
  );
};

export default DatingApp;