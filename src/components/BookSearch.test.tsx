// @vitest-environment jsdom
import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { BookSearch } from "./BookSearch";

test("shows Harry Potter", () => {
  render(<BookSearch />);

  expect(screen.queryByText("Harry Potter")).not.toBeNull();
});