const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const slides=[
{icon:"🌿",title:"Green Growth",body:"Green growth aims to achieve economic growth that is socially inclusive and environmentally sustainable.",points:["Poverty eradication is an important focus of green growth.","Growth strategies should consider their effects on environmental sustainability.","Economic activities should support long-term development."]},
{icon:"🌍",title:"What is a Green Economy?",body:"The textbook explains that a Green Economy supports economic growth while taking care of the environment. It brings society, the environment and the economy together for the benefit of all.",points:["It aims to improve human well-being and social equity.","It reduces environmental risks and ecological scarcities.","It is low-carbon, resource-efficient and socially inclusive."]},
{icon:"🛍️",title:"The Green Consumer",body:"A green consumer is concerned about the environment and chooses products that are environment-friendly or eco-friendly.",points:["Products with little or no packaging.","Products made from natural ingredients.","Products made without causing pollution."]},
{icon:"☀️",title:"Components of a Green Economy",body:"The textbook identifies these components as important parts of a Green Economy.",points:["Renewable energy: wind, water, sun, earth and biomass.","Green buildings: buildings that minimise environmental damage and use resources wisely.","Sustainable transport: transport that serves people while reducing environmental harm.","Water management: prevent pollution, avoid waste and recycle water."]},
{icon:"♻️",title:"More Green Economy Components",body:"Good management of waste and land helps protect resources and reduce pollution.",points:["Waste management: separate waste and follow the 3Rs — Reduce, Reuse and Recycle.","Land management: use land to meet people's needs without damaging the environment.","A Green Economy uses fewer resources, causes less pollution and provides growth for everyone."]},
{icon:"🧠",title:"Skill Development for a Green Economy",body:"The textbook highlights India's challenge of expanding access to food, energy, water and other essential goods and services while alleviating poverty and supporting sustainable development.",points:["Developing skills for green jobs is crucial.","A skilled workforce helps the transition from an unsustainable to a Green Economy.","Training should help match the supply of skills with the demand for green jobs."]}
];let slideIndex=0;
function renderSlide(){const s=slides[slideIndex];$("#lessonSlide").innerHTML=`<div class="slide-icon">${s.icon}</div><h3>${s.title}</h3><p>${s.body}</p><ul>${s.points.map(x=>`<li>${x}</li>`).join("")}</ul>` ;$("#slideCount").textContent=`${String(slideIndex+1).padStart(2,"0")} / ${String(slides.length).padStart(2,"0")}`;$("#slideDots").innerHTML=slides.map((_,i)=>`<button class="slide-dot ${i===slideIndex?"active":""}" data-i="${i}" aria-label="Go to slide ${i+1}"></button>`).join("");$$(".slide-dot").forEach(b=>b.onclick=()=>{slideIndex=+b.dataset.i;renderSlide()})}
$("#prevSlide").onclick=()=>{slideIndex=(slideIndex+slides.length-1)%slides.length;renderSlide()};$("#nextSlide").onclick=()=>{slideIndex=(slideIndex+1)%slides.length;renderSlide()};renderSlide();
const roster=window.HOGWARTS_STUDENTS||[];$("#studentGallery").innerHTML=roster.map(s=>`<div class="student-card"><div class="student-avatar">${s.photo?`<img src="${s.photo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`:"✧"}</div><strong>${s.name}</strong><small>${s.house}</small></div>`).join("");
const challenges=[
{q:"Your classroom lights are on, but nobody is inside. What is the greener choice?",a:["Leave them on all day","Switch them off","Open the fridge"],c:1,why:"Switching off unused lights saves electricity."},
{q:"Which source of energy is renewable?",a:["Coal","Petrol","Solar energy"],c:2,why:"Sunlight is naturally replenished and can generate renewable electricity."},
{q:"A school has many plastic bottles. What is a responsible action?",a:["Throw them into a river","Reuse or recycle them properly","Burn them"],c:1,why:"Reusing and recycling reduce waste and pollution."},
{q:"Which skill helps a team design a solution to water wastage?",a:["Problem-solving","Ignoring the issue","Wasting more water"],c:0,why:"Problem-solving helps people identify causes and create practical solutions."},
{q:"Which is an example of sustainable transport?",a:["Walking or cycling for a short trip","Using a car for every short trip","Leaving a vehicle running while parked"],c:0,why:"Walking and cycling avoid fuel use and reduce emissions."}
];let remaining=[...roster],turns=0,currentChallenge=null,missionAnswered=false;
function pickStudent(){if(!remaining.length)remaining=[...roster];const n=Math.floor(Math.random()*remaining.length);return remaining.splice(n,1)[0]}
function summon(){if(!roster.length)return;const s=pickStudent();turns++;currentChallenge=challenges[(turns-1)%challenges.length];missionAnswered=false;$("#chosenStudent").innerHTML=`<div class="avatar-placeholder">${s.photo?`<img src="${s.photo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`:"✧"}</div><div><strong>${s.name}</strong><small>${s.house} · Your turn has arrived</small></div>`;$("#missionTitle").textContent="The mission has chosen you!";$("#missionDescription").textContent="Think carefully and choose the most sustainable action.";$("#challengeQuestion").textContent=currentChallenge.q;$("#challengeOptions").innerHTML=currentChallenge.a.map((a,i)=>`<button class="answer-option" data-i="${i}">${a}</button>`).join("");$("#challengeFeedback").textContent="";$("#challengeBox").classList.remove("hidden");$("#nextStudentBtn").classList.add("hidden");$("#summonBtn").classList.add("hidden");$("#turnCounter").textContent=`${turns} student${turns===1?"":"s"} summoned · ${remaining.length} waiting for a turn`;$$(".answer-option").forEach(b=>b.onclick=()=>answerChallenge(+b.dataset.i))}
function answerChallenge(i){if(missionAnswered)return;missionAnswered=true;$$(".answer-option").forEach((b,j)=>{b.disabled=true;if(j===currentChallenge.c)b.classList.add("correct");if(j===i&&i!==currentChallenge.c)b.classList.add("wrong")});$("#challengeFeedback").textContent=i===currentChallenge.c?"✨ Excellent! "+currentChallenge.why:"Not quite. "+currentChallenge.why;$("#nextStudentBtn").classList.remove("hidden");}
$("#summonBtn").onclick=summon;$("#nextStudentBtn").onclick=()=>{if(turns>=roster.length){$("#missionTitle").textContent="Every student has had a turn!";$("#missionDescription").textContent="The whole class completed the Green Mission. You may begin another round.";remaining=[...roster];turns=0;$("#turnCounter").textContent="New round ready";}$("#challengeBox").classList.add("hidden");$("#summonBtn").classList.remove("hidden");$("#summonBtn").textContent="✧ SUMMON NEXT STUDENT";};
const questions=[
{q:"What is a main aim of a Green Economy?",a:["Increase waste","Improve well-being while reducing environmental risks","Use resources without limits"],c:1},
{q:"Which of these is a renewable energy source?",a:["Coal","Diesel","Wind"],c:2},
{q:"Which action supports resource efficiency?",a:["Repair and reuse items","Throw away reusable items","Keep taps running"],c:0},
{q:"What is one example of a green job?",a:["Illegal dumping","Solar-panel technician","Wildlife trafficking"],c:1},
{q:"Which skill is useful for green careers?",a:["Avoiding teamwork","Refusing to learn","Problem-solving"],c:2},
{q:"Which practice helps conserve water?",a:["Fixing leaking taps","Leaving taps open","Washing one item under a running hose"],c:0},
{q:"What does recycling help to do?",a:["Increase landfill waste","Reduce the need for new raw materials","Pollute rivers"],c:1},
{q:"Why are communication skills important in green projects?",a:["They prevent cooperation","They help people share ideas and work together","They replace all technical skills"],c:1}
];const houses=["Gryffindor","Hufflepuff","Ravenclaw","Slytherin"];let activeHouse="Gryffindor",qIndex=0,scores=Object.fromEntries(houses.map(h=>[h,0])),answered=false;
function renderBoard(){const sorted=[...houses].sort((a,b)=>scores[b]-scores[a]);$("#leaderboardRows").innerHTML=sorted.map((h,i)=>`<div class="leader-row"><span>${i+1}. ${h}</span><b>${scores[h]} PTS</b></div>`).join("");houses.forEach(h=>$("#score-"+h).textContent=scores[h]+" points")}
function renderQuestion(){const q=questions[qIndex];answered=false;$("#quizHouseLabel").textContent=activeHouse.toUpperCase()+"'S TURN";$("#quizCount").textContent=`QUESTION ${qIndex+1} / ${questions.length}`;$("#quizQuestion").textContent=q.q;$("#quizOptions").innerHTML=q.a.map((a,i)=>`<button class="quiz-option" data-i="${i}">${a}</button>`).join("");$("#quizFeedback").textContent="";$("#nextQuestionBtn").classList.add("hidden");$$(".quiz-option").forEach(b=>b.onclick=()=>answerQuiz(+b.dataset.i))}
function answerQuiz(i){if(answered)return;answered=true;const q=questions[qIndex];$$(".quiz-option").forEach((b,j)=>{b.disabled=true;if(j===q.c)b.classList.add("correct");if(j===i&&i!==q.c)b.classList.add("wrong")});if(i===q.c){scores[activeHouse]+=10;$("#quizFeedback").textContent="Correct! Ten points to "+activeHouse+"!";speak("Ten points to "+activeHouse+"!");}else $("#quizFeedback").textContent="Not quite. No points this time. The correct answer is: "+q.a[q.c]+".";renderBoard();$("#nextQuestionBtn").classList.remove("hidden")}
function nextQuiz(){qIndex++;if(qIndex>=questions.length){$("#quizQuestion").textContent="The quiz is complete!";$("#quizOptions").innerHTML="";$("#quizFeedback").textContent="The final House Cup standings are ready.";$("#nextQuestionBtn").classList.add("hidden");showWinner();return}renderQuestion()}
function showWinner(){const max=Math.max(...Object.values(scores)),winners=houses.filter(h=>scores[h]===max);$("#quizFinish").classList.remove("hidden");$("#winnerTitle").textContent=winners.length>1?"The House Cup is shared!":winners[0]+" wins the House Cup!";$("#winnerCopy").textContent=winners.length>1?"A remarkable tie at "+max+" points.":"Congratulations, "+winners[0]+"! Your house finishes with "+max+" points.";$("#announceBtn").dataset.winner=winners.join(" and ");}
function speak(t){professorVoice(t)}
$$(".house-card").forEach(b=>b.onclick=()=>{activeHouse=b.dataset.house;$$(".house-card").forEach(x=>x.classList.toggle("active",x===b));renderQuestion()});$("#nextQuestionBtn").onclick=nextQuiz;$("#restartQuizBtn").onclick=()=>{scores=Object.fromEntries(houses.map(h=>[h,0]));qIndex=0;$("#quizFinish").classList.add("hidden");renderBoard();renderQuestion()};$("#announceBtn").onclick=()=>speak("The House Cup goes to "+$("#announceBtn").dataset.winner+". Congratulations, young scholars. May you use your knowledge to build a greener future.");renderBoard();renderQuestion();
$("#enterBtn").onclick=()=>$("#welcome").scrollIntoView({behavior:"smooth"});$("#backTop").onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
let soundOn=false;$("#soundToggle").onclick=()=>{soundOn=!soundOn;$("#soundToggle span").textContent=soundOn?"Sound on":"Sound off";if(soundOn)speak("Welcome to Hogwarts. Your Green Economy mission begins now.");else if("speechSynthesis"in window)window.speechSynthesis.cancel()};
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight"&&document.activeElement.tagName!=="BUTTON"){slideIndex=(slideIndex+1)%slides.length;renderSlide()}if(e.key==="ArrowLeft"&&document.activeElement.tagName!=="BUTTON"){slideIndex=(slideIndex+slides.length-1)%slides.length;renderSlide()}});

// Load the class group photograph from its committed text asset.
fetch("class-photo.b64").then(r=>{if(!r.ok)throw new Error("photo asset unavailable");return r.text()}).then(b64=>{window.HOGWARTS_GROUP_PHOTO=b64.trim();const img=document.getElementById("classPhoto");if(img)img.src="data:image/jpeg;base64,"+window.HOGWARTS_GROUP_PHOTO}).catch(()=>{const wrap=document.querySelector(".class-photo-wrap");if(wrap)wrap.classList.add("photo-unavailable")});

/* Sorting Hat ceremony, row-ordered portraits, original wizard voice and score */
const sortingHouses=["Gryffindor","Hufflepuff","Ravenclaw","Slytherin"];
const portraitRows={
front:[[170,282],[270,286],[360,281],[450,280],[685,282],[780,281],[880,281],[975,280],[1030,280]],
middle:[[205,212],[290,212],[378,212],[464,210],[538,208],[615,208],[695,210],[780,210],[855,212],[930,212]],
top:[[198,130],[276,130],[345,130],[418,130],[498,130],[568,130],[635,130],[716,130],[800,130],[880,130]]
};
const portraitOrder=[
...portraitRows.front.filter((_,i)=>![2,3].includes(i)).map(([x,y])=>[x/1100,y/707]),
...portraitRows.middle.map(([x,y])=>[x/1100,y/707]),
...portraitRows.top.filter((_,i)=>![5,8].includes(i)).map(([x,y])=>[x/1100,y/707])
];
let musicContext=null,musicNodes=[],musicTimer=null,sortingStarted=false;
function professorVoice(text){
 if(!("speechSynthesis"in window))return;
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang="en-GB";u.rate=.79;u.pitch=.68;u.volume=1;
 const voices=speechSynthesis.getVoices();
 const voice=voices.find(v=>/en-GB/i.test(v.lang)&&/daniel|george|oliver|male|ryan/i.test(v.name))||voices.find(v=>/en-GB/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang));
 if(voice)u.voice=voice;
 speechSynthesis.speak(u);
}
function startAmbientScore(){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!musicContext)musicContext=new AC();musicContext.resume();
  stopAmbientScore();
  const master=musicContext.createGain();master.gain.value=.045;master.connect(musicContext.destination);
  const chordSets=[[110,164.81,220],[98,146.83,196],[130.81,196,261.63],[87.31,130.81,174.61]];
  let step=0;
  const playChord=()=>{const chord=chordSets[step++%chordSets.length];chord.forEach((f,i)=>{const o=musicContext.createOscillator(),g=musicContext.createGain();o.type=i===0?"triangle":"sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,musicContext.currentTime);g.gain.exponentialRampToValueAtTime(i===0?.20:.10,musicContext.currentTime+1.2);g.gain.exponentialRampToValueAtTime(.0001,musicContext.currentTime+5.5);o.connect(g);g.connect(master);o.start();o.stop(musicContext.currentTime+5.6);musicNodes.push(o);});};
  playChord();musicTimer=setInterval(playChord,4800);window.__hogwartsMusicMaster=master;
 }catch(e){}
}
function stopAmbientScore(){if(musicTimer)clearInterval(musicTimer);musicTimer=null;musicNodes.forEach(n=>{try{n.stop()}catch(e){}});musicNodes=[];if(window.__hogwartsMusicMaster){try{window.__hogwartsMusicMaster.disconnect()}catch(e){}}}
function makeStudentPortraits(){
 if(!window.HOGWARTS_GROUP_PHOTO)return;
 const img=new Image();img.onload=()=>{
  const rosterNow=window.HOGWARTS_STUDENTS||[];
  rosterNow.forEach((s,i)=>{
   const p=portraitOrder[i];if(!p)return;
   const cx=p[0]*img.naturalWidth,cy=p[1]*img.naturalHeight;
   const cw=img.naturalWidth*.074,ch=img.naturalHeight*.145;
   const canvas=document.createElement("canvas");canvas.width=180;canvas.height=180;
   const ctx=canvas.getContext("2d");
   ctx.drawImage(img,Math.max(0,cx-cw/2),Math.max(0,cy-ch/2),cw,ch,0,0,180,180);
   s.photo=canvas.toDataURL("image/jpeg",.86);
  });
  const grid=document.querySelector("#studentGallery");
  if(grid)grid.innerHTML=sortingHouses.map(h=>'<div class="house-roster-group house-'+h.toLowerCase()+'"><h3>'+h+'</h3><div class="house-roster-grid">'+rosterNow.filter(s=>s.house===h).map(s=>'<article class="student-card"><div class="student-avatar"><img src="'+(s.photo||"")+'" alt="'+s.name+'" loading="lazy"></div><strong>'+s.name+'</strong><small>'+h+'</small></article>').join("")+'</div></div>').join("");
 };
 img.src="data:image/jpeg;base64,"+window.HOGWARTS_GROUP_PHOTO;
}
function runSorting(){
 if(sortingStarted)return;sortingStarted=true;
 const hat=document.querySelector("#sortingHat"),line=document.querySelector("#sortingLine"),start=document.querySelector("#startSorting"),reveal=document.querySelector("#sortClass");
 if(start)start.classList.add("hidden");if(hat)hat.classList.add("sorting-active");
 line.textContent="The Hat is listening to the hearts and talents of the class…";
 professorVoice("Ah, a new year, a new class. Courage, kindness, wisdom and ambition. Let the sorting begin!");
 setTimeout(()=>{if(line)line.textContent="The four houses are ready. Shall we reveal your classmates?";if(hat)hat.classList.remove("sorting-active");if(reveal)reveal.classList.remove("hidden");},3600);
}
function revealSortedClass(){
 const rosterNow=window.HOGWARTS_STUDENTS||[];
 const shuffled=[...rosterNow].sort(()=>Math.random()-.5);
 shuffled.forEach((s,i)=>s.house=sortingHouses[i%4]);
 makeStudentPortraits();
 const section=document.querySelector("#students");if(section)section.classList.remove("hidden");
 const status=document.querySelector("#sortingStatus");if(status)status.textContent="The Sorting Hat has placed every scholar into a house.";
 professorVoice("The sorting is complete! Welcome to Gryffindor, Hufflepuff, Ravenclaw and Slytherin!");
 document.querySelector("#studentGallery")?.scrollIntoView({behavior:"smooth",block:"start"});
}
document.querySelector("#startSorting")?.addEventListener("click",runSorting);
document.querySelector("#sortClass")?.addEventListener("click",revealSortedClass);
document.querySelector("#studentGallery")&&(document.querySelector("#studentGallery").innerHTML="");
document.querySelector("#students")?.classList.add("hidden");
document.querySelector("#soundToggle")?.addEventListener("click",()=>{
 const on=document.querySelector("#soundToggle span")?.textContent==="Sound on";
 if(on){startAmbientScore();professorVoice("Welcome to Hogwarts. Your Green Economy mission begins now.");}
 else {stopAmbientScore();if("speechSynthesis"in window)speechSynthesis.cancel();}
});

/* House quiz student roulette: each house member gets one turn before a repeat. */
let houseStudentTurns = {Gryffindor:[],Hufflepuff:[],Ravenclaw:[],Slytherin:[]};
function renderQuestion(){
 if(quizComplete)return;
 const q=questions[qIndex]; answered=false;
 const eligible=roster.filter(s=>s.house===activeHouse&&!houseStudentTurns[activeHouse].includes(s.id));
 if(!eligible.length){$("#quizStudentName").textContent="Everyone in "+activeHouse+" has had a turn";$("#quizStudentHouse").textContent="Choose another house or restart the quiz";activeStudent=null;}
 else {
  activeStudent=eligible[Math.floor(Math.random()*eligible.length)];
  houseStudentTurns[activeHouse].push(activeStudent.id);
  $("#quizStudentName").textContent=activeStudent.name;
  $("#quizStudentHouse").textContent=activeHouse+" · "+houseHeads[activeHouse];
  const wheel=$("#quizWheel");wheel.textContent=houseIcons[activeHouse];wheel.classList.remove("spinning");void wheel.offsetWidth;wheel.classList.add("spinning");
 }
 $("#quizHouseLabel").textContent=activeHouse+" HOUSE TURN";
 $("#quizCount").textContent="QUESTION "+(qIndex+1)+" / "+questions.length;
 $("#quizQuestion").textContent=q.q;
 $("#quizOptions").innerHTML=q.a.map((a,i)=>'<button class="quiz-option" data-i="'+i+'">'+a+'</button>').join("");
 $("#quizFeedback").textContent="";$("#nextQuestionBtn").classList.add("hidden");
 $$(".quiz-option").forEach(b=>b.onclick=()=>answerQuiz(+b.dataset.i));
}
function answerQuiz(i){
 if(answered||!activeStudent)return;answered=true;const q=questions[qIndex];
 $$(".quiz-option").forEach((b,j)=>{b.disabled=true;if(j===q.c)b.classList.add("correct");if(j===i&&i!==q.c)b.classList.add("wrong")});
 if(i===q.c){scores[activeHouse]+=10;$("#quizFeedback").textContent="Correct! Ten points to "+activeHouse+"!";speak("Ten points to "+activeHouse+"!");}
 else $("#quizFeedback").textContent="Not quite. No points this time. The correct answer is: "+q.a[q.c]+".";
 renderBoard();$("#nextQuestionBtn").classList.remove("hidden");
}

function renderQuestion(){
 window.__houseStudentTurns=window.__houseStudentTurns||{Gryffindor:[],Hufflepuff:[],Ravenclaw:[],Slytherin:[]};
 if(quizComplete)return;
 const q=questions[qIndex];answered=false;
 const eligible=roster.filter(s=>s.house===activeHouse&&!window.__houseStudentTurns[activeHouse].includes(s.id));
 if(!eligible.length){$("#quizStudentName").textContent="Everyone in "+activeHouse+" has had a turn";$("#quizStudentHouse").textContent="Choose another house or restart the quiz";activeStudent=null;}
 else{activeStudent=eligible[Math.floor(Math.random()*eligible.length)];window.__houseStudentTurns[activeHouse].push(activeStudent.id);$("#quizStudentName").textContent=activeStudent.name;$("#quizStudentHouse").textContent=activeHouse+" · "+houseHeads[activeHouse];const wheel=$("#quizWheel");wheel.textContent=houseIcons[activeHouse];wheel.classList.remove("spinning");void wheel.offsetWidth;wheel.classList.add("spinning");}
 $("#quizHouseLabel").textContent=activeHouse+" HOUSE TURN";$("#quizCount").textContent="QUESTION "+(qIndex+1)+" / "+questions.length;$("#quizQuestion").textContent=q.q;$("#quizOptions").innerHTML=q.a.map((a,i)=>'<button class="quiz-option" data-i="'+i+'">'+a+'</button>').join("");$("#quizFeedback").textContent="";$("#nextQuestionBtn").classList.add("hidden");$$(".quiz-option").forEach(b=>b.onclick=()=>answerQuiz(+b.dataset.i));
}
function makeStudentPortraits(){}

var quizComplete=false;
var activeStudent=null;
var houseHeads={Gryffindor:"Minerva McGonagall",Hufflepuff:"Pomona Sprout",Ravenclaw:"Filius Flitwick",Slytherin:"Severus Snape"};
var houseIcons={Gryffindor:"🦁",Hufflepuff:"🦡",Ravenclaw:"🦅",Slytherin:"🐍"};
$("#restartQuizBtn").addEventListener("click",function(){window.__houseStudentTurns={Gryffindor:[],Hufflepuff:[],Ravenclaw:[],Slytherin:[]};quizComplete=false;});

function renderQuestion(){
 var heads={Gryffindor:"Minerva McGonagall",Hufflepuff:"Pomona Sprout",Ravenclaw:"Filius Flitwick",Slytherin:"Severus Snape"};
 var icons={Gryffindor:"🦁",Hufflepuff:"🦡",Ravenclaw:"🦅",Slytherin:"🐍"};
 window.__houseStudentTurns=window.__houseStudentTurns||{Gryffindor:[],Hufflepuff:[],Ravenclaw:[],Slytherin:[]};
 if(quizComplete)return;
 const q=questions[qIndex];answered=false;
 const eligible=roster.filter(s=>s.house===activeHouse&&!window.__houseStudentTurns[activeHouse].includes(s.id));
 if(!eligible.length){$("#quizStudentName").textContent="Everyone in "+activeHouse+" has had a turn";$("#quizStudentHouse").textContent="Choose another house or restart the quiz";activeStudent=null;}
 else{activeStudent=eligible[Math.floor(Math.random()*eligible.length)];window.__houseStudentTurns[activeHouse].push(activeStudent.id);$("#quizStudentName").textContent=activeStudent.name;$("#quizStudentHouse").textContent=activeHouse+" · "+heads[activeHouse];const wheel=$("#quizWheel");wheel.textContent=icons[activeHouse];wheel.classList.remove("spinning");void wheel.offsetWidth;wheel.classList.add("spinning");}
 $("#quizHouseLabel").textContent=activeHouse+" HOUSE TURN";$("#quizCount").textContent="QUESTION "+(qIndex+1)+" / "+questions.length;$("#quizQuestion").textContent=q.q;$("#quizOptions").innerHTML=q.a.map((a,i)=>'<button class="quiz-option" data-i="'+i+'">'+a+'</button>').join("");$("#quizFeedback").textContent="";$("#nextQuestionBtn").classList.add("hidden");$$(".quiz-option").forEach(b=>b.onclick=()=>answerQuiz(+b.dataset.i));
}

/* Reliable Sorting Ceremony renderer: reveal all students in four visible house groups. */
function revealSortedClass(){
 const list=window.HOGWARTS_STUDENTS||[];
 const houses=["Gryffindor","Hufflepuff","Ravenclaw","Slytherin"];
 const icons={Gryffindor:"🦁",Hufflepuff:"🦡",Ravenclaw:"🦅",Slytherin:"🐍"};
 const heads={Gryffindor:"Minerva McGonagall",Hufflepuff:"Pomona Sprout",Ravenclaw:"Filius Flitwick",Slytherin:"Severus Snape"};
 const grid=document.querySelector("#studentGallery");if(!grid)return;
 grid.innerHTML=houses.map(h=>{
  const members=list.filter(s=>s.house===h);
  return '<section class="house-roster-group house-'+h.toLowerCase()+'"><header class="house-roster-heading"><span>'+icons[h]+'</span><div><h3>'+h+'</h3><small>'+members.length+' scholars · Head: '+heads[h]+'</small></div></header><div class="house-roster-grid">'+members.map(s=>'<article class="student-card"><div class="student-avatar ai-avatar avatar-'+(s.id%8)+'"><span>'+s.name.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase()+'</span><i>✦</i></div><strong>'+s.name+'</strong><small>'+h+'</small></article>').join('')+'</div></section>';
 }).join("");
 document.querySelector("#students")?.classList.remove("hidden");
 const status=document.querySelector("#sortingStatus");if(status)status.textContent="The Sorting Hat has placed all "+list.length+" scholars into four houses.";
 grid.scrollIntoView({behavior:"smooth",block:"start"});
}

/* Original Hogwarts-inspired ambient theme composed with Web Audio API (no film recording). */
let magicAudio=null,magicTimer=null,magicStep=0,magicMaster=null;
const magicNotes=[392,440,523.25,659.25,587.33,523.25,440,392,329.63,392,493.88,587.33,523.25,440,392,329.63];
function playMagicNote(freq,when,duration,volume,type){
 const osc=magicAudio.createOscillator(),gain=magicAudio.createGain();
 osc.type=type||"sine";osc.frequency.setValueAtTime(freq,when);
 gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(volume,when+.08);gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
 osc.connect(gain);gain.connect(magicMaster);osc.start(when);osc.stop(when+duration+.03);
}
function magicMusicStart(){
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 if(!magicAudio){magicAudio=new AC();magicMaster=magicAudio.createGain();magicMaster.gain.value=.22;magicMaster.connect(magicAudio.destination);}
 magicAudio.resume();if(magicTimer)return;
 magicStep=0;
 magicTimer=window.setInterval(()=>{
  if(!magicAudio||magicAudio.state!=="running")return;
  const now=magicAudio.currentTime+.03,n=magicNotes[magicStep%magicNotes.length];
  playMagicNote(n,now,1.05,.11,"sine");
  playMagicNote(n/2,now,.9,.055,"triangle");
  if(magicStep%4===0)playMagicNote(n*1.5,now+.04,.7,.035,"sine");
  magicStep++;
 },620);
}
function magicMusicStop(){if(magicTimer){clearInterval(magicTimer);magicTimer=null;}if(magicAudio)magicAudio.suspend();}
const musicButton=document.querySelector("#soundToggle");
if(musicButton){musicButton.innerHTML='♫ <span>Play theme music</span>';musicButton.setAttribute("aria-label","Toggle original Hogwarts-inspired theme music");musicButton.onclick=()=>{if(magicTimer){magicMusicStop();musicButton.querySelector("span").textContent="Play theme music";}else{magicMusicStart();musicButton.querySelector("span").textContent="Theme music on";}};}


/* Final classroom flow fixes: six students per house receive a quiz turn. */

questions.push(
{q:"Which choice best describes sustainable development?",a:["Meeting today's needs while protecting future generations","Using every resource as quickly as possible","Stopping all innovation"],c:0},
{q:"What is composting?",a:["Burning plastic waste","Turning organic waste into nutrient-rich material","Mixing batteries with food waste"],c:1},
{q:"Which transport choice usually creates fewer emissions per person?",a:["Driving alone for every trip","Taking a shared bus","Using an extra-large vehicle"],c:1},
{q:"What does energy efficiency mean?",a:["Getting the same service with less energy","Leaving devices on all day","Using more fuel for the same task"],c:0},
{q:"Which material is commonly recyclable?",a:["Clean aluminium cans","Mixed food scraps in plastic bags","Used tissues"],c:0},
{q:"Why should we protect biodiversity?",a:["It makes ecosystems more resilient","It reduces all plant growth","It makes clean water unnecessary"],c:0},
{q:"Which is an example of a circular-economy action?",a:["Repairing a broken chair","Throwing away a repairable phone","Buying single-use items daily"],c:0},
{q:"What is a carbon footprint?",a:["The total greenhouse-gas emissions linked to an activity","The size of a shoe","The amount of rainfall in a year"],c:0},
{q:"Which action helps save electricity at school?",a:["Switching off unused lights","Keeping every screen on overnight","Opening the fridge repeatedly"],c:0},
{q:"What is rainwater harvesting?",a:["Collecting and storing rain for later use","Pumping seawater into rivers","Pouring clean water into drains"],c:0},
{q:"Which job supports clean energy?",a:["Wind-turbine technician","Illegal wildlife trader","Coal-waste dumper"],c:0},
{q:"Why are green skills important?",a:["They help people solve environmental challenges at work","They remove the need to learn","They only apply to gardeners"],c:0},
{q:"What should you do with an old battery?",a:["Put it in a regular food bin","Take it to an approved battery collection point","Throw it into a river"],c:1},
{q:"Which practice protects soil?",a:["Planting cover crops and trees","Removing all vegetation","Dumping chemicals on land"],c:0},
{q:"What is one benefit of public transport?",a:["It can reduce traffic and emissions per passenger","It always uses more road space per person","It makes walking impossible"],c:0},
{q:"Which habit reduces food waste?",a:["Planning meals and storing food properly","Buying more than needed","Throwing leftovers away immediately"],c:0}
);
function nextQuiz(){
 qIndex++;
 if(qIndex>=questions.length){
  quizComplete=true;
  $("#quizQuestion").textContent="The quiz is complete!";
  $("#quizOptions").innerHTML="";
  $("#quizFeedback").textContent="All 24 scholars have had a turn. The final House Cup standings are ready.";
  $("#nextQuestionBtn").classList.add("hidden");
  showWinner();
  return;
 }
 activeHouse=houses[qIndex%houses.length];
 $$(".house-card").forEach(card=>card.classList.toggle("active",card.dataset.house===activeHouse));
 renderQuestion();
}
$("#restartQuizBtn").onclick=()=>{
 scores=Object.fromEntries(houses.map(h=>[h,0]));
 qIndex=0;activeHouse="Gryffindor";quizComplete=false;activeStudent=null;
 window.__houseStudentTurns={Gryffindor:[],Hufflepuff:[],Ravenclaw:[],Slytherin:[]};
 $("#quizFinish").classList.add("hidden");
 $$(".house-card").forEach(card=>card.classList.toggle("active",card.dataset.house==="Gryffindor"));
 renderBoard();renderQuestion();
};
