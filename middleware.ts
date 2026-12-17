import { NextResponse, type NextRequest } from "next/server";

/*
  Two versions of the site live at the same addresses: the original one and the
  new one (the pages under /v/4). Each visitor is given one of them at random on
  their first visit and keeps it, so the site does not change look between two
  clicks.

  To look at a version yourself, add ?v= to any address:
    ?v=old     the original site
    ?v=new     the new site
    ?v=random  forget the choice and draw again
  The choice is remembered until it is changed the same way.
*/

type Version = "old" | "new";

const COOKIE = "site-version";
// How long a visitor keeps their version: 90 days.
const KEEP = 60 * 60 * 24 * 90;
// The share of new visitors who get the new site.
const NEW_SHARE = 0.5;
// Where the new version's pages really are.
const NEW_HOME = "/v/4";
// The projects that have a page in the new version. The same list as `order` in components/brutal/detail/cases.ts.
const NEW_WORKS = new Set(["ganesa-space", "taleka", "8ehradioitb", "gep2025", "meddocs-wjc", "spakbor-hills"]);

const isVersion = (value: string | null | undefined): value is Version => value === "old" || value === "new";

/** The new version's page for an address, if it has one. */
function newPage(pathname: string) {
  if (pathname === "/") return NEW_HOME;
  const work = pathname.match(/^\/works\/([^/]+)\/?$/)?.[1];
  return work && NEW_WORKS.has(work) ? `${NEW_HOME}/works/${work}` : null;
}

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const asked = searchParams.get("v");
  const saved = request.cookies.get(COOKIE)?.value;
  // The new version's own address shows the new version, and so do its links from there.
  const direct = pathname === NEW_HOME || pathname.startsWith(`${NEW_HOME}/`);
  // A page only the original site has: a first-time visitor who lands there stays on the original site.
  const onlyOld = !direct && newPage(pathname) === null;

  let version: Version;
  if (isVersion(asked)) version = asked;
  else if (direct) version = "new";
  else if (isVersion(saved) && asked !== "random") version = saved;
  else if (onlyOld) version = "old";
  else version = Math.random() < NEW_SHARE ? "new" : "old";

  const to = version === "new" && !direct ? newPage(pathname) : null;
  let response: NextResponse;
  if (to) {
    const url = request.nextUrl.clone();
    url.pathname = to;
    response = NextResponse.rewrite(url);
  } else response = NextResponse.next();

  if (version !== saved) response.cookies.set(COOKIE, version, { path: "/", maxAge: KEEP, sameSite: "lax" });
  return response;
}

// Only the addresses where the two versions differ, plus the original site's other pages that link back to them.
export const config = { matcher: ["/", "/works/:path*", "/experiences/:path*", "/v/4/:path*"] };
