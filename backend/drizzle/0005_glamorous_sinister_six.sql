CREATE TABLE "marketplacePost" (
	"id" text PRIMARY KEY NOT NULL,
	"authorId" text NOT NULL,
	"categoryId" text,
	"division" text NOT NULL,
	"district" text NOT NULL,
	"upazila" text NOT NULL,
	"thana" text NOT NULL,
	"area" text,
	"images" text[],
	"title" text NOT NULL,
	"details" text NOT NULL,
	"videoUrl" text,
	"condition" text,
	"quality" text,
	"price" integer NOT NULL,
	"offerPrice" integer,
	"offerReason" text,
	"isNegotiable" boolean DEFAULT false NOT NULL,
	"sellerMode" text DEFAULT 'once' NOT NULL,
	"pageId" text,
	"status" text DEFAULT 'active' NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "marketplacePost" ADD CONSTRAINT "marketplacePost_authorId_user_id_fk" FOREIGN KEY ("authorId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "marketplacePost" ADD CONSTRAINT "marketplacePost_categoryId_marketplaceCategory_id_fk" FOREIGN KEY ("categoryId") REFERENCES "public"."marketplaceCategory"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "marketplacePost" ADD CONSTRAINT "marketplacePost_pageId_page_id_fk" FOREIGN KEY ("pageId") REFERENCES "public"."page"("id") ON DELETE cascade ON UPDATE no action;