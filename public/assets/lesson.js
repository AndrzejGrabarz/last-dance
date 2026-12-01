const questions=[
  ["Który identyfikator wskazuje strumień WWW GA4?",["GTM-…","G-…","ID konta Google"],1,"G-… wskazuje strumień. GTM-… wskazuje kontener."],
  ["Widzisz lesson_start w dataLayer. Co już wiesz?",["Raport policzył rozpoczęcie.","Tag dotarł do usługi.","Strona udostępniła sygnał."],2,"Wpis potwierdza etap na stronie. Kolejne etapy sprawdzisz w Preview, Network i DebugView."],
  ["Gdzie sprawdzisz parametr zdarzenia odebranego przez GA4 z urządzenia testowego?",["W widoku DebugView.","W ustawieniach retencji.","W historii wersji GTM."],0,"DebugView pokazuje odebrane zdarzenia w trybie debugowania wraz z parametrami."],
  ["Co sprawdzisz najpierw, gdy po dołożeniu wtyczki każde wejście daje dwie odsłony?",["Wybraną walutę usługi.","Oba źródła wysyłki odsłon.","Czas retencji użytkowników."],1,"Wtyczka i dotychczasowy tag mogą równolegle wysyłać page_view. Porównaj żądania przy jednym wejściu."],
  ["Walidator Measurement Protocol przyjął zdarzenie. Gdzie znajdziesz wynik tego testu?",["W raporcie za wczoraj.","W eksploracji ścieżek.","W odpowiedzi walidatora."],2,"Endpoint debug zwraca wynik walidacji. Oddzielnie testujesz wysyłkę do właściwej usługi."]
];
const form=document.getElementById("test");
questions.forEach(([prompt,choices],i)=>{
  const group=document.createElement("fieldset");
  const legend=document.createElement("legend");
  legend.textContent=prompt;
  group.append(legend);
  choices.forEach((choice,j)=>{
    const label=document.createElement("label");
    const radio=document.createElement("input");
    radio.type="radio"; radio.required=true; radio.name="q"+i; radio.value=String(j);
    label.append(radio,choice); group.append(label);
  });
  const feedback=document.createElement("p");
  feedback.className="feedback";
  group.append(feedback);form.append(group);
});
const submit=document.createElement("button");
submit.textContent="Sprawdź odpowiedzi";
const score=document.createElement("p");
score.setAttribute("role","status");
form.append(submit,score);
form.onchange=()=>{
  score.textContent="";
  form.querySelectorAll(".feedback").forEach(el=>el.textContent="");
};
form.onsubmit=e=>{
  e.preventDefault();
  const answers=new FormData(form);
  let total=0;
  questions.forEach((q,i)=>{
    const ok=answers.get("q"+i)===String(q[2]);
    if(ok)total++;
    form.querySelectorAll(".feedback")[i].textContent=(ok?"Dobrze. ":"Do powtórki. ")+q[3];
  });
  score.textContent="Twój wynik: "+total+" / "+questions.length+".";
};
