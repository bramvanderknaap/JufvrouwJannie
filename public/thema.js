// Zet licht of donker vóór de pagina tekent, zodat er niets knippert.
try{var t=localStorage.getItem("klerk-thema");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}
