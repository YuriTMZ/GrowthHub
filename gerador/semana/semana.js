// Ferramentas da tarefa semanal do Posologia. Usa o próprio gerador/index.html,
// então as regras e o desenho dos slides são sempre os mesmos do app.
//
//   node gerador/semana/semana.js regras
//       imprime estilos, tipos de slide, limites de caracteres e regras de escrita
//   node gerador/semana/semana.js checar <entrada.json> <pasta-saida>
//       confere o JSON, desenha todos os slides em PNG, monta uma folha de contato
//       e grava <pasta-saida>/semana.json pronto para publicar
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const APP=path.join(__dirname,'..','index.html');

async function abrir(){
 const b=await chromium.launch();
 const p=await b.newPage({viewport:{width:1200,height:900}});
 const erros=[];p.on('pageerror',e=>erros.push(e.message));
 await p.goto('file://'+APP);
 await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});
 await p.reload();
 await p.evaluate(()=>document.fonts.ready);
 await p.waitForTimeout(800);
 return{b,p,erros};
}

async function regras(){
 const{b,p}=await abrir();
 const r=await p.evaluate(()=>{const{ESCRITA,TDESC,LIM,TIPOS,LINES,STY}=window.posologia;return{
  ESCRITA,TDESC,LIM,TIPOS,LINES,
  estilos:Object.entries(STY).map(([k,v])=>({k,n:v.n,quando:v.quando,guia:v.guia,tipos:v.tipos}))
 }});
 await b.close();
 const o=[];
 o.push('# Regras do Posologia (lidas de gerador/index.html)\n');
 o.push('## Públicos (campo "linha")');
 r.LINES.forEach(l=>o.push(`- ${l.id}: ${l.n}`));
 o.push('\n## Estilos (campo "estilo")');
 r.estilos.forEach(e=>o.push(`\n### ${e.k}: ${e.n}\nQuando usar: ${e.quando}\nComo escrever: ${e.guia}\nTipos de slide do miolo: ${e.tipos.join(', ')}`));
 o.push('\n## Tipos de slide');
 o.push('- "capa" (só o primeiro): h = título; b = subtítulo; k = 1 a 3 palavras.');
 Object.entries(r.TDESC).forEach(([k,v])=>o.push('- '+v));
 o.push('- "cta" (último antes das referências): k = pergunta final; h = chamada; b = texto curto.');
 o.push('- "refs": não escreva; o checar cria sozinho quando algum slide tem "ref".');
 o.push('\n## Limites de caracteres por tipo (k, h, b, d)');
 Object.entries(r.LIM).forEach(([k,v])=>o.push(`- ${k}: `+Object.entries(v).map(([c,n])=>`${c} ≤ ${n}`).join(', ')));
 o.push('\n## '+r.ESCRITA);
 console.log(o.join('\n'));
}

const slug=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);

