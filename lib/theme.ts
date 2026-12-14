export const THEME_KEY = "theme"

/** Exécuté dans <head> avant le premier rendu : applique le thème sauvegardé sans flash. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`
