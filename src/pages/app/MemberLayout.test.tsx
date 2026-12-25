import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { signOut: vi.fn() } },
}));
vi.mock("@/components/admin/NotificationsBell", () => ({
  default: () => <button aria-label="Notifications" />,
}));
vi.mock("@/hooks/useMemberSession", () => ({
  useMemberSession: () => ({
    user: { id: "u1", email: "member@example.com" },
    profile: { full_name: "Sam Lee", onboarding_complete: true },
    loading: false,
    portalAccess: false,
  }),
}));

import MemberLayout from "./MemberLayout";

afterEach(cleanup);

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/app" element={<MemberLayout />}>
          <Route index element={<h1>Home screen</h1>} />
          <Route path="rides" element={<h1>Rides screen</h1>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe("MemberLayout accessibility", () => {
  it("names the menu buttons and the navigation", () => {
    renderAt("/app");
    expect(screen.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByRole("navigation", { name: "Member portal" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe("page");
    expect(document.title).toBe("Home · SOOSU");
  });

  it("opens the menu with focus inside it and hides the page behind it", () => {
    const { container } = renderAt("/app");
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const close = screen.getByRole("button", { name: "Close menu" });
    expect(document.activeElement).toBe(close);
    const content = container.querySelector("#main-content")?.parentElement;
    expect(content?.getAttribute("aria-hidden")).toBe("true");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(content?.getAttribute("aria-hidden")).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Open menu" }));
  });

  it("moves focus to the new screen after navigating", () => {
    renderAt("/app");
    fireEvent.click(screen.getByRole("link", { name: "Rides" }));
    expect(screen.getByText("Rides screen")).toBeTruthy();
    expect(document.activeElement?.id).toBe("main-content");
    expect(document.title).toBe("Rides · SOOSU");
  });
});
