import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ItemCounter } from "./itemCounter";

describe("ItemCounter", () => {
	test("Should render with default values", () => {
		const name = "Test Item";
		render(<ItemCounter productName={name} />);
		expect(screen.getByText(name)).toBeDefined();
		expect(screen.getByText(name)).not.toBeUndefined();
	});
	test("Should render with custom quantity", () => {
		const name = "Test Item";
		const quantity = 5;
		render(<ItemCounter productName={name} quantity={quantity} />);
		expect(screen.getByText(name)).toBeDefined();
		expect(screen.getByText(name)).not.toBeUndefined();

		expect(screen.getByText(quantity)).toBeDefined();
	});
});
