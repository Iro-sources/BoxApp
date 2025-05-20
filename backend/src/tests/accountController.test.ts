import { Request, Response } from "express";
import { accountController } from "../controllers/accountController";
import { accountService } from "../services/accountService";

// Mock the accountService module
jest.mock("../services/accountService");

describe("accountController.getWalletsByUser", () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  beforeEach(() => {
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });

    req = {
      user: { userId: 1 }
    } as any;

    res = {
      status: statusMock,
      json: jsonMock
    };
  });

  it("should return wallets with showCreateWalletModal: false when wallets exist", async () => {
    const mockWallets = [{ id: 1, name: "Main Wallet", amount: 100 }];
    (accountService.getWalletsByUser as jest.Mock).mockResolvedValue(mockWallets);

    await accountController.getWalletsByUser(req as Request, res as Response);

    expect(accountService.getWalletsByUser).toHaveBeenCalledWith(1);
    expect(statusMock).toHaveBeenCalledWith(200);
    expect(jsonMock).toHaveBeenCalledWith({
      wallets: mockWallets,
      showCreateWalletModal: false
    });
  });

  it("should return 500 on service error", async () => {
    // Reuse the already defined req and res to keep consistency
    jest.spyOn(console, "error").mockImplementation(() => {}); // suppress console output

    (accountService.getWalletsByUser as jest.Mock).mockRejectedValue(new Error("Service failed"));

    await accountController.getWalletsByUser(req as Request, res as Response);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "Internal server error" });

    (console.error as jest.Mock).mockRestore(); // restore console output
  });
});
