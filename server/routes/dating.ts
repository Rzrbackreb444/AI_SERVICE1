import { Router } from 'express';
import { db } from '../db';
import { datingProfiles, datingSwipes, datingMatches, datingMessages, users } from '@shared/schema';
import { eq, and, or, ne, desc, asc } from 'drizzle-orm';
import { isAuthenticated } from '../replitAuth';

const router = Router();

// Get potential matches for current user
router.get('/api/dating/discover', isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    
    // Get users this person has already swiped on
    const swipedUserIds = await db
      .select({ swipedId: datingSwipes.swipedId })
      .from(datingSwipes)
      .where(eq(datingSwipes.swiperId, userId));
    
    const swipedIds = swipedUserIds.map(s => s.swipedId);
    
    // Get potential matches (users not swiped on, excluding self)
    const potentialMatches = await db
      .select({
        id: datingProfiles.id,
        userId: datingProfiles.userId,
        age: datingProfiles.age,
        bio: datingProfiles.bio,
        location: datingProfiles.location,
        photos: datingProfiles.photos,
        interests: datingProfiles.interests,
        occupation: datingProfiles.occupation,
        education: datingProfiles.education,
        height: datingProfiles.height,
        lookingFor: datingProfiles.lookingFor,
        firstName: users.firstName,
        lastName: users.lastName,
        profileImageUrl: users.profileImageUrl
      })
      .from(datingProfiles)
      .innerJoin(users, eq(datingProfiles.userId, users.id))
      .where(
        and(
          ne(datingProfiles.userId, userId),
          swipedIds.length > 0 ? 
            // @ts-ignore
            not(inArray(datingProfiles.userId, swipedIds)) : 
            undefined
        )
      )
      .limit(20);
    
    res.json(potentialMatches);
  } catch (error) {
    console.error('Error fetching potential matches:', error);
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

// Handle swipe action
router.post('/api/dating/swipe', isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const { swipedUserId, direction } = req.body;
    
    if (!swipedUserId || !direction) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Record the swipe
    const [swipe] = await db
      .insert(datingSwipes)
      .values({
        swiperId: userId,
        swipedId: swipedUserId,
        isLike: direction === 'right'
      })
      .returning();
    
    let isMatch = false;
    let matchId = null;
    
    // Check if this creates a match (both users swiped right on each other)
    if (direction === 'right') {
      const reciprocalSwipe = await db
        .select()
        .from(datingSwipes)
        .where(
          and(
            eq(datingSwipes.swiperId, swipedUserId),
            eq(datingSwipes.swipedId, userId),
            eq(datingSwipes.isLike, true)
          )
        );
      
      if (reciprocalSwipe.length > 0) {
        // Create a match
        const [match] = await db
          .insert(datingMatches)
          .values({
            user1Id: userId,
            user2Id: swipedUserId
          })
          .returning();
        
        isMatch = true;
        matchId = match.id;
      }
    }
    
    res.json({
      swipeId: swipe.id,
      isMatch,
      matchId
    });
  } catch (error) {
    console.error('Error handling swipe:', error);
    res.status(500).json({ error: 'Failed to process swipe' });
  }
});

