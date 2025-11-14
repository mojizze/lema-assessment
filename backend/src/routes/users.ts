import { Router, Request, Response } from "express";

import { getUsers, getUsersCount } from "../db/users/users";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const pageNumber = Number(req.query.pageNumber) || 1;
    const pageSize = Number(req.query.pageSize) || 4;

    // Validate pagination parameters
    if (isNaN(pageNumber) || isNaN(pageSize)) {
      res
        .status(400)
        .send({ error: "Page number and page size must be valid numbers" });
      return;
    }

    if (pageNumber < 1) {
      res.status(400).send({ error: "Page number must be at least 1" });
      return;
    }

    if (pageSize < 1 || pageSize > 100) {
      res.status(400).send({ error: "Page size must be between 1 and 100" });
      return;
    }

    // Fetch users and total count
    const [users, total] = await Promise.all([
      getUsers(pageNumber - 1, pageSize), // Convert to 0-based index for database
      getUsersCount(),
    ]);

    // Ensure addresses are properly formatted (handle null values)
    const formattedUsers = users.map((user) => ({
      ...user,
      address: user.address || "N/A",
    }));

    // Calculate total pages
    const totalPages = Math.ceil(total / pageSize);

    // Return paginated response
    res.send({
      users: formattedUsers,
      total,
      pageNumber,
      pageSize,
      totalPages,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).send({ error: "Failed to fetch users" });
  }
});

router.get("/count", async (req: Request, res: Response) => {
  try {
    const count = await getUsersCount();
    res.send({ count });
  } catch (error) {
    console.error("Error fetching user count:", error);
    res.status(500).send({ error: "Failed to fetch user count" });
  }
});

export default router;
