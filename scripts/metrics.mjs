import { readFileSync } from 'node:fs';
const runs = JSON.parse(readFileSync(new URL('../data/runs.json', import.meta.url)));
const avg = a => a.reduce((x,y) => x+y,0)/a.length;
const sum = a => a.reduce((x,y) => x+y,0);
const fmt = n => n.toFixed(1).replace('.', ',');
const table = (head,rows) => [head,head.map(()=> '---'),...rows].map(r=>'| '+r.join(' | ')+' |').join('\n');
const groups = Array.from({length:10},(_,i)=>runs.filter(r=>r.intent==='SI-'+String(i+1).padStart(2,'0')));
const brand = p => p.split(':')[0];
function compare(a,b) {
  const x = new Set(a), y = new Set(b);
  const both = [...x].filter(k=>y.has(k)).length;
  return [both/new Set([...x,...y]).size,both/x.size,both/y.size,Number(a[0]===b[0])];
}
function parity(g) {
  const metrics=[];
  for(const level of ['brand','model']) {
    const labels = a => level==='brand'?a.map(brand):a;
    const pairs=g.flatMap(c=>g.map(a=>compare(labels(c.consumer),labels(a.api))));
    const within=side=>avg(g.flatMap((a,i)=>g.slice(i+1).map(b=>compare(labels(a[side]),labels(b[side]))[0])));
    metrics.push(...[0,1,2,3].map(k=>avg(pairs.map(p=>p[k]))),within('consumer'),within('api'));
  }
  return metrics;
}
function operations(g) {
  const sums = ['input','output','total'].map(k=>sum(g.map(r=>r[k])));
  const client=g.filter(r=>r.client_ms!=null);
  const actions=g.flatMap(r=>r.actions);
  return [...sums,fmt(avg(g.map(r=>r.server_s))),client.length?fmt(avg(client.map(r=>r.client_ms))/1000):'—',
  actions.length,actions.filter(x=>x==='search').length,...['queries','source_hosts','citation_hosts'].map(k=>sum(g.map(r=>r[k].length)))];
}
for(const [i,g] of groups.entries()) {
  if(g.length!==3 || new Set(g.map(r=>r.run)).size!==3 || g.some(r=>r.input+r.output!==r.total || !r.consumer.length || !r.api.length)) throw Error('Eksik veya tutarsız kayıt '+(i+1));
}
const scores=groups.map(parity);
const macro=scores[0].map((_,i)=>avg(scores.slice(1).map(s=>s[i])));
const scoreTable=(offset)=>table(['Niyet','Jaccard %','Consumer kapsama %','API isabet %','İlk sıra %','Consumer içi J %','API içi J %'],
[...scores,macro].map((s,i)=>[i===10?'V1 makro':groups[i][0].intent,...s.slice(offset,offset+6).map(x=>fmt(x*100))]));
console.log(scoreTable(0)+'\n\n'+scoreTable(6)+'\n\n'+table(['Niyet','Girdi','Çıktı','Toplam','Sunucu sn','İstemci sn','Araç','search','Sorgu','Kaynak','Atıf'],
[...groups,...[runs.slice(3),runs]].map((g,i)=>[i===11?'Tümü':i===10?'V1':g[0].intent,...operations(g)])));
