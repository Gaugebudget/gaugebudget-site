(function(){
  var f=document.getElementById("betaform"); if(!f||!window.fetch||!window.FormData) return;
  var btn=f.querySelector("button[type=submit]"), msg=f.querySelector(".bmsg");
  function show(t,cls){msg.textContent=t;msg.className="bmsg "+cls;msg.hidden=false;}
  f.addEventListener("submit",function(e){
    e.preventDefault();
    btn.disabled=true;
    fetch(f.action,{method:"POST",body:new FormData(f),headers:{"Accept":"application/json"}})
      .then(function(r){return r.json().catch(function(){return {};}).then(function(j){return {ok:r.ok,j:j};});})
      .then(function(x){
        if(x.ok && (!x.j.status || x.j.status==="success")){
          f.querySelectorAll(".bf2,button,.bnote").forEach(function(el){el.hidden=true;el.style.display="none";});
          show("Thanks! Your reply is on its way. If you don't see it in a few minutes, check your spam folder.","ok");
        } else {
          btn.disabled=false;
          show("Sorry, that didn't go through. Please check your email address and try again, or email support@gaugebudget.app.","err");
        }
      })
      .catch(function(){btn.disabled=false;show("Sorry, that didn't go through. Please try again, or email support@gaugebudget.app.","err");});
  });
})();
