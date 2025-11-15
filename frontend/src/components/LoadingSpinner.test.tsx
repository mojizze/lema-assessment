import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import LoadingSpinner from "../components/LoadingSpinner";

describe("LoadingSpinner", () => {
  it("renders loading state", () => {
    render(<LoadingSpinner />);
    expect(document.querySelector(".lds-ellipsis")).toBeInTheDocument();
  });
});
