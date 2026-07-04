import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FlashcardDeck } from "./flashcard-deck";

const styleResponse = {
  outfit_analysis: {
    items: ["Blue denim jacket", "White tee", "Black jeans"],
  },
  style_advice: {
    cards: [
      { card: 1, content: "Analysis Overview" },
      { card: 2, content: "A casual, relaxed look." },
      { card: 3, content: "Try a leather belt to sharpen the silhouette." },
    ],
    suggestion_image: "https://img.test/suggestion.jpg",
  },
};

describe("FlashcardDeck", () => {
  it("renders the original-outfit card first with the provided image", () => {
    render(
      <FlashcardDeck
        styleResponse={styleResponse}
        originalImageUrl="https://img.test/original.jpg"
      />
    );

    const original = screen.getByAltText("Your original outfit");
    expect(original).toHaveAttribute("src", "https://img.test/original.jpg");
  });

  it("builds original + content + suggestion cards, shown in the counter", () => {
    render(
      <FlashcardDeck styleResponse={styleResponse} originalImageUrl={null} />
    );
    // 1 original + 3 content + 1 suggestion = 5 total cards.
    expect(screen.getAllByText("1 / 5").length).toBeGreaterThan(0);
  });

  it("lists identified outfit items in the analysis card", () => {
    render(
      <FlashcardDeck styleResponse={styleResponse} originalImageUrl={null} />
    );
    expect(screen.getByText("• Blue denim jacket")).toBeInTheDocument();
    expect(screen.getByText("• White tee")).toBeInTheDocument();
    expect(screen.getByText("• Black jeans")).toBeInTheDocument();
  });

  it("disables the previous button on the first card", () => {
    render(
      <FlashcardDeck styleResponse={styleResponse} originalImageUrl={null} />
    );
    const buttons = screen.getAllByRole("button");
    // First control button is the "previous" arrow.
    const prev = buttons.find((b) => (b as HTMLButtonElement).disabled);
    expect(prev).toBeDefined();
  });

  it("omits the suggestion card when no suggestion image is provided", () => {
    const noSuggestion = {
      ...styleResponse,
      style_advice: { cards: styleResponse.style_advice.cards },
    };
    render(
      <FlashcardDeck styleResponse={noSuggestion} originalImageUrl={null} />
    );
    // 1 original + 3 content = 4 total cards, no suggestion.
    expect(screen.getAllByText("1 / 4").length).toBeGreaterThan(0);
    expect(screen.queryByText("AI Styling Suggestion")).not.toBeInTheDocument();
  });

  it("navigates to a dot-selected card", () => {
    render(
      <FlashcardDeck styleResponse={styleResponse} originalImageUrl={null} />
    );
    const dots = screen
      .getAllByRole("button")
      .filter((b) => b.className.includes("rounded-full") && b.className.includes("h-2"));
    expect(dots.length).toBe(5);
    fireEvent.click(dots[1]);
    // Analysis card content becomes reachable after selecting the 2nd dot.
    expect(screen.getByText("We've identified these items:")).toBeInTheDocument();
  });
});
