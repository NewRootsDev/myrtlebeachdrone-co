/* contact form */
(function(){
  var CID = "9b2b4a54-6978-42e6-957c-f3c4852845dc", FID = "d3fc16c9-6f07-49dd-8a4f-f0df4e886ffa", SRC = "myrtlebeachdrone.co";
  var f = document.getElementById("askform");
  if (!f) return;
  var note = document.getElementById("asknote");
  var done = document.getElementById("askdone");
  var btn  = document.getElementById("askbtn");
  var tok = null;

  function say(kind, msg) { note.className = "asknote on " + kind; note.textContent = msg; }
  function quiet() { note.className = "asknote"; note.textContent = ""; }

  // Wix wants E.164 on a PHONE field. Anything a local caller types normalizes to +1.
  function phone(v) {
    var d = String(v || "").replace(/[^0-9+]/g, "");
    if (!d) return "";
    if (d.charAt(0) === "+") return d;
    if (d.length === 11 && d.charAt(0) === "1") return "+" + d;
    if (d.length === 10) return "+1" + d;
    return "+" + d;
  }

  function token() {
    if (tok && tok.exp > Date.now() + 30000) return Promise.resolve(tok.t);
    return fetch("https://www.wixapis.com/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientId: CID, grantType: "anonymous" })
    }).then(function (r) {
      if (!r.ok) throw new Error("auth");
      return r.json();
    }).then(function (d) {
      tok = { t: d.access_token, exp: Date.now() + (d.expires_in || 3600) * 1000 };
      return tok.t;
    });
  }

  function finish() {
    f.style.display = "none";
    done.className = "askdone on";
    if (done.scrollIntoView) done.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (f.company_website.value) { finish(); return; }   // bot filled the hidden field
    if (!f.checkValidity()) { f.reportValidity(); return; }
    quiet();
    btn.disabled = true;
    btn.textContent = "Sending...";

    var vals = {
      first_name: f.first_name.value.trim(),
      last_name: f.last_name.value.trim(),
      email: f.email.value.trim(),
      job_details: f.job_details.value.trim(),
      source: SRC
    };
    var loc = f.job_location.value.trim();
    if (loc) vals.job_location = loc;
    var ph = phone(f.phone.value);
    if (ph) vals.phone = ph;

    token().then(function (t) {
      return fetch("https://www.wixapis.com/form-submission-service/v4/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": t },
        body: JSON.stringify({ submission: { formId: FID, submissions: vals } })
      });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; });
    }).then(function (res) {
      var sub = res.d && res.d.submission;
      var st = sub && sub.status;
      // Every one of these three means the submission exists. Do not invite a resend.
      if (res.ok && (st === "CONFIRMED" || st === "PENDING" || st === "PAYMENT_WAITING")) { finish(); return; }
      throw new Error("send");
    }).catch(function () {
      btn.disabled = false;
      btn.textContent = "Send it";
      say("bad", "That did not go through. Call 843-350-3143, or email Support@newrootsdevelopment.co, and we will pick it up from there.");
    });
  });
})();
/* menu, drone picker, thermal slider, deer, scroll drone */
(function(){
  document.documentElement.classList.add("js");var m=document.getElementById("menu");if(m){m.addEventListener("click",function(e){if(e.target.tagName==="A")m.removeAttribute("open");});document.addEventListener("click",function(e){if(m.open&&!m.contains(e.target))m.removeAttribute("open");});document.addEventListener("keydown",function(e){if(e.key==="Escape")m.removeAttribute("open");});}
  // drone picker
  var tabs=[].slice.call(document.querySelectorAll(".tabs button"));
  function pick(i,focus){tabs.forEach(function(t,n){var on=n===i;t.setAttribute("aria-selected",on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute("aria-controls")).classList.toggle("on",on);});if(focus)tabs[i].focus();}
  tabs.forEach(function(t,i){
    t.addEventListener("click",function(){pick(i);});
    t.addEventListener("keydown",function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick((i+d+tabs.length)%tabs.length,true);}});
  });
  // thermal slider
  var c=document.getElementById("cmp"),s=c&&c.querySelector("input");
  function setx(v){c.style.setProperty("--x",v+"%");}
  if(s)s.addEventListener("input",function(){setx(s.value);});
  // spot the deer
  var f=document.getElementById("spot"),b=document.getElementById("spotbtn"),cap=document.getElementById("spotcap"),first=cap&&cap.textContent;
  if(b)b.addEventListener("click",function(){var on=f.classList.toggle("in");b.setAttribute("aria-pressed",on);b.textContent=on?"Back up":"Show me the deer";cap.textContent=on?"There they are. Three deer, glowing against cool ground.":first;});
  // the drone comes down as you scroll
  var a=document.getElementById("alt"),ft=document.getElementById("altft"),wait=false,idle;
  function fly(){wait=false;var m=document.documentElement.scrollHeight-innerHeight,p=m>0?Math.min(1,Math.max(0,scrollY/m)):0;a.classList.toggle("on",scrollY>240);clearTimeout(idle);if(innerWidth<=1330)idle=setTimeout(function(){a.classList.remove("on");},700);ft.textContent=p>.985?"Landed":Math.round(400*(1-p))+" ft";a.style.transform="translateY("+p*(innerHeight-170)+"px)";}
  addEventListener("scroll",function(){if(!wait){wait=true;requestAnimationFrame(fly);}},{passive:true});addEventListener("resize",fly);fly();
})();
