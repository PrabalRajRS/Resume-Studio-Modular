import React,{useLayoutEffect,useRef,useState} from 'react';
import {Plus,Mail,Phone,MapPin,Globe,Minus} from 'lucide-react';
import {templates} from '../data/templates';

function paperStyle(d,pageHeight){
 return {'--accent':d.color,'--font':d.font,'--size':d.size+'pt','--space':d.spacing+'px','--headweight':d.bold?700:400,'--substyle':d.italic?'italic':'normal','--decoration':d.underline?'underline':'none',minHeight:pageHeight,height:pageHeight};
}

function Header({d,...props}){
 return <div {...props} className="resumeheader">{d.photo&&<img className="portrait" src={d.photo}/>}<h1>{d.name}</h1><div className="role">{d.role}</div><div className="contacts">{[[Mail,d.email],[Phone,d.phone],[MapPin,d.location],[Globe,d.website]].filter(x=>x[1]).map(([I,v],i)=><span key={i}>{d.icons&&<I size={13}/>} {v}</span>)}</div></div>;
}

function Entry({d,a}){
 return <div className="resumeentry">{a.title&&<strong>{a.title}</strong>}{(a.sub||a.date)&&<div className="sub"><span>{a.sub}</span><span>{a.date}</span></div>}{a.body&&(d.bullets&&a.body.includes('\n')?<ul>{a.body.split('\n').filter(Boolean).map((line,j)=><li key={j}>{line}</li>)}</ul>:<p>{a.body}</p>)}</div>;
}

function buildBlocks(d,visible){
 const blocks=[{id:'header',node:<Header d={d}/> }];
 if(d.summary)blocks.push({id:'summary',node:<section><h3>Professional summary</h3><p>{d.summary}</p></section>});
 visible.forEach(s=>{
  const items=s.items||[];
  const first=items[0];
  blocks.push({id:`section-${s.id}-0`,node:<section><h3>{s.name}</h3>{first&&<Entry d={d} a={first}/>}</section>});
  items.slice(1).forEach((a,i)=>blocks.push({id:`section-${s.id}-${i+1}`,node:<section><Entry d={d} a={a}/></section>}));
 });
 return blocks;
}

function pageCapacity(paper){
 const style=getComputedStyle(paper);
 return paper.clientHeight-parsed(style.paddingTop)-parsed(style.paddingBottom);
}

function parsed(value){return parseFloat(value)||0}

export default function ResumePreview({d,zoom,Z,layout,visible}){
 const paper=useRef(),wrap=useRef(),stack=useRef(),measure=useRef();
 const [pages,setPages]=useState([]);
 const pageHeight=d.format==='Letter'?'279.4mm':'297mm';
 const pageMode=d.pageMode||'single';
 const blocks=buildBlocks(d,visible);
 const blockMap=new Map(blocks.map(b=>[b.id,b.node]));

 useLayoutEffect(()=>{
  const resize=()=>{
   const target=pageMode==='multiple'?stack.current:paper.current;
   if(target&&wrap.current)wrap.current.style.height=target.scrollHeight*zoom/100+'px';
  };
  resize();
  const observer=new ResizeObserver(resize);
  const target=pageMode==='multiple'?stack.current:paper.current;
  if(target)observer.observe(target);
  return()=>observer.disconnect();
 },[d,zoom,pageMode]);

 useLayoutEffect(()=>{
  if(pageMode!=='multiple'||!measure.current)return;
  const paginate=()=>{
   const nodes=[...measure.current.querySelectorAll('[data-block-id]')];
   const capacity=pageCapacity(measure.current);
   const result=[],current=[];
   let used=0;
   nodes.forEach(node=>{
    const height=node.getBoundingClientRect().height+parsed(getComputedStyle(node).marginBottom);
    if(current.length&&used+height>capacity){result.push(current.splice(0));used=0}
    current.push(node.dataset.blockId);used+=height;
   });
   if(current.length)result.push(current);
   setPages(result);
  };
  paginate();
  const observer=new ResizeObserver(paginate);
  observer.observe(measure.current);
  return()=>observer.disconnect();
 },[d,visible,pageMode,zoom]);

 const singleStyle={...paperStyle(d,pageHeight),minHeight:pageHeight,height:'auto'};
 const multiStyle={...paperStyle(d,pageHeight),height:pageHeight,minHeight:0};

 return <main className="canvas"><div className="canvasbar"><div><b>Live preview</b><small>{d.format} · {templates[d.template]?.[0]}</small></div><div className="zoom"><button onClick={()=>Z(Math.max(35,zoom-10))}><Minus size={15}/></button>{zoom}%<button onClick={()=>Z(Math.min(100,zoom+10))}><Plus size={15}/></button></div></div><div ref={wrap} className="paperwrap" style={{'--zoom':zoom/100}}>
 {pageMode==='multiple'?<>
  <div ref={stack} className="paper-stack">{pages.map((ids,i)=><article key={i} className={'paper page-sheet '+layout} style={multiStyle}>{ids.map(id=>React.cloneElement(blockMap.get(id),{'data-block-id':id,key:id}))}<span className="page-number">Page {i+1} of {pages.length}</span></article>)}</div>
  <article ref={measure} className={'paper measure-paper '+layout} style={{...multiStyle,height:pageHeight,overflow:'hidden'}}>{blocks.map(b=>React.cloneElement(b.node,{'data-block-id':b.id,key:b.id}))}</article>
 </>:<article ref={paper} className={'paper '+layout} style={singleStyle}><Header d={d}/><div className="resumebody">{d.summary&&<section><h3>Professional summary</h3><p>{d.summary}</p></section>}{visible.map(s=><section key={s.id}><h3>{s.name}</h3>{s.items.map((a,i)=><Entry key={i} d={d} a={a}/>)}</section>)}</div></article>}
 </div></main>;
}
