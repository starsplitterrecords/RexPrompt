import re
s=open('/tmp/claude-0/s/140211293560/scratchpad/e7.py').read(); exec(s[:s.index("a=untail(L('P06')")])
def grab(o,b,f=1.):
    x0,y0,x1,y1=b; t=o[y0:y1,x0:x1]; return t if f==1 else cv2.resize(t,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC)
def put(a,t,cx,cy):
    h,w=t.shape[:2]; x,y=int(cx-w/2),int(cy-h/2); a[y:y+h,x:x+w]=np.minimum(a[y:y+h,x:x+w],t); return a
def white(a,b): x0,y0,x1,y1=b; a[y0:y1,x0:x1]=253; return a
def ell(a,cx,cy,rx,ry):
    K=4; h,w=a.shape[:2]
    for r,c in ((1.5,12),(-1.5,253)):
        m=np.zeros((h*K,w*K),np.uint8); cv2.ellipse(m,(cx*K,cy*K),(int((rx+r)*K),int((ry+r)*K)),0,0,360,255,-1); m=cv2.resize(m,(w,h),interpolation=cv2.INTER_AREA)[...,None]/255.; a=(a*(1-m)+c*m).clip(0,255).astype(np.uint8)
    return a
import sys
W=sys.argv[1:]
if 'P19' in W:
    a=untail(L('P19'),(770,372),10,box=(765,520,840,590)); sv('P19',tail(a,[(868,366),(902,268),(888,366),(878,374)]))
if 'P20' in W:
    a=untail(L('P20'),(480,405),14); sv('P20',tail(a,[(418,475),(348,512),(428,494),(432,482)]))
if 'P21' in W:
    a=untail(L('P21'),(880,1140),14); sv('P21',tail(a,[(842,1138),(866,1192),(862,1144),(852,1134)]))
if 'P22' in W:
    a=untail(L('P22'),(790,376),14); sv('P22',tail(a,[(822,474),(858,492),(842,458),(828,460)]))
if 'P23' in W:
    o=L('P23'); a=untail(o,(700,125),12); a=tail(a,[(664,182),(634,214),(680,190),(676,178)])
    z=np.zeros(a.shape[:2],np.uint8); cv2.line(z,(708,232),(724,258),1,9); a=cv2.inpaint(a,z,5,cv2.INPAINT_TELEA)
    k,li,tw,pr=grab(o,(455,62,548,120)),grab(o,(460,121,540,149)),grab(o,(664,132,738,178),1.2),grab(o,(816,113,908,190))
    a=white(a,(455,62,548,149)); a=put(a,k,501,106); a=white(a,(660,128,742,180)); a=put(a,li,700,156); a=white(a,(812,110,914,192)); a=put(a,tw,858,152)
    a=ell(a,860,556,96,56); a=tail(a,[(772,536),(668,424),(790,520),(786,540)]); a=put(a,pr,860,556); sv('P23',a)
if 'P26' in W:
    o=L('P26'); a=untail(o,(780,220),12,box=(425,245,752,300)); q=body(o,(550,215)); q=cv2.dilate(q,EL(4))>0
    cx,cy,rx,ry=557,235,43,36; tx=o[212:260,524:592].copy(); z=np.zeros(a.shape[:2],np.uint8); cv2.ellipse(z,(cx,cy),(rx+17,ry+17),0,0,360,1,-1); z[:258]=0; z[:,:505]=0; cv2.line(z,(432,275),(500,276),1,9)
    z[body(o,(550,215))>0]|=0; a=cv2.inpaint(a,z,4,cv2.INPAINT_TELEA)
    a=tail(a,[(508,197),(550,235),(527,176),(504,178)]); a=tail(a,[(540,250),(524,298),(560,255),(552,235)])
    a=ell(a,cx,cy,rx,ry); a=tail(a,[(520,232),(428,272),(520,250),(530,241)]); a=put(a,tx,558,236)
    a=tail(a,[(668,244),(684,284),(686,243),(678,238)]); a=tail(a,[(872,268),(850,303),(888,277),(882,266)])
    sv('P26',tail(a,[(743,241),(706,240),(745,255),(752,248)]))
