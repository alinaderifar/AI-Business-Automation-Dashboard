import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./badge";

describe("Badge", () => {
  it("renders children", () => {
    render(<Badge>Sales</Badge>);
    expect(screen.getByText("Sales")).toBeInTheDocument();
  });

  it("applies variant classes", () => {
    const { container } = render(<Badge variant="success">Connected</Badge>);
    expect(container.firstChild).toHaveClass("text-emerald-400");
  });
});
