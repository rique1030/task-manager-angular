import { Request, Response } from "express";
import { PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

export async function getTasks(req: Request, res: Response) {
   const userId = (req as any).userId;
   try {
      const tasks = await prisma.task.findMany({
         where: { userId },
      });
      if (!tasks) return res.status(404).send("User does not have tasks");

      res.status(200).json(tasks);
   } catch (error) {
      res.status(500).send("Internal Service Error");
   }
}

export async function getTaskByID(req: Request, res: Response) {
   const id = req.params.id;
   try {
      const task = await prisma.task.findUnique({
         where: { id },
      });
      if (!task) return res.status(404).send("Task does not exist");
      res.status(200).json(task);
   } catch (error) {
      res.status(500).send("Internal Service Error " + error);
   }
}

export async function createTask(req: Request, res: Response) {
   const userId = (req as any).userId;
   const { title = "", description = "" } = req.body;
   if (!title) return res.status(400).send("Missing task title.");
   try {
      const task = await prisma.task.create({
         data: {
            userId,
            title,
            description,
         },
      });
      res.status(201).json(task);
   } catch (error) {
      res.status(500).send("Failed to crate task.");
   }
}

export async function updateTask(req: Request, res: Response) {
   const { id, title, description } = req.body;
   if (!id) return res.status(400).send("Missing task ID.");
   try {
      const task = await prisma.task.update({
         where: { id },
         data: { title, description },
      });
      res.status(200).json(task);
   } catch (error) {
      res.status(404).send("Task does not exist.");
   }
}

export async function finishTask(req: Request, res: Response) {
   const { id } = req.body;
   if (!id) return res.status(400).send("Missing task ID.");
   try {
      const task = await prisma.task.update({
         where: { id },
         data: { completedAt: new Date() },
      });
      res.status(200).json(task);
   } catch (error) {
      res.status(404).send("Task does not exist.");
   }
}

export async function removeTask(req: Request, res: Response) {
   const { id } = req.body;
   if (!id) return res.status(400).send("Missing task ID.");
   try {
      const task = await prisma.task.delete({
         where: { id },
      });
      res.status(200);
   } catch (error) {
      res.status(404).send("Task does not exist.");
   }
}
