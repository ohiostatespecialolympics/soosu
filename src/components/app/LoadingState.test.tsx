import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import LoadingState from "./LoadingState";

afterEach(cleanup);

describe("LoadingState", () => {
  it("is a status region with a spoken label", () => {
    render(<LoadingState label="Loading rides" />);
    expect(screen.getByRole("status").textContent).toBe("Loading rides");
  });

  it("hides the spinner icon from screen readers", () => {
    const { container } = render(<LoadingState />);
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });
});
