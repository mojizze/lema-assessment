import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchUsers } from "../services/users";

const UsersTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  const { data, isLoading, error } = useQuery({
    queryKey: ["users", currentPage, pageSize],
    queryFn: () => fetchUsers(currentPage, pageSize),
  });

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    if (data && currentPage < data.totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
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
      <h1 className="text-3xl font-bold mb-6">Users</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b">
                Full Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b">
                Email
              </th>
              <th
                className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b"
                style={{ width: "392px" }}
              >
                Address
              </th>
            </tr>
          </thead>
          <tbody>
            {data?.users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900 border-b">
                  {user.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900 border-b">
                  {user.email}
                </td>
                <td
                  className="px-6 py-4 text-sm text-gray-900 border-b truncate"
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

      {/* Pagination Controls */}
      <div className="flex items-center justify-between mt-6">
        <div className="text-sm text-gray-700">
          Page {currentPage} of {data?.totalPages || 1} (Total:{" "}
          {data?.total || 0} users)
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={handleNextPage}
            disabled={!data || currentPage >= data.totalPages}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default UsersTable;
