/* 3814: Back to the App · opened from the app: close this tab and show the app that is already open (never a second copy of it); opened by itself: open the app here */
(function(){ function go(e){ try{ var o = window.opener; if(o && !o.closed){ e.preventDefault(); try{ o.focus(); }catch(x){} window.close(); setTimeout(function(){ if(!window.closed) location.href = '../'; }, 400); } }catch(x){} }
  function on(){ var b = document.getElementById('back'); if(b && !b.__pk){ b.__pk = 1; b.addEventListener('click', go); } } on(); document.addEventListener('DOMContentLoaded', on); })();
