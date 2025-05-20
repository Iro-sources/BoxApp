import { Request, Response } from 'express';
import * as userService from '../services/userService';
import { getAllUsers, getProfile } from '../controllers/userController';

jest.mock('../services/userService');

describe('User Controller', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let json: jest.Mock;
  let status: jest.Mock;
  let consoleErrorSpy: jest.SpyInstance;

  beforeAll(() => {
    // Silence console.error during tests
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterAll(() => {
    consoleErrorSpy.mockRestore();
  });

  beforeEach(() => {
    json = jest.fn();
    status = jest.fn().mockReturnValue({ json });
    req = {};
    res = { json, status };
  });

  describe('getAllUsers', () => {
    it('should return all users from service', async () => {
      const mockUsers = [{ id: 1, name: 'Alice' }];
      (userService.getAllUsers as jest.Mock).mockResolvedValue(mockUsers);

      await getAllUsers(req as Request, res as Response);

      expect(userService.getAllUsers).toHaveBeenCalled();
      expect(json).toHaveBeenCalledWith(mockUsers);
    });

    it('should handle service error', async () => {
      const error = new Error('Service failed');
      (userService.getAllUsers as jest.Mock).mockRejectedValue(error);

      await getAllUsers(req as Request, res as Response);

      expect(status).toHaveBeenCalledWith(500);
      expect(json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Error retrieving users',
        }),
      );
    });
  });

  describe('getProfile', () => {
    beforeEach(() => {
      req = { user: { userId: '123' } } as any;
    });

    it('should return user profile if found', async () => {
      const mockProfile = { id: '123', name: 'John' };
      (userService.getUserProfile as jest.Mock).mockResolvedValue(mockProfile);

      await getProfile(req as Request, res as Response);

      expect(userService.getUserProfile).toHaveBeenCalledWith('123');
      expect(json).toHaveBeenCalledWith(mockProfile);
    });

    it('should return 404 if profile not found', async () => {
      (userService.getUserProfile as jest.Mock).mockResolvedValue(null);

      await getProfile(req as Request, res as Response);

      expect(status).toHaveBeenCalledWith(404);
      expect(json).toHaveBeenCalledWith({ message: 'User not found' });
    });

    it('should handle service error', async () => {
      const error = new Error('Boom');
      (userService.getUserProfile as jest.Mock).mockRejectedValue(error);

      await getProfile(req as Request, res as Response);

      expect(status).toHaveBeenCalledWith(500);
      expect(json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Error retrieving profile',
        }),
      );
    });
  });
});
