import { Request, Response } from "express";
import { getUsers, getUsersCount } from "../db/users/users";
import { AppError } from "../middleware/errorHandler";

export const getAllUsers = async (req: Request, res: Response) => {
  const pageNumber = Number(req.query.pageNumber) || 1;
  const pageSize = Number(req.query.pageSize) || 4;

  if (isNaN(pageNumber) || isNaN(pageSize)) {
    throw new AppError(400, "Page number and page size must be valid numbers");
  }

  if (pageNumber < 1) {
    throw new AppError(400, "Page number must be at least 1");
  }

  if (pageSize < 1 || pageSize > 100) {
    throw new AppError(400, "Page size must be between 1 and 100");
  }

  const [users, total] = await Promise.all([
    getUsers(pageNumber - 1, pageSize),
    getUsersCount(),
  ]);

  const formattedUsers = users.map((user) => ({
    ...user,
    address: user.address || "N/A",
  }));

  const totalPages = Math.ceil(total / pageSize);

  res.json({
    users: formattedUsers,
    total,
    pageNumber,
    pageSize,
    totalPages,
  });
};

export const getUserCount = async (req: Request, res: Response) => {
  const count = await getUsersCount();
  res.json({ count });
};
