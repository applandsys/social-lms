CREATE TABLE "district" (
	"id" integer PRIMARY KEY NOT NULL,
	"divisionId" integer NOT NULL,
	"name" text NOT NULL,
	"bn_name" text NOT NULL,
	"lat" text,
	"lon" text,
	"url" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "division" (
	"id" integer PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"bn_name" text NOT NULL,
	"url" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "union" (
	"id" integer PRIMARY KEY NOT NULL,
	"upazilaId" integer NOT NULL,
	"name" text NOT NULL,
	"bn_name" text NOT NULL,
	"url" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "upazila" (
	"id" integer PRIMARY KEY NOT NULL,
	"districtId" integer NOT NULL,
	"name" text NOT NULL,
	"bn_name" text NOT NULL,
	"url" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "district" ADD CONSTRAINT "district_divisionId_division_id_fk" FOREIGN KEY ("divisionId") REFERENCES "public"."division"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "union" ADD CONSTRAINT "union_upazilaId_upazila_id_fk" FOREIGN KEY ("upazilaId") REFERENCES "public"."upazila"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "upazila" ADD CONSTRAINT "upazila_districtId_district_id_fk" FOREIGN KEY ("districtId") REFERENCES "public"."district"("id") ON DELETE no action ON UPDATE no action;