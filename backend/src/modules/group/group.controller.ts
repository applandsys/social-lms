import { Request, Response } from "express";
import { db } from "../../db";
import { group, user, groupMember } from "../../db/schema";
import { auth } from "../auth/auth.service";
import { desc, eq, count, and, sql, inArray } from "drizzle-orm";

export const getGroupById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await db
      .select({
        id: group.id,
        name: group.name,
        category: group.category,
        shortDescription: group.shortDescription,
        banner: group.banner,
        creatorId: group.creatorId,
        createdAt: group.createdAt,
        creator: {
          id: user.id,
          name: user.name,
          image: user.image,
        },
      })
      .from(group)
      .leftJoin(user, eq(group.creatorId, user.id))
      .where(eq(group.id, id))
      .limit(1);

    if (result.length === 0) {
      return res.status(404).json({ error: "Group not found" });
    }

    const groupData = result[0];

    const memberResult = await db.select({ count: count() }).from(groupMember).where(eq(groupMember.groupId, groupData.id));
    const memberCount = memberResult[0]?.count || 0;

    res.json({ ...groupData, memberCount });
  } catch (error) {
    console.error("Error fetching group:", error);
    res.status(500).json({ error: "Failed to fetch group" });
  }
};

export const createGroup = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { name, category, shortDescription, banner } = req.body;

    if (!name || !category || !shortDescription) {
      return res.status(400).json({ error: "Name, category, and short description are required" });
    }

    // Check limit
    const existingGroups = await db.select({ value: count() }).from(group).where(eq(group.creatorId, session.user.id));
    const userGroupCount = existingGroups[0]?.value || 0;

    if (userGroupCount >= 5) {
      return res.status(400).json({ error: "Maximum limit of 5 groups reached" });
    }

    const [newGroup] = await db.insert(group).values({
      name,
      category,
      shortDescription,
      banner: banner || null,
      creatorId: session.user.id,
    }).returning();

    res.status(201).json(newGroup);
  } catch (error) {
    console.error("Error creating group:", error);
    res.status(500).json({ error: "Failed to create group" });
  }
};

export const getMyGroups = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const myGroups = await db
      .select({
        id: group.id,
        name: group.name,
        category: group.category,
        shortDescription: group.shortDescription,
        banner: group.banner,
        createdAt: group.createdAt,
        memberCount: count(groupMember.id),
      })
      .from(group)
      .leftJoin(groupMember, eq(groupMember.groupId, group.id))
      .where(eq(group.creatorId, session.user.id))
      .groupBy(group.id)
      .orderBy(desc(group.createdAt));

    res.json(myGroups);
  } catch (error) {
    console.error("Error fetching groups:", error);
    res.status(500).json({ error: "Failed to fetch groups" });
  }
};

export const getAllGroups = async (req: Request, res: Response) => {
  try {
    const allGroups = await db
      .select({
        id: group.id,
        name: group.name,
        category: group.category,
        shortDescription: group.shortDescription,
        banner: group.banner,
        createdAt: group.createdAt,
        memberCount: count(groupMember.id),
      })
      .from(group)
      .leftJoin(groupMember, eq(groupMember.groupId, group.id))
      .groupBy(group.id)
      .orderBy(desc(group.createdAt));

    res.json(allGroups);
  } catch (error) {
    console.error("Error fetching all groups:", error);
    res.status(500).json({ error: "Failed to fetch all groups" });
  }
};

