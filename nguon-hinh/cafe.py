# loang màu nước: mép run, chỗ đậm chỗ nhạt, mép mảng sẫm hơn, hạt màu theo thớ giấy, mép tranh nhòe vào giấy
import numpy as np,sys
from PIL import Image
from scipy import ndimage as nd
k=float(sys.argv[1]) if len(sys.argv)>1 else 1; ra=sys.argv[2] if len(sys.argv)>2 else 'cafe1.png'
M=Image.open('cafe_mau.png').convert('RGB');W,H=int(M.width*k),int(M.height*k);M=np.asarray(M.resize((W,H),Image.LANCZOS)).astype(np.float32)/255
N=np.asarray(Image.open('cafe_net.png').convert('L').resize((W,H),Image.LANCZOS)).astype(np.float32)/255
rg=np.random.default_rng(7);u=W/1000
def nhieu(s,lop=4,seed=0): # nhiễu mềm, cỡ hạt s (đơn vị tranh)
    r=np.random.default_rng(seed);o=np.zeros((H,W),np.float32);t=0
    for i in range(lop):
        q=max(s*u/2**i,1.);h,w=int(H/q)+4,int(W/q)+4;a=r.random((h,w)).astype(np.float32);b=nd.zoom(a,(H/(h-3),W/(w-3)),order=3)[:H,:W];b=np.pad(b,((0,H-b.shape[0]),(0,W-b.shape[1])),'edge');z=.5**i;o+=b*z;t+=z
    return o/t-.5
dx,dy=nhieu(26,3,1),nhieu(26,3,2);dx2,dy2=nhieu(6,2,3),nhieu(6,2,4);yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
A=(yy+(dy*10+dy2*1.5)*u,xx+(dx*10+dx2*1.5)*u);B=(yy+(dy*4.5+dy2*1.1)*u,xx+(dx*4.5+dx2*1.1)*u)
C=np.stack([nd.map_coordinates(M[...,i],A,order=1,mode='nearest') for i in range(3)],-1);n=nd.map_coordinates(N,B,order=1,mode='nearest')
# mép sẫm: chỗ màu khác với quanh nó
def mo(a,s): return nd.gaussian_filter(a,(s*u,s*u,0)) if a.ndim==3 else nd.gaussian_filter(a,s*u)
C=mo(C,.5);L=C.mean(-1);e=np.clip(mo(L,2.6)-L,0,1)*1.5+np.abs(mo(L,1.3)-L)*.9
# đậm nhạt loang
d=1+nhieu(150,5,5)*.62+nhieu(34,4,6)*.42;v=np.abs(nhieu(70,4,8));d+=np.clip(.05-v,0,.05)*3.6
g=nhieu(1.7,2,9);giay=nhieu(3.4,3,10);tham=np.clip(1-L,0,1)
D=d+e*2.4+g*.30*(.35+tham)+giay*.45*(.3+tham)
nen=np.array([.992,.972,.930],np.float32);T=np.clip(C,.02,1)
T=T**np.clip(D,.25,2.6)[...,None];T=T*.90+.10*(1-(1-T)*.55) # màu trong, sáng giấy
# màu ấm lan nhẹ giữa các mảng
T=T*.93+mo(T,16)*.07
bt=np.clip(1-n,0,1)*(.62+.9*np.clip(giay+.28,0,1));but=np.array([.36,.25,.20],np.float32);T=T*(1-bt[...,None]*.80)+but*bt[...,None]*.80
# mép tranh nhòe vào giấy: trên và hai bên sát lề, dưới tan dần
b=np.minimum(np.minimum(xx,W-1-xx),yy)/u+(nhieu(110,4,11)*34+nhieu(12,3,12)*5);b2=(H-1-yy)/u+(nhieu(120,4,13)*40+nhieu(12,3,14)*6)-4;b=np.minimum(b,b2)-9
a=1/(1+np.exp(-b/1.1));vien=np.exp(-((b-3.4)/3.4)**2)*.20;T=T*(1-vien[...,None]*np.array([.55,.8,1.]))
G=nen*(1+giay[...,None]*.045+g[...,None]*.02);O=G*(1-a[...,None])+T*nen**.35*a[...,None]
Image.fromarray((np.clip(O,0,1)*255).astype(np.uint8)).save(ra)
