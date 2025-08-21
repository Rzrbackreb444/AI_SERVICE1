import { Router } from 'express';
import { eq, and, not, or, sql } from 'drizzle-orm';
import { db } from '../db';
import { datingProfiles, datingSwipes, datingMatches, datingMessages, users } from '@shared/schema';
import type { InsertDatingProfile, InsertDatingSwipe, InsertDatingMatch, InsertDatingMessage } from '@shared/schema';

const router = Router();

// Get user's dating profile
router.get('/profile', async (req: any, res) => {
  try {
    if (!req.user?.claims?.sub) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const userId = req.user.claims.sub;
    
    const [profile] = await db
      .select()
      .from(datingProfiles)
      .leftJoin(users, eq(datingProfiles.userId, users.id))
      .where(eq(datingProfiles.userId, userId));

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json({
      ...profile.dating_profiles,
      user: profile.users,
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
});

// Create or update dating profile
router.put('/profile', async (req: any, res) => {
  try {
    if (!req.user?.claims?.sub) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const userId = req.user.claims.sub;
    const profileData = req.body;

    // Check if profile exists
    const [existingProfile] = await db
      .select()
      .from(datingProfiles)
      .where(eq(datingProfiles.userId, userId));

    if (existingProfile) {
      // Update existing profile
      const [updatedProfile] = await db
        .update(datingProfiles)
        .set({
          ...profileData,
          updatedAt: new Date(),
        })
        .where(eq(datingProfiles.userId, userId))
        .returning();

      res.json(updatedProfile);
    } else {
      // Create new profile
      const [newProfile] = await db
        .insert(datingProfiles)
        .values({
          userId,
          ...profileData,
        })
        .returning();

      res.json(newProfile);
    }
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Failed to update profile' });
  }
});

// Get potential matches (discover)
router.get('/discover', async (req: any, res) => {
  try {
    if (!req.user?.claims?.sub) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const userId = req.user.claims.sub;

    // Get user's profile for filtering preferences
    const [userProfile] = await db
      .select()
      .from(datingProfiles)
      .where(eq(datingProfiles.userId, userId));

    if (!userProfile) {
      return res.status(400).json({ message: 'Please complete your profile first' });
    }

    // Get users already swiped on
    const swipedUsers = await db
      .select({ swipedId: datingSwipes.swipedId })
      .from(datingSwipes)
      .where(eq(datingSwipes.swiperId, userId));

    const swipedUserIds = swipedUsers.map(s => s.swipedId);

    // Get potential matches
    const potentialMatches = await db
      .select()
      .from(datingProfiles)
      .leftJoin(users, eq(datingProfiles.userId, users.id))
      .where(
        and(
          not(eq(datingProfiles.userId, userId)), // Not the current user
          eq(datingProfiles.isVisible, true), // Profile is visible
          not(sql`${datingProfiles.userId} = ANY(${swipedUserIds.length > 0 ? swipedUserIds : ['']})`) // Not already swiped
        )
      )
      .limit(20);

    const formattedMatches = potentialMatches.map(match => ({
      ...match.dating_profiles,
      user: match.users,
    }));

    res.json(formattedMatches);
  } catch (error) {
    console.error('Error fetching discover profiles:', error);
    res.status(500).json({ message: 'Failed to fetch profiles' });
  }
});

// Swipe on a profile
router.post('/swipe', async (req: any, res) => {
  try {
    if (!req.user?.claims?.sub) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const userId = req.user.claims.sub;
    const { targetUserId, direction } = req.body;

    if (!targetUserId || !direction) {
      return res.status(400).json({ message: 'Target user ID and direction required' });
    }

    // Record the swipe
    await db.insert(datingSwipes).values({
      swiperId: userId,
      swipedId: targetUserId,
      direction,
    });

    let matched = false;
    let match = null;

    // Check for mutual right swipe (match)
    if (direction === 'right') {
      const [mutualSwipe] = await db
        .select()
        .from(datingSwipes)
        .where(
          and(
            eq(datingSwipes.swiperId, targetUserId),
            eq(datingSwipes.swipedId, userId),
            eq(datingSwipes.direction, 'right')
          )
        );

      if (mutualSwipe) {
        // Create a match
        const [newMatch] = await db
          .insert(datingMatches)
          .values({
            user1Id: userId,
            user2Id: targetUserId,
          })
          .returning();

        // Get the other user's info for the match response
        const [otherUser] = await db
          .select()
          .from(users)
          .where(eq(users.id, targetUserId));

        match = {
          ...newMatch,
          otherUser,
        };

        matched = true;
      }
    }

    res.json({
      success: true,
      matched,
      match,
    });
  } catch (error) {
    console.error('Error processing swipe:', error);
    res.status(500).json({ message: 'Failed to process swipe' });
  }
});

// Get user's matches
router.get('/matches', async (req: any, res) => {
  try {
    if (!req.user?.claims?.sub) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const userId = req.user.claims.sub;

    const userMatches = await db
      .select()
      .from(datingMatches)
      .leftJoin(users, 
        or(
          and(eq(datingMatches.user1Id, userId), eq(users.id, datingMatches.user2Id)),
          and(eq(datingMatches.user2Id, userId), eq(users.id, datingMatches.user1Id))
        )
      )
      .where(
        and(
          or(eq(datingMatches.user1Id, userId), eq(datingMatches.user2Id, userId)),
          eq(datingMatches.isActive, true)
        )
      )
      .orderBy(sql`${datingMatches.createdAt} DESC`);

    const formattedMatches = userMatches.map(match => ({
      ...match.dating_matches,
      otherUser: match.users,
    }));

    res.json(formattedMatches);
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({ message: 'Failed to fetch matches' });
  }
});

// Get messages for a match
router.get('/matches/:matchId/messages', async (req: any, res) => {
  try {
    if (!req.user?.claims?.sub) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const userId = req.user.claims.sub;
    const { matchId } = req.params;

    // Verify user is part of this match
    const [match] = await db
      .select()
      .from(matches)
      .where(
        and(
          eq(matches.id, matchId),
          or(eq(matches.user1Id, userId), eq(matches.user2Id, userId))
        )
      );

    if (!match) {
      return res.status(403).json({ message: 'Not authorized to view this conversation' });
    }

    const matchMessages = await db
      .select()
      .from(messages)
      .leftJoin(users, eq(messages.senderId, users.id))
      .where(eq(messages.matchId, matchId))
      .orderBy(sql`${messages.createdAt} ASC`);

    const formattedMessages = matchMessages.map(msg => ({
      ...msg.messages,
      sender: msg.users,
    }));

    res.json(formattedMessages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ message: 'Failed to fetch messages' });
  }
});

// Send a message
router.post('/matches/:matchId/messages', async (req: any, res) => {
  try {
    if (!req.user?.claims?.sub) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const userId = req.user.claims.sub;
    const { matchId } = req.params;
    const { content, messageType = 'text' } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Message content required' });
    }

    // Verify user is part of this match
    const [match] = await db
      .select()
      .from(matches)
      .where(
        and(
          eq(matches.id, matchId),
          or(eq(matches.user1Id, userId), eq(matches.user2Id, userId))
        )
      );

    if (!match) {
      return res.status(403).json({ message: 'Not authorized to send messages to this match' });
    }

    const [newMessage] = await db
      .insert(messages)
      .values({
        matchId,
        senderId: userId,
        content,
        messageType,
      })
      .returning();

    res.json(newMessage);
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ message: 'Failed to send message' });
  }
});

export default router;