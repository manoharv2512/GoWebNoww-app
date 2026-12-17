import { Router } from "express";
import {
  CreateDemoRequestSchema,
  UpdateDemoRequestSchema,
} from "@gowebnow/shared";
import { asyncHandler } from "../../lib/asyncHandler.js";
import { validateBody } from "../../middleware/validate.js";
import { requireAuth } from "../auth/auth.middleware.js";
import {
  createDemoRequest,
  deleteDemoRequest,
  listDemoRequests,
  updateDemoRequest,
} from "./demoRequest.service.js";

export const demoRequestRouter = Router();

demoRequestRouter.post(
  "/",
  validateBody(CreateDemoRequestSchema),
  asyncHandler(async (req, res) => {
    const created = await createDemoRequest(req.body);
    res.status(201).json(created);
  }),
);

demoRequestRouter.get(
  "/",
  requireAuth,
  asyncHandler(async (_req, res) => {
    res.json(await listDemoRequests());
  }),
);

demoRequestRouter.patch(
  "/:id",
  requireAuth,
  validateBody(UpdateDemoRequestSchema),
  asyncHandler(async (req, res) => {
    res.json(await updateDemoRequest(req.params.id, req.body));
  }),
);

demoRequestRouter.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    await deleteDemoRequest(req.params.id);
    res.status(204).send();
  }),
);
