import{readdirSync as a,mkdirSync as b,readFileSync as c,writeFileSync as d}from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,H=Math;
const V0='#VALUE!',NA='#N/A',RF='#REF!',DV='#DIV/0!',NM='#NUM!',CI='#CIRC!',NQ='#NAME?',y='TRUE',w='FALSE';
const J=v=>v?.[0]=='#';
const isN=v=>v===+v,isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>(s=s.replaceAll('$',''),[s.charCodeAt(0)&31,+s.slice(1)]);
function W(text){let M={},R=[],v,Z=[];
for(let line of text.split('\n'))if(line){let[ref,s]=line.split('\t'),[c,r]=A(ref),x={c,r};
if(s[0]=='='){x.s=s.slice(1);R.push(ref);Z.push(x)}
else x.v=s[0]=="'"?s.slice(1):s==y||s==w?s==y:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x}
const rg=(a,b)=>[H.min(a[0],b[0]),H.min(a[1],b[1]),H.max(a[0],b[0]),H.max(a[1],b[1])];
for(let f of Z){let s=new Set(),m;
while(m=TOK.exec(f.s)){if(!m[3])continue;
let p=m[3].split(':'),a=A(p[0]),q=rg(a,A(p[1]||p[0]));
for(let g of Z)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.add(g)}f.d=s}
let ci=new Set(),n=0;
for(let f of Z){n++;let t=[...f.d];while(t[0]){let w=t.pop();if(w==f){ci.add(f);break}if(w.m!=n)w.m=n,t.push(...w.d)}}
const fin=x=>isFinite(x)?x:NM;
const rs=v=>Array.isArray(v)?v.length==2?get(v[0],v[1]):V0:v;
const get=(c,r)=>{let x=M[r*32+c];if(!x||!x.s)return x?x.v:null;if(ci.has(x))return CI;x.v??=rs(P(x.s))??0;return x.v};
const NRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(isN(v))return v;if(v==null)return 0;if(J(v))return v;if(isB(v))return+v;let m=NRE.exec(v);return m?+m[1]/(m[2]?100:1):V0};
const T=v=>{if(J(v))return v;if(isS(v))return v;if(v==null)return'';if(isB(v))return v?y:w;return''+ +v.toPrecision(15)};
const B=v=>{if(isB(v))return v;if(J(v))return v;if(v==null)return false;if(isN(v))return!!v;let u=v.toUpperCase();return u==y||u==w?u==y:V0};
const rk=v=>isN(v)?0:isS(v)?1:2;
const z=(v,o)=>v??(isN(o)?0:isS(o)?'':false);
const ord=(a,b)=>{a=z(a,b);b=z(b,a);let x=rk(a)-rk(b);if(x)return x<0?-1:1;if(rk(a)==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const rc=n=>Array.isArray(n)?n.length-2?n:[...n,n[0],n[1]]:null;
const ls=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||J(x)||rk(x)!=rk(v))continue;let o=ord(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wh=v=>J(v)?v:H.trunc(v);
const wn=a=>wh(N(rs(a)));
const ar=(a,l,h)=>a.length<l|h<a.length;
const U=a=>{let o=[];for(let n of a){let q=rc(n);for(let v of q?ls(q):[n]){let w=q?v:N(v);if(J(w))return w;if(isN(w))o.push(w)}}return o};
const ex=(a,h)=>{let x=U(a);if(J(x))return x;return x.length?h?H.max(...x):H.min(...x):0};
const sm2=(a,d)=>{let x=U(a);if(J(x))return x;let s=0;x.forEach(v=>s+=v);return d?x.length?fin(s/x.length):DV:fin(s)};
function sd(a,l){if(ar(a,1,2))return V0;let t=T(rs(a[0]));if(J(t))return t;let n=a.length==2?wn(a[1]):1;if(J(n)||n<0)return J(n)?n:V0;return l?t.slice(0,n):t.slice(t.length-n)}
function pt(a,k){if(ar(a,1,1))return V0;let n=N(rs(a[0]));if(J(n))return n;n=H.floor(n);if(n<61||n>2958465)return NM;return new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[k]}
const F={SUM:a=>sm2(a,0),AVERAGE:a=>sm2(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);n+=q?ls(q).filter(isN).length:isN(x)||isB(x)||isS(x)&&!J(N(x))?1:0}return n},
IF:a=>{if(ar(a,2,3))return V0;let c=B(rs(a[0]));if(J(c))return c;return c?rs(a[1]):a.length==3?rs(a[2]):false},
VLOOKUP:a=>{if(ar(a,3,4))return V0;let v=rs(a[0]);if(J(v)||v==null)return J(v)?v:NA;let q=rc(a[1]);if(!q)return V0;let col=wn(a[2]);if(J(col))return col;let ap=a.length==4?B(rs(a[3])):true;if(J(ap))return ap;if(col<1)return V0;if(col>q[2]-q[0]+1)return RF;let k=lk(v,ls([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?NA:get(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(ar(a,2,3))return V0;let q=rc(a[0]);if(!q)return V0;let row=wn(a[1]),col=1;if(J(row))return row;if(a.length==3){col=wn(a[2]);if(J(col))return col}else if(q[1]==q[3]&&q[2]>q[0])col=row,row=1;if(row<1||col<1)return V0;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return RF;return get(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{if(ar(a,2,3))return V0;let v=rs(a[0]);if(J(v)||v==null)return J(v)?v:NA;let q=rc(a[1]);if(!q)return V0;let t=a.length==3?wn(a[2]):1;if(J(t))return t;t=H.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return NA;let k=lk(v,ls(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(let n of a){let q=rc(n);for(let v of q?ls(q):[n]){let t=T(v);if(J(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ar(a,1,1))return V0;let t=T(rs(a[0]));return J(t)?t:t.length},
DATE:a=>{if(ar(a,3,3))return V0;let p=a.map(wn);for(let x of p)if(J(x))return x;if(p[0]<1900||p[0]>9999)return NM;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:NM},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function cb(op,a,b){a=rs(a);b=rs(b);
if(op=='&'){let s=T(a);if(J(s))return s;let t=T(b);return J(t)?t:s+t}
if(op>='<'&&op!='^'){if(J(a))return a;if(J(b))return b;let o=ord(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
let x=N(a),y=N(b);if(J(x))return x;if(J(y))return y;
if(op=='/')return y==0?DV:fin(x/y);
if(op!='^')return fin(op=='+'?x+y:op=='-'?x-y:x*y);
if(!x)return!y?NM:y<0?DV:0;
let p=x**y;return p!=p?NM:fin(p)}
function P(src){let t=[],x,i=0;
while(x=TOK.exec(src))t.push(x);
const op=v=>t[i]&&t[i][5]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(t[i]&&ops.includes(t[i][5]))a=cb(t[i++][5],a,nx());return a};
const prim=()=>{let x=t[i++];
if(x[1])return+x[1];
if(x[2])return x[2].slice(1,-1).replaceAll('""','"');
if(x[3]){let p=x[3].split(':'),a=A(p[0]);return p[1]?rg(a,A(p[1])):[a[0],a[1]]}
if(x[4]){let u=x[4].toUpperCase();if(op('(')){i++;let a=[];while(!op(')')){a.push(cmp());if(!op(','))break;i++}i++;let f=F[u];return f?f(a):NQ}return u==y?true:u==w?false:NQ}
let e=cmp();return i++,e};
const pu=()=>{if(op('-')||op('+')){let o=t[i++][5],v=pu();if(o=='+')return rs(v);let n=N(rs(v));return J(n)?n:-n||0}let a=prim();while(op('%')){i++;a=N(rs(a));a=J(a)?a:a/100}return a};
let f=pu;for(let o of['^','*/','+-','&',"=<><><=>="])f=bin(f,o);const cmp=f;
return cmp()}
return R.map(r=>r+'\t'+(J(v=get(...A(r)))?v:isS(v)?JSON.stringify(v):isB(v)?v?y:w:v||0)+'\n').join('')}
for(let id of a(I)){let p=O+'/'+id;b(p,{recursive:true}),d(p+'/values.txt',W(c(I+'/'+id+'/workbook.txt')+''))}
