import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ErrorMessage from "../components/ErrorMessage";

describe("ErrorMessage", () => {
  it("renders error state with message", () => {
    render(<ErrorMessage message="Failed to load data" />);
    expect(screen.getByText("Failed to load data")).toBeInTheDocument();
  });

  it("displays error message in red text", () => {
    render(<ErrorMessage message="Error occurred" />);
    const errorText = screen.getByText("Error occurred");
    expect(errorText).toHaveClass("text-red-600");
  });

  it("displays error message in a centered container", () => {
    render(<ErrorMessage message="Error occurred" />);
    const container = screen.getByText("Error occurred").parentElement;
    expect(container).toHaveClass("flex", "items-center", "justify-center");
  });
});
