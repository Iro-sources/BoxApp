import { Request, Response } from "express";
import { transactionController } from "../controllers/transactionController";
import { transactionService } from "../services/transactionService";

jest.mock("../services/transactionService");

const mockResponse = () => {
  const res: Partial<Response> = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res as Response;
};

describe("Transaction Controller", () => {
  let consoleErrorSpy: jest.SpyInstance;

  beforeAll(() => {
    // Silence console.error during tests
    consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterAll(() => {
    // Restore console.error after tests
    consoleErrorSpy.mockRestore();
  });

  describe("getAllTransactions", () => {
    it("should return all transactions from service", async () => {
      const req = {} as Request;
      const res = mockResponse();

      const mockTransactions = [{ id: 1, amount: 100 }, { id: 2, amount: 200 }];
      (transactionService.getAllTransactions as jest.Mock).mockResolvedValue(mockTransactions);

      await transactionController.getAllTransactions(req, res);

      expect(transactionService.getAllTransactions).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith(mockTransactions);
    });

    it("should handle service error", async () => {
      const req = {} as Request;
      const res = mockResponse();

      (transactionService.getAllTransactions as jest.Mock).mockRejectedValue(new Error("Service failed"));

      await transactionController.getAllTransactions(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        message: "Error retrieving transactions",
        error: expect.any(Error),
      });
    });
  });
});
