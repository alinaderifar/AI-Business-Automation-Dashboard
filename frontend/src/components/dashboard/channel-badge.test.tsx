import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChannelBadge } from "./channel-badge";

describe("ChannelBadge", () => {
  it("renders website channel label", () => {
    render(<ChannelBadge channel="website" />);
    expect(screen.getByText("Website")).toBeInTheDocument();
  });

  it("renders telegram channel label", () => {
    render(<ChannelBadge channel="telegram" />);
    expect(screen.getByText("Telegram")).toBeInTheDocument();
  });

  it("renders whatsapp channel label", () => {
    render(<ChannelBadge channel="whatsapp" />);
    expect(screen.getByText("WhatsApp")).toBeInTheDocument();
  });
});
