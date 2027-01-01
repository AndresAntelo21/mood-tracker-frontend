import { beforeEach, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProfileForm } from "./ProfileForm";
import { api } from "../../lib/api";
vi.mock("../../lib/api", () => ({ api: vi.fn() }));
beforeEach(() => api.mockReset());
it("updates the profile name and returns the saved profile", async () => {
  const user = userEvent.setup(),
    onSave = vi.fn();
  api.mockResolvedValue({ name: "Alex", avatar: null });
  render(
    <ProfileForm
      user={{ name: "Lisa" }}
      token="session"
      onSave={onSave}
      onClose={vi.fn()}
    />,
  );
  const name = screen.getByLabelText("Name");
  await user.clear(name);
  await user.type(name, "Alex");
  await user.click(screen.getByRole("button", { name: "Save changes" }));
  expect(api).toHaveBeenCalledWith("/profile", {
    method: "PATCH",
    token: "session",
    body: { name: "Alex" },
  });
  expect(onSave).toHaveBeenCalledWith({ name: "Alex", avatar: null });
});
it("rejects an avatar larger than 250 KB", async () => {
  const user = userEvent.setup();
  render(
    <ProfileForm user={{ name: "Lisa" }} token="session" onSave={vi.fn()} />,
  );
  const file = new File([new Uint8Array(250 * 1024 + 1)], "large.png", {
    type: "image/png",
  });
  await user.upload(screen.getByLabelText("Upload"), file);
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Please select a PNG or JPEG up to 250KB.",
  );
  expect(api).not.toHaveBeenCalled();
});
