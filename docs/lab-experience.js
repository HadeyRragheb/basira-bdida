const active = new Set();
export const motionAllowed = enabled => enabled && !matchMedia('(prefers-reduced-motion: reduce)').matches;
export function stopMotion(){for(const a of active)a.cancel();active.clear();document.querySelectorAll('[data-motion-ghost]').forEach(e=>e.remove());}
function animate(el,frames,options={}){
  const a=el.animate(frames,{duration:320,easing:'cubic-bezier(.2,.7,.3,1)',...options});active.add(a);
  a.finished.catch(()=>{}).finally(()=>active.delete(a));return a;
}
export function organizeResult(html,route,context='default'){
  const template=document.createElement('template');template.innerHTML=html;
  const body=template.content;
  if(route!=='induction'&&[...body.children].some(el=>el.matches('.error')))return {html,valid:false};
  body.querySelectorAll('details').forEach(d=>d.dataset.detailKey=d.querySelector('summary')?.textContent||'');
  const focus=document.createElement('div');focus.className='result-focus';
  const comparisons=[...body.querySelectorAll('.compare')];
  let primary=body.querySelector(['families','functions','induction'].includes(route)?'.formula':'.compare');
  if(route==='induction')primary=comparisons[0];
  if(context==='quantifiers')primary=comparisons[1];
  if(context==='family')primary=comparisons[1];
  if(context==='image'||context==='preimage')primary=comparisons[1];
  if(context==='restriction')primary=[...body.querySelectorAll('.formula')].find(el=>el.textContent.startsWith('f|X'));
  if(context==='composition')primary=[...body.querySelectorAll('.formula')].find(el=>el.textContent.startsWith('g∘f'));
  if(!primary&&context==='composition')return {html,valid:false};
  const adjacentExplanation=primary?.nextElementSibling;
  if(primary){primary.dataset.primaryResult='';focus.append(primary);}
  const visuals=[...body.querySelectorAll('.visual')],tables=[...body.querySelectorAll('.truth-wrap')];
  const visual=visuals[context==='family'?1:0]|| (route==='logic'?tables[context==='quantifiers'?1:0]:route==='induction'?body.querySelector('.timeline'):null);
  if(visual){const caption=visual.nextElementSibling;visual.dataset.primaryVisual='';focus.append(visual);if(caption?.matches('.figure-caption'))focus.append(caption);}
  if(context==='quantifiers'){
    const scope=body.querySelector('.scope'),explanation=adjacentExplanation;
    if(scope)focus.prepend(scope);if(explanation?.matches('p'))focus.append(explanation);
  }
  if(context==='family'){
    if(comparisons[2])focus.append(comparisons[2]);
    const caption=body.querySelector('p.muted');if(caption)focus.append(caption);
  }
  const summary=body.querySelector('.change');if(summary&&!['quantifiers','family'].includes(context))focus.append(summary);
  if(route==='functions'&&['default','image','preimage'].includes(context)){const props=body.querySelector('[data-function-properties]');if(props)focus.append(props);}
  if(route==='induction'){
    const props=body.querySelector('.relation-summary');if(props)focus.append(props);
    body.querySelectorAll('.error').forEach(el=>focus.append(el));
    const hypothesis=body.querySelector('.note');if(hypothesis)focus.append(hypothesis);
  }
  const detail=document.createElement('details');detail.className='details lab-explanation';detail.dataset.detailKey='explanation';
  detail.innerHTML='<summary>التفسير والتفاصيل</summary><div class="explanation-content"></div>';
  detail.lastElementChild.append(body);
  const result=document.createElement('div');result.append(focus,detail);
  return {html:result.innerHTML,valid:true};
}
export function replaceLabResult(host,html,enabled){
  // Read current on-screen positions before cancelling an interrupted transition.
  const previous=new Map();
  host.querySelectorAll('.visual').forEach((visual,index)=>{
    visual.querySelectorAll('[data-motion-key]').forEach(el=>{const fillEl=el.querySelector('rect,circle')||(el.matches('circle,path')?el:null);previous.set(index+'|'+el.dataset.motionKey,{el,rect:el.getBoundingClientRect(),fill:fillEl?.getAttribute('fill')});});
  });
  const cells='[data-primary-result] .value,[data-primary-result].formula,.result-focus td,.timeline button';
  const oldCells=[...host.querySelectorAll(cells)].map(el=>el.textContent);
  const visualScroll=[...host.querySelectorAll('.visual')].map(el=>({left:el.scrollLeft,top:el.scrollTop}));
  const open=new Map([...host.querySelectorAll('details')].map((d,i)=>[d.dataset.detailKey||d.querySelector('summary')?.textContent||i,d.open]));
  const scroll=host.scrollTop;stopMotion();host.innerHTML=html;
  host.querySelectorAll('details').forEach((d,i)=>{const key=d.dataset.detailKey||d.querySelector('summary')?.textContent||i;if(open.has(key))d.open=open.get(key);});
  host.querySelectorAll('.visual').forEach((el,i)=>{if(visualScroll[i]){el.scrollLeft=visualScroll[i].left;el.scrollTop=visualScroll[i].top;}});
  if(motionAllowed(enabled)){
    host.querySelectorAll('.visual').forEach((visual,index)=>{
      const svg=visual.querySelector('svg');if(!svg)return;
      visual.querySelectorAll('[data-motion-key]').forEach(fresh=>{
        const key=index+'|'+fresh.dataset.motionKey,old=previous.get(key);
        if(!old){fresh.dataset.motionState='added';animate(fresh,[{opacity:0},{opacity:1}]);return;}
        previous.delete(key);
        // Preserve the keyed node itself, including its event target identity.
        const el=old.el;
        for(const attr of [...el.attributes])if(!fresh.hasAttribute(attr.name))el.removeAttribute(attr.name);
        for(const attr of [...fresh.attributes])el.setAttribute(attr.name,attr.value);
        el.replaceChildren(...fresh.childNodes);fresh.replaceWith(el);
        const rect=el.getBoundingClientRect(),scale=svg.getScreenCTM()?.a||1;
        const dx=(old.rect.x-rect.x)/scale,dy=(old.rect.y-rect.y)/scale;
        const sx=el.matches('line')&&rect.width>0?old.rect.width/rect.width:1;
        if(Math.abs(dx)>.5||Math.abs(dy)>.5||Math.abs(sx-1)>.01){el.dataset.motionState='moved';el.style.transformBox='fill-box';el.style.transformOrigin='0 0';animate(el,[{transform:`translate(${dx}px,${dy}px) scaleX(${sx})`},{transform:'translate(0,0) scaleX(1)'}]);}
        const fillEl=el.querySelector('rect,circle')||(el.matches('circle,path')?el:null),fill=fillEl?.getAttribute('fill');
        if(fill&&old.fill&&fill!==old.fill){el.dataset.motionState='updated';animate(fillEl,[{fill:old.fill},{fill}]);}
      });
      for(const [key,old]of previous){if(!key.startsWith(index+'|'))continue;
        const ghost=old.el.cloneNode(true);ghost.removeAttribute('data-motion-key');ghost.removeAttribute('tabindex');ghost.removeAttribute('role');ghost.removeAttribute('data-action');ghost.dataset.motionGhost='';ghost.setAttribute('aria-hidden','true');ghost.style.pointerEvents='none';svg.append(ghost);
        animate(ghost,[{opacity:.65},{opacity:0}],{duration:240}).finished.catch(()=>{}).finally(()=>ghost.remove());
      }
    });
    host.querySelectorAll(cells).forEach((el,i)=>{if(oldCells[i]!==undefined&&oldCells[i]!==el.textContent)animate(el,[{backgroundColor:'#658ec744'},{backgroundColor:'transparent'}]);});
  }
  host.scrollTop=scroll;
}

export function setTransition(previous,current){
  if(!previous||!current||previous.route!==current.route||previous.context!==current.context)return null;
  const before=new Map(previous.items.map(v=>[v.key,v])),after=new Map(current.items.map(v=>[v.key,v]));
  return {added:[...after].filter(([k])=>!before.has(k)).map(([,v])=>v),removed:[...before].filter(([k])=>!after.has(k)).map(([,v])=>v),same:previous.output===current.output};
}
