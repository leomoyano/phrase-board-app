// src/tests/filtering.spec.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "@/app/App";
import { usePhrasesStore } from "@/store/phrases";

vi.mock("@/hooks/useDebouncedValue", () => ({
  useDebouncedValue: <T,>(v: T) => v,
}));

const setup = () => {
  usePhrasesStore.setState({ items: [], query: "" });
  localStorage.clear();
  return render(<App />);
};

it("filters as you type", () => {
  setup();

  const inputAdd = screen.getByLabelText(/nueva frase/i);
  fireEvent.change(inputAdd, { target: { value: "hola mundo" } });
  fireEvent.submit(inputAdd.closest("form")!);

  fireEvent.change(inputAdd, { target: { value: "chau" } });
  fireEvent.submit(inputAdd.closest("form")!);

  const search = screen.getByLabelText(/buscar/i);
  fireEvent.change(search, { target: { value: "hola" } });

  expect(screen.getByText("hola mundo")).toBeInTheDocument();
  expect(screen.queryByText("chau")).not.toBeInTheDocument();
});