// Get user's matches
router.get('/api/dating/matches', isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    
    const matches = await db
      .select({
        id: datingMatches.id,
        createdAt: datingMatches.createdAt,
        otherUserId: datingMatches.user2Id,
        firstName: users.firstName,
        lastName: users.lastName,
        profileImageUrl: users.profileImageUrl
      })
      .from(datingMatches)
      .innerJoin(users, eq(datingMatches.user2Id, users.id))
      .where(eq(datingMatches.user1Id, userId))
      .union(
        db
          .select({
            id: datingMatches.id,
            createdAt: datingMatches.createdAt,
            otherUserId: datingMatches.user1Id,
            firstName: users.firstName,
            lastName: users.lastName,
            profileImageUrl: users.profileImageUrl
          })
          .from(datingMatches)
          .innerJoin(users, eq(datingMatches.user1Id, users.id))
          .where(eq(datingMatches.user2Id, userId))
      )
      .orderBy(desc(datingMatches.createdAt));
    
    res.json(matches);
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

// Get or create user's dating profile
router.get('/api/dating/profile', isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    
    const [profile] = await db
      .select()
      .from(datingProfiles)
      .where(eq(datingProfiles.userId, userId));
    
    if (!profile) {
      // Create basic profile if none exists
      const [newProfile] = await db
        .insert(datingProfiles)
        .values({
          userId,
          age: 25,
          bio: '',
          location: '',
          photos: [],
          interests: [],
          occupation: '',
          education: '',
          height: '',
          lookingFor: 'relationship'
        })
        .returning();
      
      return res.json(newProfile);
    }
    
    res.json(profile);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user's dating profile
router.put('/api/dating/profile', isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const updates = req.body;
    
    // Remove id and userId from updates to prevent modification
    delete updates.id;
    delete updates.userId;
    
    const [updatedProfile] = await db
      .update(datingProfiles)
      .set({
        ...updates,
        updatedAt: new Date()
      })
      .where(eq(datingProfiles.userId, userId))
      .returning();
    
    if (!updatedProfile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
    res.json(updatedProfile);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Send message in a match
router.post('/api/dating/message', isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const { matchId, content } = req.body;
    
    if (!matchId || !content) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Verify user is part of this match
    const [match] = await db
      .select()
      .from(datingMatches)
      .where(
        and(
          eq(datingMatches.id, matchId),
          or(
            eq(datingMatches.user1Id, userId),
            eq(datingMatches.user2Id, userId)
          )
        )
      );
    
    if (!match) {
      return res.status(403).json({ error: 'Not authorized for this match' });
    }
    
    const [message] = await db
      .insert(datingMessages)
      .values({
        matchId,
        senderId: userId,
        content,
        messageType: 'text'
      })
      .returning();
    
    res.json(message);
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Get messages for a match
router.get('/api/dating/match/:matchId/messages', isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    const { matchId } = req.params;
    
    // Verify user is part of this match
    const [match] = await db
      .select()
      .from(datingMatches)
      .where(
        and(
          eq(datingMatches.id, matchId),
          or(
            eq(datingMatches.user1Id, userId),
            eq(datingMatches.user2Id, userId)
          )
        )
      );
    
    if (!match) {
      return res.status(403).json({ error: 'Not authorized for this match' });
    }
    
    const messages = await db
      .select({
        id: datingMessages.id,
        content: datingMessages.content,
        messageType: datingMessages.messageType,
        senderId: datingMessages.senderId,
        createdAt: datingMessages.createdAt,
        senderName: users.firstName
      })
      .from(datingMessages)
      .innerJoin(users, eq(datingMessages.senderId, users.id))
      .where(eq(datingMessages.matchId, matchId))
      .orderBy(asc(datingMessages.createdAt));
    
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Create seed profiles for demo
router.post('/api/dating/seed', async (req, res) => {
  try {
    // Create some demo American profiles
    const seedProfiles = [
      {
        id: 'seed-user-1',
        email: 'sarah.johnson@example.com',
        firstName: 'Sarah',
        lastName: 'Johnson',
        profileImageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b69b2ab3?w=400'
      },
      {
        id: 'seed-user-2', 
        email: 'mike.chen@example.com',
        firstName: 'Michael',
        lastName: 'Chen',
        profileImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
      },
      {
        id: 'seed-user-3',
        email: 'sophia.rodriguez@example.com', 
        firstName: 'Sophia',
        lastName: 'Rodriguez',
        profileImageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'
      }
    ];
    
    // Insert seed users
    for (const user of seedProfiles) {
      await db.insert(users).values(user).onConflictDoNothing();
    }
    
    // Create dating profiles
    const profiles = [
      {
        userId: 'seed-user-1',
        age: 28,
        bio: 'Love exploring new places and trying different cuisines. Looking for someone to share adventures with!',
        location: 'New York, NY',
        photos: ['https://images.unsplash.com/photo-1494790108755-2616b69b2ab3?w=400'],
        interests: ['Travel', 'Food', 'Photography', 'Hiking'],
        occupation: 'Marketing Manager',
        education: 'NYU',
        height: '5\'6"',
        lookingFor: 'relationship'
      },
      {
        userId: 'seed-user-2',
        age: 32,
        bio: 'Entrepreneur and fitness enthusiast. Always up for a good conversation over coffee.',
        location: 'Los Angeles, CA',
        photos: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'],
        interests: ['Fitness', 'Business', 'Coffee', 'Reading'],
        occupation: 'CEO',
        education: 'UCLA',
        height: '6\'0"',
        lookingFor: 'relationship'
      },
      {
        userId: 'seed-user-3',
        age: 26,
        bio: 'Artist and dog lover. Looking for someone who appreciates creativity and good vibes.',
        location: 'Austin, TX',
        photos: ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'],
        interests: ['Art', 'Dogs', 'Music', 'Yoga'],
        occupation: 'Graphic Designer',
        education: 'UT Austin',
        height: '5\'4"',
        lookingFor: 'casual'
      }
    ];
    
    for (const profile of profiles) {
      await db.insert(datingProfiles).values(profile).onConflictDoNothing();
    }
    
    res.json({ message: 'Seed data created successfully' });
  } catch (error) {
    console.error('Error creating seed data:', error);
    res.status(500).json({ error: 'Failed to create seed data' });
  }
});

export default router;