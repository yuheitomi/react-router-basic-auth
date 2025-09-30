import { Outlet } from "react-router";

import type { Route } from "./+types/layout";

const isAuthorized = (request: Request) => {
	const header = request.headers.get("Authorization");
	if (!header) return false;
	const base64 = header.replace("Basic ", "");
	const [username, password] = Buffer.from(base64, "base64")
		.toString()
		.split(":");
	return username === "admin" && password === "password";
};

export async function loader({ request }: Route.LoaderArgs) {
	if (!isAuthorized(request)) {
		console.log("Unauthorized");
		return Response.json({ error: "Unauthorized" }, { status: 401 });
	}
}

export default function Layout() {
	return <Outlet />;
}
