const NS='http://www.w3.org/2000/svg';
const A={paused:false,tok:0};
const N={gh:[20,30,'GitHub','#a78bfa'],ec2:[190,30,'EC2 Ubuntu','#ff9900'],dk:[360,30,'Docker Engine','#4aa3ff'],ecr:[530,30,'ECR Public','#ff9900'],ecs:[700,30,'Amazon ECS','#ff9900'],td:[190,190,'Task Definition','#a78bfa'],sv:[350,190,'ECS Service','#4aa3ff'],tk:[510,190,'ECS Task','#3fcf8e'],fg:[670,190,'Fargate','#3fcf8e'],us:[20,370,'User Browser','#4aa3ff'],cw:[670,370,'CloudWatch','#a78bfa']};
const EG={clone:[[[150,58],[190,58]],'git clone','#a78bfa'],build:[[[320,58],[360,58]],'build','#4aa3ff'],push:[[[490,58],[530,58]],'docker push','#ff9900'],req:[[[700,58],[660,58]],'request','#ff9900'],pull:[[[580,86],[580,190]],'docker pull','#ff9900'],sched:[[[640,218],[670,218]],'schedule','#3fcf8e'],cfg:[[[320,218],[350,218]],'task def','#a78bfa'],run:[[[480,218],[510,218]],'start','#4aa3ff'],logs:[[[600,246],[600,398],[670,398]],'logs','#a78bfa'],http:[[[150,398],[540,398],[540,246]],'GET /','#4aa3ff'],cl:[[[0,0],[0,0]],'','#4aa3ff']};
const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
function anim(ms,t,fn){return new Promise(r=>{let el=0,l=performance.now();(function f(n){if(t!==A.tok)return r(false);if(!A.paused)el+=n-l;l=n;const p=Math.min(el/ms,1);fn&&fn(p);p>=1?r(true):requestAnimationFrame(f)})(l)})}
const sleep=(ms,t)=>anim(ms,t);
function drawSvg(onClick){const s=document.getElementById('svg');s.innerHTML='';
const cl=mk('rect',{x:170,y:125,width:670,height:185,rx:10,class:'cl'},s);cl.onclick=()=>onClick('cl');
const ct=mk('text',{x:182,y:145,class:'cltx'},s);ct.textContent='ECS Cluster: node-todo-cluster (click)';ct.onclick=()=>onClick('cl');
for(const k in EG)if(k!=='cl'){const p=EG[k][0];mk('polyline',{id:'e-'+k,class:'edge',points:p.map(q=>q.join(',')).join(' ')},s)}
for(const k in N){const [x,y,l,c]=N[k];const g=mk('g',{class:'node',id:'n-'+k,tabindex:0,style:'--c:'+c},s);mk('rect',{x,y,width:130,height:56,rx:8},g);const t=mk('text',{x:x+65,y:y+25},g);t.textContent=l;mk('text',{x:x+65,y:y+44,class:'sub',id:'sub-'+k},g);g.onclick=()=>onClick(k);g.onkeydown=e=>{if(e.key==='Enter')onClick(k)}}
const ip=mk('text',{x:250,y:388,class:'ip'},s);ip.textContent='Public IP : 8000 (Security Group)';
const ec=mk('text',{x:700,y:96,class:'ip'},s);ec.textContent='orchestrates';
A.pk=mk('g',{},s);document.getElementById('sub-ecr').textContent='image store';document.getElementById('sub-dk').textContent='image + container';document.getElementById('sub-tk').textContent='status: -'}
function hl(ids){document.querySelectorAll('.node.on').forEach(n=>n.classList.remove('on'));ids.forEach(i=>{const n=document.getElementById('n-'+i);n&&n.classList.add('on')})}
function setStatus(s){const e=document.getElementById('sub-tk');e&&(e.textContent='status: '+s)}
async function move(k,rev,t){const [p0,l,c]=EG[k],pts=rev?[...p0].reverse():p0,ln=document.getElementById('e-'+k);ln.classList.add('on');
const seg=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);tot+=d}
// continuous stream: several packets loop along the edge for the whole step
const D=3600,T=Math.max(1100,tot*7),GAP=T/3,gs=[];
for(let i=0;i<3;i++){const g=mk('g',{opacity:0},A.pk);mk('circle',{r:8,fill:c,class:'pkt',style:'color:'+c},g);if(i===0){const tx=mk('text',{class:'plbl','text-anchor':'middle',y:-14},g);tx.textContent=rev?'response 200':l}gs.push(g)}
const ok=await anim(D,t,p=>{const el=p*D;gs.forEach((g,i)=>{const e=el-i*GAP;if(e<0){g.setAttribute('opacity',0);return}const f0=(e%T)/T;let d=f0*tot,j=0;while(j<seg.length-1&&d>seg[j]){d-=seg[j];j++}const f=seg[j]?d/seg[j]:1;g.setAttribute('transform','translate('+(pts[j][0]+(pts[j+1][0]-pts[j][0])*f)+','+(pts[j][1]+(pts[j+1][1]-pts[j][1])*f)+')');g.setAttribute('opacity',Math.min(1,f0*8,(1-f0)*8))})});
gs.forEach(g=>g.remove());ln.classList.remove('on');return ok}
