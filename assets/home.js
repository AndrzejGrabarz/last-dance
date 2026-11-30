const byId = id => document.getElementById(id);
const target = Date.parse("2027-01-01T00:00:00+01:00");
const units = ["dni", "godz.", "min", "sek."];
function tick() {
  const seconds = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const parts = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  byId("clock").innerHTML = parts.map((n,i) => '<div><b>'+String(n).padStart(2,"0")+'</b><small>'+units[i]+'</small></div>').join("");
}
tick();
setInterval(tick,1000);
const key = "last-dance.entries.v1";
const today = new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Warsaw"}).format(new Date());
byId("day").value = today;
byId("day").max = today;
function entries() {
  const list = JSON.parse(localStorage.getItem(key) || "[]");
  return list.sort((a,b) => b.day.localeCompare(a.day) || b.created-a.created);
}
function render() {
  const list = entries();
  byId("history").replaceChildren();
  for (const item of list) {
    const row = document.createElement("article");
    row.className="entry";
    const meta = document.createElement("strong");
    meta.textContent=item.day+" · "+item.progress+"%";
    const body=document.createElement("p");
    body.textContent=item.note;
    row.append(meta,body);
    byId("history").append(row);
  }
  if (!list.length) byId("history").textContent="Tu pojawi się Twój pierwszy wpis.";
  byId("progress").value=list[0]?.progress ?? 0;
  byId("pct").textContent=byId("progress").value+"%";
}
try { render(); } catch { byId("status").textContent="Nie można odczytać lokalnego dziennika."; }
byId("progress").oninput=e=>byId("pct").textContent=e.target.value+"%";
byId("entry").onsubmit=e=>{
  e.preventDefault();
  const note=byId("note").value.trim();
  if (!note) {byId("status").textContent="Wpisz treść notatki.";return;}
  try {
    const list=entries();
    list.push({day:byId("day").value,progress:Number(byId("progress").value),note,created:Date.now()});
    localStorage.setItem(key,JSON.stringify(list));
    render();
    byId("note").value="";
    byId("status").textContent="Wpis zapisany.";
  } catch {byId("status").textContent="Zapis się nie udał. Skopiuj notatkę przed zamknięciem strony.";}
};
