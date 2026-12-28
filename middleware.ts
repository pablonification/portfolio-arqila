import { NextResponse, type NextRequest } from "next/server";

/*
  Two versions of the site live at the same addresses: the original one and the
  new one (the pages under /v/4). Every load of the home page (a visit or a refresh)
  draws one of them at random. Project pages stay in the design that was drawn, also
  when they are refreshed or opened in a new tab, so the site never changes look
  between the home page and a project. A project opened first draws one itself.

  To look at a version yourself, add ?v= to any address:
    ?v=old     the original site
    ?v=new     the new site
    ?v=random  draw again, and go back to a new draw on every load of the home page
  ?v=old and ?v=new stick until the browser is closed or ?v=random is used. Only a page still
  open in the other design goes on opening projects in its own.
*/

type Version = "old" | "new";

// The version picked with ?v=, kept until the browser closes.
// A new name: the old "site-version" cookie held a 90-day random draw, not a pick, so it is cleared.
const PICKED = "site-pick";
const LEGACY = "site-version";
// The version on screen, so project pages and links stay in the same design. components/KeepDesign.tsx keeps it
// true to the page being looked at when another tab draws the other one.
const SHOWN = "site-shown";
// The share of draws that get the new site.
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
  const picked = asked === "random" ? undefined : request.cookies.get(PICKED)?.value;
  const shown = request.cookies.get(SHOWN)?.value;
  // A click inside an open page, which the framework fetches in the background, rather than a load or refresh.
  // The framework hides its own header for this from middleware, so this uses the browser's.
  const dest = request.headers.get("sec-fetch-dest");
  const inPage = dest !== null && dest !== "document";
  // The new version's own address shows the new version, and so do its links from there.
  const direct = pathname === NEW_HOME || pathname.startsWith(`${NEW_HOME}/`);
  // A page only the original site has.
  const onlyOld = !direct && newPage(pathname) === null;

  let version: Version;
  if (isVersion(asked)) version = asked;
  else if (direct) version = "new";
  // It looks the same either way, so a design picked with ?v= is kept for the next page.
  else if (onlyOld) version = isVersion(picked) ? picked : "old";
  else if ((inPage || (pathname !== "/" && asked !== "random")) && isVersion(shown)) version = shown;
  else if (isVersion(picked)) version = picked;
  else version = Math.random() < NEW_SHARE ? "new" : "old";

  const to = version === "new" && !direct ? newPage(pathname) : null;
  let response: NextResponse;
  if (to) {
    const url = request.nextUrl.clone();
    url.pathname = to;
    response = NextResponse.rewrite(url);
  } else response = NextResponse.next();

  if (isVersion(asked) && asked !== picked) response.cookies.set(PICKED, asked, { path: "/", sameSite: "lax" });
  if (asked === "random") response.cookies.delete(PICKED);
  if (version !== shown) response.cookies.set(SHOWN, version, { path: "/", sameSite: "lax" });
  if (request.cookies.has(LEGACY)) response.cookies.delete(LEGACY);
  return response;
}

// Only the addresses where the two versions differ, plus the original site's other pages that link back to them.
export const config = { matcher: ["/", "/works/:path*", "/experiences/:path*", "/v/4/:path*"] };
