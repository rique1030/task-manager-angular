import { Request, Response } from "express"
import { PrismaClient } from "../generated/prisma/index.js";
import bcrypt from "bcrypt"

const prisma = new PrismaClient();

export async function updateAccount(req: Request, res: Response) {
   const { username, oldPassword, password } = req.body;
   if (!oldPassword) return res.status(400).send("Please enter current password.");
   const userId = (req as any).userId;

   const user = await prisma.user.findUnique({ where: { id: userId } });
   if (!user) return res.status(404).send("User does not exist.");

   const valid = bcrypt.compareSync(oldPassword, (user as any).password);
   if (!valid) return res.status(401).send("Invalid password.");

   try {
      const newdata = {
         username: username || user.username,
         password: bcrypt.hashSync(password || user.password, 10)
      }
      const newuser = await prisma.user.update({
         where: { id: userId },
         data: newdata
      })
      res.status(200).json(newuser);
   } catch (error) {
      res.status(500).send("Failed to update user.");
   }
}






