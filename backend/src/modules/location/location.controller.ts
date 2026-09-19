import { Request, Response } from "express";
import { db } from "../../db";
import { division, district, upazila, union } from "../../db/schema";
import { eq, asc } from "drizzle-orm";

export const getDivisions = async (req: Request, res: Response) => {
  try {
    const data = await db.select().from(division).orderBy(asc(division.name));
    res.json(data);
  } catch (error) {
    console.error("Error fetching divisions:", error);
    res.status(500).json({ error: "Failed to fetch divisions" });
  }
};

export const getDistricts = async (req: Request, res: Response) => {
  try {
    const { divisionId } = req.params;
    const data = await db
      .select()
      .from(district)
      .where(eq(district.divisionId, parseInt(divisionId)))
      .orderBy(asc(district.name));
    res.json(data);
  } catch (error) {
    console.error("Error fetching districts:", error);
    res.status(500).json({ error: "Failed to fetch districts" });
  }
};

export const getUpazilas = async (req: Request, res: Response) => {
  try {
    const { districtId } = req.params;
    const data = await db
      .select()
      .from(upazila)
      .where(eq(upazila.districtId, parseInt(districtId)))
      .orderBy(asc(upazila.name));
    res.json(data);
  } catch (error) {
    console.error("Error fetching upazilas:", error);
    res.status(500).json({ error: "Failed to fetch upazilas" });
  }
};

export const getUnions = async (req: Request, res: Response) => {
  try {
    const { upazilaId } = req.params;
    const data = await db
      .select()
      .from(union)
      .where(eq(union.upazilaId, parseInt(upazilaId)))
      .orderBy(asc(union.name));
    res.json(data);
  } catch (error) {
    console.error("Error fetching unions:", error);
    res.status(500).json({ error: "Failed to fetch unions" });
  }
};
