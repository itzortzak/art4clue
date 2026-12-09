import {dailyCase,record,scorePercent,toggleSaved,zoomStep,completion,achievementProgress} from "./logic.js";
const words={
el:{tagline:"Το παιχνίδι ιστορίας της τέχνης που καλλιεργεί το βλέμμα",language:"Γλώσσα",light:"Φωτεινό θέμα",dark:"Σκούρο θέμα",home:"Αρχική",cases:"Κύριες υποθέσεις",routes:"Θεματικές διαδρομές",museum:"Το μουσείο μου",about:"Σχετικά",skip:"Μετάβαση στο περιεχόμενο",nav:"Πλοήγηση",daily:"Ημερήσια υπόθεση",welcome:"Παρατήρησε. Ερμήνευσε. Ανακάλυψε.",intro:"Ερεύνησε έργα τέχνης μέσα από ερωτήσεις οπτικής παρατήρησης, μορφολογίας, εικονογραφίας και ιστορικού πλαισίου.",free:"Δωρεάν",locked:"Κλειδωμένο",open:"Άνοιγμα",back:"Επιστροφή",search:"Αναζήτηση τίτλου",noResults:"Δεν βρέθηκαν αποτελέσματα.",level:"Πίστα",case:"Υπόθεση",objective:"Μαθησιακός στόχος",clue:"Αρχική ένδειξη",start:"Εξέτασε το έργο",check:"Έλεγχος απάντησης",next:"Επόμενη ερώτηση",result:"Αποτέλεσμα",question:"Ερώτηση",correct:"Σωστή απάντηση",incorrect:"Λανθασμένη απάντηση",answer:"Ορθή επιλογή",again:"Νέα προσπάθεια",save:"Προσθήκη στο μουσείο",remove:"Αφαίρεση από το μουσείο",best:"Καλύτερη βαθμολογία",attempts:"Προσπάθειες",source:"Επίσημη εγγραφή του μουσείου",emptyMuseum:"Δεν έχεις αποθηκεύσει ακόμη έργα.",premium:"Το ARTCLUE+ διατηρείται για τις πίστες 21–40. Η αγορά μέσω διαδικτύου δεν έχει ενεργοποιηθεί.",stats:"Ολοκληρωμένες υποθέσεις και πίστες",beta:"Δοκιμαστική διαδικτυακή έκδοση",privacy:"Η πρόοδος και οι προτιμήσεις αποθηκεύονται μόνο στον συγκεκριμένο φυλλομετρητή. Η διαγραφή των δεδομένων του ιστοτόπου τις αφαιρεί. Δεν απαιτείται λογαριασμός.",credits:"Οι εικόνες προέρχονται από το πρόγραμμα ανοικτής πρόσβασης του Μητροπολιτικού Μουσείου Τέχνης. Οι πιστωτικές γραμμές εμφανίζονται στις εγγραφές των έργων.",loadError:"Αδυναμία φόρτωσης περιεχομένου.",retry:"Επαναφόρτωση",storageError:"Η τοπική αποθήκευση δεν είναι διαθέσιμη. Η πρόοδος διατηρείται μόνο για την τρέχουσα συνεδρία.",imageError:"Η εικόνα δεν είναι διαθέσιμη.",citationEnd:" (διαδικτυακή δοκιμαστική έκδοση 0.3.0) [Λογισμικό].",creator:"Τζωρτζακάκης, Ι. Κ."},
en:{tagline:"The art history game that trains your eye",language:"Language",light:"Light theme",dark:"Dark theme",home:"Home",cases:"Main cases",routes:"Thematic routes",museum:"My museum",about:"About",skip:"Skip to content",nav:"Navigation",daily:"Daily case",welcome:"Observe. Interpret. Discover.",intro:"Investigate works of art through questions about visual observation, form, iconography and historical context.",free:"Free",locked:"Locked",open:"Open",back:"Back",search:"Search titles",noResults:"No results found.",level:"Level",case:"Case",objective:"Learning objective",clue:"Opening clue",start:"Examine the artwork",check:"Check answer",next:"Next question",result:"Result",question:"Question",correct:"Correct answer",incorrect:"Incorrect answer",answer:"Correct option",again:"Play again",save:"Add to museum",remove:"Remove from museum",best:"Best score",attempts:"Attempts",source:"Official museum record",emptyMuseum:"You have not saved any works yet.",premium:"ARTCLUE+ remains reserved for cases and levels 21–40. Web purchases are not enabled.",stats:"Completed cases and levels",beta:"Web preview",privacy:"Progress and preferences are stored only in this browser. Clearing site data removes them. No account is required.",credits:"Images are from the Metropolitan Museum of Art Open Access programme. Credit lines appear alongside artwork records.",loadError:"Unable to load content.",retry:"Reload",storageError:"Local storage is unavailable. Progress lasts only for this session.",imageError:"Image unavailable.",citationEnd:" (Web preview 0.3.0) [Computer software].",creator:"Tzortzakakis, I. K."}};
Object.assign(words.el,{collection:"Ψηφιακή πινακοθήκη",explore:"Εξερεύνηση των συλλογών",dailyLabel:"Έργο της ημέρας",view:"Μεγέθυνση εικόνας",viewer:"Εξέταση του έργου",close:"Κλείσιμο",zoomIn:"Μεγέθυνση",zoomOut:"Σμίκρυνση",resetZoom:"Αρχική προβολή",zoomHelp:"Χρησιμοποίησε τα πλήκτρα βέλους ή τη γραμμή κύλισης για να εξετάσεις τις λεπτομέρειες.",previous:"Προηγούμενη σελίδα",completed:"Ολοκληρωμένες",works:"Έργα τέχνης",questions:"Ερωτήσεις",routeCount:"Διαδρομές",available:"Διαθέσιμες",mode:"Μέθοδος εξέτασης",difficulty:"Βαθμός δυσκολίας",CLOSE_LOOKING:"Προσεκτική παρατήρηση",ATTRIBUTION_LAB:"Απόδοση έργου",TIMELINE:"Χρονολόγηση",ICONOGRAPHY:"Εικονογραφική ανάλυση",COMPARISON:"Συγκριτική εξέταση",BEGINNER:"Εισαγωγικός",INTERMEDIATE:"Μέσος",ADVANCED:"Προχωρημένος",savedCount:"Αποθηκευμένες εγγραφές",freeOnly:"Διαθέσιμες υποθέσεις",allCases:"Όλες οι υποθέσεις",lockedOnly:"Κλειδωμένες υποθέσεις",filter:"Φίλτρο πρόσβασης"});
Object.assign(words.en,{collection:"Digital gallery",explore:"Explore the collections",dailyLabel:"Artwork of the day",view:"Enlarge image",viewer:"Examine the artwork",close:"Close",zoomIn:"Zoom in",zoomOut:"Zoom out",resetZoom:"Reset view",zoomHelp:"Use the arrow keys or scrollbars to examine details.",previous:"Previous page",completed:"Completed",works:"Artworks",questions:"Questions",routeCount:"Routes",available:"Available",mode:"Method of examination",difficulty:"Difficulty",CLOSE_LOOKING:"Close looking",ATTRIBUTION_LAB:"Attribution",TIMELINE:"Chronology",ICONOGRAPHY:"Iconographic analysis",COMPARISON:"Comparison",BEGINNER:"Beginner",INTERMEDIATE:"Intermediate",ADVANCED:"Advanced",savedCount:"Saved entries",freeOnly:"Available cases",allCases:"All cases",lockedOnly:"Locked cases",filter:"Access filter"});
Object.assign(words.el, {
  accession: "Αριθμός ευρετηρίου",
  alternateDate: "Επιμελητικό κείμενο για τη χρονολόγηση",
  showResult: "Προβολή αποτελέσματος",
  hosting: "Η εφαρμογή φιλοξενείται στο GitHub Pages. Οι σύνδεσμοι προς μουσειακές εγγραφές ανοίγουν εξωτερικούς ιστοτόπους.",
  evidenceSource: "Πηγή τεκμηρίωσης",
  achievements: "Επιτεύγματα",
  achievementFirst: "Πρώτη ολοκληρωμένη υπόθεση ή πίστα",
  achievementPerfect: "Πρώτη βαθμολογία 100%",
  achievementRoute: "Ολοκληρωμένη θεματική διαδρομή"
});
Object.assign(words.en, {
  accession: "Accession number",
  alternateDate: "Curatorial essay on the date",
  showResult: "Show result",
  hosting: "GitHub Pages hosts the application. Links to museum records open external websites.",
  evidenceSource: "Evidence source",
  achievements: "Achievements",
  achievementFirst: "First completed case or level",
  achievementPerfect: "First 100% score",
  achievementRoute: "Completed thematic route"
});

