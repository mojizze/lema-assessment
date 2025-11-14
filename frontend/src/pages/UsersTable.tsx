import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchUsers } from "../services/users";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

const UsersTable = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  const handleUserClick = (user: {
    id: string;
    name: string;
    email: string;
  }) => {
    navigate(`/users/${user.id}/posts`, { state: { user } });
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["users", currentPage, pageSize],
    queryFn: () => fetchUsers(currentPage, pageSize),
  });

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    if (data && currentPage < data.totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const renderPageNumbers = () => {
    if (!data) return null;

    const totalPages = data.totalPages;
    const pageNumbers: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      pageNumbers.push(1);

      const startPage = Math.max(2, currentPage - 1);
      const endPage = Math.min(totalPages - 1, currentPage + 1);

      if (startPage > 2) {
        pageNumbers.push("...");
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }

      if (endPage < totalPages - 1) {
        pageNumbers.push("...");
      }

      pageNumbers.push(totalPages);
    }

    return pageNumbers.map((page, index) => {
      if (page === "...") {
        return (
          <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-500">
            {page}
          </span>
        );
      }

      return (
        <button
          key={page}
          onClick={() => handlePageChange(page as number)}
          className={`min-w-10 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
            currentPage === page
              ? "bg-white border border-gray-300 text-gray-900"
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          {page}
        </button>
      );
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-600">
          Error loading users: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl font-bold mb-8">Users</h1>

      <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-6 py-4 text-left text-base font-normal text-gray-500">
                Full name
              </th>
              <th className="px-6 py-4 text-left text-base font-normal text-gray-500">
                Email address
              </th>
              <th
                className="px-6 py-4 text-left text-base font-normal text-gray-500"
                style={{ width: "392px" }}
              >
                Address
              </th>
            </tr>
          </thead>
          <tbody>
            {data?.users.map((user, index) => (
              <tr
                key={user.id}
                onClick={() =>
                  handleUserClick({
                    id: user.id,
                    name: user.name,
                    email: user.email,
                  })
                }
                className={`cursor-pointer hover:bg-gray-50 transition-colors ${
                  index !== data.users.length - 1
                    ? "border-b border-gray-200"
                    : ""
                }`}
              >
                <td className="px-6 py-4 text-base text-gray-900">
                  {user.name}
                </td>
                <td className="px-6 py-4 text-base text-gray-900">
                  {user.email}
                </td>
                <td
                  className="px-6 py-4 text-base text-gray-900 truncate"
                  style={{ maxWidth: "392px" }}
                  title={user.address}
                >
                  {user.address}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-end gap-2 mt-6">
        <button
          onClick={handlePreviousPage}
          disabled={currentPage === 1}
          className="px-3 py-2 text-lg font-medium text-gray-700 hover:bg-gray-100 rounded-md disabled:cursor-not-allowed flex items-center gap-1"
        >
          <LuChevronLeft size={20} />
          Previous
        </button>

        {renderPageNumbers()}

        <button
          onClick={handleNextPage}
          disabled={!data || currentPage >= data.totalPages}
          className="px-3 py-2 text-lg font-medium text-gray-700 hover:bg-gray-100 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
        >
          Next
          <LuChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default UsersTable;
