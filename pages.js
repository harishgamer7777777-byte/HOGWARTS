/* Lumos / Nox immersive entry and live House Cup headmaster announcements */
(()=> {
 const STORAGE_KEY="hogwarts-lumos-unlocked";
 const makeGate=()=>{
  if(document.getElementById("hogwarts-spell-gate"))return document.getElementById("hogwarts-spell-gate");
  const gate=document.createElement("section");gate.id="hogwarts-spell-gate";gate.setAttribute("aria-label","Hogwarts spell entrance");
  gate.innerHTML='<div class="spell-gate-stars" aria-hidden="true"></div><div class="spell-gate-content"><div class="spell-gate-mark">✦</div><p class="spell-gate-kicker">THE WIZARDING WORLD AWAITS</p><h1>HOGWARTS</h1><p class="spell-gate-prompt">Speak the spell to enter</p><form id="hogwarts-lumos-form" autocomplete="off"><label class="sr-only" for="hogwarts-spell-input">Enter a spell</label><input id="hogwarts-spell-input" name="spell" type="text" inputmode="text" autocapitalize="none" spellcheck="false" placeholder="Type your spell…" aria-label="Type the spell Lumos" maxlength="24" required><button type="submit">CAST SPELL ✧</button></form><p id="hogwarts-spell-feedback" role="status" aria-live="polite">The Great Hall is waiting in darkness.</p><div class="spell-gate-rune">✧　✦　✧</div></div></section>';
  document.body.appendChild(gate);return gate;
 };
 const unlock=()=>{
  try{sessionStorage.setItem(STORAGE_KEY,"yes")}catch(e){}
  const gate=makeGate();gate.classList.add("spell-gate-opening");document.documentElement.classList.remove("hogwarts-locked");
  setTimeout(()=>gate.remove(),1250);
 };
 const init=()=>{
  let unlocked=false;try{unlocked=sessionStorage.getItem(STORAGE_KEY)==="yes"}catch(e){}
  if(unlocked){document.documentElement.classList.remove("hogwarts-locked");return}
  document.documentElement.classList.add("hogwarts-locked");
  const gate=makeGate(),input=gate.querySelector("#hogwarts-spell-input"),feedback=gate.querySelector("#hogwarts-spell-feedback");
  if(gate.dataset.lumosBound==="yes"){input?.focus({preventScroll:true});return}
  gate.dataset.lumosBound="yes";
  gate.querySelector("form").addEventListener("submit",e=>{
   e.preventDefault();
   if((input.value||"").trim().toLowerCase()==="lumos"){feedback.textContent="LUMOS! Let there be light.";gate.classList.add("spell-gate-lighting");unlock()}
   else{feedback.textContent="That spell has no power here. Try again.";input.value="";gate.classList.remove("spell-gate-error");void gate.offsetWidth;gate.classList.add("spell-gate-error");input.focus()}
  });
  setTimeout(()=>input.focus({preventScroll:true}),120);
 };
 window.hogwartsSpeakHouseCup=(scores,houseNames,houseIcons)=>{
  if(!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window))return false;
  const names=houseNames||["Gryffindor","Hufflepuff","Ravenclaw","Slytherin"],icons=houseIcons||["","", "", ""];
  const clean=Array.isArray(scores)?scores.map(n=>Math.max(0,Number(n)||0)):[];
  if(clean.length!==4)return false;
  window.speechSynthesis.cancel();
  const voices=window.speechSynthesis.getVoices(),voice=voices.find(v=>/en-GB/i.test(v.lang)&&/male|daniel|george|arthur/i.test(v.name))||voices.find(v=>/en-GB/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang));
  const lines=["Ah… the House Cup standings have been decided."];
  names.forEach((name,i)=>lines.push(name+" has earned "+clean[i]+" "+(clean[i]===1?"point":"points")+".")); 
  const max=Math.max(...clean),winners=names.filter((n,i)=>clean[i]===max);
  lines.push(max===0?"No points have been earned yet. The challenge awaits.":winners.join(" and ")+(winners.length===1?" lead":" share the lead")+" with "+max+" points. Well done, everyone.");
  lines.forEach((line,i)=>{const u=new SpeechSynthesisUtterance(line);if(voice)u.voice=voice;u.lang=voice?.lang||"en-GB";u.rate=.84;u.pitch=.78;u.volume=1;window.speechSynthesis.speak(u)});
  return true;
 };
 const installNox=()=>{
  const finish=document.querySelector("#finish");if(!finish||finish.querySelector("#hogwarts-nox-panel"))return;
  const panel=document.createElement("section");panel.id="hogwarts-nox-panel";panel.className="nox-panel";
  panel.innerHTML='<div class="nox-divider">✦　THE CEREMONY IS COMPLETE　✦</div><p>The Great Hall will return to darkness when you are ready.</p><form id="hogwarts-nox-form" autocomplete="off"><label class="sr-only" for="hogwarts-nox-input">Enter the closing spell</label><input id="hogwarts-nox-input" type="text" inputmode="text" autocapitalize="none" spellcheck="false" placeholder="Type the closing spell…" maxlength="24" required><button type="submit">CAST NOX</button></form><button type="button" id="hogwarts-replay-voice" class="voice-replay">🔊 HEAR THE HOUSE CUP ANNOUNCEMENT AGAIN</button><p id="hogwarts-nox-feedback" role="status" aria-live="polite"></p>';
  finish.appendChild(panel);
  panel.querySelector("#hogwarts-nox-form").addEventListener("submit",e=>{
   e.preventDefault();const field=panel.querySelector("#hogwarts-nox-input"),feedback=panel.querySelector("#hogwarts-nox-feedback");
   if(field.value.trim().toLowerCase()!=="nox"){feedback.textContent="The closing spell is not quite right.";field.value="";field.focus();return}
   try{sessionStorage.removeItem(STORAGE_KEY)}catch(err){}
   document.documentElement.classList.add("hogwarts-locked");
   const gate=makeGate();gate.classList.add("spell-gate-nox");gate.querySelector("#hogwarts-spell-feedback").textContent="The castle sleeps. Type LUMOS when you wish to return.";init();
   setTimeout(()=>{gate.classList.remove("spell-gate-nox");gate.querySelector("#hogwarts-spell-input")?.focus({preventScroll:true})},900);
   window.speechSynthesis?.cancel();
  });
  panel.querySelector("#hogwarts-replay-voice").addEventListener("click",()=>window.hogwartsSpeakHouseCup?.(window.hogwartsFinalScores,hs,icons));
 };
 const boot=()=>{init();installNox()};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
 window.hogwartsInstallNox=installNox;
})(); 

