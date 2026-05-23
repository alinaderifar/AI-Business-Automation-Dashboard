import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LeadScore } from "./lead-score";

describe("LeadScore", () => {
  it("renders score value", () => {
    render(<LeadScore score={87} />);
    expect(screen.getByText("87")).toBeInTheDocument();
  });

  it("renders large score with label", () => {
    render(<LeadScore score={92} size="lg" />);
    expect(screen.getByText("92")).toBeInTheDocument();
    expect(screen.getByText("Lead score")).toBeInTheDocument();
  });
});
