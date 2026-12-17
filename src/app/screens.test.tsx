import { describe, expect, it } from "vitest";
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
