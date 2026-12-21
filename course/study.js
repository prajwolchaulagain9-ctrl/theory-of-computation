const chapters=[
['Problems & discrete math',[0,1],[
[1,'Tours and witnesses','Draw five cities. Fix the first city and permute the remaining four. You get 24 orders, or 12 distinct tours when reverse directions cost the same. A single cheap tour proves a budget is feasible. To prove a minimum, also rule out cheaper tours.'],
[10,'Hamiltonian cycles and partition','A Hamiltonian cycle uses two incident edges at each vertex. Track unused vertices and avoid closing a smaller cycle early. For partition, summing all entries and dividing by two gives the only possible target.'],
[13,'From instances to algorithms','An algorithm must work on every instance. A decision procedure returns yes or no. To construct a subset using such a procedure, first check feasibility. Remove an item if the remaining instance stays feasible. Otherwise keep the item and subtract its value from the target.'],
[17,'Notation, functions and graphs','Translate symbols aloud. Σ can denote an alphabet, δ a transition function, ε the empty word. ℕ starts at one in this course. A function f:X→Y assigns exactly one value in Y to every x. The range may be smaller than Y. In a graph an edge crossing is not a vertex unless marked.']]],
['Finite automata',[2,3],[
[1,'Encoding and languages','Choose a finite alphabet, encode inputs unambiguously and specify which strings are legal. The language of a decision problem contains exactly the encodings of yes instances. Malformed encodings are outside it.'],
[10,'Build and run a DFA','Draw one incoming start arrow and double-circle every accepting state. Check each row has one destination per symbol. For a longer input, δ*(q,ε)=q and δ*(q,wa)=δ(δ*(q,w),a). This defines a trace recursively.'],
[17,'Branching and the power set','δ maps a state and symbol to a subset for an NFA. The empty set means the path dies. To simulate it, start with the initial state, union all destinations at each step and intersect with finals at the end. Two paths arriving at the same state need just one token.']]],
['Equivalent representations',[3,4],[
[1,'Subset construction','Process each reachable set once. Give it a row, compute each symbol’s destinations and enqueue only unseen sets. Mark a row accepting if any member is final. A DFA with n states can also be an NFA by wrapping each destination in a singleton.'],
[11,'Regular operations and ε','A free edge consumes no input. Close under free edges before the first symbol and again after each move. For concatenation a free edge guesses the boundary. For star a new accepting start permits zero repetitions and a return edge permits more.'],
[18,'Expressions to machines','Build from the inside out. A literal has a single edge, ε has a free edge and ∅ has disconnected endpoints. Combine little machines according to the parse tree. Preserve a single entry and exit for each fragment.'],
[24,'State elimination','Ensure a unique start with no incoming edges and finish with no outgoing edges. Every ordered pair has one expression, using ∅ where absent. Before deleting k update every surviving pair, including self-loops. Use the labels before deletion for all replacements.']]],
['Limits of finite memory',[5],[
[1,'Proof strategies','To prove existence give a witness. To refute a universal claim give a counterexample. For contradiction assume the opposite and derive an impossibility. In a connected undirected graph, entering and leaving along unused edges pairs them, so an Euler circuit requires every degree even.'],
[23,'Find the forced loop','With p states and p input symbols there are p+1 visited states. Even when the input contains different symbols, two visited states coincide. The substring between those visits takes the machine back to exactly the same state.'],
[45,'The pumping game','The pumping length comes first. Choose one member at least that long. Your opponent chooses a legal split. You must be able to break membership for every such split, possibly with different repetition counts.'],
[61,'Witness design','Use a boundary case. For more a than b, start with exactly one extra a. For two copies of a block, use a separator symbol whose positions force the halves. Explain why the pumped string cannot qualify in a different way.'],
[71,'Constant space','A fixed number of memory bits has a fixed finite number of configurations. Adding a bounded counter only multiplies that number. An unbounded input does not give a one-way finite automaton additional storage.']]],
['Grammars and stacks',[6,7],[
[1,'Why a stack helps','Parity takes two states. Exact matching needs arbitrarily many pending symbols. Push one marker per pending match and use the finite control to remember which phase you are in.'],
[10,'PDA transitions','Read a transition as input, stack top to replacement. In the usual notation ε means no input, no pop or no push in the corresponding position. State the stack convention first. An accepting branch must consume all input.'],
[15,'Nondeterminism and closure','Union uses a free choice at the start. Concatenation guesses where the first word ends. A PDA can also carry a DFA state in its control, proving closure of CFLs under intersection with a regular language. Two independent unbounded stacks would change the machine model.'],
[18,'Derivations and regular grammars','A grammar generates a word when a finite derivation from the start ends with terminals only. Unfinished derivations do not count. Translate a right-linear grammar to an NFA by making variables states, terminal steps edges and ε-producing variables final.'],
[24,'Design and limits of CFGs','Look for a base case and one recursive layer. For a general CFL the optional pumping theorem splits w=uxyzv with |xyz|≤p and |xz|≥1. Pump x and z together. The regular pumping lemma cannot by itself rule out a context-free grammar.']]],
['Turing machines',[8],[
[1,'Tape, state and head','An instantaneous description records tape contents, the control state and the position of the head. Blank padding is implicit. Mark the scanned cell before applying a transition, then write before moving.'],
[8,'The language hierarchy','Regular grammars correspond to finite automata, context-free to pushdown automata, context-sensitive to linear bounded automata and unrestricted grammars to Turing recognizers. A bounded tape gives finitely many configurations for each input. Reachability decides acceptance even when paths cycle.'],
[14,'Specify a machine','Give a high-level algorithm, then a tape-level implementation, then a transition description. Each needs a termination argument if you claim a decider. For powers of two check for exactly one live mark before rejecting odd counts.'],
[19,'Variants and simulation','A single tape can store each simulated tape between separators and annotate each head. Sweep once to read all head symbols, then again to write and move them. Simulating nondeterministic paths fairly requires interleaving.'],
[22,'Effective procedures','The Church–Turing thesis connects an informal idea to a mathematical model. It is supported by the agreement of different models such as recursive functions and lambda calculus. It makes no promise about speed.']]],
['Decidability',[9],[
[1,'Machines as inputs','An encoding lets a machine read the finite transition table of another machine. A universal machine stores a simulated configuration and looks up one move at a time. A simulation can run forever.'],
[11,'Decidable questions','DFA acceptance takes a finite scan. Emptiness uses graph reachability. Equivalence reduces to searching the product for a reachable pair with different final status. For CFG emptiness mark variables that can derive terminal strings until no new marks appear. Check the start variable.'],
[13,'Self-reference','The liar sentence negates its own truth. Russell’s set asks whether the collection of sets that do not contain themselves contains itself. In the machine argument the contradiction is made precise by feeding a decider’s contrarian its own encoding.'],
[17,'Reductions and recognition','To test TM emptiness using an equivalence oracle, compare to a machine rejecting every input. To turn acceptance into regularity, build N accepting aⁿbⁿ unconditionally and every other input only if M accepts w. The result is either nonregular or universal. In Post correspondence, select a nonempty sequence of tiles with repetition so the top and bottom concatenations match. Enumerating sequences recognizes yes instances.']]]
]
const labPages=[
['Logic & sets','Functions & graphs','Seven puzzles'],
['Drawing machines','Trace DFA and NFA','Acceptance & design','NFA design and powers','Infinite languages & product','Complement and counterexamples','Program a simulator'],
['Subset construction','Decode regular expressions','Write regular expressions','GNFA elimination','Compare eliminations','Divisibility & transitions','Delimited comments'],
['Minimum pumping length','Choose a witness','Copies & inequalities','Pump down','Pumping game','Binary addition & powers','Inequality and closure'],
['Trace the stack','Read a grammar','Design grammars & PDAs','Ambiguity & closure','Program a PDA'],
['Cross off zeros','Configurations & branches','Busy Beaver']]
const solutionStart=[[],[1,2,6,11,15,16,17],[1,4,7,10,15,17,19],[1,4,5,6,7,8,9],[1,3,5,9,13],[1,2,4]]
const labTips=[
['Go column by column. For a set given by a condition, test each allowed input before counting.','Evaluate inner functions first. For connectivity start at a vertex and mark every vertex you can reach.','Try tracking parity, repeating cycles or the number of possible outcomes.'],
['Mark start and final states first. Test ε, a one-symbol word and a longer word.','Make one column per consumed prefix. A DFA row holds one state, an NFA row a set.','State what each state remembers before drawing arrows.','For a fixed suffix guess its start. For Σⁿ count independent choices.','Write the product transitions once. Change only which pairs accept.','Complete every missing DFA move before flipping finals. Try an NFA with one accepting and one rejecting path.','Represent moves as a dictionary of sets. Test missing edges, empty input and branches that merge.'],
['Start at the closure, then process unseen subsets until every row has destinations.','Read stars first, then adjacent blocks, then alternatives.','Try ε and the shortest positive and negative cases.','Write the direct and indirect routes before deleting any state.','Preserve parallel paths by union and use ε for a missing loop repeated zero times.','For equal counts of 01 and 10, compare only the first and last symbols of a nonempty word.','Remember whether the previous character might start the closing delimiter.'],
['A smaller bound fails if one eligible word defeats every split.','Write the quantifiers in order before choosing a word.','Force all legal loops to lie in the first block.','Use counts one apart, then remove y.','Switch sides and try defending a regular language.','For ADD choose two identical long nonzero binary strings on either side of = and add zero on the right. Pump the leading block of ones.','Take the complement relative to a*b*c* and reason about equal counts.'],
['Record the entire stack after each move, including free moves.','Try deriving ε, then the two shortest nonempty words.','For a palindrome divisible in length by three, combine the palindrome PDA with length modulo three.','Look for two different tree shapes for the same terminal string.','Track state, input position and stack together. Free pushes can create infinitely many configurations, so use fair search and report a step limit as inconclusive.'],
['Count live zeros at the start of each sweep.','Draw a tree one move per level. A halted branch has no successors.','For fixed state count consider only halting machines. A computable upper bound on halting steps would decide whether they halt.']]
const revision=[
'1. In order TT, TF, FT, FF the columns are AND TFFF, OR TTTF, XOR FTTF, ¬a FFTT, implication TFTT and equivalence TFFT.\n2. A={1,4}, B={1,…,8}, C={3,4,5,6}, D={−3,…,3}. Sizes 2,8,4,7. A and C are subsets of B.\n3. {1,2,3,4}, {x∈ℤ | x>5}, {aa,ba}, {ε}, ∅ and {2k | k∈ℤ}.\n4. Union {1,3,4,5}, intersection {3}, difference {1,4}. Product {(1,3),(1,5),(3,3),(3,5),(4,3),(4,5)}. Power set {∅,{3},{5},{3,5}}.',
'5. f has domain X and range {6,7}. g has domain X×Y and range Y. The lookups give 7, 6 and 8.\n6. It is K₃,₃. Every vertex in {1,2,3} joins every vertex in {4,5,6}, with no other edges.\n7. The first graph is connected via 4–2–3–5–1. The second has two separate edges.\n8. Draw 12,13,23,24,34,35,45, each from the lower number to the higher.\n9. Try the interactive board below. Every city must be used once before returning.',
'1. ((3+1)/3)×6=8.\n2. The period is eight. 1000 is a multiple of eight, so the index finger is last.\n3. Only perfect squares have odd divisor counts. Ten lockers remain open.\n4. Weigh three against three, then one against one within the lighter group, or compare the two leftovers on a tie. Two weighings suffice and one has only three outcomes.\n5. With (5L,3L) track (5,0) → (2,3) → (2,0) → (0,2) → (5,2) → (4,3).\n6. Ten distinct nonnegative counts total at least 0+…+9=45.\n7. Opposite corners share a color. Every domino covers one square of each color, leaving an impossible imbalance.']