const $=s=>document.querySelector(s), roster=window.HOGWARTS_STUDENTS||[], hs=["Gryffindor","Hufflepuff","Ravenclaw","Slytherin"], heads=["Minerva McGonagall","Pomona Sprout","Filius Flitwick","Severus Snape"],icons=["🦁","🦡","🦅","🐍"];
window.HOGWARTS_MEDIA=window.HOGWARTS_MEDIA||{spriteURL:""};
const card=s=>{
 const houseRow=hs.indexOf(s.house);
 const gender=s.gender||"boy";
 const sameGender=roster.filter(x=>x.house===s.house&&x.gender===gender);
 const rank=Math.max(0,sameGender.findIndex(x=>x.id===s.id));
 const spriteCols=gender==="girl"?[1,3,5]:[0,2,4];
 const col=spriteCols[rank%3],row=Math.max(0,houseRow);
 const posX=(col/5)*100,posY=(row/3)*100;
 const initials=s.name.split(/\\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase();
 const portrait=window.HOGWARTS_MEDIA.spriteURL
  ? '<div class="portrait student-portrait" role="img" aria-label="'+(gender==="girl"?"Girl":"Boy")+' illustrated portrait for '+s.name+'" style="background-image:url('+window.HOGWARTS_MEDIA.spriteURL+');background-position:'+posX+'% '+posY+'%;background-size:600% 400%"></div>'
  : '<div class="portrait">'+initials+'</div>';
 return '<article class="student">'+portrait+'<strong>'+s.name+'</strong><small>'+s.house+'</small></article>';
};
if(document.body.dataset.page==="sorting"){
 const btn=$("#sort"),line=$("#sortline"),hat=$("#hat"),groups=$("#groups");
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const announce=async(message)=>{line.textContent=message;line.classList.remove("ceremony-line-in");void line.offsetWidth;line.classList.add("ceremony-line-in");await wait(1900)};
 btn?.addEventListener("click",async()=>{
  btn.disabled=true;document.body.classList.add("sorting-ceremony-active");
  const panel=btn.closest(".panel");panel?.classList.add("sorting-stage");
  hat.classList.add("sorting-hat-awake");
  await announce("The Great Hall grows quiet… the Sorting Hat is waking.");
  await announce("Hmm… courage, loyalty, wisdom and ambition. Let us discover where each student belongs.");
  hat.classList.add("sorting-hat-thinking");
  await wait(1200);
  const houseOrder=[0,1,2,3];
  groups.innerHTML=houseOrder.map(i=>'<section class="panel house-reveal" style="--house-delay:'+i*380+'ms"><div class="house-banner">'+icons[i]+' <span>'+hs[i]+'</span><em>THE SORTING HAT HAS SPOKEN</em></div><p class="house-head">Head of House: '+heads[i]+'</p><div class="student-grid">'+roster.filter(s=>s.house===hs[i]).map(card).join("")+'</div></section>').join("");
  groups.classList.remove("hidden");
  groups.style.display="block";groups.style.opacity="1";groups.style.visibility="visible";
  const panels=[...groups.querySelectorAll(".house-reveal")];
  panels.forEach(panel=>{panel.classList.remove("reveal-on-scroll","magic-reveal");panel.classList.add("is-visible","magic-visible","house-reveal-active");panel.style.opacity="1";panel.style.visibility="visible";panel.style.transform="none";panel.style.filter="none"});
  groups.querySelectorAll(".student").forEach(student=>{student.classList.remove("reveal-on-scroll","magic-reveal");student.classList.add("is-visible","magic-visible");student.style.opacity="1";student.style.visibility="visible";student.style.transform="none";student.style.filter="none"});
  for(let i=0;i<panels.length;i++)await wait(520);
  hat.classList.remove("sorting-hat-thinking");hat.classList.add("sorting-hat-final");
  await announce("The houses are chosen! Welcome to Hogwarts, young witches and wizards.");
  btn.textContent="CEREMONY COMPLETE ✨";
  document.body.classList.remove("sorting-ceremony-active");
  groups.scrollIntoView({behavior:"smooth",block:"start"});
 });
}
const slides=[["🌱","What is a Green Economy?","A Green Economy improves human well-being and social equity while reducing environmental risks.",["Low-carbon development","Efficient use of resources","Socially inclusive growth"]],["☀️","Renewable Energy","Renewable energy comes from naturally replenished sources.",["Solar","Wind","Hydropower and biomass"]],["🛍️","Green Consumers","A green consumer chooses products that reduce harm to the environment.",["Choose less packaging","Prefer durable products","Avoid unnecessary waste"]],["🏙️","Green Buildings & Transport","Buildings and transport can be designed to use fewer resources.",["Efficient lighting","Public transport and cycling","Water-saving designs"]],["♻️","Waste & Land Management","Responsible management protects resources for future generations.",["Reduce, reuse, recycle","Compost organic waste","Protect biodiversity"]],["🧠","Green Skills & Jobs","Green skills help people create solutions and work responsibly.",["Problem-solving","Communication","Technical skills"]]];
let si=0;function slide(){if(!$("#slide"))return;let s=slides[si];$("#slide").innerHTML='<div class="eyebrow">CHAPTER '+(si+1)+' / 6</div><h2>'+s[0]+' '+s[1]+'</h2><p>'+s[2]+'</p><ul>'+s[3].map(x=>'<li>'+x+'</li>').join("")+'</ul>';$("#bar").style.width=((si+1)/6*100)+'%';$("#counter").textContent=(si+1)+' / 6'}$("#prev")?.addEventListener("click",()=>{si=(si+5)%6;slide()});$("#next")?.addEventListener("click",()=>{si=(si+1)%6;slide()});slide();
const challenges=[["Your classroom lights are on, but nobody is inside. What should you do?",["Leave them on","Switch them off","Open the windows"],1],["Which source is renewable?",["Coal","Diesel","Solar energy"],2],["What should you do with a reusable bottle?",["Throw it away","Reuse it","Burn it"],1],["Which action saves water?",["Fix a leaking tap","Leave taps running","Wash the road"],0],["Which is a sustainable short trip?",["Walk or cycle","Drive alone","Idle a car"],0]];
let pool=[...roster],turn=0,done=false;
function addWheel(host,title){const w=document.createElement("section");w.className="wheel-stage glass-panel";w.innerHTML='<div class="wheel-title">'+title+'</div><div class="wheel-pointer">▼</div><div class="wheel-shell"><div class="student-wheel" id="student-wheel"></div><div class="wheel-center">✦</div></div><p class="wheel-hint" id="wheel-hint">Spin to summon your champion</p>';host.prepend(w);return {wheel:w.querySelector("#student-wheel"),hint:w.querySelector("#wheel-hint")}}
function renderMissionWheel(wheel,students){const colors=["#6f2525","#b58b42","#243d67","#24513c"];wheel.style.background=students.length?"conic-gradient("+students.map((s,i)=>colors[i%4]+" "+(i*100/students.length)+"% "+((i+1)*100/students.length)+"%").join(",")+")":"conic-gradient(#26352b 0% 100%)";addWheelLabels(wheel,students.map(s=>s.name))}

if(document.body.dataset.page==="mission"){
 const stage=addWheel($("#summon").parentElement,"THE GREEN MISSION WHEEL");
 const spin=async()=>{
  if(!pool.length)pool=[...roster];const index=Math.floor(Math.random()*pool.length),s=pool[index],c=challenges[turn++%challenges.length];
  renderMissionWheel(stage.wheel,pool);const angle=360*6+(360/pool.length)*(index+.5);stage.wheel.style.transition="transform 4.3s cubic-bezier(.08,.78,.12,1)";stage.wheel.style.transform="rotate("+angle+"deg)";
  $("#summon").disabled=true;stage.hint.textContent="The magic is choosing…";
  await new Promise(r=>setTimeout(r,4300));pool.splice(index,1);done=false;stage.hint.textContent="✨ "+s.name+" has been summoned!";
  $("#who").innerHTML=card(s);$("#cq").textContent=c[0];$("#co").innerHTML=c[1].map((a,i)=>'<button class="option" data-i="'+i+'">'+a+'</button>').join("");$("#ca").classList.remove("hidden");$("#summon").classList.add("hidden");
  $("#co").querySelectorAll("button").forEach(b=>b.onclick=()=>{if(done)return;done=true;let n=+b.dataset.i;$("#co").querySelectorAll("button").forEach((x,j)=>{x.disabled=true;if(j===c[2])x.classList.add("correct");if(j===n&&n!==c[2])x.classList.add("wrong")});$("#cf").textContent=n===c[2]?"Excellent! That is the greener choice.":"Good try! Think about reducing waste and saving resources.";$("#again").classList.remove("hidden")});
  $("#count").textContent=turn+" of "+roster.length+" students summoned";$("#summon").disabled=false;
 };
 $("#summon")?.addEventListener("click",spin);
 $("#again")?.addEventListener("click",()=>{$("#ca").classList.add("hidden");$("#summon").classList.remove("hidden");$("#again").classList.add("hidden");stage.hint.textContent="Spin to summon your next champion"});
}
const questions=[
["What is a main aim of a Green Economy?",["Increase waste","Improve well-being while reducing environmental risks","Use resources without limits"],1],
["Which is renewable energy?",["Coal","Diesel","Wind"],2],
["Which action supports resource efficiency?",["Repair and reuse","Throw reusable items away","Keep taps running"],0],
["Which is a green job?",["Illegal dumping","Solar-panel technician","Wildlife trafficking"],1],
["Which skill helps green careers?",["Avoid teamwork","Refuse to learn","Problem-solving"],2],
["What conserves water?",["Fix leaking taps","Leave taps open","Wash with a running hose"],0],
["Recycling helps to…",["Increase landfill waste","Reduce demand for raw materials","Pollute rivers"],1],
["Why are communication skills useful?",["They prevent cooperation","They help teams share ideas","They replace all technical skills"],1],
["Sustainable development means…",["Meet today's needs while protecting future generations","Use resources quickly","Stop innovation"],0],
["Composting turns organic waste into…",["Plastic","Nutrient-rich material","Metal"],1],
["Which lowers emissions per passenger?",["Driving alone","Taking a shared bus","Using a larger car"],1],
["Energy efficiency means…",["Same service with less energy","Leave devices on","Use more fuel"],0],
["Which material is commonly recyclable?",["Clean aluminium cans","Food scraps in plastic","Used tissues"],0],
["Why protect biodiversity?",["Healthy ecosystems are more resilient","It stops plant growth","Clean water is unnecessary"],0],
["Which is a circular-economy action?",["Repair a broken chair","Throw away a repairable phone","Buy single-use items"],0],
["A carbon footprint measures…",["Greenhouse-gas emissions linked to an activity","Shoe size","Rainfall"],0],
["What is rainwater harvesting?",["Collect and store rainwater","Pump seawater into rivers","Pour water into drains"],0],
["Which job supports clean energy?",["Wind-turbine technician","Illegal wildlife trader","Coal-waste dumper"],0],
["Why are green skills important?",["They help solve environmental challenges at work","They remove learning","They only apply to gardeners"],0],
["How should old batteries be handled?",["Put in food waste","Use an approved collection point","Throw into a river"],1],
["Which practice protects soil?",["Plant cover crops and trees","Remove all vegetation","Dump chemicals"],0],
["What reduces food waste?",["Plan meals and store food properly","Buy more than needed","Throw leftovers away"],0],
["What does 3R stand for?",["Read, Record, Repeat","Reduce, Reuse, Recycle","Remove, Replace, Return"],1],
["Which is clean transport?",["Electric public transit","An idling car","Open burning"],0]
];
let savedCup=[0,0,0,0];try{savedCup=JSON.parse(localStorage.getItem("hogwarts-house-cup")||"[0,0,0,0]");if(!Array.isArray(savedCup)||savedCup.length!==4)savedCup=[0,0,0,0]}catch(e){};let qi=0,score=savedCup,available=[...roster],selectedHouse=-1,selectedStudent=null,answered=false,timerStart=0,timerInterval=null;
const wheelColors=["#6b2528","#b58b42","#243d67","#24513c"];
function board(){try{localStorage.setItem("hogwarts-house-cup",JSON.stringify(score))}catch(e){}if($("#board"))$("#board").innerHTML=hs.map((h,i)=>'<p>'+icons[i]+' '+h+' <b style="float:right">'+score[i]+' pts</b></p>').join("");renderHomeCup()}
function makeQuizWheel(){
 const stage=document.createElement("section");stage.id="manual-quiz-wheel";stage.className="wheel-stage glass-panel";
 stage.innerHTML='<div class="wheel-title">THE FOUR-HOUSE CHALLENGE</div><div class="wheel-columns"><div class="wheel-column"><h3>1 · Choose a house</h3><div class="wheel-pointer">▼</div><div class="wheel-shell"><div class="student-wheel" id="house-wheel"></div><div class="wheel-center">✦</div></div><button class="btn" id="spin-house">SPIN HOUSE</button><p class="wheel-hint" id="house-hint">Spin to choose a house</p></div><div class="wheel-column"><h3>2 · Choose a student</h3><div class="wheel-pointer">▼</div><div class="wheel-shell"><div class="student-wheel" id="student-wheel-quiz"></div><div class="wheel-center">✦</div></div><button class="btn" id="spin-student" disabled>SPIN STUDENT</button><p class="wheel-hint" id="student-hint">Choose a house first</p></div></div><p class="wheel-note">Each student can be selected only once per game. Selected students leave the wheel.</p>';
 $("#quizpanel").before(stage);
 const houseWheel=$("#house-wheel"),studentWheel=$("#student-wheel-quiz");
 houseWheel.style.background="conic-gradient("+hs.map((h,i)=>wheelColors[i]+" "+(i*25)+"% "+((i+1)*25)+"%").join(",")+")";
 addWheelLabels(houseWheel,hs);
 return {stage,houseWheel,studentWheel};
}
let wheels;
function addWheelLabels(wheel,labels){
 let layer=wheel.querySelector(".wheel-label-layer");
 if(!layer){layer=document.createElement("div");layer.className="wheel-label-layer";wheel.appendChild(layer)}
 layer.innerHTML=labels.map((label,i)=>{
  const angle=(i+.5)*(360/labels.length);
  return '<span class="wheel-segment-label" style="transform:translate(-50%,-50%) rotate('+angle+'deg) translateY(-'+(labels.length>8?'82px':'78px')+') rotate('+(-angle)+'deg)">'+label+'</span>';
 }).join("");
}
function updateStudentWheel(){
 const remaining=available.filter(s=>s.house===hs[selectedHouse]);
 const colors=["#c39a54","#315c43","#8e5b3e","#425a83"];
 wheels.studentWheel.style.background=remaining.length
 ? "conic-gradient("+remaining.map((s,i)=>colors[i%4]+" "+(i*100/remaining.length)+"% "+((i+1)*100/remaining.length)+"%").join(",")+")"
 : "conic-gradient(#26352b 0% 100%)";
 addWheelLabels(wheels.studentWheel,remaining.map(s=>s.name));
 $("#spin-student").disabled=!remaining.length;
 $("#student-hint").textContent=remaining.length?remaining.length+" students remain in "+hs[selectedHouse]:"No students remain in this house";
}
function spinTo(wheel,index,count,duration=4200){
 const slice=360/count,rotation=360*5+(360-(index*slice+slice/2));
 wheel.style.transition="none";wheel.style.transform="rotate(0deg)";
 void wheel.offsetWidth;wheel.style.transition="transform "+duration+"ms cubic-bezier(.08,.78,.12,1)";
 wheel.style.transform="rotate("+rotation+"deg)";
 return new Promise(resolve=>setTimeout(resolve,duration+100));
}
function addSpellDuelBackground(){
 if(document.querySelector(".spell-duel-bg"))return;
 const bg=document.createElement("div");bg.className="spell-duel-bg";bg.setAttribute("aria-hidden","true");
 bg.innerHTML='<span class="wand wand-left">✦</span><span class="wand wand-right">✧</span><i class="spell-beam beam-one"></i><i class="spell-beam beam-two"></i><span class="spell-word spell-one">LUMOS</span><span class="spell-word spell-two">PROTEGO</span><span class="spell-word spell-three">EXPECTO</span><span class="spell-word spell-four">PATRONUM</span>';
 document.body.appendChild(bg);
}
function showPointsBurst(points,house){
 const old=document.querySelector(".points-burst");if(old)old.remove();
 const burst=document.createElement("div");burst.className="points-burst";
 burst.innerHTML='<strong>+'+points+' POINTS</strong><span>'+house+' HOUSE CUP</span><i>✦ ✧ ⚡ ✧ ✦</i>';
 document.body.appendChild(burst);setTimeout(()=>burst.remove(),2100);
}
function startQuestion(){
 const q=questions[qi];answered=false;
 $("#qnum").textContent="QUESTION "+(qi+1)+" / 24";
 $("#qh").textContent=icons[selectedHouse]+" "+hs[selectedHouse]+" · "+heads[selectedHouse];
 $("#qstudent").textContent=selectedStudent.name;
 $("#question").textContent=q[0];
 $("#options").innerHTML=q[1].map((a,i)=>'<button class="option" data-i="'+i+'">'+a+'</button>').join("");
 $("#feedback").textContent="";$("#nextq").classList.add("hidden");
 $("#quizpanel").classList.remove("hidden");
 timerStart=Date.now();clearInterval(timerInterval);
 const timer=$("#answer-timer");timer.textContent="⏳ 20 seconds";
 timerInterval=setInterval(()=>{const left=Math.max(0,20-Math.floor((Date.now()-timerStart)/1000));timer.textContent="⏳ "+left+" seconds";if(left===0){clearInterval(timerInterval);if(!answered){answered=true;$("#options").querySelectorAll("button").forEach(b=>b.disabled=true);$("#feedback").textContent="Time's up! No points this round.";$("#nextq").classList.remove("hidden")}}},250);
 $("#options").querySelectorAll("button").forEach(b=>b.onclick=()=>{
  if(answered)return;answered=true;clearInterval(timerInterval);
  const n=Number(b.dataset.i),elapsed=(Date.now()-timerStart)/1000,points=n===q[2]?Math.max(10,100-Math.floor(elapsed*5)):0;
  $("#options").querySelectorAll("button").forEach((x,k)=>{x.disabled=true;if(k===q[2])x.classList.add("correct");if(k===n&&n!==q[2])x.classList.add("wrong")});
  if(points){score[selectedHouse]+=points;$("#feedback").textContent="✨ CORRECT! "+elapsed.toFixed(1)+" seconds · YOU EARNED "+points+" POINTS for "+hs[selectedHouse]+"!";showPointsBurst(points,hs[selectedHouse]);}
  else $("#feedback").textContent="⚡ Not quite! The correct answer is: "+q[1][q[2]]+". You earned 0 points.";
  board();$("#nextq").classList.remove("hidden");
 });
}
function prepareNextRound(){
 qi++;selectedHouse=-1;selectedStudent=null;
 $("#quizpanel").classList.add("hidden");
 if(qi>=questions.length){
  clearInterval(timerInterval);
  $("#manual-quiz-wheel").classList.add("hidden");
  const finish=$("#finish");
  finish.classList.remove("hidden","reveal-on-scroll","slide-out");
  finish.classList.add("is-visible");
  finish.style.display="block";
  const max=Math.max(...score),w=hs.filter((h,i)=>score[i]===max);
  const winnerText=max===0?"The House Cup awaits its first points!":w.join(" & ")+" "+(w.length===1?"wins":"share")+" the House Cup with "+max+" points!";
  $("#winner").textContent=winnerText;
  window.hogwartsFinalScores=[...score];
   $("#finalscores").innerHTML=hs.map((h,i)=>'<span class="final-house-score">'+icons[i]+" "+h+" <b>"+score[i]+" points</b></span>").join("");
  if(!finish.querySelector("#hogwarts-house-cup-replay")){
   const replay=document.createElement("button");replay.type="button";replay.id="hogwarts-house-cup-replay";replay.className="btn";replay.textContent="🔊 HEAR THE HOUSE CUP RESULTS";
   replay.addEventListener("click",()=>window.hogwartsSpeakHouseCup?.(window.hogwartsFinalScores,hs,icons));
   $("#finalscores").after(replay);
  }
  window.hogwartsInstallNox?.();
  requestAnimationFrame(()=>finish.scrollIntoView({behavior:"smooth",block:"center"}));
  setTimeout(()=>window.hogwartsSpeakHouseCup?.(score,hs,icons),700);
  return
 }
 $("#house-hint").textContent="Spin to choose a house";
 $("#student-hint").textContent="Choose a house first";
 $("#spin-student").disabled=true;
 $("#spin-house").disabled=false;
 $("#spin-house").textContent="SPIN HOUSE";
}
if(document.body.dataset.page==="quiz"){
 wheels=makeQuizWheel();addSpellDuelBackground();board();
 const houseButton=$("#spin-house");
 houseButton.addEventListener("click",async()=>{
  if(houseButton.dataset.spinning==="yes")return;
  const eligible=hs.map((h,i)=>({h,i,count:available.filter(s=>(s.house||"").trim().toLowerCase()===h.toLowerCase()).length})).filter(x=>x.count>0);
  if(!eligible.length){
   $("#house-hint").textContent="No students found. Please refresh the quiz page.";
   return;
  }
  houseButton.dataset.spinning="yes";
  houseButton.disabled=true;
  $("#house-hint").textContent="✨ The Sorting Hat is choosing your house…";
  try{
   const chosen=eligible[Math.floor(Math.random()*eligible.length)];
   await spinTo(wheels.houseWheel,chosen.i,4);
   selectedHouse=chosen.i;
   $("#house-hint").textContent=icons[selectedHouse]+" "+hs[selectedHouse]+" has been chosen!";
   updateStudentWheel();
   $("#spin-student").disabled=false;
  }catch(error){
   console.error("House wheel failed:",error);
   $("#house-hint").textContent="The wheel paused. Please click SPIN HOUSE again.";
  }finally{
   houseButton.dataset.spinning="no";
   houseButton.disabled=false;
  }
 });
 $("#spin-student").addEventListener("click",async()=>{
  if(selectedHouse<0)return;
  const candidates=available.filter(s=>s.house===hs[selectedHouse]);if(!candidates.length)return;
  $("#spin-student").disabled=true;$("#student-hint").textContent="Selecting a student…";
  const chosenIndex=Math.floor(Math.random()*candidates.length),student=candidates[chosenIndex];
  await spinTo(wheels.studentWheel,chosenIndex,candidates.length);
  selectedStudent=student;available=available.filter(s=>s.id!==student.id);
  $("#student-hint").textContent="✨ "+student.name+" selected — removed from future spins";
  updateStudentWheel();startQuestion();
 });
 $("#nextq").addEventListener("click",prepareNextRound);
 $("#restart").addEventListener("click",()=>{
  qi=0;score=[0,0,0,0];available=[...roster];selectedHouse=-1;selectedStudent=null;clearInterval(timerInterval);
  $("#finish").classList.add("hidden");$("#manual-quiz-wheel").classList.remove("hidden");$("#quizpanel").classList.add("hidden");
  $("#house-hint").textContent="Spin to choose a house";$("#student-hint").textContent="Choose a house first";
  $("#spin-house").disabled=false;$("#spin-student").disabled=true;board();
 });
}

/* Smooth interaction layer: page reveals, active navigation, micro-sparkles */
(()=>{
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const nav=document.querySelector(".nav");
 const links=[...document.querySelectorAll(".nav nav a")];
 const current=(location.pathname.split("/").pop()||"index.html").toLowerCase();
 links.forEach(a=>{const dest=(a.getAttribute("href")||"").split("#")[0].toLowerCase();if(dest===current){a.classList.add("active");a.setAttribute("aria-current","page")}});
 const onScroll=()=>nav?.classList.toggle("scrolled",window.scrollY>18);
 onScroll();window.addEventListener("scroll",onScroll,{passive:true});
 const reveal=()=>{const nodes=document.querySelectorAll(".panel,.card,.student,.hero,.leaderboard");nodes.forEach((el,i)=>{if(el.dataset.motionReady)return;el.dataset.motionReady="1";el.classList.add("reveal-on-scroll");el.style.transitionDelay=Math.min((i%6)*55,275)+"ms"});if(reduce||!("IntersectionObserver"in window)){nodes.forEach(n=>n.classList.add("is-visible"));return}const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-visible");io.unobserve(e.target)}}),{threshold:.08,rootMargin:"0px 0px -35px 0px"});nodes.forEach(n=>io.observe(n))};
 reveal();
 const watch=new MutationObserver(()=>reveal());watch.observe(document.body,{childList:true,subtree:true});
 const animateChange=el=>{if(!el||reduce)return;el.classList.remove("slide-in");el.classList.add("slide-out");requestAnimationFrame(()=>requestAnimationFrame(()=>{el.classList.remove("slide-out");el.classList.add("slide-in")}))};
 ["#slide","#ca"].forEach(sel=>{const el=document.querySelector(sel);if(el)new MutationObserver(()=>animateChange(el)).observe(el,{childList:true,subtree:true,characterData:true})});
 if(!reduce){document.addEventListener("click",e=>{const b=e.target.closest(".btn,.nav a");if(!b)return;const r=b.getBoundingClientRect();for(let i=0;i<5;i++){const p=document.createElement("i");p.className="sparkle";p.style.left=(e.clientX||r.left+r.width/2)+"px";p.style.top=(e.clientY||r.top+r.height/2)+"px";p.style.setProperty("--dx",(Math.random()*70-35)+"px");p.style.setProperty("--dy",(Math.random()*-70-12)+"px");document.body.appendChild(p);setTimeout(()=>p.remove(),800)}},{passive:true})}
})();

/* Cinematic scroll progress and subtle magical cursor */
(()=>{const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const bar=document.createElement("div");bar.id="scroll-progress";document.body.appendChild(bar);
 const progress=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+"%"};
 progress();addEventListener("scroll",progress,{passive:true});addEventListener("resize",progress);
 if(!reduce&&matchMedia("(pointer:fine)").matches){const dot=document.createElement("i");dot.className="magic-cursor";document.body.appendChild(dot);let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y;
 addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY},{passive:true});
 const move=()=>{x+=(tx-x)*.22;y+=(ty-y)*.22;dot.style.transform="translate3d("+(x-3)+"px,"+(y-3)+"px,0)";requestAnimationFrame(move)};requestAnimationFrame(move)}
})();


