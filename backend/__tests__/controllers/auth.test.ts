import { mockFindUnique, mockCreate } from "../../__mocks__/prisma";
import { loginUser, createUser } from "../../controllers/authController";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

jest.mock("bcrypt");
jest.mock("jsonwebtoken");


describe("loginUser", () => {
   let req: any, res: any;

   beforeEach(() => {
      req = { body: {}, userId: "1" };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn(),
      }
   })

   it("returns 404 when no user", async () => {
      req.body = { username: "wrong" };
      mockFindUnique.mockResolvedValue(null);
      await loginUser(req, res);
      expect(res.status).toHaveBeenCalledWith(404)
   })

   it("returns 401 when wrong password", async () => {
      req.body = { username: "test", password: "wrong" };
      mockFindUnique.mockResolvedValue({ password: "test" });
      (bcrypt.compare as jest.Mock).mockReturnValue(false);
      await loginUser(req, res);
      expect(res.status).toHaveBeenCalledWith(401);
   })

   it("successful create user", async () => {
      req.body = { username: "test", password: "test" };
      mockFindUnique.mockResolvedValue({ id: "1", password: "hashtest" });
      (bcrypt.compare as jest.Mock).mockReturnValue(true);
      (jwt.sign as jest.Mock).mockReturnValue("token");
      await loginUser(req, res);
      expect(res.json).toHaveBeenCalledWith({ accessToken: "token", reloadToken: "token" })
   })
})


describe("createUser", () => {
   let req: any, res: any;

   beforeEach(() => {
      req = { body: {}, userId: "1" };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn()
      }
   });

   it("returns 400 if username or password missing", async () => {
      req.body = {};
      await createUser(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
   })

      it("returns 400 if user already exists", async () => {
         req.body = { username: "wrong", password: "test" };
         mockFindUnique.mockResolvedValue({ id: "1", password: "hashtest" });
         await createUser(req, res);
         expect(res.status).toHaveBeenCalledWith(400);
      })


      it("successfully creates user", async () => {
         req.body = { username: "wrong", password: "test" };
         mockFindUnique.mockResolvedValue(null);
         (bcrypt.hash as jest.Mock).mockReturnValue("hashpass");
         mockCreate.mockResolvedValue({ id: "1", username: "test", password: "hashpass" });
         await createUser(req, res);
         expect(res.status).toHaveBeenCalledWith(201);
         expect(res.json).toHaveBeenCalledWith({ id: "1", username: "test", password: "hashpass" })

      })
})