const study=Object.assign({done:{},notes:{}},db.study)
db.study=study
let reading=null,chapter=0
function reviewLab(){
const work=el('work')
if(!work.value.trim()){work.focus();return}
openCoach('Check my answer to this exercise. Here is my reasoning: '+work.value)
}
const labChecks=[[["If D={i∈ℤ | i²≤9}, which value belongs?","−3","4","−4","Squaring −3 gives 9. Both signs matter."],
["On the lab table, find g(4,f(4)).","8","7","10","Evaluate f(4)=7 first. Row 4, column 7 gives 8."],
["Which locker ends open?","81","82","80","Only perfect squares have an unpaired divisor."]],
[["A diagram has no initial arrow. What must you do first?","Choose the start state","Make all states final","Add a sink","A run needs a specified starting point."],
["An NFA currently has two branches at the same state after the same prefix. How many copies must be stored?","One","Two","Zero","Their possible futures coincide. Keep the state once."],
["A DFA must accept strings containing aa. A prefix ends in a but has no aa yet. What happens on the next a?","Enter a permanent accepting state","Forget the first a","Stay waiting for a","The required substring has occurred and cannot be removed by a suffix."],
["For a three-symbol alphabet, how large is Σ²?","9","6","8","Three choices at each position give 3×3 words."],
["Which pairs accept in A minus B?","A final and B nonfinal","Both final","Either final","Membership requires being in A and outside B."],
["Why might flipping NFA finals fail?","Two surviving branches can disagree","NFAs cannot have finals","All NFAs lack transitions","If a final and nonfinal both survive, the word is accepted before and after flipping."],
["Which case must a simulator handle without a transition lookup?","Empty input","A one-symbol input","A repeated symbol","Check initial acceptance immediately, including free moves when present."]],
[["A has a free move to B. Only B reads 1 to C. What can the machine reach after 1?","C","Only A","Nothing","The free move before reading 1 makes the B transition available."],
["Which word matches (a∪b)*ab?","aab","aba","ba","The required suffix is ab. The prefix a is unrestricted."],
["Which expression allows at most one b over {a,b}?","a*(ε∪b)a*","a*ba*","(a∪b)*","The optional middle b allows zero or one occurrence."],
["A loop has label a∪b. What factor represents any number of traversals?","(a∪b)*","a*b*","ab*","Each traversal can choose either symbol independently."],
["Two valid elimination orders produce different expressions. What must coincide?","The languages","Expression lengths","Order of alternatives","Every elimination preserves the accepted words."],
["Does 10001 have equally many 01 and 10 transitions?","Yes, one each","No, three zeros","No, two ones","Each change from 1 to 0 is balanced by the reverse change when endpoints match."],
["When scanning for the two-symbol closing delimiter =@, what is useful to remember?","Whether the last character was =","The whole comment length","How many lines occurred","A following @ closes only after the prefix =."]],
[["For all unary words of even length, what is the minimum positive pumping length?","2","1","4","A loop of length two preserves parity. Bound one would force a single-symbol loop on aa."],
["Which word is eligible for pumping when p=5 in aⁿbⁿ?","aaabbb","aabb","aaaaab","It must be in the language and have at least five symbols."],
["For a binary square ww, which property is necessary but insufficient?","Even length","Contains a 1","Starts with 0","Every square has length 2 times the block length. The even word 01 is not a square."],
["When removing one a from a^(p+1)b^p, which comparison remains?","Equal counts","More a symbols","More b symbols","The strict inequality is lost even for a single removal."],
["Which player chooses the repetition count in a nonregularity proof?","The challenger after the split","The machine before p","The opponent before the word","The repetition count may depend on the chosen decomposition."],
["If N is a power of two and p is smaller than N, can N+p be a power of two for positive p?","No","Always","Only if p is even","It lies strictly between consecutive powers N and 2N."],
["Which language remains after subtracting unequal-count triples from a*b*c*?","Equal counts in all three blocks","All triples","Only ε","Negating either inequality requires both equalities to hold."]],
[["A PDA makes an ε input move that pushes X. What changes?","Only control or stack, never input position","Input advances one","Input is erased","The transition can update state and stack without consuming a symbol."],
["Is a derivation ending in aSb already a terminal word?","No, S remains","Yes, a and b match","Only if S is the start","Erase or expand the variable before accepting the result."],
["Which extra finite memory checks that a palindrome has length divisible by three?","A remainder modulo 3","A second unbounded stack","A copy of the input","Advance one of three remainder states on each consumed symbol."],
["Two derivations expand independent variables in different orders but give the same tree. Is ambiguity proved?","No","Yes","Only for long words","A second tree for the same word is needed."],
["When deduplicating PDA configurations, which key is safe?","State, position and full stack","Only state","State and stack top","Different deeper symbols may determine later behavior."]],
[["How many successful halvings take sixteen live zeros down to one?","4","3","8","16 → 8 → 4 → 2 → 1."],
["A branch reaches a halt after three moves. Does it supply a configuration after exactly five moves?","No","Yes, repeat its final state","Only if it accepted","A halted configuration has no outgoing moves."],
["Why is a computable universal time limit for halting machines of each size impossible?","It would decide halting","All machines halt quickly","There are infinitely many states per machine","Simulate to the bound. Failure to stop by then would certify a loop."]]]
function labCheck(j,p){
const [q,correct,...rest]=labChecks[j][p-1],why=rest.pop()
const panel=replyNode(el('keyarea'),'section','','labCheck')
replyNode(panel,'label','Page checkpoint')
replyNode(panel,'h3',q)
const out=document.createElement('output')
out.setAttribute('aria-live','polite')
for(const answer of shuffle([correct,...rest])){
const button=replyNode(panel,'button',answer,'choice')
button.onclick=()=>{
panel.querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.textContent===correct)b.style.background='#c0f487'})
if(answer!==correct)button.style.background='#ffd7c7'
out.textContent=(answer===correct?'✓ Correct. ':'Review this step. ')+why
}
}
panel.append(out)
}
function icosian(){
let section=replyNode(el('keyarea'),'section','')
section.innerHTML='<h2>Icosian game</h2><p>Pick a city. Follow the roads to visit every city once, then return to the start. The highlighted neighbors are legal moves.</p><div id=board></div><div class=actions>'+btn('Undo','')+btn('Restart','')+'</div>'
let path=[]
function drawBoard(){
let coords=[],edges=[]
for(let j=0;j<5;j++){
let a=j*2*Math.PI/5
for(let [r,t] of [[153,a],[110,a],[83,a+Math.PI/5],[48,a+Math.PI/5]])coords.push([180+r*Math.cos(t),180+r*Math.sin(t)])
let u=j*4,v=(u+4)%20
edges.push([u,v],[u,u+1],[u+1,u+2],[u+2,v+1],[u+2,u+3],[u+3,v+3])
}
let last=path.at(-1)
let legal=k=>path.length===0||((!path.includes(k)||path.length===20&&k===path[0])&&edges.some(e=>e.includes(k)&&e.includes(last)))
el('board').innerHTML='<svg viewBox="0 0 360 360" style="max-width:490px;width:100%">'+edges.map(([a,b])=>{
let used=path.some((x,k)=>k&&((x===a&&path[k-1]===b)||(x===b&&path[k-1]===a)))
return '<line x1="'+coords[a][0]+'" y1="'+coords[a][1]+'" x2="'+coords[b][0]+'" y2="'+coords[b][1]+'" stroke="'+(used?'#147047':'#b7c4b7')+'" stroke-width="'+(used?5:2)+'"/>'
}).join('')+coords.map(([x,y],k)=>'<g role="button" tabindex="0" aria-label="City '+(k+1)+'" transform="translate('+x+','+y+')" style="cursor:pointer"><circle r="14" stroke="#164d36" fill="'+(last===k?'#ffcb71':legal(k)?'#baf482':path.includes(k)?'#244735':'white')+'"/><text y="5" text-anchor="middle" font-size="13" fill="'+(path.includes(k)&&last!==k&&!legal(k)?'white':'#143c27')+'">'+(k+1)+'</text></g>').join('')+'</svg>'
el('board').querySelectorAll('g').forEach((g,k)=>{
g.onclick=()=>{if(legal(k)){path.push(k);drawBoard()}}
g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g.onclick();el('board').querySelectorAll('g')[k].focus()}}
})
line(el('board'),path.length===21?'✓ Hamiltonian cycle complete!':path.length+' / 20 cities'+(coords.some((_,k)=>legal(k))?'':' · Dead end. Undo a move.'))
}
const [undo,restart]=section.querySelectorAll('button')
undo.onclick=()=>{path.pop();drawBoard()};restart.onclick=()=>{path=[];drawBoard()};drawBoard()
}

