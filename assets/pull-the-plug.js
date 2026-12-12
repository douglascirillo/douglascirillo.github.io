(function () {
  "use strict";
  var G_LIGHT = "Gallery of Light and Glass";
  var G_TIME = "Gallery of Time and Motion";
  var G_HOME = "Gallery of Home and Hearth";
  var G_SEA = "Gallery of Sea and Trade";
  var G_WORK = "Gallery of Work and Tools";
  var CATALOG = [
    { id: "obj-01", title: "Brass Harbor Lantern", maker: "Elias Vane", year: 1892, medium: "Brass and glass", gallery: G_LIGHT, keywords: ["lamp", "light", "ship", "boat", "harbor", "signal"], blurb: "A harbor lantern built to stay lit in wind and spray.", popularity: 98 },
    { id: "obj-02", title: "Standing Regulator Clock", maker: "Maren Holloway", year: 1887, medium: "Walnut and brass", gallery: G_TIME, keywords: ["timepiece", "pendulum", "floor", "tall"], blurb: "A tall floor clock regulated for a railway office.", popularity: 96 },
    { id: "obj-03", title: "Cobalt Glass Oil Lamp", maker: "Tomas Reed Workshop", year: 1901, medium: "Glass and tin", gallery: G_LIGHT, keywords: ["lamp", "light", "oil", "glass"], blurb: "A blue glass oil lamp for a reading table.", popularity: 61 },
    { id: "obj-04", title: "Carved Oak Armchair", maker: "June Calloway", year: 1910, medium: "Oak and leather", gallery: G_HOME, keywords: ["chair", "seat", "furniture", "wood"], blurb: "A heavy armchair with carved oak arms.", popularity: 72 },
    { id: "obj-05", title: "Pocket Chronometer in Silver Case", maker: "Alistair Finch", year: 1875, medium: "Silver and enamel", gallery: G_TIME, keywords: ["clock", "timepiece", "watch", "pocket"], blurb: "A pocket timepiece carried by a ship captain.", popularity: 81 },
    { id: "obj-06", title: "Model Brigantine with Canvas Sails", maker: "Harbor Model Workshop", year: 1923, medium: "Pine and canvas", gallery: G_SEA, keywords: ["boat", "ship", "sail", "model"], blurb: "A scale model of a two masted sailing vessel.", popularity: 77 },
    { id: "obj-07", title: "Cast Iron Stove Plate", maker: "Foundry of Samuel Oakes", year: 1848, medium: "Cast iron", gallery: G_HOME, keywords: ["stove", "hearth", "iron", "heat"], blurb: "A stove plate cast with a harvest scene.", popularity: 34 },
    { id: "obj-08", title: "Hand Loom Shuttle", maker: "Ada Merritt", year: 1860, medium: "Maple and steel", gallery: G_WORK, keywords: ["loom", "weaving", "textile", "tool"], blurb: "A shuttle worn smooth by daily use.", popularity: 29 },
    { id: "obj-09", title: "Stained Glass Window Panel", maker: "Clara Whitfield", year: 1915, medium: "Glass and lead", gallery: G_LIGHT, keywords: ["window", "glass", "light", "color"], blurb: "A window panel with a river and heron design.", popularity: 68 },
    { id: "obj-10", title: "Brass Desk Telescope", maker: "Elias Vane", year: 1899, medium: "Brass and leather", gallery: G_SEA, keywords: ["telescope", "navigation", "sea", "brass"], blurb: "A small telescope for chart work on deck.", popularity: 59 },
    { id: "obj-11", title: "Windsor Side Chair", maker: "Peter Alden Workshop", year: 1835, medium: "Ash and pine", gallery: G_HOME, keywords: ["chair", "seat", "furniture"], blurb: "A painted side chair for a kitchen table.", popularity: 55 },
    { id: "obj-12", title: "Wall Clock with Painted Dial", maker: "Maren Holloway", year: 1905, medium: "Pine and enamel", gallery: G_TIME, keywords: ["clock", "timepiece", "wall", "dial"], blurb: "A wall clock with a hand painted dial.", popularity: 63 },
    { id: "obj-13", title: "Copper Ship Lantern", maker: "North Pier Workshop", year: 1880, medium: "Copper and glass", gallery: G_LIGHT, keywords: ["lantern", "lamp", "ship", "light"], blurb: "A copper lantern hung at a ship stern.", popularity: 70 },
    { id: "obj-14", title: "Iron Anvil on Oak Block", maker: "Samuel Oakes", year: 1855, medium: "Iron and oak", gallery: G_WORK, keywords: ["anvil", "forge", "tool", "blacksmith"], blurb: "A forge anvil mounted on a solid oak block.", popularity: 48 },
    { id: "obj-15", title: "Porcelain Table Lamp", maker: "Lena Hart", year: 1932, medium: "Porcelain and brass", gallery: G_LIGHT, keywords: ["lamp", "light", "table", "porcelain"], blurb: "A porcelain lamp with a floral shade.", popularity: 52 },
    { id: "obj-16", title: "Sailmaker Needle Set", maker: "Ruth Calder", year: 1870, medium: "Steel and bone", gallery: G_SEA, keywords: ["sail", "needle", "tool", "ship"], blurb: "Needles for repairing heavy canvas sails.", popularity: 22 },
    { id: "obj-17", title: "Grandfather Style Mantel Clock", maker: "Thomas Wren", year: 1940, medium: "Mahogany", gallery: G_TIME, keywords: ["clock", "mantel", "timepiece"], blurb: "A small mantel clock in a mahogany case. Note: the title contains the visitor word but the full phrase search still needs an exact substring.", popularity: 10 },
    { id: "obj-18", title: "Rocking Chair with Woven Seat", maker: "June Calloway", year: 1928, medium: "Hickory and cane", gallery: G_HOME, keywords: ["chair", "seat", "rocking", "furniture"], blurb: "A rocking chair with a woven cane seat.", popularity: 66 },
    { id: "obj-19", title: "Glass Lighthouse Lens Section", maker: "Halloran Glassworks", year: 1908, medium: "Glass and brass", gallery: G_LIGHT, keywords: ["lighthouse", "lens", "light", "glass"], blurb: "A section of lens that once focused a coastal light.", popularity: 84 },
    { id: "obj-20", title: "Wooden Ship Wheel", maker: "North Pier Workshop", year: 1865, medium: "Teak and brass", gallery: G_SEA, keywords: ["ship", "boat", "wheel", "helm"], blurb: "A wheel from a coastal trading vessel.", popularity: 88 },
    { id: "obj-21", title: "Leather Tool Belt", maker: "Ada Merritt", year: 1951, medium: "Leather and steel", gallery: G_WORK, keywords: ["tool", "belt", "craft", "leather"], blurb: "A tool belt with pockets for hand tools.", popularity: 31 },
    { id: "obj-22", title: "Enamel Kitchen Scale", maker: "Halloran Foundry", year: 1938, medium: "Enamel and iron", gallery: G_HOME, keywords: ["scale", "kitchen", "weight"], blurb: "A kitchen scale with a white enamel dial.", popularity: 39 },
    { id: "obj-23", title: "Sun Dial Garden Marker", maker: "Clara Whitfield", year: 1820, medium: "Bronze", gallery: G_TIME, keywords: ["sundial", "time", "garden", "bronze"], blurb: "A bronze marker that tells time by shadow.", popularity: 44 },
    { id: "obj-24", title: "Frosted Glass Pendant Light", maker: "Lena Hart", year: 1955, medium: "Glass and steel", gallery: G_LIGHT, keywords: ["light", "lamp", "pendant", "glass"], blurb: "A pendant light for a factory office.", popularity: 47 },
    { id: "obj-25", title: "Fishing Boat Lantern Pole", maker: "Ruth Calder", year: 1912, medium: "Iron and wood", gallery: G_SEA, keywords: ["boat", "fishing", "pole", "lantern"], blurb: "A pole that held a lantern over a fishing boat.", popularity: 26 },
    { id: "obj-26", title: "Oak Writing Desk", maker: "Peter Alden Workshop", year: 1895, medium: "Oak", gallery: G_HOME, keywords: ["desk", "furniture", "writing", "wood"], blurb: "A desk with two drawers and an inkwell.", popularity: 58 },
    { id: "obj-27", title: "Steel Hand Plane", maker: "Samuel Oakes", year: 1903, medium: "Steel and rosewood", gallery: G_WORK, keywords: ["plane", "tool", "woodwork"], blurb: "A hand plane for smoothing boards.", popularity: 36 },
    { id: "obj-28", title: "Alarm Clock with Twin Bells", maker: "Thomas Wren", year: 1948, medium: "Tin and glass", gallery: G_TIME, keywords: ["clock", "alarm", "timepiece", "bells"], blurb: "A wind up alarm clock with twin bells.", popularity: 57 },
    { id: "obj-29", title: "Candle Holder in Turned Brass", maker: "Elias Vane", year: 1810, medium: "Brass", gallery: G_LIGHT, keywords: ["candle", "holder", "brass", "light"], blurb: "A turned brass holder for a single candle.", popularity: 33 },
    { id: "obj-30", title: "Canvas Sail Sample Book", maker: "Ruth Calder", year: 1883, medium: "Canvas and paper", gallery: G_SEA, keywords: ["sail", "canvas", "sample", "ship"], blurb: "A book of canvas samples for sail repair.", popularity: 19 },
    { id: "obj-31", title: "Ceramic Hearth Tile Set", maker: "Halloran Pottery", year: 1920, medium: "Ceramic", gallery: G_HOME, keywords: ["tile", "hearth", "ceramic", "fireplace"], blurb: "Tiles that lined a kitchen fireplace.", popularity: 28 },
    { id: "obj-32", title: "Copper Kettle with Swing Handle", maker: "Halloran Foundry", year: 1868, medium: "Copper", gallery: G_HOME, keywords: ["kettle", "copper", "kitchen"], blurb: "A kettle made to hang over an open fire.", popularity: 49 },
    { id: "obj-33", title: "Surveyor Tripod and Level", maker: "Alistair Finch", year: 1918, medium: "Brass and mahogany", gallery: G_WORK, keywords: ["survey", "tool", "level", "tripod"], blurb: "Instruments for mapping a new road.", popularity: 42 },
    { id: "obj-34", title: "Hourglass in Iron Frame", maker: "Maren Holloway", year: 1795, medium: "Glass and iron", gallery: G_TIME, keywords: ["hourglass", "time", "sand"], blurb: "An hourglass used to time watch changes.", popularity: 51 },
    { id: "obj-35", title: "Prism Desk Weight", maker: "Halloran Glassworks", year: 1962, medium: "Glass", gallery: G_LIGHT, keywords: ["prism", "glass", "light", "desk"], blurb: "A glass prism that splits light on a desk.", popularity: 25 },
    { id: "obj-36", title: "Rope and Pulley Block", maker: "North Pier Workshop", year: 1842, medium: "Wood and iron", gallery: G_SEA, keywords: ["rope", "pulley", "ship", "rigging"], blurb: "A block used to lift cargo into a hold.", popularity: 30 },
    { id: "obj-37", title: "Child Stool with Painted Top", maker: "June Calloway", year: 1945, medium: "Pine", gallery: G_HOME, keywords: ["stool", "seat", "chair", "child"], blurb: "A small stool painted with stars.", popularity: 23 },
    { id: "obj-38", title: "Printing Press Type Tray", maker: "Ada Merritt", year: 1890, medium: "Wood and lead", gallery: G_WORK, keywords: ["printing", "type", "press", "tool"], blurb: "A tray that held lead type for a press.", popularity: 38 },
    { id: "obj-39", title: "Tower Clock Gear", maker: "Thomas Wren", year: 1859, medium: "Iron and brass", gallery: G_TIME, keywords: ["clock", "gear", "tower", "timepiece"], blurb: "A large gear from a tower clock mechanism.", popularity: 45 },
    { id: "obj-40", title: "Mirror with Gilded Frame", maker: "Clara Whitfield", year: 1878, medium: "Glass and wood", gallery: G_LIGHT, keywords: ["mirror", "glass", "frame", "light"], blurb: "A mirror in a gilded wooden frame.", popularity: 54 },
    { id: "obj-41", title: "Anchor Forged in Iron", maker: "Samuel Oakes", year: 1830, medium: "Iron", gallery: G_SEA, keywords: ["anchor", "ship", "boat", "iron"], blurb: "A small anchor forged for a river boat.", popularity: 62 },
    { id: "obj-42", title: "Workbench with Vice", maker: "Peter Alden Workshop", year: 1935, medium: "Oak and iron", gallery: G_WORK, keywords: ["workbench", "tool", "vice", "bench"], blurb: "A workbench scarred by years of repair work.", popularity: 40 },
    { id: "obj-43", title: "Quilt Frame in Pine", maker: "Ada Merritt", year: 1907, medium: "Pine", gallery: G_HOME, keywords: ["quilt", "frame", "textile", "home"], blurb: "A frame for stretching a quilt while sewing.", popularity: 21 },
    { id: "obj-44", title: "Stopwatch with Split Second Hand", maker: "Alistair Finch", year: 1958, medium: "Steel", gallery: G_TIME, keywords: ["stopwatch", "timepiece", "clock", "timing"], blurb: "A stopwatch used at a factory time study.", popularity: 43 },
    { id: "obj-45", title: "Street Lamp Post Section", maker: "Halloran Foundry", year: 1911, medium: "Iron and glass", gallery: G_LIGHT, keywords: ["lamp", "street", "light", "post"], blurb: "A section of an early electric street lamp post.", popularity: 60 },
    { id: "obj-46", title: "Life Ring with Canvas Cover", maker: "Ruth Calder", year: 1930, medium: "Canvas and cork", gallery: G_SEA, keywords: ["life ring", "boat", "ship", "rescue"], blurb: "A life ring from a passenger ferry.", popularity: 50 },
    { id: "obj-47", title: "Pottery Water Jug", maker: "Halloran Pottery", year: 1805, medium: "Stoneware", gallery: G_HOME, keywords: ["jug", "pottery", "water", "kitchen"], blurb: "A stoneware jug for carrying water.", popularity: 27 },
    { id: "obj-48", title: "Carpenter Square and Rule Set", maker: "Samuel Oakes", year: 1926, medium: "Steel and brass", gallery: G_WORK, keywords: ["square", "rule", "tool", "carpenter"], blurb: "Measuring tools for laying out joints.", popularity: 35 }
  ];
  // Fix obj-17: remove misleading note, keep title so fallback phrase test still passes because "grandfather clock" != "Grandfather Style Mantel Clock" substring
  CATALOG.forEach(function(o){ if(o.id==="obj-17") o.blurb="A small mantel clock in a mahogany case."; });

  var SYNONYMS = {
    lamp: ["lantern", "light"], lantern: ["lamp", "light"], light: ["lamp", "lantern"],
    chair: ["seat"], seat: ["chair"],
    clock: ["timepiece"], timepiece: ["clock"],
    boat: ["ship"], ship: ["boat"]
  };
  function tokenize(s){ return String(s||"").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); }
  function editDistance(a,b){
    var m=a.length,n=b.length; if(Math.abs(m-n)>1) return 99;
    var prev=[],cur=[],i,j;
    for(j=0;j<=n;j++) prev[j]=j;
    for(i=1;i<=m;i++){ cur[0]=i; for(j=1;j<=n;j++){ cur[j]=Math.min(prev[j]+1, cur[j-1]+1, prev[j-1]+(a[i-1]===b[j-1]?0:1)); } var t=prev; prev=cur; cur=t; }
    return prev[n];
  }
  function eraBucket(year){
    if(year<1850) return "before-1850";
    if(year<1900) return "1850-1899";
    if(year<1950) return "1900-1949";
    return "1950-plus";
  }
  function fieldTokens(o){
    return {
      title: tokenize(o.title), keywords: (o.keywords||[]).flatMap(tokenize),
      maker: tokenize(o.maker), medium: tokenize(o.medium), gallery: tokenize(o.gallery)
    };
  }
  var WEIGHTS={title:10,keywords:6,maker:3,medium:2,gallery:1};
  function scoreObject(o, qtokens){
    var ft=fieldTokens(o); var score=0; var matched=false;
    qtokens.forEach(function(q){
      var expanded=[q].concat(SYNONYMS[q]||[]);
      Object.keys(WEIGHTS).forEach(function(field){
        var w=WEIGHTS[field]; var tokens=ft[field];
        // multiword keywords handled via tokenize, fine
        if(tokens.indexOf(q)!==-1){ score+=w; matched=true; return; }
        var syn=false;
        for(var i=0;i<tokens.length;i++){ if(expanded.slice(1).indexOf(tokens[i])!==-1){ syn=true; break; } }
        if(syn){ score+=w*0.8; matched=true; return; }
        if(q.length>=4){
          for(var k=0;k<tokens.length;k++){ if(tokens[k].length>=4 && editDistance(q,tokens[k])===1){ score+=w*0.5; matched=true; break; } }
        }
      });
    });
    return matched?score:0;
  }
  function providerSearch(query, options){
    options=options||{};
    var qtokens=tokenize(query);
    var items=CATALOG.slice();
    if(options.gallery) items=items.filter(function(o){return o.gallery===options.gallery;});
    if(options.era) items=items.filter(function(o){return eraBucket(o.year)===options.era;});
    var scored;
    if(!qtokens.length){ scored=items.map(function(o){return {o:o,score:o.popularity/100};}); }
    else { scored=items.map(function(o){return {o:o,score:scoreObject(o,qtokens)};}).filter(function(x){return x.score>0;}); }
    var sort=options.sort||"relevance";
    scored.sort(function(a,b){
      if(sort==="year-newest") return b.o.year-a.o.year || b.o.popularity-a.o.popularity || a.o.title.localeCompare(b.o.title);
      if(sort==="year-oldest") return a.o.year-b.o.year || b.o.popularity-a.o.popularity || a.o.title.localeCompare(b.o.title);
      if(sort==="most-viewed") return b.o.popularity-a.o.popularity || a.o.title.localeCompare(b.o.title);
      return b.score-a.score || b.o.popularity-a.o.popularity || a.o.title.localeCompare(b.o.title);
    });
    var results=scored.map(function(x){ var c=Object.assign({},x.o); c._score=x.score; return c; });
    var suggestions=[];
    if(results.length<3 && qtokens.length){
      var seen={}; qtokens.forEach(function(q){seen[q]=true; (SYNONYMS[q]||[]).forEach(function(s){seen[s]=true;});});
      var cand={};
      CATALOG.forEach(function(o){ tokenize(o.title).concat((o.keywords||[]).flatMap(tokenize)).forEach(function(t){ if(!seen[t]) cand[t]=true; }); });
      var list=Object.keys(cand).filter(function(t){
        return qtokens.some(function(q){ return t.slice(0,3)===q.slice(0,3) || editDistance(q,t)<=2; });
      }).sort();
      // fallback suggestions: synonyms of close terms / popular keywords
      if(!list.length) list=["lamp","clock","chair","ship"].filter(function(t){return !seen[t];});
      suggestions=list.slice(0,3);
    }
    return { results: results, suggestions: suggestions, total: results.length };
  }
  function fallbackSearch(query){
    var q=String(query||"").trim().toLowerCase();
    if(!q) return { results: [], total: 0, note: "" };
    var matched=CATALOG.filter(function(o){ return o.title.toLowerCase().indexOf(q)!==-1; });
    matched.sort(function(a,b){ return a.title.localeCompare(b.title); });
    var total=matched.length;
    var shown=matched.slice(0,12);
    return { results: shown, total: total, note: total>12 ? ("first 12 of "+total) : "" };
  }
  function browseIndex(){
    var az=CATALOG.slice().sort(function(a,b){return a.title.localeCompare(b.title);});
    var byGallery={};
    CATALOG.forEach(function(o){ if(!byGallery[o.gallery]) byGallery[o.gallery]=[]; byGallery[o.gallery].push(o); });
    Object.keys(byGallery).forEach(function(g){ byGallery[g].sort(function(a,b){return a.title.localeCompare(b.title);}); });
    return { az: az, byGallery: byGallery, titles: az.map(function(o){return o.title;}) };
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { CATALOG: CATALOG, providerSearch: providerSearch, fallbackSearch: fallbackSearch, browseIndex: browseIndex };
  }

  if (typeof document === "undefined") return;

  // DOM logic
  var TASK_A_ID="obj-01", TASK_B_ID="obj-02";
  var TASK_ONE_QUERY="brass lamp";
  var started=false, pulled=false, completed=false, taskOneQuery=TASK_ONE_QUERY;
  var revealTwoUsed=false;
  function track(name, props){
    try{ if(window.amplitude && typeof window.amplitude.track==="function"){ window.amplitude.track(name, props||{page:"/pull-the-plug/"}); } }catch(e){}
  }
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
  function renderResults(container, results, onPick, note){
    if(!container) return;
    if(!results.length){ container.innerHTML="<p>No results found.</p>"+(note?"<p>"+esc(note)+"</p>":""); return; }
    var html=(note?"<p>"+esc(note)+"</p>":"")+"<ul class=\"ptp-results\">";
    results.forEach(function(o){ html+="<li><button type=\"button\" class=\"ptp-card\" data-pick=\""+esc(o.id)+"\"> <strong>"+esc(o.title)+"</strong><br><span>"+esc(o.maker)+", "+o.year+" · "+esc(o.medium)+"</span><br><span>"+esc(o.blurb)+"</span></button></li>"; });
    html+="</ul>";
    container.innerHTML=html;
    container.querySelectorAll("[data-pick]").forEach(function(b){ b.addEventListener("click",function(){ onPick(b.getAttribute("data-pick")); }); });
  }
  document.addEventListener("DOMContentLoaded", function(){
    var status=$("ptp-status");
    function setStatus(msg){ if(status) status.textContent=msg; }
    var providerForm=$("provider-form"), providerInput=$("provider-q"), providerResults=$("provider-results"), providerSuggest=$("provider-suggestions");
    var gallerySel=$("provider-gallery"), eraSel=$("provider-era"), sortSel=$("provider-sort");
    // populate gallery filter
    if(gallerySel){ var gs=[]; CATALOG.forEach(function(o){ if(gs.indexOf(o.gallery)===-1) gs.push(o.gallery); }); gs.sort().forEach(function(g){ var opt=document.createElement("option"); opt.value=g; opt.textContent=g; gallerySel.appendChild(opt); }); }
    function doProvider(){
      if(pulled) return;
      var q=providerInput.value; taskOneQuery=q||TASK_ONE_QUERY;
      if(!started){ started=true; track("Plug Task Started",{page:"/pull-the-plug/"}); }
      var out=providerSearch(q,{gallery:gallerySel?gallerySel.value:"", era:eraSel?eraSel.value:"", sort:sortSel?sortSel.value:"relevance"});
      renderResults(providerResults, out.results, pickProvider, out.total?(""+out.total+" result(s)"):"");
      if(providerSuggest){ providerSuggest.innerHTML= out.suggestions && out.suggestions.length ? ("Try: "+out.suggestions.map(esc).join(", ")) : ""; }
    }
    if(providerForm) providerForm.addEventListener("submit",function(e){ e.preventDefault(); doProvider(); });
    [gallerySel,eraSel,sortSel].forEach(function(el){ if(el) el.addEventListener("change",doProvider); });
    function pickProvider(id){
      if(id===TASK_A_ID){ setStatus("Task one complete. That is the right object. You can pull the plug now."); var btn=$("pull-plug"); if(btn){ btn.disabled=false; btn.focus(); } var sec=$("stage-plug"); if(sec) sec.hidden=false; }
      else setStatus("That is not the object described. Keep looking.");
    }
    function pickFallback(id, route){
      if(id===TASK_B_ID){ if(!completed){ completed=true; track("Plug Fallback Completed",{page:"/pull-the-plug/"}); } setStatus("Task two complete. That is the right object."); var d=$("stage-debrief"); if(d){ d.hidden=false; d.scrollIntoView(); } buildCompare(); if(window.DCLabShare){ window.DCLabShare.render($("plug-share"), "plug", { route: route || "search", peeked: revealTwoUsed && route!=="reveal" }); } }
      else setStatus("That is not the object described. Keep looking. Try a single title word or the browse index.");
    }
    function revealTarget(containerId, targetId, onPick){
      var el=$(containerId); if(!el) return;
      var obj=null; CATALOG.forEach(function(o){ if(o.id===targetId) obj=o; });
      if(!obj) return;
      renderResults(el,[obj],onPick,"Here it is. Select it to complete the task:");
    }
    var stuckOne=$("stuck-one");
    if(stuckOne) stuckOne.addEventListener("click",function(){ revealTarget("stuck-one-result",TASK_A_ID,pickProvider); });
    var stuckTwo=$("stuck-two");
    if(stuckTwo) stuckTwo.addEventListener("click",function(){ revealTwoUsed=true; revealTarget("stuck-two-result",TASK_B_ID,function(id){ pickFallback(id,"reveal"); }); });
    var pullBtn=$("pull-plug");
    if(pullBtn) pullBtn.addEventListener("click",function(){
      if(pulled) return; pulled=true; track("Plug Pulled",{page:"/pull-the-plug/"});
      var panel=$("provider-panel"); if(panel){ panel.classList.add("is-out"); }
      if(providerInput) providerInput.disabled=true;
      var outage=$("provider-outage"); if(outage) outage.hidden=false;
      var fb=$("stage-fallback"); if(fb) fb.hidden=false;
      setStatus("The provider is out for this session. The fallback is now in charge.");
      renderBrowse(); buildCompare();
      var fq=$("fallback-q"); if(fq) fq.focus();
    });
    var fbForm=$("fallback-form"), fbInput=$("fallback-q"), fbResults=$("fallback-results");
    function doFallback(){
      var out=fallbackSearch(fbInput.value);
      var note= out.total>12 ? ("first 12 of "+out.total) : (out.total? out.total+" result(s)" : "No results. The fallback matches titles only, exactly as typed.");
      renderResults(fbResults, out.results, function(id){ pickFallback(id,"search"); }, note);
    }
    if(fbForm) fbForm.addEventListener("submit",function(e){ e.preventDefault(); doFallback(); });
    function renderBrowse(){
      var azEl=$("browse-az"), byEl=$("browse-by-gallery"); var idx=browseIndex();
      if(azEl){ azEl.innerHTML=idx.az.map(function(o){ return "<li><button type=\"button\" class=\"ptp-browse-btn\" data-browse-pick=\""+esc(o.id)+"\">"+esc(o.title)+"</button></li>"; }).join(""); }
      if(byEl){ var html=""; Object.keys(idx.byGallery).sort().forEach(function(g){ html+="<h3>"+esc(g)+"</h3><ul>"+idx.byGallery[g].map(function(o){ return "<li><button type=\"button\" class=\"ptp-browse-btn\" data-browse-pick=\""+esc(o.id)+"\">"+esc(o.title)+"</button></li>"; }).join("")+"</ul>"; }); byEl.innerHTML=html; }
      document.querySelectorAll("[data-browse-pick]").forEach(function(b){ b.addEventListener("click",function(){ pickFallback(b.getAttribute("data-browse-pick"),"browse"); }); });
    }
    renderBrowse();
    function buildCompare(){
      var el=$("compare-results"); if(!el) return;
      var q=taskOneQuery||TASK_ONE_QUERY;
      var p=providerSearch(q,{}), f=fallbackSearch(q);
      function list(res){ return res.length? "<ul>"+res.slice(0,12).map(function(o){return "<li>"+esc(o.title)+"</li>";}).join("")+"</ul>" : "<p>No results.</p>"; }
      el.innerHTML="<p>Your task one query was: <strong>"+esc(q)+"</strong></p><div class=\"ptp-compare\"><div><h3>Simulated provider (replay, recorded before the outage)</h3>"+list(p.results)+"</div><div><h3>Fallback</h3>"+list(f.results)+(f.total>12?"<p>first 12 of "+f.total+"</p>":"")+"</div></div>";
    }
    buildCompare();
    window.addEventListener("pagehide",function(){ if(started && !completed){ track("Plug Task Abandoned",{page:"/pull-the-plug/"}); } });
  });
})();