/* Hogwarts Media Pack ZIP loader */
(()=>{
 const ZIP_URL="https://raw.githubusercontent.com/harishgamer7777777-byte/HOGWARTS/main/assets/Hogwarts-Media-Pack%20(5).zip";
 const addScript=src=>new Promise((resolve,reject)=>{const s=document.createElement("script");s.src=src;s.onload=resolve;s.onerror=reject;document.head.appendChild(s)});
 const load=async()=>{
  try{
   if(!window.JSZip){try{await addScript("https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js")}catch(e){await addScript("https://unpkg.com/jszip@3.10.1/dist/jszip.min.js")}}
   const response=await fetch(ZIP_URL);
   if(!response.ok)throw new Error("Media pack download failed: "+response.status);
   const zip=await window.JSZip.loadAsync(await response.arrayBuffer());
   const files=Object.values(zip.files).filter(file=>!file.dir);
   const audioFile=files.find(file=>file.name.endsWith("hogwarts-theme.mp3"));
   const spriteFile=files.find(file=>file.name.endsWith("hogwarts-student-sprite.webp"));
   if(spriteFile){
    const spriteBlob=await spriteFile.async("blob");
    window.HOGWARTS_MEDIA=window.HOGWARTS_MEDIA||{};
    window.HOGWARTS_MEDIA.spriteURL=URL.createObjectURL(spriteBlob);
    document.querySelectorAll(".student-portrait").forEach(el=>el.style.backgroundImage='url("'+window.HOGWARTS_MEDIA.spriteURL+'")');
   }
   if(audioFile&&!document.getElementById("hogwarts-theme-audio")){
    const audioBlob=await audioFile.async("blob"),audioURL=URL.createObjectURL(audioBlob);
    const audio=document.createElement("audio");audio.id="hogwarts-theme-audio";audio.src=audioURL;audio.loop=true;audio.preload="none";document.body.appendChild(audio);
    const player=document.createElement("aside");player.id="hogwarts-music-player";
    player.innerHTML='<button type="button" id="hogwarts-music-toggle">♫ Play theme</button><span id="hogwarts-music-status">The Great Hall soundtrack</span>';
    document.body.appendChild(player);
    const button=player.querySelector("button"),status=player.querySelector("span");
    const sync=()=>{button.textContent=audio.paused?"♫ Play theme":"Ⅱ Pause theme";status.textContent=audio.paused?"The Great Hall soundtrack":"Now playing"};
    const play=async()=>{try{await audio.play();try{localStorage.setItem("hogwarts-music-enabled","yes")}catch(e){}sync()}catch(e){status.textContent="Click Play theme to start"}};
    audio.addEventListener("play",sync);audio.addEventListener("pause",sync);
    audio.addEventListener("error",()=>{status.textContent="Theme audio could not be decoded"});
    button.addEventListener("click",()=>{if(audio.paused)play();else{audio.pause();try{localStorage.setItem("hogwarts-music-enabled","no")}catch(e){}}});
    let wanted=true;try{wanted=localStorage.getItem("hogwarts-music-enabled")!=="no"}catch(e){}
    if(wanted){
     const startMusic=()=>{if(wanted&&audio.paused)play()};
     audio.addEventListener("canplay",startMusic,{once:true});
     audio.load();
     startMusic();
     document.addEventListener("pointerdown",startMusic,{once:true,passive:true});
     document.addEventListener("keydown",startMusic,{once:true});
    }
   }
   document.documentElement.classList.add("hogwarts-media-ready");
  }catch(error){console.warn("Hogwarts media pack failed:",error);const player=document.getElementById("hogwarts-music-player");if(player)player.querySelector("span").textContent="Music pack could not load";}
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",load,{once:true});else load();
})();
 
 
// Living castle ambience, persistent House Cup and Secret Chamber
function addCastleAmbience(){
 if(document.querySelector(".castle-ambience"))return;
 const a=document.createElement("div");a.className="castle-ambience";a.setAttribute("aria-hidden","true");
 a.innerHTML='<div class="castle-moon"></div><div class="castle-candles"><i>🕯</i><i>🕯</i><i>🕯</i><i>🕯</i><i>🕯</i></div><div class="castle-mist"></div>';
 document.body.appendChild(a);
}
function renderHomeCup(){
 const host=$("#home-house-cup");if(!host)return;
 let totals=[0,0,0,0];try{totals=JSON.parse(localStorage.getItem("hogwarts-house-cup")||"[0,0,0,0]")}catch(e){}
 const max=Math.max(...totals),leaders=hs.filter((h,i)=>totals[i]===max&&max>0);
 host.innerHTML='<div class="eyebrow">THE GREAT HALL · LIVE STANDINGS</div><h2>🏆 House Cup</h2><p class="cup-champion">'+(max?icons[totals.indexOf(max)]+" "+leaders.join(" & ")+" leading the cup":"The competition is waiting for its first points!")+'</p><div class="cup-grid">'+hs.map((h,i)=>'<div class="cup-row"><span>'+icons[i]+' '+h+'</span><strong>'+totals[i]+' pts</strong><i style="width:'+(max?Math.max(4,totals[i]/max*100):4)+'%"></i></div>').join("")+'</div><a class="card cup-cta" href="quiz.html">Earn points in the House Cup Quiz →</a>';
}
addCastleAmbience();renderHomeCup();
if(document.body.dataset.page==="secret"){
 const answer=$("#secret-answer"),button=$("#unlock-secret"),feedback=$("#secret-feedback"),prize=$("#secret-prize");
 button?.addEventListener("click",()=>{
  const correct=["lumos","light","a light","light spell"].includes((answer.value||"").trim().toLowerCase());
  if(correct){feedback.textContent="✨ Correct! The hidden chamber recognizes you.";prize.classList.remove("hidden");try{localStorage.setItem("hogwarts-secret-unlocked","yes")}catch(e){}}
  else feedback.textContent="The chamber remains sealed. Hint: the spell that creates light.";
 });
 try{if(localStorage.getItem("hogwarts-secret-unlocked")==="yes"){feedback.textContent="✨ You have already unlocked the chamber!";prize.classList.remove("hidden")}}catch(e){}
}


/* Global immersive experience: navigation, progress, reveal, sparkles and keyboard help */
(()=> {
 const init=()=>{
  const nav=document.querySelector(".nav"),body=document.body;
  if(!document.querySelector(".reading-progress")){const p=document.createElement("div");p.className="reading-progress";p.innerHTML="<span></span>";body.appendChild(p)}
  const progress=document.querySelector(".reading-progress span");
  const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%"};
  addEventListener("scroll",updateProgress,{passive:true});updateProgress();
  if(nav){
   const current=location.pathname.split("/").pop()||"index.html";
   nav.querySelectorAll("nav a").forEach(a=>{if(a.getAttribute("href")===current){a.classList.add("active-page");a.setAttribute("aria-current","page")}});
   const menu=document.createElement("button");menu.type="button";menu.className="mobile-menu-toggle";menu.setAttribute("aria-label","Open navigation");menu.setAttribute("aria-expanded","false");menu.innerHTML="<span></span><span></span><span></span>";nav.appendChild(menu);
   const links=nav.querySelector("nav");
   menu.addEventListener("click",()=>{const open=nav.classList.toggle("menu-open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
   links?.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("menu-open");menu.setAttribute("aria-expanded","false")}});
  }
  const revealTargets=document.querySelectorAll(".hero,.panel,.card,.student,.house-reveal");
  if("IntersectionObserver"in window){
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("magic-visible");observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:"0px 0px -25px 0px"});
   revealTargets.forEach(el=>{if(!el.closest("#groups")&&!el.classList.contains("hidden")){el.classList.add("magic-reveal");observer.observe(el)}});
  }else revealTargets.forEach(el=>el.classList.add("magic-visible"));
  if(!document.querySelector(".back-to-top")){const top=document.createElement("button");top.className="back-to-top";top.type="button";top.setAttribute("aria-label","Back to top");top.textContent="↑";body.appendChild(top);top.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));addEventListener("scroll",()=>top.classList.toggle("shown",scrollY>420),{passive:true})}
  document.addEventListener("click",e=>{
   const target=e.target.closest(".btn,.card,.option,.mobile-menu-toggle");
   if(!target||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const rect=target.getBoundingClientRect(),spark=document.createElement("span");spark.className="click-spark";spark.textContent="✦";spark.style.left=(e.clientX||rect.left+rect.width/2)+"px";spark.style.top=(e.clientY||rect.top+rect.height/2)+"px";body.appendChild(spark);setTimeout(()=>spark.remove(),850);
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape")nav?.classList.remove("menu-open");if(e.key==="Home"&&e.altKey){e.preventDefault();scrollTo({top:0,behavior:"smooth"})}});
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
