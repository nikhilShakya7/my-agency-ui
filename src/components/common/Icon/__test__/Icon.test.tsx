import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom";

import Icon from "../Icon";

afterEach(cleanup);

it("renders icon element and triggers click handler", () => {
  const handleClick = jest.fn();

  render(<Icon className="testClassName" name="arrow-down" onClick={handleClick} />);

  const icon = screen.getByTestId("icon-img");
  expect(icon).toHaveClass("testClassName");

  fireEvent.click(icon);
  expect(handleClick).toHaveBeenCalled();
});
