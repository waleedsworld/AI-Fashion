import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Header } from "./header";
import NotFound from "@/pages/NotFound";
import { WardrobeProvider } from "@/hooks/useWardrobe";

function renderWithRouter(ui: React.ReactElement, path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <WardrobeProvider>{ui}</WardrobeProvider>
    </MemoryRouter>,
  );
}

describe("Header", () => {
  it("renders the StylistAI brand and primary nav items", () => {
    renderWithRouter(<Header />);
    expect(screen.getByText("STYLIST")).toBeInTheDocument();
    for (const label of ["Home", "Style Profile", "Outfits", "Inspirations", "Pricing"]) {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    }
  });

  it("exposes a Get Started call to action", () => {
    renderWithRouter(<Header />);
    expect(screen.getAllByText("Get Started").length).toBeGreaterThan(0);
  });
});

describe("NotFound page", () => {
  it("renders the 404 message and a link home", () => {
    renderWithRouter(<NotFound />, "/does-not-exist");
    expect(screen.getByText("404 Error")).toBeInTheDocument();
    expect(screen.getByText("Page Not Found")).toBeInTheDocument();
    expect(screen.getByText("Return to Home")).toBeInTheDocument();
  });
});
