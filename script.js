// CodeQuest — dynamic browser-based quiz. No server or dependencies required.
const QUESTION_BANK = [
  {q:"Which C data type is commonly used to store a whole number?",o:["float","int","char","void"],a:1,topic:"C Basics",level:"Beginner",why:"The int type stores integer (whole-number) values."},
  {q:"Which symbol ends most C statements?",o:[":",";",".",","],a:1,topic:"C Basics",level:"Beginner",why:"A semicolon terminates most C statements."},
  {q:"Which function is the usual starting point of a C program?",o:["start()","main()","run()","begin()"],a:1,topic:"C Basics",level:"Beginner",why:"Program execution begins in the main function."},
  {q:"Which header file declares printf() and scanf()?",o:["<math.h>","<string.h>","<stdio.h>","<stdlib.h>"],a:2,topic:"C Basics",level:"Beginner",why:"The standard input/output declarations are provided by stdio.h."},
  {q:"What is the index of the first element in a C array?",o:["1","-1","0","It has no index"],a:2,topic:"Arrays",level:"Beginner",why:"C arrays use zero-based indexing, so the first element is at index 0."},
  {q:"Which loop checks its condition before each iteration?",o:["do-while","while","switch","goto"],a:1,topic:"Loops",level:"Beginner",why:"A while loop tests its condition before entering each iteration."},
  {q:"Which function can find the length of a C string?",o:["strlen()","strcopy()","sizeofstr()","length()"],a:0,topic:"Strings",level:"Beginner",why:"strlen() returns the number of characters before the terminating null character."},
  {q:"Which operator gives the remainder after integer division?",o:["/","*","%","//"],a:2,topic:"Operators",level:"Beginner",why:"The % operator is the modulo (remainder) operator in C."},
  {q:"Which keyword makes an object read-only through that identifier?",o:["static","extern","const","register"],a:2,topic:"C Basics",level:"Beginner",why:"const prevents modification through the declared identifier."},
  {q:"Which format specifier is commonly used to print an int?",o:["%c","%f","%s","%d"],a:3,topic:"Input / Output",level:"Beginner",why:"%d is the conversion specifier commonly used for a decimal int."},
  {q:"Which character marks the end of a C string?",o:["空","\\0","\\n","EOF"],a:1,topic:"Strings",level:"Beginner",why:"C strings end with the null character, written as \\0."},
  {q:"Which operator accesses a structure member through a pointer?",o:[".","->","::","&"],a:1,topic:"Pointers",level:"Intermediate",why:"The -> operator accesses a member through a pointer to a structure."},
  {q:"What does the expression sizeof(char) evaluate to in C?",o:["Always 1","Always 2","Always 4","Depends on compiler options"],a:0,topic:"C Basics",level:"Intermediate",why:"sizeof(char) is defined by C to be exactly 1 byte (one C byte)."},
  {q:"Which standard library function compares two null-terminated strings?",o:["strcat()","strcmp()","strcpy()","strtok()"],a:1,topic:"Strings",level:"Intermediate",why:"strcmp() compares two strings lexicographically."},
  {q:"If int a[5] is declared, what is the last valid index?",o:["5","4","6","1"],a:1,topic:"Arrays",level:"Intermediate",why:"A five-element array has indices 0 through 4."},
  {q:"Which keyword exits the nearest enclosing loop immediately?",o:["continue","return","break","case"],a:2,topic:"Loops",level:"Intermediate",why:"break exits the nearest enclosing loop or switch statement."},
  {q:"What does a function prototype provide?",o:["The function's implementation","A declaration of its interface","A memory address","A loop condition"],a:1,topic:"Functions",level:"Intermediate",why:"A prototype declares a function's name, return type and parameter types."},
  {q:"Which operator obtains the address of a variable?",o:["*","%","&","->"],a:2,topic:"Pointers",level:"Intermediate",why:"The unary & operator produces the address of its operand."},
  {q:"What is the result of 17 % 5 in C?",o:["2","3","5","0"],a:0,topic:"Operators",level:"Intermediate",why:"17 divided by 5 leaves a remainder of 2."},
  {q:"Which storage duration applies to a local static variable?",o:["Automatic","Static","Allocated only during a function call","No storage duration"],a:1,topic:"C Basics",level:"Advanced",why:"A local static object has static storage duration and retains its value between calls."},
  {q:"What does malloc() return when allocation fails?",o:["A null pointer","A pointer to zero","EOF","An empty string"],a:0,topic:"Memory",level:"Advanced",why:"malloc() returns a null pointer if it cannot allocate the requested space."},
  {q:"Which header declares malloc() and free()?",o:["<stdio.h>","<string.h>","<stdlib.h>","<ctype.h>"],a:2,topic:"Memory",level:"Intermediate",why:"The standard allocation functions are declared in stdlib.h."},
  {q:"What does the expression *p mean when p is a valid int pointer?",o:["Address of p","Value stored at the pointed-to location","Size of p","Increment p"],a:1,topic:"Pointers",level:"Intermediate",why:"Unary * dereferences a pointer to access the pointed-to object."},
  {q:"Which statement skips the rest of the current loop iteration?",o:["break","continue","exit","goto"],a:1,topic:"Loops",level:"Intermediate",why:"continue moves control to the next loop iteration."},
  {q:"What is recursion?",o:["A function calling itself","A loop without a condition","A pointer with no target","A file operation"],a:0,topic:"Functions",level:"Advanced",why:"A recursive function invokes itself, directly or indirectly."},
  {q:"Which declaration creates a pointer to a constant int?",o:["int *p","const int *p","int const **p only","int &p"],a:1,topic:"Pointers",level:"Advanced",why:"const int *p means p points to an int that cannot be modified through p."},
  {q:"What is the value of 5 / 2 when both operands are int?",o:["2.5","2","3","2.0"],a:1,topic:"Operators",level:"Intermediate",why:"Integer division discards the fractional part, producing 2."},
  {q:"Which preprocessor directive is used to include a header?",o:["#define","#include","#ifdef","#pragma once only"],a:1,topic:"Preprocessor",level:"Beginner",why:"#include requests inclusion of a header or source file."},
  {q:"Which function safely reads a line into a bounded character array?",o:["gets()","fgets()","puts()","printf()"],a:1,topic:"Input / Output",level:"Intermediate",why:"fgets() accepts a maximum size and is suitable for bounded line input."},
  {q:"What does the C expression (double)5 / 2 evaluate to?",o:["2","2.0","2.5","3.0"],a:2,topic:"Types",level:"Advanced",why:"Casting 5 to double makes the division floating-point, yielding 2.5."}
];

