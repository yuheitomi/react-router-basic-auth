import { handleRequest } from "@vercel/react-router/entry.server";
import type { AppLoadContext, EntryContext } from "react-router";

export default async function (
	request: Request,
	responseStatusCode: number,
	responseHeaders: Headers,
	routerContext: EntryContext,
	loadContext?: AppLoadContext,
): Promise<Response> {
	const response = await handleRequest(
		request,
		responseStatusCode,
		responseHeaders,
		routerContext,
		loadContext,
	);

	// request basic auth
	response.headers.set(
		"WWW-Authenticate",
		"Basic realm='React Router Basic Auth Demo'",
	);
	return response;
}
