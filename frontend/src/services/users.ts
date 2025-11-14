import type { PaginatedUsersResponse } from "../types/user";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

export const fetchUsers = async (
  pageNumber: number,
  pageSize: number
): Promise<PaginatedUsersResponse> => {
  const response = await fetch(
    `${API_BASE_URL}/users?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
};
