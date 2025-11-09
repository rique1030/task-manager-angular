import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

export function accessTokenMiddleware(req: Request, res: Response, next: NextFunction) {
   const authHeader = req.headers.authorization;
   if (!authHeader) return res.status(401).send("Missing Token");
   const token = authHeader.split(" ")[1];
   try {
      const payload = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number };
      (req as any).userId = payload.userId;
      next()
   } catch (error) {
      res.status(401).send("Invalid token");
   }
}

export function refreshTokenMiddleware(req: Request, res: Response) {
   const authHeader = req.headers.authorization;
   if (!authHeader) return res.status(401).send("Missing Token");
   const token = authHeader.split(" ")[1];
   try {
      const payload = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number };
      const accessToken = jwt.sign(
         { userId: payload.userId },
         process.env.JWT_SECRET!,
         { expiresIn: "15m" }
      )
      res.status(200).json({ accessToken });
   } catch (error) {
      res.status(401).send("Invalid token");
   }
}
