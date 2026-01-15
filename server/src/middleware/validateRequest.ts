import { Request, Response, NextFunction } from "express";
import { ZodTypeAny } from "zod";

type RequestPart = "body" | "query" | "params";

export const validateRequest = (schema: ZodTypeAny, part: RequestPart = "body") => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[part]);
    if (!result.success) {
      return res.status(400).json({
        message: "Validation error",
        errors: result.error.flatten(),
      });
    }

    // Replace the incoming request part with the parsed data for type safety downstream.
    (req as any)[part] = result.data;
    next();
  };
};
