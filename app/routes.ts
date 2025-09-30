import {
	index,
	layout,
	type RouteConfig,
	route,
} from "@react-router/dev/routes";

export default [
	layout("routes/layout.tsx", [route("admin", "routes/admin/page.tsx")]),
	index("routes/home.tsx"),
] satisfies RouteConfig;
