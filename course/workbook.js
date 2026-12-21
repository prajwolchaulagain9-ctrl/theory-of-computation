const activities=[]
const slideCounts=[26,24,28,76,29,26,21], keyCounts=[0,17,19,9,13,4]
let assignmentIndex=0
chapters.forEach(([name,links,topics],unit)=>{
  const m=unit+1
  topics.forEach(([first,title,intro],k)=>{
    const [example,task,answer]=topicWork[unit][k]
    const last=(topics[k+1]?.[0]||slideCounts[unit]+1)-1
    activities.push({id:'T'+m+'-'+(k+1),unit,title,intro,example,task,answer,first,last,source:'L'+m})
  })
  labPages[unit]?.forEach((title,k)=>{
    const [task,answer]=assignments[assignmentIndex++]
    const first=k+1
    activities.push({id:'B'+m+'-'+first,unit,title,task,answer:answer||revision[k],hint:labTips[unit][k],first,last:first,source:'B'+m,lab:true})
  })
})
const completed=a=>!!study.done[a.id]
const caption=a=>(a.lab?'Lab ':'Unit ')+(a.unit+1)+'.'+a.id.split('-')[1]
function action(parent,text,handler,style=''){
  const b=replyNode(parent,'button',text,style)
  b.onclick=handler
  return b
}
function activityLink(parent,a,full=false){
  const b=action(parent,'',()=>openActivity(a.id),'activity')
  replyNode(b,'span',completed(a)?'✓':full?caption(a):a.id.split('-')[1].padStart(2,'0'),'ordinal')
  replyNode(b,'span',a.title)
  replyNode(b,'span','→')
}
function unitLinks(parent,j){
  const grid=replyNode(parent,'div','','paths')
  for(const lab of [false,true]){
    const items=activities.filter(a=>a.unit===j&&!!a.lab===lab)
    if(!items.length)continue
    const list=replyNode(grid,'div','')
    replyNode(list,'label',lab?'Lab '+(j+1)+' · Apply':'Concepts · Learn')
    items.forEach(a=>activityLink(list,a))
  }
}
function courseMap(n=0){
  enter(12)
  chapter=n
  page.innerHTML='<div class=kicker>Theory of Computation · 7 units</div><h1>Course map</h1><p class=lead>Start with a question, work through an example, then test your reasoning in the lab.</p><div id=resume></div><input class=searchbox type=search aria-label="Search topics and labs" placeholder="Find a concept or lab exercise…"><div id=matches></div><div id=outline></div>'
  const last=activities.find(a=>a.id===study.lastActivity)
  const target=last&&!completed(last)?last:activities.find(a=>!completed(a))||activities[0]
  const resume=el('resume')
  replyNode(resume,'small',activities.filter(completed).length+' / '+activities.length+' activities complete')
  action(resume,(target===last?'Resume':'Study')+' · '+target.title+' →',()=>openActivity(target.id),'dark')
  const search=page.querySelector('.searchbox')
  search.oninput=()=>{
    const q=search.value.toLowerCase().trim(),box=el('matches')
    box.replaceChildren()
    el('outline').hidden=!!q
    if(!q)return
    for(const a of activities){
      const text=[caption(a),chapters[a.unit][0],a.title,a.intro,a.example,a.task,a.hint,a.answer].join(' ').toLowerCase()
      if(text.includes(q))activityLink(box,a,true)
    }
    if(!box.childElementCount)line(box,'No matching activities. Try a shorter term.')
  }
  chapters.forEach(([name,links],j)=>{
    const items=activities.filter(a=>a.unit===j)
    const d=replyNode(el('outline'),'details','','chapter')
    d.open=j===n
    d.innerHTML='<summary><span>0'+(j+1)+'</span>'+name+'<small>'+items.filter(completed).length+' / '+items.length+'</small></summary>'
    unitLinks(d,j)
    const lab=replyNode(d,'div','','actions simulatorLinks')
    replyNode(lab,'small','Interactive lessons')
    links.forEach(k=>action(lab,lessons[k][0],()=>show(k)))
    d.ontoggle=()=>{if(d.open)chapter=j}
  })
}
function renderSteps(parent,text){
  let table
  for(const row of text.split('\n')){
    if(!row.startsWith('@')){table=null;line(parent,row);continue}
    const tag=table?'td':'th'
    if(!table)table=replyNode(replyNode(parent,'div','','matrix'),'table','')
    const tr=table.insertRow()
    row.slice(1).split(';').forEach(v=>replyNode(tr,tag,v))
  }
}
function reveal(parent,title,text){
  const d=replyNode(parent,'details','','answerGuide')
  replyNode(d,'summary',title)
  renderSteps(d,text)
}
function sourcePanel(parent,title,key,first,last){
  const d=replyNode(parent,'details','','optional')
  replyNode(d,'summary',title)
  d.ontoggle=()=>{
    if(!d.open||d.children.length>1)return
    const bar=replyNode(d,'div','','actions readerbar')
    const picker=replyNode(bar,'select','')
    picker.setAttribute('aria-label',title)
    for(let p=first;p<=last;p++)picker.add(new Option('Page '+p,p))
    const sheet=replyNode(d,'div','','sheet')
    const img=replyNode(sheet,'img','')
    picker.onchange=()=>{
      img.alt=title+' · '+picker.value
      img.src='/course/'+key+'-'+picker.value+'.webp'
    }
    picker.onchange()
    const zoom=action(bar,'Zoom +',()=>{zoom.textContent=sheet.classList.toggle('zoomed')?'Fit page':'Zoom +'})
  }
}
function openActivity(id){
  const index=activities.findIndex(a=>a.id===id),a=activities[index]
  if(!a)return
  enter(12)
  chapter=a.unit
  study.resume=study.lastActivity=id
  save()
  const [name,links]=chapters[chapter],m=chapter+1
  reading={title:caption(a)+' · '+a.title,id,excerpt:[a.intro,a.example,a.task,a.hint].filter(Boolean).join('\n')}
  updateCoach()
  page.innerHTML='<div class="actions crumb">'+btn('← Course map','courseMap('+chapter+')')+'<b>'+name+'</b></div><div class=kicker>'+caption(a)+'</div><h1 class=readtitle>'+a.title+'</h1>'
  const article=replyNode(page,'div','','workbook')
  if(a.intro){
    line(article,a.intro).className='lead'
    const example=replyNode(article,'div','','worked')
    replyNode(example,'label','Worked example')
    renderSteps(example,a.example)
  }
  replyNode(article,'h2',a.lab?'Your assignment':'Try it yourself')
  renderSteps(article,a.task)
  if(id==='B1-2'){
    replyNode(article,'div','').id='keyarea'
    icosian()
  }
  if(id==='B6-1')traceLab(article)
  const field=replyNode(article,'textarea','')
  field.id='work'
  field.rows=4
  field.placeholder='Write your answer and reasoning here…'
  field.setAttribute('aria-label','Your answer')
  field.value=study.notes[id]||''
  field.oninput=()=>{study.notes[id]=field.value;save()}
  const tools=replyNode(article,'div','','actions')
  action(tools,'Review my work',reviewLab,'dark')
  action(tools,'Ask for a hint',()=>openCoach('Give me a hint for this exercise without revealing the answer.'))
  if(a.hint)reveal(article,'Hint',a.hint)
  reveal(article,'Compare your reasoning',a.answer)
  for(const [question,solution] of extraPractice[id]||[]){
    const extra=replyNode(article,'section','','extensionTask')
    replyNode(extra,'label','Further practice')
    line(extra,question)
    reveal(extra,'Show the method',solution)
  }
  if(a.lab){
    if(!el('keyarea'))replyNode(article,'div','').id='keyarea'
    labCheck(chapter,a.first)
  }
  const related=replyNode(article,'div','','actions simulatorLinks')
  replyNode(related,'small','Practise interactively')
  links.forEach(k=>action(related,lessons[k][0],()=>show(k)))
  const foot=replyNode(article,'section','','actions')
  const mark=action(foot,'',()=>{study.done[id]=!completed(a);save();refresh()})
  function refresh(){
    mark.textContent=completed(a)?'✓ Completed':'Mark complete'
    mark.className=completed(a)?'green':''
    mark.setAttribute('aria-pressed',String(completed(a)))
  }
  refresh()
  const next=activities[index+1]
  action(foot,next?'Next · '+next.title+' →':'Mixed practice →',()=>next?openActivity(next.id):room(),'dark')
  if(index)action(foot,'← Previous',()=>openActivity(activities[index-1].id))
  replyNode(article,'small','Optional references','resourceLabel')
  sourcePanel(article,a.lab?'Original lab sheet':'Original lecture slides',a.source,a.first,a.last)
  if(a.lab&&chapter){
    const starts=solutionStart[chapter]
    sourcePanel(article,'Original solution notes','S'+m,starts[a.first-1],(starts[a.first]||keyCounts[chapter]+1)-1)
  }
  const video=replyNode(article,'details','','optional')
  replyNode(video,'summary','NotebookLM video helper')
  const notes=replyNode(video,'textarea','')
  notes.readOnly=true
  notes.setAttribute('aria-label','Video source notes')
  notes.value=[a.title,reading.excerpt,a.answer].join('\n\n')
  const prompt=replyNode(video,'textarea','')
  prompt.readOnly=true
  prompt.setAttribute('aria-label','Video instructions')
  prompt.value='Teach '+a.title+' in a short visual lesson. Use the supplied example and label each symbol. Show one step at a time. Pause on the exercise before revealing the solution. Demonstrate a common mistake and explain how to catch it. End with a fresh question.'
  for(const [field,label] of [[notes,'Copy source notes'],[prompt,'Copy instructions']]){
    const b=action(video,label,async()=>{
      try{await navigator.clipboard.writeText(field.value);b.textContent='Copied'}
      catch{field.select();b.textContent='Selected for copying'}
    })
  }
}
// Lab 6 uses a left boundary erased on the first move, unlike the lesson demo.
function traceLab(parent){
  const panel=replyNode(parent,'div','','worked')
  replyNode(panel,'label','Tape trace · select a length')
  const controls=replyNode(panel,'div','','actions')
  const lengths=replyNode(controls,'select','')
  lengths.setAttribute('aria-label','Zero count')
  for(let n=1;n<=12;n++)lengths.add(new Option(n+' zeros',n))
  const output=replyNode(panel,'output','')
  let tape,head,state,stepCount
  const step=action(controls,'One move',()=>{
    const symbol=tape[head]
    if(state===1){tape[head]='□';state=2;head++}
    else if(state===5){if(symbol==='□'){state=2;head++}else head--}
    else if(symbol==='□'){
      state=state===2?'Accept':state===3?5:'Reject'
      head+=state===5?-1:1
    }else{
      if(symbol==='0'){
        if(state===3)state=4
        else{state=3;tape[head]='×'}
      }
      head++
    }
    stepCount++;paint()
  },'dark')
  function paint(){
    step.disabled=typeof state==='string'
    output.textContent='Move '+stepCount+' · '+tape.slice(0,head).join('')+' ['+state+'] '+tape.slice(head).join('')
  }
  function resetTape(){
    tape=[...'0'.repeat(+lengths.value),'□','□']
    head=stepCount=0;state=1;paint()
  }
  action(controls,'Reset',resetTape)
  lengths.onchange=resetTape
  resetTape()
  line(panel,'The bracketed state sits just before the scanned cell. State 2 seeks the first live zero, 3 keeps the next, 4 crosses the next out and 5 rewinds.')
}
const extraPractice={
  'B1-1':[
    ['How does XOR work on 0011 and 0101?','Compare corresponding digits. Equal digits give 0 and different digits give 1. The result is 0110.']
  ],
  'B3-4':[
    ['Suppose a machine can return to its accepting start by reading either 11 or 111, and these are its only complete loops. What does elimination give?','Merge the two possible paths by union. Each return allows another independent choice. The final expression is (11∪111)*. It accepts ε and every unary length from two onwards. Even lengths use pairs. Odd lengths above one use one triple and then pairs.'],
    ['What if a direct path also connects the entry to the exit of a state k?','For each pair i,j, write Rᵢⱼ ∪ Rᵢₖ(Rₖₖ)*Rₖⱼ. The left term retains every route that bypasses k. Compute all replacements from the old graph before removing k.']
  ],
  'B4-5':[
    ['Challenge (ab)ⁿaᵐ with n>m≥0. Why can pumping down break either the format or the inequality?','Use (ab)^(p+1)a^p. Deletion happens entirely in the alternating prefix. If alternation breaks, the word is already outside. Otherwise an even number of symbols disappeared and at least one ab pair was lost. The suffix still has p copies of a.'],
    ['Prove aⁿbᵐcⁿ⁺ᵐ is nonregular. Then try aⁿbˡaᵏ where n>5, ℓ>3 and ℓ≥k.','First choose aᵖcᵖ and double a leading loop. For the second use a⁶bᴺaᴺ where N=p+4. Delete the loop. If it includes an initial a, fewer than six remain. Otherwise it shortens the b block below the final a count.'],
    ['Compare b⁵w with 2·#a(w)=3·#b(w) against b⁵w with |w| divisible by three.','After removing the fixed prefix, the count condition intersected with a*b* gives a³ⁿb²ⁿ. Pumping the first block breaks the ratio. Removing a fixed prefix preserves regularity because a DFA can start in the state reached after the prefix. The length condition only needs three residue states after checking five initial b symbols.'],
    ['How can you isolate the repeated counts in bba(ba)ⁿaⁿ⁻¹ and bᵐ(ab)ⁿ(ba)ⁿ with m≥4 and n≥1?','Strip the fixed prefix bba in the first case. Choose (ba)^(p+1)a^p. Deleting a loop either disrupts the alternating pairs or reduces their number while leaving the final p extra a symbols. For the second restrict to exactly four leading b symbols, strip them, then choose (ab)^p(ba)^p. A deletion in the first part breaks its alternating structure or leaves too few pairs before the central bb.']
  ],
  'B5-4':[
    ['Build grammars for twice as many a symbols as b symbols, and for strictly more a symbols than b symbols in any order.','For the ratio, place a,a,b in any distinct order with recursive gaps. S→aSaSbS | aSbSaS | bSaSaS | ε. Each layer contributes net zero when a weighs 1 and b weighs −2. For surplus a symbols take a balanced grammar E→aEbE | bEaE | ε and use P→EaE | EaP. Each unmatched a separates balanced pieces.'],
    ['Generate w#x where wᴿ occurs somewhere inside x. How would a stack test it?','Let U→0U | 1U | ε, T→0T0 | 1T1 | #U and S→TU. The inner U skips a prefix of x and the outer U supplies its suffix. A PDA pushes w, guesses a starting position after #, then matches the stack and ignores the remainder.'],
    ['Find two distinct blocks in a # separated list that are reverses of one another.','Guess a block at its beginning, push all its symbols, skip zero or more complete blocks, then pop against one later block. Demand an empty stack precisely at the block boundary. Handle empty blocks too. If the indices may coincide, add a branch checking one block for palindrome symmetry.'],
    ['How can a PDA detect x≠y in x#y without comparing the strings backwards?','One branch compares lengths by pushing one marker per left symbol and popping per right symbol. Another guesses a position in x, remembers its bit and stores the number of preceding symbols. Skip to # and pop that many symbols of y. Accept a different bit at the chosen position. This second branch alone does not enforce equal total lengths.'],
    ['Write a CFG for words containing a b in their second half, with the middle symbol excluded for odd lengths.','Let X→a | b, U→XU | ε, T→XTX | Xb and S→UT. If there are k letters after the chosen b, T supplies exactly k+1 letters before it. U allows any additional prefix. Thus strictly more letters precede that b than follow it.']
  ]
}
initStudy()
