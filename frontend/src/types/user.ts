export interface User {
  id: string;
  name: string;
  email: string;
  address: string;
}

export interface PaginatedUsersResponse {
  users: User[];
  total: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}