export const getJoinedGroups = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    
    if (!session || !session.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const joinedGroupIds = await db
      .select({ groupId: groupMember.groupId })
      .from(groupMember)
      .where(eq(groupMember.userId, session.user.id));

    const ids = joinedGroupIds.map((g) => g.groupId);

    if (ids.length === 0) {
      return res.json([]);
    }

    const joinedGroups = await db
      .select({
        id: group.id,
        name: group.name,
        category: group.category,
        shortDescription: group.shortDescription,
        banner: group.banner,
        createdAt: group.createdAt,
        memberCount: count(groupMember.id),
      })
      .from(group)
      .leftJoin(groupMember, eq(groupMember.groupId, group.id))
      .where(inArray(group.id, ids))
      .groupBy(group.id)
      .orderBy(desc(group.createdAt));

    res.json(joinedGroups);
  } catch (error) {
    console.error("Error fetching joined groups:", error);
    res.status(500).json({ error: "Failed to fetch joined groups" });
  }
};

export const joinGroup = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session || !session.user) return res.status(401).json({ error: "Unauthorized" });

    const { id } = req.params;

    // Check if group exists
    const groupExists = await db.query.group.findFirst({ where: eq(group.id, id) });
    if (!groupExists) return res.status(404).json({ error: "Group not found" });

    // Check if already a member
    const existingMembership = await db.query.groupMember.findFirst({
      where: and(eq(groupMember.groupId, id), eq(groupMember.userId, session.user.id))
    });

    if (existingMembership) {
      // Leave group
      await db.delete(groupMember).where(eq(groupMember.id, existingMembership.id));
      return res.json({ joined: false });
    } else {
      // Join group
      await db.insert(groupMember).values({
        groupId: id,
        userId: session.user.id,
        role: 'member'
      });
      return res.json({ joined: true });
    }
  } catch (error) {
    console.error("Error joining group:", error);
    res.status(500).json({ error: "Failed to join group" });
  }
};

export const getGroupMembership = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session || !session.user) return res.status(401).json({ error: "Unauthorized" });

    const { id } = req.params;

    const membership = await db.query.groupMember.findFirst({
      where: and(eq(groupMember.groupId, id), eq(groupMember.userId, session.user.id))
    });

    res.json({ isMember: !!membership });
  } catch (error) {
    console.error("Error checking group membership:", error);
    res.status(500).json({ error: "Failed to check group membership" });
  }
};

export const getGroupMembers = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const members = await db
      .select({
        id: user.id,
        name: user.name,
        image: user.image,
        role: groupMember.role,
        createdAt: groupMember.createdAt
      })
      .from(groupMember)
      .innerJoin(user, eq(groupMember.userId, user.id))
      .where(eq(groupMember.groupId, id))
      .orderBy(desc(groupMember.createdAt));

    res.json(members);
  } catch (error) {
    console.error("Error fetching group members:", error);
    res.status(500).json({ error: "Failed to fetch group members" });
  }
};

export const getGroupPosts = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    const currentUserId = session?.user?.id || null;
    const { id } = req.params;

    const { post, user, postLike, savedPost } = require("../../db/schema");

    const posts = await db
      .select({
        id: post.id,
        content: post.content,
        image: post.image,
        images: post.images,
        backgroundColor: post.backgroundColor,
        youtubeLink: post.youtubeLink,
        likes: post.likes,
        comments: post.comments,
        shares: post.shares,
        createdAt: post.createdAt,
        author: {
          id: user.id,
          name: user.name,
          image: user.image,
          nickname: user.nickname
        },
        isLiked: currentUserId 
          ? sql<boolean>`exists(select 1 from "postLike" where "postLike"."postId" = ${post.id} and "postLike"."userId" = ${currentUserId})`
          : sql<boolean>`false`,
        isSaved: currentUserId
          ? sql<boolean>`exists(select 1 from "savedPost" where "savedPost"."postId" = ${post.id} and "savedPost"."userId" = ${currentUserId})`
          : sql<boolean>`false`
      })
      .from(post)
      .innerJoin(user, eq(post.authorId, user.id))
      .where(eq(post.groupId, id))
      .orderBy(desc(post.createdAt));

    res.json(posts);
  } catch (error) {
    console.error("Error fetching group posts:", error);
    res.status(500).json({ error: "Failed to fetch group posts" });
  }
};
