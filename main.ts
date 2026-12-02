import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,[V0,V1,VR,VN,VA,VU,VC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e})),e$=v=>v&&v.e,rk=v=>'nsb'.indexOf((typeof v)[0]),U0=-2209161600000,Z=e=>{throw e};
const N=v=>{if(typeof v!='string'){if(e$(v))Z(v);return v==null?0:+v}const s=v.trim();if(!/^[+-]?(\d*\.?\d+)([eE][+-]?\d+)?%?$/.test(s))Z(V1);return s.at(-1)=='%'?+s.slice(0,-1)/100:+s};
const S=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const G=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:e$(v)?Z(v):{'true':true,'false':false}[v.toLowerCase()]??Z(V1);
const K=(a,b)=>{if(a==null)a=[0,'',false][rk(b)];if(b==null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return x<2?a<b?-1:a>b?1:0:a==b?0:a?1:-1};
const tk=s=>{const T=[],R=/\s*(\d+\.?\d*|"(?:[^"]|"")*"|\$?[A-Z]\$?\d+|[A-Z]+|<=|>=|<>|.)/gi;let m;while(m=R.exec(s)){const t=m[1];if(+t==t)T.push(['n',+t]);else if(t[0]=='"')T.push(['s',t.slice(1,-1).replace(/""/g,'"')]);else if(/\d/.test(t))T.push(['r',t.replaceAll('$','').toUpperCase()]);else if(/[A-Z]/.test(t))T.push(['w',t]);else T.push([t])}return T};
let T=[],p=0;
const pk=()=>T[p],nx=()=>T[p++],OP=o=>+'111233445'['=<>&+-*/^'.indexOf(o[0])];
const P=m=>{let l=U();for(;;){const t=pk();if(!t)break;const q=OP(t[0])||0;if(q<m)break;nx();l=['o',t[0],l,P(q+1)]}return l};
const U=()=>{if('-+'.includes(pk()?.[0]))return['u',nx()[0],U()];let n=pr();for(;pk()?.[0]=='%';n=['p',n])nx();return n};
const pr=()=>{const t=nx();if(t[0]=='n'||t[0]=='s')return t;if(t[0]=='r'){if(pk()?.[0]==':'){nx();return['R',t[1],nx()[1]]}return['r',t[1]]}if(t[0]=='w'){const w=t[1].toUpperCase();if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE'];if(pk()?.[0]=='('){nx();const a=[];for(;pk()?.[0]!=')';){a.push(P(1));if(pk()?.[0]==',')nx()}nx();return['f',w,a]}return['w',w]}if(t[0]=='('){const n=P(1);nx();return n[0]=='r'||n[0]=='R'?['v',n]:n}return['w','?']};
let cells=new Map(),cyc=new Set(),memo=new Map();
const rc=r=>[r.charCodeAt(0)-65,+r.slice(1)],rf=(c,r)=>String.fromCharCode(65+c)+r;
const RC=(a,b)=>{const[c1,r1]=rc(a),[c2,r2]=rc(b),x=c1<c2?c1:c2,y=c1<c2?c2:c1,u=r1<r2?r1:r2,v=r1<r2?r2:r1,o=[];for(let r=u;r<=v;r++)for(let c=x;c<=y;c++)o.push(rf(c,r));return o};
const CO=g=>g[0]=='r'?[g[1]]:g[0]=='R'?RC(g[1],g[2]):null;
const RO=(n,o)=>{const k=n[0];if(k=='r')o.push(n[1]);else if(k=='R')o.push(...RC(n[1],n[2]));else if('fupvo'.includes(k)){const c=k=='o'?[n[2],n[3]]:k=='f'?n[2]:[n[2]||n[1]];for(const x of c)RO(x,o)}};
const VL=r=>{if(memo.has(r))return memo.get(r);const c=cells.get(r);let v=null;if(c)if(Array.isArray(c)){if(cyc.has(r))v=VC;else try{v=ev(c)}catch(e){v=e&&e.e?e:V1}}else v=c;memo.set(r,v);return v};
const CV=r=>{const v=VL(r);return e$(v)?Z(v):v};
const ev=n=>{switch(n[0]){case'n':case's':case'b':return n[1];case'r':return CV(n[1]);case'R':Z(V1);case'v':return ev(n[1]);case'w':Z(VN);case'p':{const r=N(ev(n[1]))/100;if(isFinite(r))return r;Z(VU)}case'u':{const x=N(ev(n[2]));if(!isFinite(x))Z(VU);return n[1]=='-'?-x:x}case'o':return X(n);case'f':return Y(n)}Z(V1)};
const X=n=>{const o=n[1],L=ev(n[2]),R=ev(n[3]);if(o=='&')return S(L)+S(R);if('=<>'.includes(o[0])){const c=K(L,R);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const a=N(L),b=N(R);let r;if(o=='/'){if(b==0)Z(V0);r=a/b}else if(o=='^'){if(a==0){if(b==0)Z(VU);if(b<0)Z(V0);r=0}else{r=Math.pow(a,b);if(isNaN(r))Z(VU)}}else r=o=='+'?a+b:o=='-'?a-b:a*b;if(!isFinite(r))Z(VU);return r};
const AR='SUM1xAVERAGE1xMIN1xMAX1xCOUNT1xCONCAT1xIF23VLOOKUP34INDEX23MATCH23LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11';
const BD=(x,a,b)=>{if(x<a||x>b)Z(x<a?V1:VR)};
const TA=n=>Math.trunc(N(ev(n)));
const LK=(v,g,t)=>{let l=-1;for(let i=0,r=CO(g);i<r.length;i++){const c=VL(r[i]);if(c==null||e$(c)||rk(c)!=rk(v))continue;const d=K(c,v);if(!t){if(!d)return i}else if(t*d<=0)l=i;else break}return l};
const GM=g=>{const[c1,r1]=rc(g[1]),[c2,r2]=g[0]=='R'?rc(g[2]):[c1,r1];return[Math.abs(c2-c1)+1,Math.abs(r2-r1)+1,Math.min(c1,c2),Math.min(r1,r2)]};
const IT=(a,f)=>a.forEach(g=>{const s=CO(g);if(s)s.forEach(r=>f(VL(r),1));else f(ev(g),0)});
const Q=a=>{const v=ev(a[0]);if(v==null)Z(VA);if(!CO(a[1]))Z(V1);return[v,a[1]]};
const Y=n=>{const m=n[1],a=n[2],i=AR.indexOf(m);if(i<0)Z(VN);const j=i+m.length,lo=+AR[j],hi=AR[j+1];if(a.length<lo||hi!='x'&&a.length>+hi)Z(V1);
if(i<24){let s=0,c=0,u=1/0,w=-1/0;IT(a,(v,f)=>{if(e$(v))Z(v);if(!f||typeof v=='number'){v=f?v:N(v);s+=v;c++;u=v<u?v:u;w=v>w?v:w}});if(!i)return isFinite(s)?s:Z(VU);if(i==5)return c?isFinite(s/c)?s/c:Z(VU):Z(V0);return i==14?c?u:0:c?w:0}
if(i==24){let k=0;IT(a,(v,f)=>{if(typeof v=='number'||!f&&typeof v=='boolean')k++;else if(!f&&typeof v=='string')try{N(v);k++}catch(e){}});return k}
if(i==39)return G(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false;
if(i==31){let o='';IT(a,v=>{if(e$(v))Z(v);o+=S(v)});return o}
if(i==43){const[v,g]=Q(a),[w,h,x,y]=GM(g),col=TA(a[2]),ap=a[3]?G(ev(a[3])):true;BD(col,1,w);const ix=LK(v,['R',rf(x,y),rf(x,y+h-1)],+ap);if(ix<0)Z(VA);return CV(rf(x+col-1,y+ix))}
if(i==59){const[v,g]=Q(a),t=a[2]?Math.sign(TA(a[2])):1,[w,h]=GM(g);if(h>1&&w>1)Z(VA);const ix=LK(v,g,t);if(ix<0)Z(VA);return ix+1}
if(i==52){const g=a[0];if(!CO(g))Z(V1);const[w,h,x,y]=GM(g),rn=TA(a[1]);let q=rn,z=1;if(a[2])z=TA(a[2]);else if(h==1&&w>1){q=1;z=rn}BD(q,1,h);BD(z,1,w);return CV(rf(x+z-1,y+q-1))}
if(i==66||i==72){const t=S(ev(a[0])),q=a[1]?TA(a[1]):1;if(q<0)Z(V1);return i==66?t.slice(0,q):q?t.slice(-q):''}
if(i==79)return S(ev(a[0])).length;
if(i==84){const y=TA(a[0]);if(y<1900||y>9999)Z(VU);const s=(Date.UTC(y,TA(a[1])-1,TA(a[2]))-U0)/864e5;if(s<61||s>2958465)Z(VU);return s}
let s=Math.floor(N(ev(a[0])));if(s<61||s>2958465)Z(VU);const c=new Date(U0+s*864e5);return i==90?c.getUTCFullYear():i==96?c.getUTCMonth()+1:c.getUTCDate()};
const PW=t=>{const cs=new Map(),od=[];for(const l of t.split('\n')){if(!l)continue;const[r,x]=l.split('\t');od.push(r);if(x[0]=='='){T=tk(x.slice(1));p=0;cs.set(r,P(1))}else if(x[0]=="'")cs.set(r,x.slice(1));else if(x=='TRUE'||x=='FALSE')cs.set(r,x=='TRUE');else cs.set(r,/^-?\d+(\.\d+)?$/.test(x)?+x:x)}return{cs,od}};
const FM=v=>v==null?'0':typeof v=='number'?v+'':typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e;
for(const id of f.readdirSync(I)){const{cs,od}=PW(f.readFileSync(I+'/'+id+'/workbook.txt','utf8'));cells=cs;memo=new Map();const eg=new Map();for(const[r,c]of cells)if(Array.isArray(c)){const o=[];RO(c,o);eg.set(r,o.filter(x=>Array.isArray(cells.get(x))))}cyc=new Set();for(const r of eg.keys()){const s=new Set([r]);let q=eg.get(r).slice();while(q.length){const x=q.pop();if(x==r){cyc.add(r);break}if(!s.has(x)){s.add(x);q.push(...eg.get(x)||[])}}}let L='';for(const r of od)if(Array.isArray(cells.get(r)))L+=r+'\t'+FM(VL(r))+'\n';f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',L)}