const $ = id => document.getElementById(id);
const screens = ["homeScreen","quizScreen","resultScreen"];
let player="Player", questions=[], index=0, score=0, answers=[], timerSeconds=0, timerId=null, startedAt=0, elapsed=0, locked=false, timerMode="off";

function showScreen(id){screens.forEach(s=>$(s).classList.toggle("hidden",s!==id));window.scrollTo({top:0,behavior:"smooth"});}
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function getBest(){try{return Number(localStorage.getItem("codequest_best")||0);}catch{return 0;}}
function setBest(n){try{localStorage.setItem("codequest_best",String(n));}catch{}}
function getBoard(){try{return JSON.parse(localStorage.getItem("codequest_board")||"[]");}catch{return [];}}
function saveBoard(entry){const b=getBoard();b.push(entry);b.sort((a,b)=>b.score-a.score||a.date-b.date);try{localStorage.setItem("codequest_board",JSON.stringify(b.slice(0,5)));}catch{}}
function updateBest(){const b=getBest();$("bestScoreHome").textContent=b?`${b} / 100`:"Not set yet";}
function beginGame(){
  const raw=$("playerName").value.trim();player=raw||"Player";timerMode=$("timerMode").value;
  const level=$("difficulty").value;
  const pool=QUESTION_BANK.filter(q=>level==="All"||q.level===level);
  if(pool.length<10){$("homeError").textContent="Not enough questions for this level yet.";return;}
  questions=shuffle(pool).slice(0,10);index=0;score=0;answers=[];startedAt=Date.now();
  $("quizPlayerName").textContent=player;$("playerAvatar").textContent=player[0].toUpperCase();$("liveScore").textContent="0";
  $("timerLabel").classList.toggle("hidden",timerMode==="off");
  showScreen("quizScreen");renderQuestion();
}
function renderQuestion(){
  locked=false;clearInterval(timerId);
  const q=questions[index];
  $("questionCounter").textContent=`QUESTION ${String(index+1).padStart(2,"0")} / 10`;
  $("progressBar").style.width=`${index/10*100}%`;
  $("topicTag").textContent=q.topic.toUpperCase();$("difficultyTag").textContent=q.level.toUpperCase();
  $("questionText").textContent=q.q;$("answeredCount").textContent=`${index} answered`;
  $("feedbackBox").className="feedback-box hidden";$("feedbackBox").textContent="";
  $("nextBtn").disabled=true;$("nextBtn").innerHTML=index===9?'See results <span>→</span>':'Next question <span>→</span>';
  const grid=$("optionsGrid");grid.innerHTML="";
  q.o.forEach((option,i)=>{const btn=document.createElement("button");btn.className="option";btn.type="button";btn.innerHTML=`<span class="option-key">${"ABCD"[i]}</span><span></span>`;btn.lastElementChild.textContent=option;btn.addEventListener("click",()=>choose(i,false));grid.appendChild(btn);});
  if(timerMode!=="off"){timerSeconds=Number(timerMode);$("timerValue").textContent=timerSeconds;timerId=setInterval(()=>{timerSeconds--;$("timerValue").textContent=timerSeconds;if(timerSeconds<=0){clearInterval(timerId);choose(-1,true);}},1000);}
}
function choose(choice,timedOut){
  if(locked)return;locked=true;clearInterval(timerId);
  const q=questions[index],correct=choice===q.a;if(correct)score+=10;
  answers.push({choice,correct,timedOut});
  $("liveScore").textContent=score;$("answeredCount").textContent=`${index+1} answered`;
  [...$("optionsGrid").children].forEach((btn,i)=>{btn.disabled=true;if(i===q.a)btn.classList.add("correct");if(i===choice&&!correct)btn.classList.add("wrong");});
  const box=$("feedbackBox");box.classList.remove("hidden");box.classList.toggle("wrong-feedback",!correct);
  box.textContent=timedOut?`Time is up. ${q.why}`:correct?`✓ Correct! +10 points. ${q.why}`:`Not quite. The correct answer is ${"ABCD"[q.a]}. ${q.why}`;
  $("progressBar").style.width=`${(index+1)/10*100}%`;$("nextBtn").disabled=false;
}
function nextQuestion(){if(!locked)return;if(index<9){index++;renderQuestion();}else finishGame();}
function finishGame(){
  clearInterval(timerId);elapsed=Math.round((Date.now()-startedAt)/1000);
  const percent=score;
  $("resultHeading").textContent=percent>=80?"Excellent work!":percent>=50?"Well played!":"Keep practising!";
  $("resultSub").textContent=`${player}, you completed the C Programming Challenge.`;
  $("finalPercent").textContent=`${percent}%`;$("finalScore").textContent=score;$("correctCount").textContent=`${score/10}/10`;$("timeTaken").textContent=`${Math.floor(elapsed/60)}m ${elapsed%60}s`;
  $("scoreRing").style.background=`conic-gradient(var(--cyan) ${percent*3.6}deg,#28334c 0deg)`;
  $("resultMessage").textContent=percent>=80?"Outstanding! You have a strong grasp of these concepts.":percent>=50?"Good effort. Review the explanations and try another round.":"Every attempt helps you improve. Read the answer review and give it another try.";
  saveBoard({name:player,score,date:Date.now()});renderLeaderboard();
  $("reviewSummary").textContent=`${score/10} correct · ${10-score/10} to revisit`;
  const list=$("reviewList");list.innerHTML="";
  questions.forEach((q,i)=>{const a=answers[i];const item=document.createElement("div");item.className="review-item";
    const mark=document.createElement("span");mark.className=`review-mark ${a.correct?"good":"bad"}`;mark.textContent=a.correct?"✓":"×";
    const body=document.createElement("div");body.className="review-question";const title=document.createElement("div");title.textContent=`${i+1}. ${q.q}`;const detail=document.createElement("div");detail.className="review-detail";detail.textContent=`Your answer: ${a.choice<0?"No answer":`${"ABCD"[a.choice]}. ${q.o[a.choice]}`} · Correct: ${"ABCD"[q.a]}. ${q.o[q.a]} — ${q.why}`;body.append(title,detail);
    const pts=document.createElement("span");pts.className="review-points";pts.textContent=a.correct?"+10 pts":"0 pts";item.append(mark,body,pts);list.appendChild(item);});
  showScreen("resultScreen");
}
function renderLeaderboard(){const board=getBoard();const ol=$("leaderboard");ol.innerHTML="";if(!board.length){const li=document.createElement("li");li.textContent="No scores yet";ol.appendChild(li);return;}board.forEach(e=>{const li=document.createElement("li");li.textContent=e.name;const span=document.createElement("span");span.textContent=`${e.score}/100`;li.appendChild(span);ol.appendChild(li);});}
function exitGame(){if(confirm("Exit this round? Your current score will not be saved.")){clearInterval(timerId);showScreen("homeScreen");}}
$("startBtn").addEventListener("click",beginGame);$("nextBtn").addEventListener("click",nextQuestion);$("quitBtn").addEventListener("click",exitGame);
$("playAgainBtn").addEventListener("click",()=>{showScreen("homeScreen");updateBest();beginGame();});
$("homeBtn").addEventListener("click",()=>{showScreen("homeScreen");updateBest();});
$("playerName").addEventListener("keydown",e=>{if(e.key==="Enter")beginGame();});
document.addEventListener("keydown",e=>{if($("quizScreen").classList.contains("hidden")||locked)return;const n="abcd".indexOf(e.key.toLowerCase());if(n>=0)choose(n,false);});
updateBest();
