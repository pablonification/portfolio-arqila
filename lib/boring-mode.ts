export const BORING_KEY = "boring-mode";

// Runs before the page paints, so a visitor who chose boring mode never sees
// the full hero flash by on reload.
export const BORING_BOOT_SCRIPT = `try{if(localStorage.getItem("${BORING_KEY}")==="1")document.documentElement.setAttribute("data-boring","")}catch(e){}`;
