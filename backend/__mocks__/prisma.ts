import { PrismaClient } from "../generated/prisma/index.js";

export const mockFindUnique = jest.fn();
export const mockFindMany = jest.fn();
export const mockUpdate = jest.fn();
export const mockCreate = jest.fn();
export const mockDelete = jest.fn();

export const prismaMock: Partial<PrismaClient> = {
   user: {
      findUnique: mockFindUnique,
      update: mockUpdate,
      create: mockCreate,
   } as any,
   task: {
      findMany: mockFindMany,
      findUnique: mockFindUnique,
      create: mockCreate,
      update: mockUpdate,
      delete: mockDelete,
   } as any,
};

jest.mock("../generated/prisma/index.js", () => {
   return {
      PrismaClient: jest.fn(() => prismaMock),
   };
});
