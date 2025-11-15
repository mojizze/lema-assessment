import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import UsersTable from "../pages/UsersTable";
import * as useUsersHook from "../hooks/useUsers";

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{children}</BrowserRouter>
    </QueryClientProvider>
  );
};

describe("UsersTable - Component States", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("displays loading state correctly", () => {
    vi.spyOn(useUsersHook, "useUsers").mockReturnValue({
      users: undefined,
      total: undefined,
      totalPages: 1,
      currentPage: 1,
      pageSize: 4,
      isLoading: true,
      error: null,
      setPage: vi.fn(),
    });

    render(<UsersTable />, { wrapper: createWrapper() });

    expect(document.querySelector(".lds-ellipsis")).toBeInTheDocument();
  });

  it("displays error state correctly", () => {
    const errorMessage = "Failed to fetch users";
    vi.spyOn(useUsersHook, "useUsers").mockReturnValue({
      users: undefined,
      total: undefined,
      totalPages: 1,
      currentPage: 1,
      pageSize: 4,
      isLoading: false,
      error: new Error(errorMessage),
      setPage: vi.fn(),
    });

    render(<UsersTable />, { wrapper: createWrapper() });

    expect(
      screen.getByText(`Error loading users: ${errorMessage}`)
    ).toBeInTheDocument();
  });

  it("displays data state correctly with users", async () => {
    const mockUsers = [
      {
        id: "1",
        name: "John Doe",
        email: "john@example.com",
        address: "123 Main St, City, State, 12345",
      },
      {
        id: "2",
        name: "Jane Smith",
        email: "jane@example.com",
        address: "456 Oak Ave, Town, State, 67890",
      },
    ];

    vi.spyOn(useUsersHook, "useUsers").mockReturnValue({
      users: mockUsers,
      total: 2,
      totalPages: 1,
      currentPage: 1,
      pageSize: 4,
      isLoading: false,
      error: null,
      setPage: vi.fn(),
    });

    render(<UsersTable />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText("Users")).toBeInTheDocument();
      expect(screen.getByText("John Doe")).toBeInTheDocument();
      expect(screen.getByText("john@example.com")).toBeInTheDocument();
      expect(screen.getByText("Jane Smith")).toBeInTheDocument();
      expect(screen.getByText("jane@example.com")).toBeInTheDocument();
    });
  });

  it("displays table headers when data is loaded", async () => {
    const mockUsers = [
      {
        id: "1",
        name: "John Doe",
        email: "john@example.com",
        address: "123 Main St",
      },
    ];

    vi.spyOn(useUsersHook, "useUsers").mockReturnValue({
      users: mockUsers,
      total: 1,
      totalPages: 1,
      currentPage: 1,
      pageSize: 4,
      isLoading: false,
      error: null,
      setPage: vi.fn(),
    });

    render(<UsersTable />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(screen.getByText("Full name")).toBeInTheDocument();
      expect(screen.getByText("Email address")).toBeInTheDocument();
      expect(screen.getByText("Address")).toBeInTheDocument();
    });
  });

  it("displays empty table when no users are returned", () => {
    vi.spyOn(useUsersHook, "useUsers").mockReturnValue({
      users: [],
      total: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: 4,
      isLoading: false,
      error: null,
      setPage: vi.fn(),
    });

    render(<UsersTable />, { wrapper: createWrapper() });

    expect(screen.getByText("Users")).toBeInTheDocument();
    expect(
      screen.queryByRole("row", { name: /john/i })
    ).not.toBeInTheDocument();
  });
});