async function checar(ent,out){
 const d=JSON.parse(fs.readFileSync(ent,'utf8'));
 fs.mkdirSync(out,{recursive:true});
 const{b,p,erros}=await abrir();
 const meta=await p.evaluate(()=>{const{LIM,LINES,STY}=window.posologia;return{LIM,LINES:LINES.map(l=>l.id),STY:Object.fromEntries(Object.entries(STY).map(([k,v])=>[k,v.tipos]))}});
 const prob=[];
 if(!d.semana)prob.push('falta "semana" (data da segunda-feira, AAAA-MM-DD)');
 const itens=Array.isArray(d.itens)?d.itens:[];
 if(!itens.length)prob.push('nenhum item em "itens"');
 itens.forEach((it,i)=>{
  const P=m=>prob.push(`item ${i+1} (${it.tema||'sem tema'}): ${m}`);
  it.id=it.id||`${d.semana}-${i+1}`;
  if(!it.tema)P('falta tema');
  if(!meta.STY[it.estilo])P(`estilo "${it.estilo}" não existe`);
  if(!meta.LINES.includes(it.linha))P(`linha "${it.linha}" não existe`);
  if(!it.legenda||it.legenda.length<200)P('legenda vazia ou curta demais');
  const sl=(it.slides||[]).filter(s=>s.t!=='refs');
  const ok=['capa','cta',...(meta.STY[it.estilo]||[])];
  if(!sl.length||sl[0].t!=='capa')P('o primeiro slide tem que ser "capa"');
  if(!sl.length||sl[sl.length-1].t!=='cta')P('o último slide tem que ser "cta"');
  if(sl.length<5||sl.length>10)P(`${sl.length} slides; use de 5 a 10`);
  sl.forEach((s,j)=>{
   if(!ok.includes(s.t))P(`slide ${j+1}: tipo "${s.t}" não é do estilo ${it.estilo}`);
   const L=meta.LIM[s.t]||{};
   for(const c of['k','h','b','d'])if(s[c]&&L[c]&&String(s[c]).length>L[c])P(`slide ${j+1}: "${c}" tem ${String(s[c]).length} caracteres, máximo ${L[c]}`);
   if(s.ref&&!/doi:\S+|PMID/.test(s.ref))P(`slide ${j+1}: ref sem DOI`);
   if(/—/.test([s.k,s.h,s.b,s.d].join(' ')))P(`slide ${j+1}: tem travessão (—)`);
  });
  if(/—/.test(it.legenda||''))P('legenda tem travessão (—)');
  if(sl.some(s=>s.ref))sl.push({t:'refs',h:'Referências'});
  it.slides=sl;
 });
 const pngs=[];
 if(!prob.length){
  for(const [i,it] of itens.entries()){
   const urls=await p.evaluate(it=>{
    const{draw}=window.posologia,S=window.posologia.S;
    S.slides=it.slides;S.estilo=it.estilo;S.linha=it.linha;
    return it.slides.map((s,j)=>{const cv=document.createElement('canvas');draw(cv,s,j,it.slides.length);return cv.toDataURL('image/png')});
   },it);
   const dir=path.join(out,`${String(i+1).padStart(2,'0')}-${slug(it.tema)}`);fs.mkdirSync(dir,{recursive:true});
   urls.forEach((u,j)=>{const f=path.join(dir,`${String(j+1).padStart(2,'0')}.png`);fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'));pngs.push({i,f,u})});
   fs.writeFileSync(path.join(dir,'legenda.txt'),it.legenda);
  }
  // folha de contato: uma linha por carrossel, para conferir tudo numa imagem
  const rows=itens.map((it,i)=>`<div class=r><b>${i+1}. ${it.tema.replace(/</g,'&lt;')} · ${it.estilo} · ${it.linha}</b><div>${pngs.filter(x=>x.i===i).map(x=>`<img src="${x.u}">`).join('')}</div></div>`).join('');
  const c=await b.newPage({viewport:{width:1800,height:800}});
  await c.setContent(`<style>body{margin:16px;font:16px sans-serif}.r{margin-bottom:16px}.r div{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}img{width:200px}</style>${rows}`);
  await c.screenshot({path:path.join(out,'folha.png'),fullPage:true});
  d.gerado=new Date().toISOString();
  fs.writeFileSync(path.join(out,'semana.json'),JSON.stringify(d,null,1));
 }
 await b.close();
 if(erros.length)prob.push('erros no app: '+erros.join(' | '));
 if(prob.length){console.log('PROBLEMAS:\n- '+prob.join('\n- '));process.exit(1)}
 console.log(`OK: ${itens.length} carrosséis, ${pngs.length} slides.\nConfira ${path.join(out,'folha.png')} e publique ${path.join(out,'semana.json')}.`);
}

const[cmd,a1,a2]=process.argv.slice(2);
(cmd==='regras'?regras():cmd==='checar'&&a1&&a2?checar(a1,a2):Promise.reject(new Error('uso: semana.js regras | checar <entrada.json> <pasta-saida>'))).catch(e=>{console.error(e.message);process.exit(1)});
