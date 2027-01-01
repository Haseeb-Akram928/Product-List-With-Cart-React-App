import { existsSync } from "node:fs";
import { join } from "node:path";
import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { publicUrl } from "./helpers";
import products from "./data.json";

const publicDir = join(import.meta.dirname, "../public");

// Products in data.json order: 0 waffle $6.50, 1 creme brulee $7.00
function addProduct(user, index) {
  return user.click(screen.getAllByText("Add to Cart")[index]);
}

// Resolves an image the way a browser does on a site hosted at "/".
function isServed(src) {
  if (src.startsWith("data:")) return true; // icon imported from src/assets
  const { pathname } = new URL(src, "http://localhost/");
  return existsSync(join(publicDir, pathname));
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

// Keep this test first: React reports a missing key only once per component,
// so an earlier test would use up the warning.
test("renders its lists without React warnings", async () => {
  const consoleError = vi.spyOn(console, "error");
  const user = userEvent.setup();
  render(<App />);

  await addProduct(user, 0);
  await user.click(screen.getByText("Confirm Order"));

  expect(consoleError).not.toHaveBeenCalled();
});

describe("images", () => {
  test.each(products)("every $name image exists in public/", ({ image }) => {
    const missing = Object.values(image)
      .map(publicUrl)
      .filter((src) => !isServed(src));
    expect(missing).toEqual([]);
  });

  test("every rendered image is either bundled or served from the site root", async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    const brokenImages = () =>
      [...container.querySelectorAll("img")]
        .map((img) => img.getAttribute("src"))
        .filter((src) => !isServed(src));

    expect(brokenImages()).toEqual([]);
    await addProduct(user, 0);
    await user.click(screen.getByText("Confirm Order"));
    expect(brokenImages()).toEqual([]);
  });

  test.each([
    ["/", "/image-cake-desktop.jpg"],
    ["/shop/", "/shop/image-cake-desktop.jpg"],
    ["/shop", "/shop/image-cake-desktop.jpg"],
  ])("product images follow the base path %s", (base, expected) => {
    vi.stubEnv("BASE_URL", base);
    expect(publicUrl("image-cake-desktop.jpg")).toBe(expected);
  });
});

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

  test("heading counts every item, not just distinct products", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByText("Your Cart(0)")).toBeInTheDocument();

    await addProduct(user, 0);
    await user.click(
      screen.getByRole("button", {
        name: "Increase quantity of Waffle with Berries",
      })
    );
    await addProduct(user, 0);

    expect(screen.getByText("Your Cart(3)")).toBeInTheDocument();
  });

  test("quantity can be changed with the keyboard alone", async () => {
    const user = userEvent.setup();
    render(<App />);
    const waffle = { name: /Waffle with Berries/ };

    await user.tab();
    expect(
      screen.getByRole("button", { name: "Add to Cart: Waffle with Berries" })
    ).toHaveFocus();

    await user.keyboard("{Enter}");
    const [increase, decrease] = screen.getAllByRole("button", waffle);
    expect(increase).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(screen.getByText("Your Cart(2)")).toBeInTheDocument();

    await user.tab();
    expect(decrease).toHaveFocus();
    await user.keyboard("{Enter}{Enter}");
    expect(screen.getByText("Your Cart(0)")).toBeInTheDocument();
    expect(screen.getByRole("button", waffle)).toHaveFocus();
  });

  test("removes only the chosen product", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addProduct(user, 0);
    await addProduct(user, 0);

    await user.click(
      screen.getByRole("button", {
        name: "Remove Waffle with Berries from cart",
      })
    );

    expect(screen.getByText("Your Cart(1)")).toHaveFocus();
    expect(screen.getByText("1x")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /^Remove Vanilla Bean/ })
    ).toBeInTheDocument();
    expect(screen.queryByText("$13.50")).not.toBeInTheDocument();
  });
});

describe("order confirmation", () => {
  async function openConfirmation() {
    const user = userEvent.setup();
    const { container } = render(<App />);
    await addProduct(user, 0);
    await user.click(screen.getByRole("button", { name: "Confirm Order" }));
    return {
      user,
      page: container.querySelector(".container"),
      popup: screen.getByRole("dialog", { name: "Order Confirmed" }),
    };
  }

  test("is only rendered once the order is confirmed", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addProduct(user, 0);
    expect(screen.queryByText("Order Confirmed")).not.toBeInTheDocument();
  });

  test("takes focus and blocks the page behind it", async () => {
    const { page, popup } = await openConfirmation();
    expect(popup).toHaveFocus();
    expect(page).toHaveAttribute("inert");
  });

  test("stays open when its content is clicked", async () => {
    const { user, popup } = await openConfirmation();
    await user.click(screen.getByText("We hope you enjoy your food!"));
    expect(popup).toBeInTheDocument();
  });

  test.each([
    ["the backdrop", (user, popup) => user.click(popup.parentElement)],
    ["Escape", (user) => user.keyboard("{Escape}")],
  ])("closes with %s, keeping the cart", async (_, close) => {
    const { user, page, popup } = await openConfirmation();
    await close(user, popup);

    expect(popup).not.toBeInTheDocument();
    expect(page).not.toHaveAttribute("inert");
    expect(screen.getByText("Your Cart(1)")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Confirm Order" })).toHaveFocus();
  });

  test("starting a new order empties the cart", async () => {
    const { user, popup } = await openConfirmation();
    await user.click(screen.getByRole("button", { name: "Start New Order" }));

    expect(popup).not.toBeInTheDocument();
    expect(screen.getByText("Your Cart(0)")).toHaveFocus();
  });
});
