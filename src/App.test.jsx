import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, test } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

// Products in data.json order: 0 waffle $6.50, 1 creme brulee $7.00
function addProduct(user, index) {
  return user.click(screen.getAllByText("Add to Cart")[index]);
}

afterEach(cleanup);

describe("cart", () => {
  test("shows added products with the order total", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(
      screen.getByText("Your added items will appear here")
    ).toBeInTheDocument();

    await addProduct(user, 0);
    await addProduct(user, 0);

    expect(
      screen.queryByText("Your added items will appear here")
    ).not.toBeInTheDocument();
    expect(screen.getAllByText("$13.50")[0]).toBeInTheDocument();
  });
});
