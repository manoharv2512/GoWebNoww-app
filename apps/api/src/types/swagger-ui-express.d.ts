declare module "swagger-ui-express" {
  import type { RequestHandler } from "express";

  export interface SwaggerUiOptions {
    explorer?: boolean;
    swaggerOptions?: Record<string, unknown>;
    customCss?: string;
    customSiteTitle?: string;
  }

  export const serve: RequestHandler[];
  export function setup(
    swaggerDoc?: Record<string, unknown>,
    opts?: SwaggerUiOptions,
  ): RequestHandler;
}
