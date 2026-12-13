import { test } from "vitest";
import { getJsonResponse, page, viteTestUrl } from "../../../__test-utils__";

test("returns the correct home page", async ({ expect }) => {
	const content = await page.textContent("h1");
	expect(content).toBe("Vite + TypeScript");
});

test("returns the correct response from the API", async ({ expect }) => {
	const result = await getJsonResponse("/api/");
	expect(result).toEqual({ name: "Cloudflare" });
});

test.for(["POST", "PUT", "DELETE"])(
	"responds to %s requests for a public file with 405",
	async (method, { expect }) => {
		const response = await fetch(`${viteTestUrl}/vite.svg`, { method });
		expect(response.status).toBe(405);
		expect(await response.text()).toBe("");
	}
);

test("responds to a POST request for a public file whose name needs encoding with 405", async ({
	expect,
}) => {
	const response = await fetch(`${viteTestUrl}/my%20file.txt`, {
		method: "POST",
	});
	expect(response.status).toBe(405);
	expect(await response.text()).toBe("");
});

test("still serves a public file for GET requests", async ({ expect }) => {
	const response = await fetch(`${viteTestUrl}/vite.svg`);
	expect(response.status).toBe(200);
	expect(response.headers.get("content-type")).toBe("image/svg+xml");
});

test("passes non-GET requests for other paths to the Worker", async ({
	expect,
}) => {
	const response = await fetch(`${viteTestUrl}/api/`, { method: "POST" });
	expect(response.status).toBe(200);
	expect(await response.json()).toEqual({ name: "Cloudflare" });
});
