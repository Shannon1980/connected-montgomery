import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { PrefsProvider } from "@/components/prefs-provider";
import ServicesPage from "./services/page";
import ReportPage from "./report/page";
import { LINKS } from "@/data/links";

const wrap = (ui: React.ReactNode) => render(<PrefsProvider>{ui}</PrefsProvider>);

describe("Services screen", () => {
  it("searches in plain language and links to the official page", () => {
    wrap(<ServicesPage />);
    fireEvent.change(screen.getByLabelText("Search services"), { target: { value: "bulk trash" } });
    const first = screen.getAllByRole("listitem")[0];
    expect(within(first).getByRole("heading").textContent).toBe("Schedule a bulk trash pickup");
    const link = within(first).getByRole("link", { name: /Official County site/ });
    expect(link.getAttribute("href")).toBe(LINKS.bulkTrashRequest.url);
    expect(link.getAttribute("target")).toBe("_blank");
  });
});

describe("Report screen", () => {
  it("shows errors, then a summary that hands off to MC311 without submitting", () => {
    wrap(<ReportPage />);
    fireEvent.click(screen.getByRole("button", { name: "Review summary" }));
    expect(screen.getByText("Choose the kind of issue.")).toBeTruthy();

    fireEvent.change(screen.getByLabelText("What kind of issue?"), { target: { value: "pothole" } });
    fireEvent.change(screen.getByLabelText("Where is it?"), { target: { value: "Old Columbia Pike at Sandy Spring Rd" } });
    fireEvent.change(screen.getByLabelText("Describe the problem"), { target: { value: "Deep pothole in the right lane." } });
    fireEvent.click(screen.getByRole("button", { name: "Review summary" }));

    expect(screen.getByText(/Request type: Pothole or road damage/)).toBeTruthy();
    expect(screen.getByText(/This prototype does not submit requests/)).toBeTruthy();
    const handoff = screen.getByRole("link", { name: /Continue on MC311/ });
    expect(handoff.getAttribute("href")).toBe(LINKS.potholes.url);
  });
});

describe("Service pulse screen", () => {
  const load = async (file: object) => {
    vi.resetModules();
    vi.doMock("@/data/mc311-live.json", () => ({ default: file }));
    const [{ default: Page }, { PrefsProvider: Provider }] = await Promise.all([
      import("./pulse/page"),
      import("@/components/prefs-provider"),
    ]);
    render(<Provider><Page /></Provider>);
  };
  afterEach(() => vi.doUnmock("@/data/mc311-live.json"));

  it("states source, range, retrieval date and the partial month for real data", async () => {
    await load({
      generatedAt: "2026-12-17T21:00:00Z",
      totals: {
        from: "2026-11-01", to: "2026-12-16", months: ["2026-11", "2026-12"], total: 30000, closed: 29000, sameDay: 20000, medianDays: 0,
        categories: [{ label: "Transit", counts: [20000, 10000], closed: 29000, medianDays: 0 }],
      },
    });
    expect(screen.getByText(/opened November 1, 2026 to December 16, 2026. Retrieved December 17, 2026/)).toBeTruthy();
    expect(screen.getAllByText(/Partial month: December 1, 2026 to December 16, 2026 only/).length).toBeGreaterThan(0);
    expect(screen.queryByText("Sample data")).toBeNull();
    expect(screen.queryByText(/synthetic/)).toBeNull();
  });

  it("still labels the synthetic fallback as sample data", async () => {
    await load({ generatedAt: null, totals: null });
    expect(screen.getByText("Sample data")).toBeTruthy();
    expect(screen.getByText(/synthetic/)).toBeTruthy();
    expect(screen.queryByText(/Retrieved/)).toBeNull();
  });
});
