import "@testing-library/jest-dom/vitest";
import { act, render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import Admin from "@/pages/Admin";

const login = vi.hoisted(() => ({ succeed: () => {} }));

vi.mock("@/components/AdminLogin", () => ({
  ADMIN_AUTH_KEY: "test_admin_auth",
  default: ({ onSuccess }: { onSuccess: () => void }) => {
    login.succeed = onSuccess;
    return <p>Login form</p>;
  },
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({ select: () => ({ order: async () => ({ data: [], error: null }) }) }),
  },
}));

beforeEach(() => localStorage.clear());

it("shows the dashboard after logging in without crashing", async () => {
  render(<Admin />);
  expect(screen.getByText("Login form")).toBeInTheDocument();

  await act(async () => login.succeed());

  expect(screen.getByText("Manage your bookings")).toBeInTheDocument();
});
