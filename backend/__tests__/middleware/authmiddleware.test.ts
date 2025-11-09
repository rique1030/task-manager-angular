import {
   accessTokenMiddleware,
   refreshTokenMiddleware,
} from "../../middleware/authMiddleware";
import jwt from "jsonwebtoken";

jest.mock("jsonwebtoken");

describe("accessTokenMiddleware", () => {
   let req: any, res: any, next: any;

   beforeEach(() => {
      req = {
         headers: {
            authorization: "",
         },
      };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
      };
      next = jest.fn();
   });

   it("returns 401 when missing token", () => {
      accessTokenMiddleware(req, res, next);
      expect(res.status).toHaveBeenCalledWith(401);
   });

   it("returns 401 when expired/invalid token", () => {
      req.headers.authorization = "Bearer <token>";
      (jwt.verify as jest.Mock).mockImplementation(() => {
         throw new Error("Invalid token");
      });
      accessTokenMiddleware(req, res, next);
      expect(res.status).toHaveBeenCalledWith(401);
   });

   it("successfully authenticated token", () => {
      req.headers.authorization = "Bearer <token>";
      (jwt.verify as jest.Mock).mockReturnValue({ userId: "1" });
      accessTokenMiddleware(req, res, next);
      expect(next).toHaveBeenCalled();
   });
});

describe("refreshTokenMiddleware", () => {
   let req: any, res: any, next: any;

   beforeEach(() => {
      req = {
         headers: {
            authorization: "",
         },
      };
      res = {
         status: jest.fn().mockReturnThis(),
         send: jest.fn(),
         json: jest.fn(),
      };
   });

   it("returns 401 when missing token", () => {
      refreshTokenMiddleware(req, res);
      expect(res.status).toHaveBeenCalledWith(401);
   });

   it("returns 401 when expired/invalid token", () => {
      req.headers.authorization = "Bearer <token>";
      (jwt.verify as jest.Mock).mockImplementation(() => {
         throw new Error("Invalid token");
      });
      refreshTokenMiddleware(req, res);
      expect(res.status).toHaveBeenCalledWith(401);
   });

   it("successfully authenticated token", () => {
      req.headers.authorization = "Bearer <token>";
      (jwt.verify as jest.Mock).mockReturnValue({ userId: "1" });
      (jwt.sign as jest.Mock).mockReturnValue("<token>");
      refreshTokenMiddleware(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ accessToken: "<token>" });
   });
});
