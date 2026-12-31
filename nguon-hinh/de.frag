precision highp float;
uniform vec2 R; uniform vec2 O; uniform int AA;
#define PI 3.14159265
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float el(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float cap(vec3 p,vec3 a,vec3 b,float ra,float rb){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(ra,rb,h);}
float tor(vec3 p,float a,float b){return length(vec2(length(p.xy)-a,p.z))-b;}
float cyl(vec3 p,float r,float h,float k){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r-k,h-k);return min(max(d.x,d.y),0.)+length(max(d,0.))-k;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
float hoa(vec3 p,float s){p/=s;float a=atan(p.y,p.x),n=floor(a/(2.*PI/5.)+.5)*(2.*PI/5.);p.xy=mat2(cos(n),-sin(n),sin(n),cos(n))*p.xy;return el(p-vec3(.62,0,0),vec3(.46,.40,.2))*s;}
float may(vec3 p,float s){p/=s;float d=el(p,vec3(1.,.55,.5));d=smin(d,length(p-vec3(-.75,-.12,0))-.42,.18);d=smin(d,length(p-vec3(.8,-.1,0))-.46,.18);d=smin(d,length(p-vec3(-.25,.38,.05))-.5,.18);d=smin(d,length(p-vec3(.42,.3,0))-.42,.18);return d*s;}
vec2 map(vec3 p){
  vec2 r=vec2(1e5,0.);
  // nền: đồi bạc hà và tường
  float g=length((p-vec3(0.,-9.55,-.6))*vec3(.62,1.,.8))-8.2; r=U(r,vec2(g*.8,1.));
  r=U(r,vec2(length((p-vec3(-4.1,-5.1,-2.6)))-3.9,2.)); r=U(r,vec2(length((p-vec3(4.4,-5.5,-3.)))-4.35,2.));
  r=U(r,vec2(p.z+6.,3.));
  // thân
  vec3 q=p; float bd=dot(p-vec3(0.,.2,0.),p-vec3(0.,.2,0.));
  if(bd<9.5){
    float b=el(p-vec3(0.,-.62,0.),vec3(.86,.86,.74)); for(int i=0;i<9;i++){float a=float(i)*2.4,y=-.95+float(i)*.085;vec3 c=vec3(sin(a)*.62,y+.12,-abs(cos(a))*.5-.05);b=smin(b,length(p-c)-.34,.12);}
    b=smin(b,length(p-vec3(-.55,-.72,.32))-.33,.12); b=smin(b,length(p-vec3(.55,-.72,.32))-.33,.12); b=smin(b,length(p-vec3(0.,-.95,.45))-.36,.14);
    r=U(r,vec2(b,10.));
    vec3 s=vec3(abs(p.x),p.yz);
    // chân
    r=U(r,vec2(cap(s,vec3(.42,-1.12,.4),vec3(.52,-1.2,.92),.25,.25),11.)); float mg=cap(s,vec3(.535,-1.2,.98),vec3(.55,-1.2,1.1),.235,.215); mg=smax(mg,-(cap(s,vec3(.55,-1.5,1.4),vec3(.55,-.95,1.4),.045,.045)),.05); r=U(r,vec2(mg,12.));
    // tay ôm tách
    float t=cap(s,vec3(.68,-.22,.22),vec3(.72,-.55,.62),.19,.18); t=smin(t,cap(s,vec3(.72,-.55,.62),vec3(.40,-.42,.96),.18,.165),.1); r=U(r,vec2(t,11.)); r=U(r,vec2(cap(s,vec3(.385,-.41,.98),vec3(.33,-.385,1.02),.175,.16),12.));
    // đầu
    vec3 h=p-vec3(0.,.78,.12); h.yz=rot(-.08)*h.yz; vec3 k=vec3(abs(h.x),h.yz);
    float d=el(h,vec3(.74,.68,.62)); d=smin(d,el(h-vec3(0.,-.24,.42),vec3(.42,.32,.34)),.22);
    // mắt lõm nhẹ, miệng
    d=smax(d,-(length(k-vec3(.295,.035,.70))-.115),.05);
    vec3 m=h-vec3(0.,-.345,.735); float mi=tor(vec3(abs(m.x)-.075,m.y,m.z),.075,.02); mi=max(mi,m.y); d=smax(d,-mi,.025);
    r=U(r,vec2(d,11.));
    r=U(r,vec2(length(k-vec3(.295,.04,.605))-.118,13.)); r=U(r,vec2(length(h-vec3(.258,.09,.715))-.032,14.)); r=U(r,vec2(length(h-vec3(-.332,.09,.715))-.032,14.));
    r=U(r,vec2(el(k-vec3(.47,-.17,.47),vec3(.135,.095,.07)),15.)); r=U(r,vec2(el(h-vec3(0.,-.185,.765),vec3(.105,.07,.06)),16.));
    // tóc xoăn
    float w=length(h-vec3(0.,.60,.26))-.27; w=smin(w,length(k-vec3(.27,.54,.24))-.235,.07); w=smin(w,length(k-vec3(.45,.40,.10))-.2,.07); w=smin(w,length(h-vec3(0.,.68,-.05))-.33,.09); w=smin(w,length(h-vec3(.02,.42,.45))-.155,.06); r=U(r,vec2(w,10.));
    // tai
    vec3 e=k-vec3(.86,.10,-.02); e.xy=rot(.42)*e.xy; float ta=el(e,vec3(.34,.165,.1)); ta=smax(ta,-el(e-vec3(.02,.0,.09),vec3(.24,.095,.06)),.04); r=U(r,vec2(ta,11.)); r=U(r,vec2(el(e-vec3(.02,0.,.035),vec3(.235,.09,.045)),16.));
    // sừng cong
    vec3 z=k-vec3(.60,.70,-.12); z.xz=rot(-.35)*z.xz; float an=atan(z.y,-z.x), tt=clamp((an+.25)/3.1,0.,1.); vec3 cc=vec3(-cos(tt*3.1-.25)*.30,sin(tt*3.1-.25)*.36,tt*.12); float so=length(z-cc)-mix(.155,.05,tt)-.008*sin(tt*46.); r=U(r,vec2(so*.7,17.));
    // khăn đỏ và chuông vàng
    vec3 n=p-vec3(0.,.17,.06); float kh=length(vec2(length(n.xz*vec2(1.,1.08))-.5,n.y))-.135; r=U(r,vec2(kh,18.));
    {float rau=smin(cap(h,vec3(0.,-.50,.60),vec3(0.,-.74,.74),.125,.035),cap(h,vec3(.0,-.48,.58),vec3(.07,-.66,.72),.09,.03),.04);rau=smin(rau,cap(h,vec3(.0,-.48,.58),vec3(-.07,-.66,.72),.09,.03),.04);r=U(r,vec2(rau,10.));}
    // tách trà
    vec3 c=p-vec3(0.,-.42,1.14); float v=cyl(c,.30-.05*smoothstep(.1,-.26,c.y),.25,.06); v=smax(v,-cyl(c-vec3(0.,.14,0.),.235,.2,.04),.03); r=U(r,vec2(v,20.)); r=U(r,vec2(cyl(c-vec3(0.,.12,0.),.24,.03,.01),21.)); vec3 l=c-vec3(0.,-.03,.30); r=U(r,vec2(hoa(l,.12),22.)); r=U(r,vec2(length(l-vec3(0,0,.02))-.035,23.));
  }
  // khói trà
  {vec3 c=p-vec3(0.,-.17,1.16);if(length(c-vec3(0.,.1,0.))<.7){for(int i=0;i<3;i++){float f=float(i)-1.;float y=clamp(c.y,0.,.19-.05*abs(f));float x=f*.125+sin(y*22.+f)*.026;r=U(r,vec2((length(c-vec3(x,y,0.))-mix(.034,.018,y/.2))*.7,26.));}}}
  // mây, mặt trời, hoa mai
  r=U(r,vec2(may(p-vec3(-3.05,1.75,-2.2),.62),24.)); r=U(r,vec2(may(p-vec3(3.2,1.2,-2.4),.7),24.)); r=U(r,vec2(may(p-vec3(1.95,2.35,-3.6),.42),24.));
  r=U(r,vec2(length(p-vec3(-1.75,2.0,-3.9))-.72,25.));
  #define H(x,y,z,s,a,b) {vec3 f=p-vec3(x,y,z);f.xz=rot(b)*f.xz;f.xy=rot(a)*f.xy;float L=length(f)-s*1.3;if(L<.3){r=U(r,vec2(hoa(f,s),22.));r=U(r,vec2(length(f-vec3(0,0,s*.14))-s*.24,23.));}else r=U(r,vec2(L,22.));}
  H(-1.85,.62,.1,.24,.3,.4) H(1.95,.45,.1,.25,.9,-.4) H(-2.35,-.62,.3,.30,.1,.5) H(2.38,-.5,.3,.25,.5,-.5) H(1.62,1.55,-.4,.16,.2,-.3)
  H(-1.3,-1.36,.9,.17,.2,.1) H(1.32,-1.38,.9,.18,.8,-.2)
  // đồng tiền vàng trên đồi
  {vec3 f=p-vec3(2.2,-1.36,.75);f.xz=rot(-.35)*f.xz;f.xy=rot(.2)*f.xy;float d=length(f.xy)-.30;vec2 w=vec2(d,abs(f.z)-.05);float k=min(max(w.x,w.y),0.)+length(max(w,0.))-.035;vec2 s=abs(f.xy)-.085;k=smax(k,-max(s.x,s.y),.03);k=smax(k,-(abs(length(f.xy)-.235)-.012),.02)*.9;r=U(r,vec2(k,19.));}
  {vec3 f=p-vec3(-2.18,-1.42,.85);f.xz=rot(.4)*f.xz;f.xy=rot(-.24)*f.xy;vec3 b=abs(f)-vec3(.235,.335,.03);float k=length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.05;r=U(r,vec2(k,18.));r=U(r,vec2(el(f-vec3(0.,.02,.075),vec3(.12,.12,.035)),23.));}
  return r;
}
vec3 mau(float m,vec3 p){
  if(m<1.5)return vec3(.66,.86,.70); if(m<2.5)return vec3(.56,.80,.72); if(m<3.5)return mix(vec3(1.,.80,.70),vec3(1.,.90,.80),smoothstep(-2.,3.5,p.y));
  if(m<10.5)return vec3(1.,.955,.88); if(m<11.5)return vec3(1.,.90,.79); if(m<12.5)return vec3(.62,.42,.33); if(m<13.5)return vec3(.13,.08,.08); if(m<14.5)return vec3(1.5); if(m<15.5)return vec3(1.,.62,.58); if(m<16.5)return vec3(.98,.60,.58);
  if(m<17.5)return vec3(.86,.60,.34); if(m<18.5)return vec3(.90,.24,.22); if(m<19.5)return vec3(1.,.76,.24); if(m<20.5)return vec3(.42,.74,.78); if(m<21.5)return vec3(.66,.36,.16); if(m<22.5)return vec3(1.,.80,.28); if(m<23.5)return vec3(.95,.52,.18); if(m<24.5)return vec3(1.,.985,.97); if(m<25.5)return vec3(1.,.82,.46); return vec3(.80,.93,1.);
}
vec3 nor(vec3 p){vec2 e=vec2(.0012,0.);return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));}
float bong(vec3 o,vec3 d){float r=1.,t=.04;for(int i=0;i<44;i++){float h=map(o+d*t).x;r=min(r,3.4*h/t);t+=clamp(h,.03,.35);if(r<.005||t>9.)break;}r=clamp(r,0.,1.);return r*r*(3.-2.*r);}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=0;i<6;i++){float h=.02+.115*float(i);o+=(h-map(p+n*h).x)*s;s*=.78;}return clamp(1.-1.05*o,0.,1.);}
vec3 anh(vec2 uv){
  vec3 o=vec3(0.,.75,9.6),d=normalize(vec3(uv*vec2(1.,1.)+vec2(0.,-.125),-3.12)); float t=5.; vec2 h=vec2(1.); 
  for(int i=0;i<190;i++){h=map(o+d*t);if(h.x<.0007*t||t>22.)break;t+=h.x*.82;}
  vec3 p=o+d*t,n=nor(p); float m=h.y; vec3 k=mau(m,p);
  if(m>3.5||m<2.5){float s=m>12.5&&m<14.5?0.:1.; vec3 q=p*5.5; vec2 e=vec2(.12,0.); vec3 g=vec3(ns(q+e.xyy)-ns(q-e.xyy),ns(q+e.yxy)-ns(q-e.yxy),ns(q+e.yyx)-ns(q-e.yyx)); vec3 q2=p*23.; vec3 g2=vec3(ns(q2+e.xyy)-ns(q2-e.xyy),ns(q2+e.yxy)-ns(q2-e.yxy),ns(q2+e.yyx)-ns(q2-e.yyx)); n=normalize(n-s*(g*.30+g2*.13));}
  vec3 L=normalize(vec3(-.55,.85,.75)),F=normalize(vec3(.8,.25,.6)); float A=ao(p,n),S=bong(p+n*.01,L),w=clamp((dot(n,L)+.32)/1.32,0.,1.);
  vec3 c=k*(w*mix(.50,1.,S)*vec3(1.06,1.0,.92)*.82 + (.50+.16*n.y)*A*vec3(1.03,.965,.97)*.82 + clamp(dot(n,F),0.,1.)*vec3(1.,.82,.78)*.16*A);
  float tx=pow(clamp(1.+dot(n,d),0.,1.),2.6); c+=k*tx*.30*A; vec3 H=normalize(L-d); float gl=m>12.5&&m<13.5?90.:(m>18.5&&m<21.5?38.:16.); c+=pow(max(dot(n,H),0.),gl)*S*(m>12.5&&m<13.5?.9:(m>18.5&&m<21.5?.26:.085));
  if(m>2.5&&m<3.5){c=k*(.95+.05*S)*mix(.96,1.02,A);} 
  return c;
}
void main(){vec3 s=vec3(0.);for(int i=0;i<3;i++)for(int j=0;j<3;j++){if(i>=AA||j>=AA)continue;vec2 f=gl_FragCoord.xy+O+(vec2(i,j)+.5)/float(AA)-.5;s+=anh((f*2.-R)/R.x);}s/=float(AA*AA);s=clamp(s,0.,2.);s=s*(1.+s*.08)/(1.+s*.13);gl_FragColor=vec4(pow(s,vec3(.90)),1.);}
