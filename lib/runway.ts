// Runs before the page is painted. See components/Runway.tsx.
export const RUNWAY_START = `if(/iPhone.*Version\\/26\\./.test(navigator.userAgent))document.documentElement.setAttribute("data-runway","")`;
