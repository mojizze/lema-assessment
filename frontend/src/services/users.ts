import type { PaginatedUsersResponse } from "../types/user";
import { API_BASE_URL } from "../config/api";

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
