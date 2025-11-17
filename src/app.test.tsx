import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import App from "@/app";

test("renders dashboard on root route", () => {
  render(
    <MemoryRouter
      initialEntries={["/"]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole("heading", { name: /available modules/i })).toBeInTheDocument();
});

test("renders income plan page when visiting route", () => {
  render(
    <MemoryRouter
      initialEntries={["/income-plan"]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  );

  const headings = screen.getAllByRole("heading", { name: /my income plan/i });
  expect(headings.length).toBeGreaterThan(0);
});
