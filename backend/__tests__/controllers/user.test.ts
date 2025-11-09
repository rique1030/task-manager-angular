import { mockUpdate, mockFindUnique } from "../../__mocks__/prisma";
import { updateAccount } from "../../controllers/userController";
import bcrypt from "bcrypt"

jest.mock("bcrypt");

describe("updateAccount", () => {
   let req: any, res: any;

   beforeEach(() => {
      req = { body: {}, userId: "1" };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn()
      };
   });

   it("returns 400 if oldPassword is missing", async () => {
      req.body = { username: "test" };
      await updateAccount(req, res);
      expect(res.status).toHaveBeenCalledWith(400)
   })

   it("returns 404 if user not found", async () => {
      req.body = { oldPassword: "old" };
      mockFindUnique.mockResolvedValue(null);
      await updateAccount(req, res);
      expect(res.status).toHaveBeenCalledWith(404)
   });

   it("returns 401 if old password invalid", async () => {
      req.body = { oldPassword: "oldpass", password: "newpass", username: "newuser" };
      mockFindUnique.mockResolvedValue({ password: "test" });
      (bcrypt.compareSync as jest.Mock).mockReturnValue(false)
      await updateAccount(req, res);
      expect(res.status).toHaveBeenCalledWith(401)
   })

   it("updates user successfully", async () => {
      req.body = { oldPassword: "oldpass", password: "newpass", username: "newuser" };
      mockFindUnique.mockResolvedValue({ password: "newhash" });
      (bcrypt.compareSync as jest.Mock).mockReturnValue(true)
      mockUpdate.mockResolvedValue({ id: "1", username: "newuser", password: "newhass" });
      await updateAccount(req, res);
      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith({ id: "1", username: "newuser", password: "newhass" })
   })
})



