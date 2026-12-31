// tranh quán cà phê: vẽ các mảng màu phẳng và nét chì, phần loang màu nước làm ở cafe.py
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log(e.message));p.on('console',m=>console.log(m.text()));await p.setContent('<canvas id=c></canvas>');
const r=await p.evaluate(()=>{
const W=1000,H=760,Z=2.4,out={};const T=Math.PI*2;const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mk=()=>{const cv=document.createElement('canvas');cv.width=W*Z;cv.height=H*Z;const c=cv.getContext('2d');c.scale(Z,Z);c.lineCap=c.lineJoin='round';return[cv,c]};
const [cm,m]=mk(),[cn,n]=mk();m.fillStyle='#fff';m.fillRect(0,0,W,H);n.fillStyle='#fff';n.fillRect(0,0,W,H);
const R=rng(12);
// đường mượt qua các điểm
const duong=(c,P,kin)=>{c.beginPath();const L=P.length;if(kin){const g=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=g(P[L-1],P[0]);c.moveTo(...s);for(let i=0;i<L;i++){const e=g(P[i],P[(i+1)%L]);c.quadraticCurveTo(...P[i],...e)}c.closePath()}else{c.moveTo(...P[0]);for(let i=1;i<L-1;i++){const e=i===L-2?P[L-1]:[(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2];c.quadraticCurveTo(...P[i],...e)}}};
const thang=(c,P,kin=1)=>{c.beginPath();P.forEach((q,i)=>c[i?'lineTo':'moveTo'](...q));if(kin)c.closePath()};
const net=(w=2.1,a=.62,k='#5b4032')=>{n.strokeStyle=k;n.globalAlpha=a;n.lineWidth=w;n.stroke();n.globalAlpha=1};
const mang=(P,k,o={})=>{const f=o.thang?thang:duong;f(m,P,1);m.globalAlpha=o.a??1;m.fillStyle=k;m.fill();m.globalAlpha=1;if(o.net!==0){f(n,P,1);if(o.che!==0){n.fillStyle='#fff';n.fill()}net(o.w,o.na)}};
const el=(x,y,a,b,r=0,d=0,e=T)=>Array.from({length:22},(_,i)=>{const t=d+(e-d)*i/(e===T?22:21),X=Math.cos(t)*a,Y=Math.sin(t)*b;return[x+X*Math.cos(r)-Y*Math.sin(r),y+X*Math.sin(r)+Y*Math.cos(r)]});
const vach=(P,w,a,k)=>{duong(n,P,0);net(w,a,k)};
const g=(x0,y0,x1,y1,...s)=>{const q=m.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>q.addColorStop(i/(s.length-1),k));return q};
// tường ấm
m.fillStyle=g(0,0,W,H,'#fbe6c4','#f8d9b4','#f1c7a0');m.fillRect(0,0,W,H);
// ngoài cửa sổ
const x0=150,y0=64,x1=690,y1=520;m.save();n.save();thang(m,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]);m.clip();thang(n,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]);n.clip();
m.fillStyle=g(0,y0,0,y1,'#a9d6e6','#d3e9e2','#fdeec2','#fde0a4');m.fillRect(x0,y0,x1-x0,y1-y0);
{const q=m.createRadialGradient(300,262,10,300,262,230);q.addColorStop(0,'#fffbe6');q.addColorStop(.22,'#fff0b4');q.addColorStop(1,'#ffe9a600');m.fillStyle=q;m.fillRect(x0,y0,x1-x0,y1-y0)}
for(const [x,y,s] of [[230,128,1],[520,112,1.25],[640,170,.8]])mang([[x-52*s,y+12*s],[x-40*s,y-8*s],[x-14*s,y-24*s],[x+16*s,y-18*s],[x+40*s,y-8*s],[x+58*s,y+10*s],[x+20*s,y+17*s],[x-20*s,y+17*s]],'#fbfaf2',{na:.16,a:.9});
mang([[120,372],[200,318],[290,346],[380,298],[480,340],[580,304],[720,350],[720,540],[120,540]],'#a8c9b4',{na:.22});
mang([[120,410],[220,380],[330,404],[450,372],[560,398],[720,376],[720,560],[120,560]],'#8fbb8c',{na:.25});
// phố nhỏ
const nha=(x,y,w,h,k,mai)=>{mang([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],k,{thang:1,na:.4});mang([[x-9,y+3],[x+w*.5,y-w*.44],[x+w+9,y+3]],mai,{thang:1,na:.45});for(const[a,b]of[[.2,.25],[.58,.25]])mang([[x+w*a,y+h*b],[x+w*(a+.22),y+h*b],[x+w*(a+.22),y+h*(b+.24)],[x+w*a,y+h*(b+.24)]],'#7f97a0',{thang:1,na:.4,w:1.5})};
nha(424,410,66,100,'#f6e3c6','#c9705a');nha(500,392,78,120,'#f2d1b0','#b5604e');nha(590,418,70,96,'#f8ecd6','#d08a5e');
const cay=(x,y,s,k,k2)=>{mang([[x-5*s,y+30*s],[x+5*s,y+30*s],[x+7*s,y+110*s],[x-7*s,y+110*s]],'#8a6248',{na:.4});const P=Array.from({length:13},(_,i)=>{const a=i*T/13,r=(50+R()*17)*s;return[x+Math.cos(a)*r*1.05,y+Math.sin(a)*r]});mang(P,k,{na:.42});for(let i=0;i<6;i++){const a=R()*T,r=R()*30*s;mang(Array.from({length:8},(_,j)=>{const t=j*T/8,q=(13+R()*9)*s;return[x+Math.cos(a)*r+Math.cos(t)*q,y+Math.sin(a)*r+Math.sin(t)*q]}),k2,{net:0,a:.5})}};
cay(292,384,1,'#f3b3bd','#e48b9d');cay(352,424,.62,'#7fb07a','#5c9563');cay(396,430,.55,'#93bd7e','#6fa566');cay(676,404,.9,'#6fa57a','#4f8a63');
mang([[120,482],[300,470],[480,478],[720,468],[720,560],[120,560]],'#b9d08f',{na:.2});mang([[250,560],[330,488],[372,488],[430,560]],'#f1dfb6',{na:.25});
m.restore();n.restore();
// khung cửa sổ gỗ
const go='#b98058',goS='#9c6643';const tam=(x,y,w,h,k=go)=>mang([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],k,{thang:1});
tam(x0-20,y0-20,x1-x0+40,22);tam(x0-20,y0,22,y1-y0);tam(x1-2,y0,22,y1-y0);tam((x0+x1)/2-8,y0+2,16,y1-y0-2);tam(x0+2,226,(x1-x0)/2-10,11);tam((x0+x1)/2+8,226,(x1-x0)/2-10,11);
// rèm vải
const rem=(x,l,w)=>{const P=[[x,34],[x+l*w,34],[x+l*w*.92,150],[x+l*w*.62,300],[x+l*w*.30,372],[x+l*w*.42,470],[x+l*w*.36,540],[x-l*8,540],[x-l*6,300]];mang(P,'#fdf3df',{});for(let i=1;i<5;i++)vach([[x+l*w*i/5,40],[x+l*w*i/5*.94,170],[x+l*w*i/5*.6,320],[x+l*w*.24*i/4,372]],1.5,.35);mang([[x-l*8,362],[x+l*w*.34,360],[x+l*w*.33,384],[x-l*8,386]],'#d98a6a',{thang:1})};
rem(118,1,112);rem(724,-1,112);mang([[96,26],[746,26],[746,38],[96,38]],goS,{thang:1});mang(el(92,32,11,11),goS);mang(el(750,32,11,11),goS);
// tia nắng
m.save();for(const[a,b,w]of[[250,560,120],[430,760,130]]){thang(m,[[a,100],[a+w*.8,100],[b+w*1.6,760],[b,760]]);m.fillStyle=g(a,100,b,760,'#fff6cc00','#fff3bf70','#fff3bf18');m.fill()}m.restore();
// kệ tường bên phải
tam(786,232,196,12,goS);tam(806,244,8,24,goS);tam(954,244,8,24,goS);
const chai=(x,y,w,h,k,nap)=>{mang([[x,y-h],[x+w,y-h],[x+w,y],[x,y]],k,{thang:1});mang([[x-2,y-h-9],[x+w+2,y-h-9],[x+w+2,y-h],[x-2,y-h]],nap,{thang:1})};chai(800,232,34,52,'#a5663f','#e8cfa2');chai(842,232,30,42,'#7c4a30','#e8cfa2');
{const x=918,y=232;mang([[x-24,y-34],[x+24,y-34],[x+17,y],[x-17,y]],'#dd8b63',{thang:1});for(const[a,l,dx]of[[-2.5,60,0],[-2.1,66,0],[-1.7,70,0],[-1.3,66,0],[-.9,58,0],[-.5,48,0]]){const X=x+Math.cos(a)*l,Y=y-34+Math.sin(a)*l;mang([[x,y-34],[(x+X)/2-Math.sin(a)*13,(y-34+Y)/2+Math.cos(a)*13],[X,Y],[(x+X)/2+Math.sin(a)*13,(y-34+Y)/2-Math.cos(a)*13]],a<-1.5?'#6fa06b':'#87b377',{});vach([[x,y-34],[(x+X)/2,(y-34+Y)/2],[X,Y]],1.3,.4)}}
// dây leo từ kệ
{let P=[[968,240],[978,280],[962,322],[974,366],[960,404]];vach(P,2.2,.6,'#5f7d4f');for(let i=0;i<9;i++){const t=i/8,x=970+Math.sin(t*9)*8,y=250+t*150,l=i%2?1:-1;mang([[x,y],[x+l*9,y-9],[x+l*23,y+1],[x+l*10,y+8]],i%3?'#7fae70':'#5f9560',{w:1.6})}}
// bảng thực đơn
mang([[792,296],[916,290],[922,448],[798,454]],goS,{thang:1});mang([[802,307],[907,301],[912,439],[808,444]],'#4d5a55',{thang:1});m.strokeStyle='#f4efe2';m.lineWidth=2.6;m.globalAlpha=.85;for(const[P,k]of[[[[836,350],[838,376],[850,388],[866,388],[878,376],[880,348]],0],[el(858,350,22,5),1],[el(886,364,9,10,0,-1.4,1.5),0],[[[848,338],[844,328],[850,320]],0],[[[862,338],[858,328],[864,318]],0],[[[826,404],[892,401]],0],[[[836,417],[884,415]],0],[[[830,430],[872,428]],0]]){duong(m,P,k);m.stroke()}m.globalAlpha=1;
// đèn thả
vach([[862,0],[862,74]],2.4,.75);mang([[850,70],[874,70],[884,84],[920,126],[804,126],[840,84]],'#e2a04f',{thang:1});mang(el(862,127,56,9),'#fff0b8',{});
// mèo ngủ trên bệ
tam(x0-46,y1,x1-x0+92,24,go);tam(x0-34,y1+24,x1-x0+68,10,goS);
{const x=566,y=y1;mang([[x-78,y+3],[x-84,y-26],[x-56,y-56],[x-10,y-66],[x+40,y-58],[x+74,y-30],[x+78,y+2],[x+20,y+5]],'#eeae6d',{});for(const a of[-26,-4,18])mang([[x+a,y-64],[x+a+11,y-62],[x+a+9,y-40],[x+a+2,y-38]],'#d98a45',{net:0,a:.75});mang([[x-108,y-10],[x-110,y-38],[x-101,y-62],[x-88,y-50],[x-70,y-51],[x-57,y-64],[x-46,y-42],[x-44,y-14],[x-64,y+2],[x-90,y+2]],'#f3bb7e',{});vach([[x-99,y-24],[x-93,y-19],[x-86,y-24]],2.2,.85);vach([[x-70,y-24],[x-63,y-19],[x-57,y-24]],2.2,.85);mang(el(x-78.500,y-14,4,3),'#d8727a',{w:1.2});vach([[x-78,y-11],[x-83,y-7]],1.6,.7);vach([[x-78,y-11],[x-73,y-7]],1.6,.7);mang([[x+70,y-4],[x+40,y+3],[x-10,y+4],[x-44,y-4],[x-44,y+6],[x+10,y+13],[x+72,y+9]],'#e39d58',{})}
// chậu nhỏ trên bệ
{const x=252,y=y1;mang([[x-26,y-40],[x+26,y-40],[x+19,y+2],[x-19,y+2]],'#f0e4cf',{thang:1});vach([[x-24,y-28],[x+24,y-28]],1.6,.5,'#c46a4e');for(let i=0;i<7;i++){const a=-2.75+i*.41,l=50+(i%2)*16,X=x+Math.cos(a)*l*.72,Y=y-42+Math.sin(a)*l;vach([[x,y-40],[(x+X)/2,(y-40+Y)/2-4],[X,Y]],1.8,.6,'#5f7d4f');mang([[x+(X-x)*.5,y-42+(Y-y+42)*.5],[x+(X-x)*.5+11,y-52+(Y-y+42)*.5],[x+(X-x)*.62+16,y-46+(Y-y+42)*.62]],'#7dac72',{w:1.4});const k=i%2?'#f6c94e':'#f4a6a0';for(let j=0;j<5;j++){const t=j*T/5+i;mang(el(X+Math.cos(t)*7,Y+Math.sin(t)*7,6.4,5.2,t),k,{w:1.1,na:.5})}mang(el(X,Y,3.600,3.600),'#c9713a',{w:1})}}
// bàn gỗ
mang([[-20,612],[120,590],[500,580],[880,590],[1020,612],[1020,800],[-20,800]],'#c88f63',{});for(let i=0;i<9;i++){const y=616+i*18;vach([[20+R()*200,y+R()*6],[300+R()*200,y-6+R()*6],[600+R()*300,y+R()*8]],1.4,.22)}
m.save();m.globalAlpha=.42;for(const q of[[[330,596],[470,590],[610,770],[400,770]],[[540,588],[650,590],[850,770],[690,770]]]){thang(m,q);m.fillStyle='#ffe7a8';m.fill()}m.restore();
// bóng đổ
m.save();m.globalAlpha=.3;m.fillStyle='#8a4f3a';for(const[x,y,a,b]of[[520,706,176,27],[232,700,150,24],[806,700,120,20]]){duong(m,el(x+22,y+8,a,b),1);m.fill()}m.restore();
// sách mở
mang([[92,676],[160,648],[232,664],[232,716],[158,702],[88,728]],'#fffaf0',{});mang([[232,664],[306,644],[378,668],[384,718],[304,698],[232,716]],'#fdf3e2',{});for(let i=0;i<4;i++){vach([[112,686+i*10],[164,665+i*10],[214,676+i*10]],1.3,.32);vach([[250,677+i*10],[304,661+i*10],[362,681+i*10]],1.3,.32)}mang([[228,664],[240,662],[243,742],[235,734],[229,744]],'#d36b58',{});
// tách cà phê
{const x=520,y=640;mang(el(x,y+62,142,26),'#fdf6ea',{});mang(el(x,y+58,96,15),'#efe0c8',{na:.35});mang(el(x+98,y+8,34,30),'#f7efe2',{w:2.3});mang(el(x+98,y+8,19,17),'#c88f63',{w:2});mang([[x-92,y-28],[x+92,y-28],[x+86,y+20],[x+58,y+56],[x,y+64],[x-58,y+56],[x-86,y+20]],'#fdf8ee',{});mang([[x-88,y+2],[x-40,y+12],[x+40,y+12],[x+88,y+2],[x+85,y+20],[x+40,y+29],[x-40,y+29],[x-85,y+20]],'#8fb9c4',{na:.3,a:.9});mang(el(x,y-28,92,21),'#f6ecdc',{w:2.3});mang(el(x,y-25,81,16),'#a9683f',{});mang([[x,y-14],[x-30,y-24],[x-22,y-35],[x-4,y-31],[x,y-28],[x+4,y-31],[x+22,y-35],[x+30,y-24]],'#f7e3c2',{w:1.3,na:.35});
for(const[d,h]of[[-30,78],[4,96],[38,74]]){m.globalAlpha=.6;m.strokeStyle='#fffdf4';m.lineWidth=13;duong(m,[[x+d,y-52],[x+d-18,y-52-h*.28],[x+d+16,y-52-h*.55],[x+d-10,y-52-h*.8],[x+d+6,y-52-h]],0);m.stroke();m.globalAlpha=1}}
// bánh sừng bò và lọ hoa
{const x=806,y=690;mang(el(x,y,112,22),'#fbf4e6',{});mang(el(x,y-3,82,13),'#eee0c9',{na:.3});mang([[x-72,y+0],[x-66,y-26],[x-40,y-46],[x,y-56],[x+42,y-46],[x+68,y-24],[x+72,y+2],[x+46,y-6],[x+20,y-12],[x-20,y-12],[x-46,y-6]],'#e0a050',{});for(const a of[-44,-20,8,34])vach([[x+a,y-10],[x+a-3,y-30],[x+a+8,y-50+Math.abs(a)*.12]],1.9,.55);for(const a of[-34,-6,22])mang([[x+a,y-16],[x+a-2,y-34],[x+a+9,y-46],[x+a+12,y-26]],'#c47a34',{net:0,a:.5})}
out.m=cm.toDataURL('image/png').split(',')[1];
// chữ phấn trên bảng, chấm trắng giữ lại
out.n=cn.toDataURL('image/png').split(',')[1];return out});
fs.writeFileSync('cafe_mau.png',Buffer.from(r.m,'base64'));fs.writeFileSync('cafe_net.png',Buffer.from(r.n,'base64'));await b.close()})();
