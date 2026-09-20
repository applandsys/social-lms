import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
} from "drizzle-orm/pg-core";

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("emailVerified").notNull(),
  points: integer("points").notNull().default(0),
  image: text("image"),
  nickname: text("nickname"),
  bio: text("bio"),
  work: text("work"),
  education: text("education"),
  currentCity: text("currentCity"),
  hometown: text("hometown"),
  relationshipStatus: text("relationshipStatus"),
  website: text("website"),
  hobbies: text("hobbies"),
  interests: text("interests"),
  travel: text("travel"),
  phone: text("phone"),
  gender: text("gender"),
  birthday: text("birthday"),
  role: text("role").notNull().default("student"),
  teacherSubjects: text("teacherSubjects"),
  teacherClasses: text("teacherClasses"),
  teacherExperience: text("teacherExperience"),
  teacherRank: integer("teacherRank"),
  isVerifiedTeacher: boolean("isVerifiedTeacher").default(false),
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expiresAt").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  userId: text("userId")
    .notNull()
    .references(() => user.id),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId")
    .notNull()
    .references(() => user.id),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("createdAt").notNull(),
  updatedAt: timestamp("updatedAt").notNull(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt"),
  updatedAt: timestamp("updatedAt"),
});

export const follow = pgTable("follow", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  followerId: text("followerId")
    .notNull()
    .references(() => user.id), // The person who is following
  followingId: text("followingId")
    .notNull()
    .references(() => user.id), // The person being followed
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const notification = pgTable("notification", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("userId")
    .notNull()
    .references(() => user.id), // Notification receiver
  sourceUserId: text("sourceUserId")
    .notNull()
    .references(() => user.id), // User who caused the notification
  type: text("type").notNull(), // 'friend_request', 'friend_accept'
  isRead: boolean("isRead").notNull().default(false),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const group = pgTable("group", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  category: text("category").notNull(),
  shortDescription: text("shortDescription").notNull(),
  banner: text("banner"),
  creatorId: text("creatorId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const groupMember = pgTable("groupMember", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  groupId: text("groupId")
    .notNull()
    .references(() => group.id, { onDelete: "cascade" }),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  role: text("role").notNull().default("member"), // 'member', 'admin'
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const page = pgTable("page", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  category: text("category").notNull(),
  shortDescription: text("shortDescription").notNull(),
  banner: text("banner"),
  creatorId: text("creatorId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const pageLike = pgTable("pageLike", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  pageId: text("pageId")
    .notNull()
    .references(() => page.id, { onDelete: "cascade" }),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const post = pgTable("post", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  authorId: text("authorId")
    .notNull()
    .references(() => user.id),
  groupId: text("groupId").references(() => group.id, { onDelete: "cascade" }),
  pageId: text("pageId").references(() => page.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  image: text("image"),
  images: text("images").array(),
  backgroundColor: text("backgroundColor"),
  youtubeLink: text("youtubeLink"),
  likes: integer("likes").notNull().default(0),
  comments: integer("comments").notNull().default(0),
  shares: integer("shares").notNull().default(0),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const postLike = pgTable("postLike", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  postId: text("postId")
    .notNull()
    .references(() => post.id, { onDelete: "cascade" }),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const comment = pgTable("comment", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  postId: text("postId")
    .notNull()
    .references(() => post.id, { onDelete: "cascade" }),
  authorId: text("authorId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const savedPost = pgTable("savedPost", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  postId: text("postId")
    .notNull()
    .references(() => post.id, { onDelete: "cascade" }),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const studyAbroadOffer = pgTable("studyAbroadOffer", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  countryCode: text("countryCode").notNull(),
  consultancy: text("consultancy").notNull(),
  discount: text("discount"),
  featured: boolean("featured").notNull().default(false),
  title: text("title").notNull(),
  description: text("description").notNull(),
  audience: text("audience").notNull(),
  originalPrice: text("originalPrice"),
  price: text("price").notNull(),
  date: text("date").notNull(),
  hotDeal: boolean("hotDeal").notNull().default(false),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const transaction = pgTable("transaction", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  paymentID: text("paymentID"),
  amount: integer("amount").notNull(),
  status: text("status").notNull().default("pending"), // pending, completed, failed
  method: text("method").notNull().default("bkash"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const pageCategory = pgTable("pageCategory", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  description: text("description"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const groupCategory = pgTable("groupCategory", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  description: text("description"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const marketplaceCategory = pgTable("marketplaceCategory", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  description: text("description"),
  icon: text("icon"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

// Bangladesh Geocode Tables

export const division = pgTable("division", {
  id: integer("id").primaryKey(),
  name: text("name").notNull(),
  bn_name: text("bn_name").notNull(),
  url: text("url").notNull(),
});

export const district = pgTable("district", {
  id: integer("id").primaryKey(),
  divisionId: integer("divisionId").notNull().references(() => division.id),
  name: text("name").notNull(),
  bn_name: text("bn_name").notNull(),
  lat: text("lat"),
  lon: text("lon"),
  url: text("url").notNull(),
});

export const upazila = pgTable("upazila", {
  id: integer("id").primaryKey(),
  districtId: integer("districtId").notNull().references(() => district.id),
  name: text("name").notNull(),
  bn_name: text("bn_name").notNull(),
  url: text("url").notNull(),
});

export const union = pgTable("union", {
  id: integer("id").primaryKey(),
  upazilaId: integer("upazilaId").notNull().references(() => upazila.id),
  name: text("name").notNull(),
  bn_name: text("bn_name").notNull(),
  url: text("url").notNull(),
});

export const marketplacePost = pgTable("marketplacePost", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  authorId: text("authorId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  categoryId: text("categoryId")
    .references(() => marketplaceCategory.id, { onDelete: "cascade" }),
  division: text("division").notNull(),
  district: text("district").notNull(),
  upazila: text("upazila").notNull(),
  thana: text("thana").notNull(),
  area: text("area"),
  images: text("images").array(),
  title: text("title").notNull(),
  details: text("details").notNull(),
  videoUrl: text("videoUrl"),
  condition: text("condition"),
  quality: text("quality"),
  price: integer("price").notNull(),
  offerPrice: integer("offerPrice"),
  offerReason: text("offerReason"),
  isNegotiable: boolean("isNegotiable").notNull().default(false),
  sellerMode: text("sellerMode").notNull().default("once"),
  pageId: text("pageId").references(() => page.id, { onDelete: "cascade" }),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});