const $=id=>document.getElementById(id), main=$("main"), key="artclue-web-v1";
const navItems = new Map();
let storageFailed=false, prefs={language:"el",theme:"light",progress:{}}, data, byId=new Map(), session=null, page={type:"home"}, query="";
try{const old=JSON.parse(localStorage.getItem(key)||"null");if(old&&typeof old==="object"){prefs.language=old.language==="en"?"en":"el";prefs.theme=old.theme==="dark"?"dark":"light";if(old.progress&&typeof old.progress==="object"&&!Array.isArray(old.progress))prefs.progress=old.progress}}catch{storageFailed=true}
function persist(){try{localStorage.setItem(key,JSON.stringify(prefs))}catch{storageFailed=true}}
const t=k=>words[prefs.language][k], loc=o=>o?.[prefs.language]??"";
function node(tag,text,cls){const n=document.createElement(tag);if(text!==undefined&&text!==null)n.textContent=text;if(cls)n.className=cls;return n}
function button(label,fn,cls){const n=node("button",label,cls);n.type="button";n.addEventListener("click",fn);return n}
function link(label,url){const a=node("a",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a}
function section(title,body){const s=node("section",null,"panel");s.append(node("h2",title),node("p",body));return s}
function go(type,id){const dest="#"+type+(id?"/"+encodeURIComponent(id):"");if(location.hash===dest){navigate();return}location.hash=dest}
function navigate(){const [type,id]=location.hash.slice(1).split("/");let decoded="";try{decoded=decodeURIComponent(id||"")}catch{}const allowed=["home","cases","routes","museum","about","route","case"];const next=allowed.includes(type)?type:"home";if(page.type!==next||page.id!==decoded){session=null;query=""}page={type:next,id:decoded};render();main.focus();window.scrollTo(0,0)}
function artworkImage(c, { decorative = false } = {}) {
  const img = node("img");
  img.src = "artworks/" + c.artwork.metObjectId + ".webp";
  img.alt = decorative ? "" : loc(c.artwork.altText);
  img.decoding = "async";
  return img;
}

function catalogueDetails(c) {
  const a = c.artwork;
  const details = node("div", null, "catalogue-details");
  details.append(
    node("strong", loc(a.title)),
    node("p", loc(a.artist) + " · " + loc(a.date)),
    node("p", loc(a.medium)),
    node("p", loc(a.museum)),
    node("p", t("accession") + " " + a.accession),
    node("p", loc(a.creditLine)),
    node("p", loc(a.rights)),
    link(t("source"), a.sourceUrl)
  );
  if (a.dateNote) {
    details.append(node("p", loc(a.dateNote)), link(t("alternateDate"), a.dateSourceUrl));
  }
  return details;
}
function openViewer(c,trigger){const dialog=node("dialog",null,"viewer"),head=node("div",null,"viewer-head"),h=node("h2",t("viewer"));h.id="viewer-title";dialog.setAttribute("aria-labelledby",h.id);const close=button(t("close"),()=>dialog.close()),toolbar=node("div",null,"actions viewer-tools"),viewport=node("div",null,"viewer-viewport"),im=artworkImage(c),label=node("output","100%");viewport.tabIndex=0;viewport.setAttribute("aria-label",t("viewer"));viewport.setAttribute("aria-describedby","zoom-help");const help=node("p",t("zoomHelp"),"muted");help.id="zoom-help";let zoom=1;const out=button(t("zoomOut"),()=>setZoom(zoomStep(zoom,-1))),plus=button(t("zoomIn"),()=>setZoom(zoomStep(zoom,1))),reset=button(t("resetZoom"),()=>{setZoom(1);viewport.scrollTo(0,0)});function setZoom(value){zoom=value;im.style.width=(zoom*100)+"%";label.textContent=Math.round(zoom*100)+"%";out.disabled=zoom<=1;plus.disabled=zoom>=4}im.addEventListener("error",()=>{im.replaceWith(node("p",t("imageError")));out.disabled=true;plus.disabled=true;reset.disabled=true});head.append(h,close);toolbar.append(out,label,plus,reset);viewport.append(im);dialog.append(head,toolbar,help,viewport,link(t("source"),c.artwork.sourceUrl));dialog.addEventListener("close",()=>{dialog.remove();if(trigger.isConnected)trigger.focus()},{once:true});document.body.append(dialog);setZoom(1);dialog.showModal();close.focus()}
function art(c, metadata = false) {
  const figure = node("figure", null, "art");
  const img = artworkImage(c);
  const enlarge = button(t("view"), () => openViewer(c, enlarge), "image-action");
  img.addEventListener("error", () => {
    img.replaceWith(node("p", t("imageError")));
    enlarge.disabled = true;
  });
  figure.append(img, enlarge);
  if (metadata) {
    const caption = node("figcaption");
    caption.append(catalogueDetails(c));
    figure.append(caption);
  }
  return figure;
}
function progressOf(id){return prefs.progress[id]||{}}
function saveButton(c) {
  const label = () => t(progressOf(c.id).saved ? "remove" : "save");
  const control = button(label(), () => {
    prefs.progress[c.id] = toggleSaved(progressOf(c.id));
    persist();
    if (page.type === "museum" || storageFailed) {
      render();
      const replacement = document.getElementById(control.id);
      (replacement ?? main).focus();
    } else {
      control.textContent = label();
    }
  });
  control.id = "save-" + c.id;
  return control;
}
function thumbnail(c){const frame=node("div",null,"thumbnail"),im=artworkImage(c,{decorative:true});im.loading="lazy";im.addEventListener("error",()=>{im.replaceWith(node("p",t("imageError")))});frame.append(im);return frame}
function card(c){const n=node("article",null,"card exhibit-card"),free=c.access==="FREE";if(free)n.append(thumbnail(c));else n.classList.add("locked-card");n.append(node("span",free?t("free"):"ARTCLUE+ · "+t("locked"),"badge"),node("h2",c.routeIds.length?loc(c.title):String(c.number).padStart(2,"0")+" · "+loc(c.title)));if(free&&c.subtitle)n.append(node("p",loc(c.subtitle),"muted"));const p=progressOf(c.id);if(p.attempts)n.append(node("p",t("best")+": "+p.best+"%","muted"));const open=button(t("open"),()=>go("case",c.id));open.setAttribute("aria-label",t("open")+" "+loc(c.title));n.append(open);return n}
function listing(items){const wrap=node("div"),input=node("input");input.type="search";input.className="search";input.placeholder=t("search");input.setAttribute("aria-label",t("search"));input.value=query;const grid=node("div",null,"grid"),filter=node("select"),tools=node("div",null,"catalogue-tools"),count=node("p",null,"muted");filter.setAttribute("aria-label",t("filter"));for(const [v,k] of [["all","allCases"],["FREE","freeOnly"],["PREMIUM","lockedOnly"]]){const opt=node("option",t(k));opt.value=v;filter.append(opt)}count.setAttribute("role","status");function fill(){const q=query.trim().toLocaleLowerCase(prefs.language);const match=items.filter(c=>(filter.value==="all"||c.access===filter.value)&&loc(c.title).toLocaleLowerCase(prefs.language).includes(q));count.textContent=match.length+" / "+items.length;grid.replaceChildren(...(match.length?match.map(card):[node("p",t("noResults"))]))}input.addEventListener("input",()=>{query=input.value;fill()});filter.addEventListener("change",fill);tools.append(input,filter);wrap.append(tools,count,grid);fill();return wrap}
function renderHeader() {
  document.documentElement.lang = prefs.language;
  document.documentElement.dataset.theme = prefs.theme;
  $("language").value = prefs.language;
  $("language-label").textContent = t("language");
  $("tagline").textContent = t("tagline");
  $("theme").textContent = t(prefs.theme === "dark" ? "light" : "dark");
  $("skip").textContent = t("skip");
  const nav = $("navigation");
  nav.setAttribute("aria-label", t("nav"));
  if (!navItems.size) {
    for (const key of ["home", "cases", "routes", "museum", "about"]) {
      const item = node("a");
      item.href = "#" + key;
      navItems.set(key, item);
      nav.append(item);
    }
  }
  for (const [key, item] of navItems) {
    item.textContent = t(key);
    if (page.type === key || (key === "routes" && page.type === "route")) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  }
  const citation = node("p");
  const repository = "https://github.com/itzortzak/art4clue";
  citation.append(t("creator") + " (2026). ", node("cite", "ARTCLUE"),
    t("citationEnd") + " GitHub. ", link(repository, repository));
  $("footer").replaceChildren(citation);
}
function metric(value,label){const d=node("div",null,"metric");d.append(node("strong",String(value)),node("span",label));return d}
function home(){const daily=dailyCase(data.cases),hero=node("section",null,"hero"),copy=node("div",null,"hero-copy"),figure=node("figure",null,"hero-art"),im=artworkImage(daily),cap=node("figcaption"),actions=node("div",null,"actions");copy.append(node("p",t("collection"),"eyebrow"),node("h1",t("welcome")),node("p",t("intro")),node("span",t("beta"),"badge"));actions.append(button(t("cases"),()=>go("cases"),"primary"),button(t("routes"),()=>go("routes")));copy.append(actions);cap.append(node("span",t("dailyLabel"),"eyebrow"),node("strong",loc(daily.artwork.title)),node("span",loc(daily.artwork.artist)+" · "+loc(daily.artwork.date)),link(t("source"),daily.artwork.sourceUrl));im.addEventListener("error",()=>im.replaceWith(node("p",t("imageError"))));figure.append(im,cap);hero.append(copy,figure);const metrics=node("section",null,"metrics"),free=data.cases.filter(c=>c.access==="FREE"),done=completion(free,prefs.progress);metrics.append(metric(free.length,t("available")),metric(free.reduce((sum,c)=>sum+c.questions.length,0),t("questions")),metric(data.routes.length,t("routeCount")),metric(new Set(free.map(c=>c.artwork.metObjectId)).size,t("works")));const day=node("section",null,"daily-panel panel");day.append(node("p",t("daily"),"eyebrow"),node("h2",loc(daily.title)),node("p",loc(daily.subtitle)),button(t("start"),()=>go("case",daily.id),"primary"));const progress=node("section",null,"panel"),bar=node("progress");bar.max=done.total;bar.value=done.count;bar.setAttribute("aria-label",t("stats"));progress.append(node("h2",t("stats")),node("p",done.count+" / "+done.total),bar,button(t("museum"),()=>go("museum")));main.append(hero,metrics,day,progress)}
function routeList(){main.append(node("h1",t("routes")));const grid=node("div",null,"grid");for(const r of data.routes){const a=node("article",null,"card exhibit-card"),entries=r.caseIds.map(id=>byId.get(id)).filter(c=>c?.access==="FREE"),done=completion(entries,prefs.progress),bar=node("progress");bar.max=done.total||1;bar.value=done.count;bar.setAttribute("aria-label",t("completed"));if(entries[0])a.append(thumbnail(entries[0]));const open=button(t("open"),()=>go("route",r.id));open.setAttribute("aria-label",t("open")+" "+loc(r.title));a.append(node("h2",loc(r.title)),node("p",loc(r.description)),node("p",entries.length+" / "+r.caseIds.length+" · "+t("free")),node("p",t("completed")+": "+done.count+" / "+done.total,"muted"),bar,open);grid.append(a)}main.append(grid)}
function back(c){const route=c?.routeIds?.[0];go(route?"route":"cases",route)}
function showCase(c){if(!c){main.append(node("p",t("noResults")));return}main.append(button(t("back"),()=>back(c)),node("h1",loc(c.title)));if(c.access!=="FREE"){main.append(section("ARTCLUE+",t("premium")));return}if(!session||session.id!==c.id)session={id:c.id,phase:"intro",index:0,selected:null,checked:false,correct:0};const s=session,layout=node("div",null,"work"),pane=node("div");layout.append(art(c,s.phase==="result"),pane);main.append(layout);if(s.phase==="intro"){const info=node("div",null,"case-facts");info.append(node("span",t("mode")+": "+t(c.mode)),node("span",t("difficulty")+": "+t(c.difficulty)));pane.append(node("p",loc(c.subtitle)),info,section(t("objective"),loc(c.learningObjective)),section(t("clue"),loc(c.openingClue)),button(t("start"),()=>{s.phase="quiz";render();main.focus()},"primary"),saveButton(c));return}if(s.phase==="result"){pane.append(node("h2",t("result")+": "+scorePercent(s.correct,c.questions.length)+"%"),node("p",loc(c.evidenceReveal)),node("p",t("best")+": "+progressOf(c.id).best+"% · "+t("attempts")+": "+progressOf(c.id).attempts),saveButton(c),button(t("again"),()=>{session=null;render();main.focus()}));return}const q=c.questions[s.index],pr=node("progress");pr.max=c.questions.length;pr.value=s.index+(s.checked?1:0);pr.setAttribute("aria-label",t("question"));pane.append(node("p",t("question")+" "+(s.index+1)+" / "+c.questions.length),pr,node("h2",loc(q.prompt)));const opts=node("div",null,"options"),verify=button(t("check"),()=>{if(s.checked||s.selected===null)return;s.checked=true;if(s.selected===q.correctIndex)s.correct++;render();document.getElementById("feedback")?.focus()},"primary");verify.disabled=s.selected===null;for(const [i,o] of q.options.entries()){const b=button(loc(o),()=>{s.selected=i;for(const [j,x] of [...opts.children].entries())x.setAttribute("aria-pressed",String(i===j));verify.disabled=false},"option");b.setAttribute("aria-pressed",String(s.selected===i));if(s.checked){b.disabled=true;if(i===q.correctIndex)b.classList.add("correct");else if(i===s.selected)b.classList.add("incorrect")}opts.append(b)}pane.append(opts);if(!s.checked){pane.append(verify);return}const feedback=node("div",null,"feedback");feedback.id="feedback";feedback.tabIndex=-1;feedback.append(node("strong",t(s.selected===q.correctIndex?"correct":"incorrect")),node("p",t("answer")+": "+loc(q.options[q.correctIndex])),node("p",loc(q.feedback)));if(q.sourceUrl)feedback.append(link(t("evidenceSource"),q.sourceUrl));pane.append(feedback,button(t(s.index+1===c.questions.length?"showResult":"next"),()=>{if(s.index+1===c.questions.length){prefs.progress[c.id]=record(progressOf(c.id),scorePercent(s.correct,c.questions.length));persist();s.phase="result"}else{s.index++;s.checked=false;s.selected=null}render();main.focus()},"primary"))}
function achievements() {
  const progress = achievementProgress(data.cases, data.routes, prefs.progress);
  const labels = [];
  if (progress.started) labels.push(t("achievementFirst"));
  if (progress.perfect) labels.push(t("achievementPerfect"));
  for (const id of progress.finishedRoutes) {
    const route = data.routes.find(entry => entry.id === id);
    labels.push(t("achievementRoute") + " · " + loc(route.title));
  }
  if (!labels.length) return;
  const panel = node("section", null, "panel");
  const list = node("ul");
  for (const label of labels) list.append(node("li", label));
  panel.append(node("h2", t("achievements")), list);
  main.append(panel);
}
function museum(){main.append(node("h1",t("museum")));achievements();const saved=data.cases.filter(c=>c.access==="FREE"&&progressOf(c.id).saved),grid=node("div",null,"grid");if(!saved.length){main.append(node("p",t("emptyMuseum")));return}main.append(node("p",t("savedCount")+": "+saved.length,"muted"));for(const c of saved){const a=node("article",null,"card");a.append(node("h2",loc(c.artwork.title)),art(c,true),button(t("open"),()=>go("case",c.id)),saveButton(c));grid.append(a)}main.append(grid)}
function render(){renderHeader();if(!data)return;main.replaceChildren();if(storageFailed){const warning=node("p",t("storageError"));warning.setAttribute("role","status");main.append(warning)}switch(page.type){case "home":home();break;case "cases":main.append(node("h1",t("cases")),listing(data.cases.filter(c=>!c.routeIds.length)));break;case "routes":routeList();break;case "route":{const r=data.routes.find(x=>x.id===page.id);main.append(button(t("back"),()=>go("routes")));if(r)main.append(node("h1",loc(r.title)),node("p",loc(r.description)),listing(r.caseIds.map(id=>byId.get(id)).filter(Boolean)));else main.append(node("p",t("noResults")));break}case "case":showCase(byId.get(page.id));break;case "museum":museum();break;case "about":main.append(node("h1",t("about")),node("p",t("beta")),node("p",t("privacy")),node("p",t("hosting")),node("p",t("credits")),node("p",t("premium")),link(t("source"),"https://www.metmuseum.org/about-the-met/policies-and-documents/open-access"));break}}
$("language").addEventListener("change",e=>{prefs.language=e.target.value==="en"?"en":"el";persist();render()});$("theme").addEventListener("click",()=>{prefs.theme=prefs.theme==="dark"?"light":"dark";persist();render()});$("skip").addEventListener("click",e=>{e.preventDefault();main.focus()});window.addEventListener("hashchange",()=>{if(data)navigate()});
renderHeader();try{const res=await fetch("./content.json");if(!res.ok)throw Error("HTTP "+res.status);data=await res.json();byId=new Map(data.cases.map(c=>[c.id,c]));main.setAttribute("aria-busy","false");navigate();if("serviceWorker"in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{})}catch{main.setAttribute("aria-busy","false");main.replaceChildren(node("p",t("loadError")),button(t("retry"),()=>location.reload()))}
