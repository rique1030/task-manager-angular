import {
   mockFindMany,
   mockFindUnique,
   mockCreate,
   mockUpdate,
   mockDelete,
} from "../../__mocks__/prisma";
import {
   getTasks,
   getTaskByID,
   createTask,
   updateTask,
   finishTask,
   removeTask,
} from "../../controllers/taskController";

describe("getTasks", () => {
   let req: any, res: any;

   beforeEach(() => {
      req = { userId: "1" };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn(),
      };
   });
   it("returns 404 when no user", async () => {
      mockFindMany.mockResolvedValue(null);
      await getTasks(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
   });

   it("successfully returns tasks", async () => {
      mockFindMany.mockResolvedValue([
         { id: "1", userId: "1", title: "test", description: "test" },
      ]);
      await getTasks(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith([
         { id: "1", userId: "1", title: "test", description: "test" },
      ]);
   });
});

describe("getTaskByID", () => {
   let req: any, res: any;

   beforeEach(() => {
      req = {
         params: { id: 1 },
         userId: "1",
      };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn(),
      };
   });

   it("returns 404 when task doesn't exist", async () => {
      mockFindUnique.mockResolvedValue(null);
      await getTaskByID(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
   });

   it("successfully get task by ID", async () => {
      mockFindUnique.mockResolvedValue({
         id: "1",
         title: "tasktitle",
         description: "description",
      });
      await getTaskByID(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
         id: "1",
         title: "tasktitle",
         description: "description",
      });
   });
});

describe("createTask", () => {
   let req: any, res: any;

   beforeEach(() => {
      req = { userId: "1" };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn(),
      };
   });

   it("returns 400 if no task title", async () => {
      req.body = {};
      await createTask(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
   });

   it("sucessfully created a task", async () => {
      req.body = { title: "title", description: "description" };
      mockCreate.mockResolvedValue({
         id: "1",
         userId: "user",
         title: "title",
         description: "description",
      });
      await createTask(req, res);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
         id: "1",
         userId: "user",
         title: "title",
         description: "description",
      });
   });
});

describe("updateTask", () => {
   let req: any, res: any;

   beforeEach(() => {
      req = { userId: "1" };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn(),
      };
   });

   it("returns 400 when missing task ID", async () => {
      req.body = {};
      await updateTask(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
   });

   it("returns 404 when wrong id", async () => {
      req.body = { id: "1", title: "newTitle" };
      mockUpdate.mockRejectedValue(new Error("Task does not exist."));
      await updateTask(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
   });

   it("successfully updated task", async () => {
      req.body = { id: "1", title: "newTitle" };
      mockUpdate.mockResolvedValue({
         id: "1",
         title: "newTitle",
         description: "",
      });
      await updateTask(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
         id: "1",
         title: "newTitle",
         description: "",
      });
   });
});

describe("updateTask", () => {
   let req: any, res: any;

   beforeEach(() => {
      req = { userId: "1" };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn(),
      };
   });

   it("returns 400 when missing task ID", async () => {
      req.body = {};
      await updateTask(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
   });

   it("returns 404 when wrong id", async () => {
      req.body = { id: "1", title: "newTitle" };
      mockUpdate.mockRejectedValue(new Error("Task does not exist."));
      await updateTask(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
   });

   it("successfully updated task", async () => {
      req.body = { id: "1", title: "newTitle" };
      mockUpdate.mockResolvedValue({
         id: "1",
         title: "newTitle",
         description: "",
      });
      await updateTask(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
         id: "1",
         title: "newTitle",
         description: "",
      });
   });
});

describe("finishTask", () => {
   let req: any, res: any;

   beforeEach(() => {
      req = { userId: "1" };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn(),
      };
   });

   it("returns 400 when missing task ID", async () => {
      req.body = {};
      await finishTask(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
   });

   it("returns 404 when wrong id", async () => {
      req.body = { id: "1" };
      mockUpdate.mockRejectedValue(new Error("Task does not exist."));
      await finishTask(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
   });

   it("successfully finished task", async () => {
      req.body = { id: "1" };
      mockUpdate.mockResolvedValue({
         id: "1",
         title: "newTitle",
         description: "",
      });
      await finishTask(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
         id: "1",
         title: "newTitle",
         description: "",
      });
   });
});

describe("removeTask", () => {
   let req: any, res: any;

   beforeEach(() => {
      req = { userId: "1" };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn(),
      };
   });

   it("returns 400 when missing task ID", async () => {
      req.body = {};
      await removeTask(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
   });

   it("returns 404 when wrong id", async () => {
      req.body = { id: "1" };
      mockDelete.mockRejectedValue(new Error("Task does not exist."));
      await removeTask(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
   });

   it("successfully finished task", async () => {
      req.body = { id: "1" };
      mockDelete.mockResolvedValue({
         id: "1",
         title: "deleted",
         description: "",
      });
      await removeTask(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
   });
});
