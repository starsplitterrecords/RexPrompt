import sys,os; S='/tmp/claude-0/s/140211293560/scratchpad/'; sys.path[:0]=[S+'dt4',S+'ret58',S+'dt5']
from fx import poly,inp,tail,comp,body
import cv2,numpy as np
from PIL import Image
L=lambda u:np.array(Image.open(f'{S}raw/DT_E006_{u}.png').convert('RGB')); O={}; rs=np.random.RandomState(2)
def mix(a,b,m,s=1.):
    m=cv2.GaussianBlur((m>0).astype(np.float32),(0,0),s)[...,None]; return (a*(1-m)+b*m).clip(0,255).astype(np.uint8)
def tint(a,m,col,g=1.,s=1.5,k=1.,sat=0):
    l=a.astype(np.float32)@np.array([.3,.55,.15],np.float32); c=np.array(col,np.float32); c=c/(c@np.array([.3,.55,.15])); b=(l*g)[...,None]*c*k; return mix(a,(a*sat+b*(1-sat)).clip(0,255),m,s)
# P02 blanket over Nathan's leg
a=L('P02'); M=poly(a,[(478,384),(505,366),(530,356),(566,351),(604,354),(640,366),(664,392),(670,425),(684,455),(692,477),(362,477),(392,452),(430,420)])
hand=((a[...,0].astype(int)-a[...,2])>45)&(a[...,0]>120)&poly(a,[(455,330),(660,330),(660,362),(610,362),(560,352),(500,362),(480,368),(455,362)]).astype(bool); M[cv2.dilate(hand.astype(np.uint8),np.ones((3,3)))>0]=0
yy,xx=np.mgrid[0:a.shape[0],0:a.shape[1]].astype(np.float32); dx=xx-575; dy=yy-300; th=np.arctan2(dx,dy); r=np.hypot(dx,dy)
def n1(x,seed,f):
    t=np.random.RandomState(seed).randn(4000).astype(np.float32); t=cv2.GaussianBlur(t[None],(0,0),f)[0]; t/=t.std(); i=((x+3)*400).clip(0,3999).astype(int); return t[i]
w=th+.10*np.sin(r/38.)+.05*np.sin(r/17.+xx/60.)
f=n1(w,1,20)*.75+n1(w+.004*(r-60)*.1,2,9)*.30+n1(w,3,4)*.25; f*=np.clip((r-45)/70,0,1)
sh=np.exp(-((xx-545)/85.)**2)*.55-np.clip((xx-600)/90.,0,1)*.45-np.clip((yy-440)/40,0,1)*.15
l=(1+.17*f+.17*sh)[...,None]; bc=np.median(a[poly(a,[(330,440),(400,390),(440,385),(380,470),(320,470)])>0],0); print(bc); b=bc.astype(np.float32)*l; b+=np.clip(l-1.08,0,1)*60; g=cv2.GaussianBlur(rs.randn(*xx.shape).astype(np.float32),(0,0),.7); b+=(g/g.std()*2.2)[...,None]
e=cv2.GaussianBlur(M.astype(np.float32),(0,0),7); b*=(1-.35*np.clip((.75-e)/.35,0,1)*(yy<440)*(yy>345))[...,None]
a=mix(a,b,M,.9); O['P02']=a
# P04 robot becomes a green service machine with a white lamp
a=L('P04'); box=[(745,672),(790,672),(790,720),(792,830),(788,932),(745,932),(745,830),(738,800),(742,720)]
P=poly(a,box); x=a[640:950,715:815].copy(); G=np.full(x.shape[:2],2,np.uint8); G[:]=cv2.GC_BGD; G[P[640:950,715:815]>0]=cv2.GC_PR_FGD
br=(x.min(2)>150)&(P[640:950,715:815]>0); G[cv2.erode(br.astype(np.uint8),np.ones((3,3)))>0]=cv2.GC_FGD
cv2.setRNGSeed(1); cv2.grabCut(x,G,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK); m=np.zeros(a.shape[:2],np.uint8); m[640:950,715:815]=(G==1)|(G==3); m[878:]&=poly(a,[(758,870),(784,870),(782,912),(782,931),(750,931),(750,922),(760,905)])[878:]
blue=((a[...,2].astype(int)-a[...,0])>40)&(P>0); a[blue]=[215,220,205]; O['P04']=tint(a,m,(92,112,104),.55,.7,1,.0)
# P06 tail reaches Axiom
a=L('P06'); a=tail(a,[(703,108),(590,110),(703,121),(712,115)]); O['P06']=a
# INTRO receptionist: green skin, copper crest
a=L('INTRO'); m=poly(a,[(438,775),(470,766),(490,790),(486,815),(470,818),(470,830),(450,835),(434,800)]); a=tint(a,m,(120,150,95),1.2,1.2,1,.6); c=poly(a,[(436,778),(462,765),(484,772),(482,782),(462,786),(456,800),(452,830),(436,836),(434,812)]); O['INTRO']=tint(a,c,(165,85,55),1.,1,1,.5)
# P01 lavender passer-by becomes jade
a=L('P01'); m=poly(a,[(944,1165),(965,1143),(1001,1140),(1001,1232),(975,1232),(950,1215)]); O['P01']=tint(a,m,(120,150,130),.9,1.2,1,.35)
import w
a=L('P05')
for q in ([(60,170),(110,160),(190,200),(215,250),(228,330),(190,345),(140,300),(120,385),(30,390),(28,250)],[(8,1040),(60,1050),(110,1160),(130,1330),(100,1420),(8,1552)],[(452,880),(500,900),(550,990),(555,1112),(452,1112)]): a=w.go(a,q,'sh',gc=False,smax=.33)
O['P05']=a
if __name__=='__main__':
    for u,v in O.items(): Image.fromarray(v).save(f'/dev/shm/o_DT_E006_{u}.png')
    z=Image.new('RGB',(1560,1700)); Z=lambda u,b,k,p:z.paste((lambda i:i.resize((int(i.width*k),int(i.height*k)),3))(Image.fromarray(O[u]).crop(b)),p)
    Z('P02',(0,200,1000,490),1.5,(0,0)); Z('P04',(560,600,1000,1000),1.6,(0,445)); Z('P06',(400,0,760,220),1.6,(710,445)); Z('INTRO',(400,730,660,1000),1.6,(710,810)); Z('P05',(0,0,700,1561),.55,(1130,810)); Z('P01',(700,1000,1008,1561),.6,(0,1090) if 0 else (1330,445)); z.save('/dev/shm/z.png')
