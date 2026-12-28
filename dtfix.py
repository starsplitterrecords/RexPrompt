import sys; sys.path.insert(0,'/tmp/claude-0/s/140211293560/scratchpad/dt4')
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
import fx
def text(im,c,L,size=24,pitch=None,fill=(12,12,12)):
    K=4; f=ImageFont.truetype('/tmp/claude-0/s/140211293560/scratchpad/bc.ttf',int(size*K)); pitch=pitch or size*1.08; w=max(f.getlength(t) for t in L)/K+12; h=pitch*len(L)+size
    x0,y0=int(c[0]-w/2),int(c[1]-h/2); m=Image.new('L',(int(w*K),int(h*K))); d=ImageDraw.Draw(m)
    for i,t in enumerate(L): d.text(((c[0]-x0)*K,(c[1]-y0+(i-(len(L)-1)/2)*pitch)*K),t,font=f,fill=255,anchor='mm')
    m=m.resize((int(w),int(h)),Image.LANCZOS); im.paste(fill,(x0,y0),m)
def clear(im,seed):
    a=np.array(im); f=cv2.erode(fx.body(a,seed),np.ones((3,3),np.uint8)); ys,xs=np.nonzero(f); a[f>0]=253; im.paste(Image.fromarray(a))
def fit(im,W=992,H=1586):
    im=im.convert('RGB').resize((W,round(im.height*W/im.width)),Image.LANCZOS); a=np.array(im); need=H-a.shape[0]
    if need<=0: return im.resize((W,H),Image.LANCZOS),'plain'
    g=(a.min(2)>=225).mean(1)>.985; G=[]; s=None
    for y in range(20,a.shape[0]-20):
        if g[y] and s is None: s=y
        if not g[y] and s is not None:
            if y-s>=5: G.append((s+y)//2)
            s=None
    if not G: return im.resize((W,H),Image.LANCZOS),'plain'
    k=min(25,need//(len(G)+1)) if len(G)>1 else need//2; o=[];p=0
    for y in G: o+=[a[p:y],np.repeat(a[y:y+1],k,0)]; p=y
    o.append(a[p:]); r=need-k*len(G)
    if min(a[1].min(1).mean(),a[-2].min(1).mean())<225 or max(a[1].std(0).max(),a[-2].std(0).max())>12: print('edge art: stretch',r); return Image.fromarray(np.concatenate(o)).resize((W,H),Image.LANCZOS),'s'
    t=np.repeat(a[1:2],r//2,0); b=np.repeat(a[-2:-1],r-r//2,0); print('gutters',G,'+',k); return Image.fromarray(np.concatenate([t]+o+[b])),'g'
