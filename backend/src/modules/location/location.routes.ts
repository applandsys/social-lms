import { Router } from "express";
import { getDivisions, getDistricts, getUpazilas, getUnions } from "./location.controller";

const router = Router();

router.get("/divisions", getDivisions);
router.get("/districts/:divisionId", getDistricts);
router.get("/upazilas/:districtId", getUpazilas);
router.get("/unions/:upazilaId", getUnions);

export default router;
