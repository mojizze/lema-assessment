import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchUsers } from "../services/users";

export const useUsers = (pageSize: number = 4) => {
  const [currentPage, setCurrentPage] = useState(1);

  const usersQuery = useQuery({
    queryKey: ["users", currentPage, pageSize],
    queryFn: () => fetchUsers(currentPage, pageSize),
  });

  return {
    users: usersQuery.data?.users,
    total: usersQuery.data?.total,
    totalPages: usersQuery.data?.totalPages || 1,
    currentPage,
    pageSize,
    isLoading: usersQuery.isLoading,
    error: usersQuery.error,
    setPage: setCurrentPage,
  };
};
