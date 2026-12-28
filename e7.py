import sys; S='/tmp/claude-0/s/140211293560/scratchpad/'; sys.path[:0]=[S+'dt4',S+'ret58']
import cv2,numpy as np,dtfix as D
from fx import poly,inp,tail,comp,body
from PIL import Image
L=lambda u:np.array(Image.open(S+f'raw7/DT_E007_{u}.png').convert('RGB'))
B=(12,12,12); rs=np.random.RandomState(2)

EL=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,)*2)
def untail(a,seed,k=16,r=5,box=None):
    "remove every tail of the balloon at seed and close its outline"
    b=body(a,seed); o=cv2.morphologyEx(b,cv2.MORPH_OPEN,EL(k)); t=cv2.dilate(b,EL(5))&(1-cv2.dilate(o,EL(5))); t=cv2.dilate(t&cv2.dilate(b&(1-o),EL(6)),EL(1))
    n,l,st,_=cv2.connectedComponentsWithStats(t); t=np.isin(l,[i for i in range(1,n) if st[i,4]>60]).astype(np.uint8)
    if box: z=np.zeros_like(t); x0,y0,x1,y1=box; z[y0:y1,x0:x1]=1; t&=z
    dt=cv2.distanceTransform(1-o,cv2.DIST_L2,5); n,l=cv2.connectedComponents(t); tip=np.zeros_like(t)
    for i in range(1,n): j=np.argmax(dt*(l==i)); cv2.circle(tip,(int(j%t.shape[1]),int(j//t.shape[1])),9,1,-1)
    near=cv2.dilate(t,EL(9)); q0=a.copy(); core=cv2.erode(o,EL(3)); m=t|tip|(near&cv2.dilate(o,EL(4))); m=m|cv2.dilate(t,EL(3)); f=inp(a,m|cv2.dilate(b,EL(6)),r,3); a=np.where(cv2.dilate(m,EL(1))[...,None]>0,f,a); a=np.where(((o>0)&(near>0))[...,None],253,a); a=np.where(((core>0)&(cv2.dilate(t,EL(2))==0))[...,None],q0,a).astype(np.uint8)
    K=4; O=cv2.resize(o.astype(np.float32),None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC); O=(cv2.GaussianBlur(O,(0,0),5)>.5).astype(np.uint8)
    q,_=cv2.findContours(O,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); g=np.zeros_like(O); cv2.drawContours(g,q,-1,255,int(2.4*K)); g=cv2.resize(g,o.shape[::-1],interpolation=cv2.INTER_AREA).astype(np.float32)/255
    g=(g*(near>0))[...,None]; return (a*(1-g)+12*g).clip(0,255).astype(np.uint8)
def sv(u,a): Image.fromarray(a).save(S+f'new7/DT_E007_{u}.png')
a=untail(L('P06'),(918,575)); sv('P06',tail(a,[(971,529),(985,466),(983,549),(971,551)]))
a=untail(L('P11'),(609,1389)); sv('P11',tail(a,[(681,1372),(704,1338),(684,1388),(676,1390)]))
a=untail(L('P18'),(860,468)); sv('P18',tail(a,[(957,544),(996,574),(951,560),(944,553)]))
a=L('P10')
for c in ((224,552),(226,810),(228,1015),(228,1129)): a=untail(a,c,12)
a=untail(a,(122,1345),12); a=untail(a,(200,1460),12)
a=tail(a,[(182,1342),(281,1368),(180,1358),(176,1350)]); sv('P10',tail(a,[(114,1450),(12,1478),(116,1470),(122,1460)]))
o=L('P12'); a=untail(o,(300,680),14)
b=body(o,(530,710)); E=cv2.dilate(b,EL(12)); cv2.circle(E,(427,828),14,1,-1); sp=cv2.morphologyEx(b,cv2.MORPH_OPEN,EL(5))
sky=cv2.inpaint(a,E,7,cv2.INPAINT_TELEA).astype(np.float32); sky=cv2.GaussianBlur(sky,(0,0),6)+(cv2.GaussianBlur(rs.randn(*E.shape).astype(np.float32),(0,0),.8)*4)[...,None]
m=cv2.GaussianBlur(E.astype(np.float32),(0,0),1.2)[...,None]; a=(a*(1-m)+sky*m).clip(0,255).astype(np.uint8)
ys,xs=np.nonzero(b); T=b.copy(); lo=795; print('burst',xs.min(),xs.max(),ys.min(),ys.max())
k=b.copy(); k[lo:]=0
q,_=cv2.findContours(k,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE); C=max(q,key=cv2.contourArea)[:,0].astype(float); C=C[~((C[:,0]<475)&(C[:,1]>772))]
f=.86; ox,oy=10,816; x0,y0=xs.min(),ys.min(); C2=(C-[x0,y0])*f+[ox,oy]
KK=4; H=np.zeros((a.shape[0]*KK,a.shape[1]*KK),np.uint8); cv2.fillPoly(H,[(C2*KK).astype(np.int32)],255); G=H.copy(); cv2.polylines(G,[(C2*KK).astype(np.int32)],True,255,int(4.6*KK),cv2.LINE_AA)
H=cv2.resize(H,E.shape[::-1],interpolation=cv2.INTER_AREA)[...,None]/255.; G=cv2.resize(G,E.shape[::-1],interpolation=cv2.INTER_AREA)[...,None]/255.
a=a*(1-G)+12*G; a=(a*(1-H)+253*H).clip(0,255).astype(np.uint8); w0,h0=xs.max()-x0+1,ys.max()-y0+1; tx=cv2.resize(o[y0:y0+h0,x0:x0+w0],(round(w0*f),round(h0*f)),interpolation=cv2.INTER_AREA); In=np.zeros(E.shape,np.uint8); cv2.fillPoly(In,[C2.astype(np.int32)],1); In=cv2.erode(In,EL(9)); q=a[oy:oy+tx.shape[0],ox:ox+tx.shape[1]]; q[:]=np.where(In[oy:oy+tx.shape[0],ox:ox+tx.shape[1],None]>0,tx[:q.shape[0],:q.shape[1]],q)
a=tail(a,[(134,830),(168,806),(150,845),(140,842)])
a=tail(a,[(306,752),(326,788),(324,750),(314,742)]); a=tail(a,[(554,1440),(586,1386),(572,1443),(562,1450)]); a=tail(a,[(768,1414),(815,1402),(772,1436),(758,1428)])
R=poly(a,[(812,1465),(822,1398),(850,1392),(874,1378),(896,1384),(908,1362),(936,1346),(975,1350),(1003,1380),(1003,1510),(900,1500),(812,1480)])
f=cv2.GaussianBlur(o,(0,0),.8).astype(int); r,g,b=f[...,0],f[...,1],f[...,2]; c=((f.max(2)>62)&(r-g<26)&(g-b>=-7)).astype(np.uint8)&R
c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,EL(4)); c=cv2.morphologyEx(c,cv2.MORPH_OPEN,EL(2)); c&=R
cv2.circle(c,(898,1409),11,1,-1); W=cv2.dilate(body(o,(850,1520)),EL(3)); c[W>0]=0
m=cv2.GaussianBlur(c.astype(np.float32),(0,0),.9)[...,None]; y=a.astype(np.float32).mean(2,keepdims=True); d=(y/255)**1.3*78*np.array([1.08,.98,.93])+6; a=(a*(1-m)+d*m).clip(0,255).astype(np.uint8); sv('P12',a)
