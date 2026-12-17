import { Router } from "express";
import { asyncHandler } from "../../lib/asyncHandler.js";
import { getHomeData } from "./home.service.js";

export const homeRouter = Router();

homeRouter.get(
  "/",
  asyncHandler(async (_req, res) => {
    const data = await getHomeData();
    res.json(data);
  }),
);
