import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dashboard } from "./Dashboard";
import { api } from "../../lib/api";
import { localDate } from "../../lib/dates";

vi.mock("../../lib/api", () => ({ api: vi.fn() }));
const user = { name: "Lisa", avatar: null };
const props = {
  user,
  setUser: vi.fn(),
  token: "session-token",
  logout: vi.fn(),
};

beforeEach(() => api.mockReset());
describe("dashboard check-ins", () => {
  it("records a complete check-in, limits tags and displays today’s summary", async () => {
    const interaction = userEvent.setup();
    api.mockImplementation(async (path, options) =>
      options?.method === "POST"
        ? { id: "1", createdAt: new Date().toISOString(), ...options.body }
        : [],
    );
    render(<Dashboard {...props} />);
    await screen.findByText("Keep tracking!");
    await interaction.click(
      screen.getByRole("button", { name: "Log today's mood" }),
    );
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    await interaction.click(screen.getByLabelText("Neutral"));
    await interaction.click(screen.getByRole("button", { name: "Continue" }));
    for (const tag of ["Joyful", "Calm", "Grateful"])
      await interaction.click(screen.getByLabelText(tag));
    expect(screen.getByLabelText("Anxious")).toBeDisabled();
    await interaction.click(screen.getByRole("button", { name: "Continue" }));
    await interaction.type(
      screen.getByPlaceholderText("Today, I felt..."),
      "A peaceful day",
    );
    await interaction.click(screen.getByRole("button", { name: "Continue" }));
    await interaction.click(screen.getByLabelText("7-8 hours"));
    await interaction.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() =>
      expect(api).toHaveBeenCalledWith(
        "/entries",
        expect.objectContaining({
          method: "POST",
          token: "session-token",
          body: {
            mood: 0,
            feelings: ["Joyful", "Calm", "Grateful"],
            journalEntry: "A peaceful day",
            sleepHours: 7.5,
            date: localDate(),
          },
        }),
      ),
    );
    expect(await screen.findByText("I'm feeling")).toBeInTheDocument();
    expect(screen.getByText("A peaceful day")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Log today's mood" }),
    ).not.toBeInTheDocument();
  });
  it("shows today’s entry even if later-dated entries also exist", async () => {
    const now = {
      id: "today",
      date: localDate(),
      createdAt: new Date().toISOString(),
      mood: 1,
      feelings: ["Calm"],
      journalEntry: "Today’s entry",
      sleepHours: 7.5,
    };
    const later = {
      ...now,
      id: "future",
      date: "2099-01-01",
      journalEntry: "A different entry",
      mood: 2,
    };
    api.mockResolvedValue([now, later]);
    render(<Dashboard {...props} />);
    expect(await screen.findByText("Today’s entry")).toBeInTheDocument();
    expect(screen.queryByText("A different entry")).not.toBeInTheDocument();
    expect(screen.getByText("Happy")).toBeInTheDocument();
  });
  it("opens the chart details for the selected record", async () => {
    const interaction = userEvent.setup();
    const entry = {
      id: "1",
      date: "2025-04-15",
      createdAt: "2025-04-15T12:00:00Z",
      mood: 2,
      feelings: ["Grateful"],
      journalEntry: "Great day",
      sleepHours: 9,
    };
    api.mockResolvedValue([entry]);
    render(<Dashboard {...props} />);
    const chart = await screen.findByRole("heading", {
      name: "Mood and sleep trends",
    });
    const bar = within(chart.closest("article")).getByRole("button", {
      name: /Very Happy, 9\+ hours/,
    });
    await interaction.click(bar);
    expect(screen.getByText("Great day")).toBeInTheDocument();
    expect(screen.getByText("#Grateful")).toBeInTheDocument();
  });
});
