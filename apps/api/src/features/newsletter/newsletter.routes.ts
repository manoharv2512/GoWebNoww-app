import { Router } from "express";
import { SubscribeNewsletterSchema } from "@gowebnow/shared";
import { asyncHandler } from "../../lib/asyncHandler.js";
import { validateBody } from "../../middleware/validate.js";
import { requireAuth } from "../auth/auth.middleware.js";
import {
  deleteNewsletterSubscriber,
  listNewsletterSubscribers,
  subscribeNewsletter,
} from "./newsletter.service.js";

export const newsletterRouter = Router();

newsletterRouter.post(
  "/",
  validateBody(SubscribeNewsletterSchema),
  asyncHandler(async (req, res) => {
    const result = await subscribeNewsletter(req.body);
    res.status(result.alreadySubscribed ? 200 : 201).json(result);
  }),
);

newsletterRouter.get(
  "/",
  requireAuth,
  asyncHandler(async (_req, res) => {
    res.json(await listNewsletterSubscribers());
  }),
);

newsletterRouter.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    await deleteNewsletterSubscriber(req.params.id);
    res.status(204).send();
  }),
);
