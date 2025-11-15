import { useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import { usePagination } from "../hooks/usePagination";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import Pagination from "../components/Pagination";

const UsersTable = () => {
  const navigate = useNavigate();
  const { users, totalPages, isLoading, error } = useUsers(4);

  const pagination = usePagination({ totalPages });

  const handleUserClick = (user: {
    id: string;
    name: string;
    email: string;
  }) => {
    navigate(`/users/${user.id}/posts`, { state: { user } });
  };

  if (error) {
    return <ErrorMessage message={`Error loading users: ${error.message}`} />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl font-bold mb-8">Users</h1>

      <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
        {isLoading ? (
          <div className="flex items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : (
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
              {users?.map((user, index) => (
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
                    index !== users.length - 1 ? "border-b border-gray-200" : ""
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
        )}
      </div>

      <Pagination
        currentPage={pagination.currentPage}
        pageNumbers={pagination.pageNumbers}
        onPageChange={pagination.goToPage}
        onPrevious={pagination.goToPreviousPage}
        onNext={pagination.goToNextPage}
        canGoPrevious={pagination.canGoPrevious}
        canGoNext={pagination.canGoNext}
      />
    </div>
  );
};

export default UsersTable;
