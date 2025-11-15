import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import UserPosts from "../pages/UserPosts";
import * as usePostsHook from "../hooks/usePosts";

const mockUser = {
  id: "1",
  name: "John Doe",
  email: "john@example.com",
};

const createWrapper = (initialRoute = "/users/1/posts") => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <MemoryRouter
        initialEntries={[
          {
            pathname: initialRoute,
            state: { user: mockUser },
          },
        ]}
      >
        {children}
      </MemoryRouter>
    </QueryClientProvider>
  );
};

describe("UserPosts - Component States", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("displays loading state correctly", () => {
    vi.spyOn(usePostsHook, "usePosts").mockReturnValue({
      posts: undefined,
      isLoading: true,
      error: null,
      createPost: vi.fn(),
      isCreating: false,
      deletePost: vi.fn(),
      isDeleting: false,
    });

    render(<UserPosts />, { wrapper: createWrapper() });

    expect(document.querySelector(".lds-ellipsis")).toBeInTheDocument();
  });

  it("displays error when user data is not found", () => {
    vi.spyOn(usePostsHook, "usePosts").mockReturnValue({
      posts: [],
      isLoading: false,
      error: null,
      createPost: vi.fn(),
      isCreating: false,
      deletePost: vi.fn(),
      isDeleting: false,
    });

    const WrapperWithoutUser = () => {
      const queryClient = new QueryClient();
      return ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
          <MemoryRouter
            initialEntries={[
              {
                pathname: "/users/1/posts",
                state: {},
              },
            ]}
          >
            {children}
          </MemoryRouter>
        </QueryClientProvider>
      );
    };

    render(<UserPosts />, { wrapper: WrapperWithoutUser() });

    expect(screen.getByText("User data not found")).toBeInTheDocument();
  });
});
