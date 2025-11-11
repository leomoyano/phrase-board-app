import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "@/app/App";
import { usePhrasesStore } from "@/store/phrases";

function renderApp() {
  usePhrasesStore.setState({ items: [], query: "" });
  localStorage.clear();
  return render(<App />);
}

test("renders heading", () => {
  renderApp();
  expect(screen.getByRole("heading", { name: /frases/i })).toBeInTheDocument();
});
