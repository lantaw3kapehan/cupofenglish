/* 3404: the drawing engine now lives in ui/ink.js (one engine for every class screen). This file only loads it, for a page still open from before. */
(function(){ var s = document.currentScript, u = s && s.src ? s.src.replace(/talk\/ink\.js.*$/, 'ui/ink.js?v=3404') : '../ui/ink.js?v=3404'; document.write('<script src="' + u + '"><\/script>'); })();
