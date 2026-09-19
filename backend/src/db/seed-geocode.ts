import { db } from "../db";
import { division, district, upazila, union } from "./schema";
import fs from "fs";
import path from "path";

async function main() {
  console.log("Starting geocode seed...");

  const repoPath = path.join(__dirname, "../../../bangladesh-geocode");

  // Read files
  const divisionsFile = fs.readFileSync(path.join(repoPath, "divisions/divisions.json"), "utf8");
  const districtsFile = fs.readFileSync(path.join(repoPath, "districts/districts.json"), "utf8");
  const upazilasFile = fs.readFileSync(path.join(repoPath, "upazilas/upazilas.json"), "utf8");
  const unionsFile = fs.readFileSync(path.join(repoPath, "unions/unions.json"), "utf8");

  // Parse JSON
  const divisionsJson = JSON.parse(divisionsFile);
  const districtsJson = JSON.parse(districtsFile);
  const upazilasJson = JSON.parse(upazilasFile);
  const unionsJson = JSON.parse(unionsFile);

  // Extract data arrays from phpMyAdmin export structure
  const divisionsData = divisionsJson.find((item: any) => item.type === "table" && item.name === "divisions").data;
  const districtsData = districtsJson.find((item: any) => item.type === "table" && item.name === "districts").data;
  const upazilasData = upazilasJson.find((item: any) => item.type === "table" && item.name === "upazilas").data;
  const unionsData = unionsJson.find((item: any) => item.type === "table" && item.name === "unions").data;

  console.log(`Found ${divisionsData.length} divisions.`);
  console.log(`Found ${districtsData.length} districts.`);
  console.log(`Found ${upazilasData.length} upazilas.`);
  console.log(`Found ${unionsData.length} unions.`);

  // 1. Seed Divisions
  if (divisionsData.length > 0) {
    const records = divisionsData.map((d: any) => ({
      id: parseInt(d.id),
      name: d.name,
      bn_name: d.bn_name,
      url: d.url,
    }));
    await db.insert(division).values(records).onConflictDoNothing();
    console.log("Seeded divisions.");
  }

  // 2. Seed Districts
  if (districtsData.length > 0) {
    const records = districtsData.map((d: any) => ({
      id: parseInt(d.id),
      divisionId: parseInt(d.division_id),
      name: d.name,
      bn_name: d.bn_name,
      lat: d.lat,
      lon: d.lon,
      url: d.url,
    }));
    await db.insert(district).values(records).onConflictDoNothing();
    console.log("Seeded districts.");
  }

  // 3. Seed Upazilas
  if (upazilasData.length > 0) {
    const records = upazilasData.map((d: any) => ({
      id: parseInt(d.id),
      districtId: parseInt(d.district_id),
      name: d.name,
      bn_name: d.bn_name,
      url: d.url,
    }));
    // Batch insert for performance if needed, but ~500 rows should be fine in one query
    await db.insert(upazila).values(records).onConflictDoNothing();
    console.log("Seeded upazilas.");
  }

  // 4. Seed Unions (around 4500 rows, batching to be safe)
  if (unionsData.length > 0) {
    const records = unionsData.map((d: any) => ({
      id: parseInt(d.id),
      upazilaId: parseInt(d.upazilla_id),
      name: d.name,
      bn_name: d.bn_name,
      url: d.url,
    }));
    
    const BATCH_SIZE = 1000;
    for (let i = 0; i < records.length; i += BATCH_SIZE) {
      const batch = records.slice(i, i + BATCH_SIZE);
      await db.insert(union).values(batch).onConflictDoNothing();
      console.log(`Seeded unions batch ${i / BATCH_SIZE + 1}...`);
    }
    console.log("Seeded all unions.");
  }

  console.log("Geocode seeding complete!");
}

main().catch(console.error).finally(() => process.exit(0));
