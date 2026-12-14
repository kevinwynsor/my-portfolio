/** Runs before the first paint, so a returning day visitor never sees a flash of night. */
export const themeScript = `try{if(localStorage.getItem("theme")==="day")document.documentElement.dataset.theme="day"}catch(e){}`;