function currentCourse(){
if(reading)return reading
if(i===12)return {id:'map',title:'Course map',excerpt:chapters.map(([name,,groups])=>name+' — '+groups.map(g=>g[1]).join(', ')).join('\n')}
let n=i<10?i:i===10&&batch?.[cursor]!=null?Math.floor(batch[cursor]/7):db.last
let l=lessons[n]
return {title:i===10?'Practice · '+l[0]:i===11?'Video studio · '+l[0]:i===12?'Course map':l[0],id:'lesson'+n,excerpt:[l[4],l[5],l[6],units[n][1],units[n][2],i===10?bank[batch?.[cursor]]?.[0]:''].join('\n')}
}
let turns=[],running=false
function updateCoach(){
if(!el('coachTitle'))return
el('coachTitle').textContent=currentCourse().title
}
function openCoach(question=''){
el('coachWindow').hidden=false;el('coachBubble').hidden=true
updateCoach()
if(question)el('coachInput').value=question
el('coachInput').focus()
}
function hideCoach(){
el('coachWindow').hidden=true;el('coachBubble').hidden=false;el('coachBubble').focus()
}
async function coachAsk(e){
e.preventDefault()
const input=el('coachInput'),q=input.value.trim()
if(!q||running)return
const context=currentCourse(),log=el('coachLog')
running=true
el('coachSend').disabled=el('coachClear').disabled=true
input.value=''
line(log,q).className='learner'
const card=replyCard(log,'Thinking…','','pending')
log.scrollTop=log.scrollHeight
try{
const response=await fetch('/tutor',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(85000),
body:JSON.stringify({mode:'ask',topic:context.title,question:q,history:turns.filter(x=>x.id===context.id).slice(-2).map(x=>x.exchange),lesson:[context.excerpt.slice(0,6000)]})})
const result=await response.json()
if(!response.ok||!result.text){replyCard(log,'Tutor unavailable',result.error||'Please try again.','issue');return}
turns.push({id:context.id,exchange:[q,result.text.slice(0,1500)]})
replyCard(log,context.title,result.text)
}catch{replyCard(log,'Connection interrupted','Your question is still above. Please try again.','issue')}
finally{
card.remove()
running=el('coachSend').disabled=el('coachClear').disabled=false
log.scrollTop=Math.min(log.scrollHeight,log.lastElementChild.offsetTop-12)
}
}
function initStudy(){
const shell=replyNode(document.body,'div','','coachShell')
shell.innerHTML='<button id=coachBubble aria-label="Open course assistant" aria-controls=coachWindow><svg width=27 height=27 viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 19C-2 12 3 3 13 3S28 13 21 19Q16 23 10 21L4 24Z"/><path d="m13 7 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z" fill="currentColor"/></svg>Ask AI</button><div id=coachWindow hidden role=dialog aria-label="Course assistant"><div class=coachTop><div><b>✦ Course assistant</b><div id=coachTitle></div></div><button id=coachClear>Clear</button><button aria-label="Close assistant" id=coachClose>×</button></div><div id=coachLog aria-live=polite></div><form id=coachForm><div class=actions><button type=button>Explain this</button><button type=button>Quiz me</button><button type=button>Give a hint</button></div><div class=compose><textarea rows=2 maxlength=3000 id=coachInput aria-label="Question for course assistant" placeholder="Ask about this lesson…"></textarea><button id=coachSend aria-label="Send question">↑</button></div><div class=privacy>Course questions only · Messages and page context go to NVIDIA. Check AI answers.</div></form></div>'
el('coachBubble').onclick=()=>openCoach()
el('coachClose').onclick=hideCoach
el('coachWindow').onkeydown=e=>{if(e.key==='Escape')hideCoach()}
el('coachClear').onclick=()=>{
turns=[];el('coachLog').replaceChildren()
line(el('coachLog'),'What would you like to understand? I can walk through a proof, trace a machine, or help with the lab you’re reading.')
}
el('coachClear').click()
el('coachForm').onsubmit=coachAsk
el('coachInput').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing)coachAsk(e)}
el('coachForm').querySelectorAll('.actions button').forEach((b,j)=>b.onclick=()=>openCoach(['Explain this topic with a simple example.','Quiz me on this topic, one question at a time.','Give me a hint for this exercise without revealing the answer.'][j]))
window.refreshCourse=()=>{
let nav=el('nav')
if(!el('courseNav')){
const entry=replyNode(nav,'button','Course map & labs',i===12?'active':'')
entry.id='courseNav';entry.onclick=()=>courseMap(chapter)
nav.querySelector('small').after(entry)
const unitsNav=replyNode(nav,'div','','unitNav')
entry.after(unitsNav)
chapters.forEach(([name],j)=>{
  action(unitsNav,'0'+(j+1)+'   '+name,()=>{
    courseMap(j)
    page.querySelectorAll('.chapter')[j].scrollIntoView({block:'start'})
  })
})
const helper=Array.from(nav.children).find(b=>b.textContent==='NotebookLM videos')
if(helper){
  replyNode(nav,'small','Optional resources')
  nav.append(helper)
}
}
updateCoach()
}
window.closeReading=()=>{reading=null;study.resume=null;if(i<10)study.started=true}
window.lessonCourse=n=>{
const j=[0,0,1,2,2,3,4,4,5,6][n]
chapter=j
const row=replyNode(page,'div','','actions crumb')
row.innerHTML=btn('← Course map','courseMap('+j+')')+'<b>Unit 0'+(j+1)+' · '+chapters[j][0]+'</b>'
page.prepend(row)
const group=replyNode(page,'section','','extensions')
group.innerHTML='<h2>Explore this unit</h2>'
unitLinks(group,j)
el('practice').before(group)
const tools=page.querySelector('.actions:not(.crumb)')
const video=tools.querySelector('button')
const optional=replyNode(page,'details','','optional')
optional.innerHTML='<summary>Optional · NotebookLM video</summary>'
optional.append(video)
}
window.refreshCourse()
if(i<10)window.lessonCourse(i)
if(study.resume && activities.some(a=>a.id===study.resume))openActivity(study.resume)
else if(!localStorageSafe())courseMap(0)
}
function localStorageSafe(){return db.last!==0||Object.keys(db.scores).length||Object.keys(db.notes).length||study.started}

