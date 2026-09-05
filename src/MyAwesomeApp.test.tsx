import { describe, expect, test } from "vitest";
import { MyAwesomeApp } from "./MyAwesomeApp";
import { render, screen } from "@testing-library/react";

describe("My Awesome App", () => {
	test("Should render firstName and lastName", () => {
		const {} = render(<MyAwesomeApp />);
	});
});
