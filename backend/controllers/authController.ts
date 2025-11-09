import { Request, Response } from "express";
import { PrismaClient } from "../generated/prisma/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export async function loginUser(req: Request, res: Response) {
   const { username, password } = req.body;
   const user = await prisma.user.findUnique({ where: { username } });
   if (!user) return res.status(404).send("User does not exist");

   const valid = await bcrypt.compare(password, user.password);
   if (!valid) return res.status(401).send("Invalid password");
   try {
      const accessToken = jwt.sign(
         { userId: user.id },
         process.env.JWT_SECRET!,
         { expiresIn: "15m" },
      );
      const reloadToken = jwt.sign(
         { userId: user.id },
         process.env.JWT_SECRET!,
         { expiresIn: "1w" },
      );
      res.cookie("reloadToken", reloadToken, {
         httpOnly: true,
         secure: true,
         sameSite: "strict",
         path: "/refresh",
      })
         .status(200)
         .json({ accessToken });
   } catch (error) {
      return res.status(500).json({ message: "Internal server error" });
   }
}

export async function createUser(req: Request, res: Response) {
   const { username, password } = req.body;
   if (!username || !password) {
      return res
         .status(400)
         .json({ message: "Username and password are required" });
   }

   try {
      const existingUser: any = await prisma.user.findUnique({
         where: { username: username },
      });
      if (existingUser) {
         return res.status(400).json({ message: "User already exists" });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      await prisma.user.create({
         data: {
            username,
            password: hashedPassword,
         },
      });

      res.status(201);
   } catch (error) {
      console.error(error);
      return res
         .status(500)
         .json({ message: "Internal server error", error: error });
   }
}
