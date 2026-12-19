"use strict";
const $ = id => document.getElementById(id);
const verdicts = ["meets","misses","uncertain"];
const digest = "ea234c24071cf2eb302392089d5a53f9839d107d57794926d5333087b278aeef";
const storage = "artist-review:" + digest;
let study, images, draft, saved;
const blank = () => ({lang:"am",index:0,answers:{},notes:{},practice:"",more:"",name:"",attest:false});
const t = (am,en) => draft.lang === "am" ? am : en;
function valid(d) {
  if (!d || !["am","en"].includes(d.lang) || !Number.isInteger(d.index) || d.index<0 ||
      d.index>study.cases.length || typeof d.attest!=="boolean" ||
      !["name","practice","more"].every(k=>typeof d[k]==="string" && d[k].length<=(k==="name"?80:2000))) return false;
  const cases = new Map(study.cases.map(c=>[c.id,c]));
  const record = x => x && typeof x==="object" && !Array.isArray(x);
  return record(d.notes) && record(d.answers) &&
    Object.entries(d.notes).every(([id,v])=>cases.has(id)&&typeof v==="string"&&v.length<=2000) &&
    Object.entries(d.answers).every(([id,row])=>cases.has(id)&&record(row)&&
      Object.entries(row).every(([k,v])=>cases.get(id).criteria.some(c=>c.id===k)&&verdicts.includes(v)));
}
function save() {
  try { localStorage.setItem(storage,JSON.stringify(draft)); saved=true; }
  catch { saved=false; }
  $("saved").textContent=saved?t("በዚህ አሳሽ ላይ ተቀምጧል። ለመቀጠል ይህንኑ ሊንክ ይክፈቱ።","Saved in this browser. Reopen the same link to continue."):
    t("እዚህ ማስቀመጥ አልተቻለም። ከመውጣትዎ በፊት ረቂቁን ያውርዱ።","Storage unavailable. Download a draft before leaving.");
}
function progress() {
  const n=Object.values(draft.answers).reduce((sum,row)=>sum+Object.keys(row).length,0);
  $("count").textContent=n+" / 350 "+t("መልሶች","answers");
  $("bar").value=n;
}
function update() { $("alert").textContent=""; draft.attest=false; $("attest").checked=false; save(); progress(); }
function warn(text) { $("alert").textContent=text; $("alert").focus(); }
function el(tag,text) { const n=document.createElement(tag); n.textContent=text; return n; }
function showCase(c) {
  const lang=draft.lang;
  $("intent").textContent=c.intent[lang];
  $("art").alt=c.intent[lang];
  $("art").src="data:image/png;base64,"+images[c.id];
  const questions=$("questions");
  questions.replaceChildren();
  const labels=[t("አዎ","Yes"),t("አይ","No"),t("ለመወሰን ያስቸግራል","Hard to tell")];
  for (const [i,rule] of c.criteria.entries()) {
    const group=el("fieldset","");
    group.append(el("legend",(i+1)+". "+rule.question[lang]));
    const options=el("div",""); options.className="options";
    verdicts.forEach((v,j)=>{
      const label=el("label",""), input=el("input","");
      input.type="radio"; input.name=rule.id; input.value=v;
      input.checked=draft.answers[c.id]?.[rule.id]===v;
      input.onchange=()=>{ (draft.answers[c.id]??={})[rule.id]=v; update(); };
      label.append(input,el("span",labels[j])); options.append(label);
    });
    group.append(options); questions.append(group);
  }
  const box=el("details",""), note=el("textarea","");
  const caption=t("ስለዚህ ሥዕል አስተያየት (አማራጭ)","Note on this drawing (optional)");
  note.maxLength=2000; note.value=draft.notes[c.id]||""; note.setAttribute("aria-label",caption);
  note.oninput=()=>{draft.notes[c.id]=note.value;update();};
  box.open=!!note.value; box.append(el("summary",caption),note);questions.append(box);
}
function render() {
  document.documentElement.lang=draft.lang;
  for (const lang of ["am","en"]) $(lang).setAttribute("aria-pressed",String(lang===draft.lang));
  const i=draft.index,c=study.cases[i];
  $("step").textContent=c?t("ሥዕል "+(i+1)+" / 50","Drawing "+(i+1)+" of 50"):t("የመጨረሻ ደረጃ","Finish");
  $("help").open=i===0; $("help").hidden=!c;
  $("how").textContent=t("እንዴት ልገምግም?","How to review");
  $("instructions").textContent=t(
    "50 ሥዕሎች አሉ። በየሥዕሉ ለሰባቱ ጥያቄዎች በራስዎ እይታ ይመልሱ። ከርዕሱ ቀጥሎ የሚጠቀሰው ልዩ ዝርዝር ነው። ለማወቅ ካልቻሉ «ለመወሰን ያስቸግራል» ይምረጡ። መለካት አያስፈልግም። በየ10 ሥዕሎቹ እረፍት መውሰድ ይችላሉ። ለመቀጠል በዚያው መሣሪያና አሳሽ ሊንኩን ይክፈቱ። በመጨረሻ አንድ ፋይል አውርደው ሊንኩን ለላከልዎ ሰው ይላኩ።",
    "Review 50 drawings at your own pace. The heading gives the subject and the detail to look for. Answer seven questions by eye. Choose Hard to tell if the drawing does not give enough information. No measurements needed. Try ten drawings at a time. Resume in the same browser on the same device. At the end, download one file and send it to the person who shared this link.");
  $("work").hidden=!c; $("end").hidden=!!c;
  if(c) showCase(c);
  $("thanks").textContent=t("የመጨረሻ አስተያየት","Final thoughts");
  $("send").textContent=t("አስተያየት መስጠት አማራጭ ነው። መልሶችዎ በራሳቸው አይላኩም። አንዱን የJSON ፋይል አውርደው ሊንኩን ለላከልዎ ሰው በግል ይላኩ።","Advice is optional and kept separate. Nothing is submitted automatically. Download the one JSON file and send it privately to the person who shared this link.");
  $("practiceLabel").textContent=t("ምን ልምምድ ይመክራሉ? (አማራጭ)","What practice would you recommend? (optional)");
  $("moreLabel").textContent=t("ሌላ አስተያየት (አማራጭ)","Other observations (optional)");
  $("nameLabel").textContent=t("ስም ወይም የስም መነሻ ፊደላት","Name or initials");
  $("confirm").textContent=t("ሥዕሎቹን በራሴ ተመልክቼ በግሌ እንደገመገምኩ አረጋግጣለሁ።","I reviewed the drawings myself and answered independently.");
  for(const k of ["practice","more","name"]) $(k).value=draft[k];
  $("attest").checked=draft.attest;
  $("back").disabled=!i; $("back").textContent=t("ተመለስ","Back");
  $("next").textContent=!c?t("መልሶቹን አውርድ","Download answers"):i===49?t("ጨርስ","Finish review"):t("ቀጣይ ሥዕል","Next drawing");
  $("tools").textContent=t("ረቂቁን ማስቀመጥና መቀጠል","Save or restore a draft");
  $("restoreHelp").textContent=t("ረቂቁን ለራስዎ ያስቀምጡ። የመጨረሻውን ፋይል ብቻ ይላኩ።","Keep drafts private. Only send the final answers file.");
  $("backup").textContent=t("ረቂቅ አውርድ","Download draft");
  $("resume").textContent=t("ረቂቅ ክፈት","Restore draft");
  $("alert").textContent=""; progress(); save(); window.scrollTo(0,0);
}
function download(name,obj) {
  const link=el("a","");link.href=URL.createObjectURL(new Blob([JSON.stringify(obj)],{type:"application/json"}));
  link.download=name;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),60000);
}
function next(){
  const i=draft.index;
  const missing=study.cases.findIndex(c=>c.criteria.some(r=>!verdicts.includes(draft.answers[c.id]?.[r.id])));
  if(missing>=0 && missing<=i){
    if(i!==missing){draft.index=missing;render();}
    warn(t("ለሰባቱም ጥያቄዎች ይመልሱ።","Please answer all seven questions."));
    document.querySelector("fieldset:not(:has(:checked))")?.scrollIntoView({block:"center"});return;
  }
  if(i<50){
    if(!$("art").complete||!$("art").naturalWidth)return warn(t("ሥዕሉ እስኪታይ ይጠብቁ።","Wait for the image to load."));
    draft.index++;render();return;
  }
  if(!draft.name.trim()||!draft.attest)return warn(t("ስምዎን ያስገቡና ማረጋገጫውን ይምረጡ።","Enter your name or initials and confirm your independent review."));
  const d=new Date();
  download("artist-review-50.json",{schema:"artist-review-return-v1",g4_review:{
    schema_version:1,protocol:study.protocol,dataset_sha256:digest,source:"human",reviewer:draft.name.trim(),
    reviewed_on:new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10),
    independent_visual_review:true,judgments:draft.answers},
    artist_feedback:{language:draft.lang,drawing_notes:draft.notes,practice_advice:draft.practice,other_observations:draft.more}});
  warn(t("artist-review-50.json የሚለውን ፋይል በግል ይላኩ።","Send artist-review-50.json privately to the owner."));
}
async function start(){
  const response=await fetch("./artwork.json");
  if(!response.ok)throw Error();
  ({study,images}=await response.json());
  if(study.digest!==digest||study.cases.length!==50)throw Error();
  draft=blank();
  try{const old=JSON.parse(localStorage.getItem(storage));if(valid(old))draft=old;}catch{}
  for(const lang of ["am","en"]) $(lang).onclick=()=>{draft.lang=lang;render();};
  for(const k of ["practice","more","name"]) $(k).oninput=()=>{draft[k]=$(k).value;update();};
  $("attest").onchange=()=>{draft.attest=$("attest").checked;save();};
  $("next").onclick=next;
  $("back").onclick=()=>{if(draft.index){draft.index--;render();}};
  $("backup").onclick=()=>download("private-50-draft.json",{digest,draft});
  $("restore").onchange=async()=>{
    try{
      const f=$("restore").files[0]; if(!f)return;
      const old=JSON.parse(await f.text());
      if(old.digest!==digest||!valid(old.draft))throw Error();
      if(confirm(t("የአሁኑን ረቂቅ በዚህ ይተኩ?","Replace current progress with this draft?"))){
        draft=old.draft;draft.attest=false;render();
      }
    }catch{warn(t("ይህ ረቂቅ አልተከፈተም።","Could not restore this draft."));}
    $("restore").value="";
  };
  $("status").hidden=true;$("app").hidden=false;render();
}
start().catch(()=>{$("status").textContent="ሥዕሎቹ አልተጫኑም። ገጹን ዳግም ይክፈቱ። / The drawings could not load. Please reload the page.";});
