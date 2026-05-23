import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LiveIndicator } from "./live-indicator";

describe("LiveIndicator", () => {
  it("shows Live when connected", () => {
    render(<LiveIndicator status="connected" />);
    expect(screen.getByText("Live")).toBeInTheDocument();
  });

  it("shows Connecting when disconnected", () => {
    render(<LiveIndicator status="disconnected" />);
    expect(screen.getByText("Connecting…")).toBeInTheDocument();
  });

  it("shows Live off when unavailable", () => {
    render(<LiveIndicator status="unavailable" />);
    expect(screen.getByText("Live off")).toBeInTheDocument();
  });
});
