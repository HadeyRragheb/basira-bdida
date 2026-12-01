import {TOPICS,QUESTIONS,PROOFS,GLOSSARY} from './content.js?v=20261201-merged';
import {HE_TOPICS,HE_QUESTIONS,HE_PROOFS,HE_GLOSSARY} from './hebrew.js?v=20261201-merged';

// Index both languages together, while displaying the visitor's selected language.
export const normalizeSearch=s=>String(s??'').replace(/\\(subseteq|nsubseteq|varnothing|forall|exists|lambda|iota|to|Rightarrow|Longrightarrow|cap|cup|in|notin|land|lor|neg|iff|equiv|circ|ge)\b/g,(_,c)=>({subseteq:'⊆',nsubseteq:'⊈',varnothing:'∅',forall:'∀',exists:'∃',lambda:'λ',iota:'ι',to:'→',Rightarrow:'⇒',Longrightarrow:'⇒',cap:'∩',cup:'∪',in:'∈',notin:'∉',land:'∧',lor:'∨',neg:'¬',iff:'↔',equiv:'≡',circ:'∘',ge:'≥'}[c])).normalize('NFKC').toLowerCase()
  .replace(/[\u064b-\u065f\u0670\u0591-\u05c7]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ـ/g,'')
  .replace(/\s*([⊆⊈∅∀∃λι→⇒∩∪∈∉∧∨¬↔≡∘≥])\s*/g,'$1');
const sections=[['idea','intro'],['definition','definition'],['example','example'],['pitfall','pitfall'],['proof','proofAr']];
export function searchIndex(lang='ar') {
  const he=lang==='he', rows=[];
  for(const t of TOPICS){
    const h=HE_TOPICS[t.id];
    for(const [section,field] of sections){
      const text=[t.ar,t.he,t[field],h[field],section==='example'?t.advanced:'',section==='example'?h.advanced:''].join(' ');
      rows.push({id:t.id+':'+section,kind:'topic',topic:t.id,section,title:he?h.ar:t.ar,excerpt:(he?h:t)[field],text});
    }
  }
  for(const q of QUESTIONS){const h=HE_QUESTIONS[q.id];rows.push({id:q.id,kind:'question',topic:q.topic,section:'practice',question:q.id,title:he?HE_TOPICS[q.topic].ar:TOPICS.find(t=>t.id===q.topic).ar,excerpt:he?h[0]:q.prompt,text:[q.prompt,...q.options,q.why,q.hint,q.skill,...h.slice(0,5).flat()].join(' ')});}
  for(const p of PROOFS){const h=HE_PROOFS[p.id];rows.push({id:p.id,kind:'proof',proof:p.id,title:he?h.title:p.title,excerpt:he?(h.claim||p.claim):p.claim,text:[p.title,h.title,p.claim,h.claim||'',p.hint,h.hint,p.idea,h.idea,...p.steps,...p.reasons,...h.reasons].join(' ')});}
  GLOSSARY.forEach((g,i)=>rows.push({id:'g'+i,kind:'term',term:he?g[1]:g[0],title:g[0]+' · '+g[1],excerpt:he?HE_GLOSSARY[i]:g[3],text:[...g,HE_GLOSSARY[i]].join(' ')}));
  return rows.map(r=>{const t=TOPICS.find(t=>t.id===r.topic),p=PROOFS.find(p=>p.id===r.proof);return {...r,haystack:normalizeSearch(r.text),heading:normalizeSearch([r.title,t?.ar,t?.he,p?.title,p?HE_PROOFS[p.id].title:''].filter(Boolean).join(' '))};});
}
export function searchContent(query,lang='ar',limit=24){
  const words=normalizeSearch(query).trim().split(/\s+/).filter(Boolean);
  if(!words.length)return [];
  return searchIndex(lang).map(r=>({...r,score:words.every(w=>r.haystack.includes(w))?words.reduce((n,w)=>n+(r.heading.includes(w)?8:1),0):0}))
    .filter(r=>r.score>0).sort((a,b)=>b.score-a.score).slice(0,limit);
}
