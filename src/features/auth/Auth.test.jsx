import { beforeEach, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Auth } from "./Auth";
import { api } from "../../lib/api";
vi.mock("../../lib/api", () => ({ api: vi.fn() }));
beforeEach(() => api.mockReset());
it("switches to login, submits credentials, and reports authentication errors", async () => {
  const user = userEvent.setup();
  const onAuth = vi.fn();
  api.mockRejectedValueOnce(new Error("Invalid email or password"));
  render(<Auth onAuth={onAuth} />);
  await user.click(screen.getByRole("button", { name: "Log in." }));
  expect(screen.getByRole("heading", { name: "Welcome back!" })).toHaveFocus();
  await user.type(screen.getByLabelText("Email address"), "test@example.com");
  await user.type(screen.getByLabelText("Password"), "wrong-password");
  await user.click(screen.getByRole("button", { name: "Log In" }));
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Invalid email or password",
  );
  await waitFor(() =>
    expect(api).toHaveBeenCalledWith("/auth/login", {
      method: "POST",
      body: { email: "test@example.com", password: "wrong-password" },
    }),
  );
  expect(onAuth).not.toHaveBeenCalled();
});
