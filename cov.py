import numpy as np,cv2
from PIL import Image
N='/tmp/claude-0/s/140211293560/scratchpad/'; R=N+'rp/production/drafts/division-threshold/division-threshold-s1-e0'
def P(m,*q):
    for p in q: cv2.fillPoly(m,[np.array(p,np.int32)],1)
def ln(m,p,w=13): cv2.polylines(m,[np.array(p,np.int32)],False,1,w)
# per cover: letter boxes (DIVISION, THRESHOLD, subtitle), left line, right line, arc y-range, issue box
C={3:dict(b=[[(262,98),(742,98),(732,168),(248,168)],[(128,166),(858,166),(852,256),(782,256),(764,248),(200,248),(160,280),(146,280)],[(196,246),(778,246),(778,282),(196,282)]],l=[(66,218),(134,157),(228,157),(234,150)],r=[(752,149),(762,157),(844,157),(910,218)],iss=(862,0,978,154)),
4:dict(b=[[(258,78),(752,78),(742,146),(244,146)],[(102,144),(886,144),(882,244),(798,244),(780,230),(180,230),(156,262),(136,262)],[(264,230),(730,230),(730,268),(264,268)]],l=[(48,200),(108,134),(214,134),(222,127)],r=[(766,126),(776,134),(888,134),(956,204)],iss=(862,0,972,128)),
5:dict(b=[[(254,90),(762,90),(752,160),(246,160)],[(112,162),(880,162),(874,262),(790,262),(770,250),(190,250),(158,292),(136,292)],[(380,250),(616,250),(616,290),(380,290)]],l=[(46,226),(124,149),(222,149),(232,140)],r=[(764,139),(774,149),(862,149),(930,214)],iss=(860,0,972,142)),
6:dict(b=[[(248,88),(762,88),(752,156),(240,156)],[(108,158),(878,158),(870,256),(784,256),(766,244),(184,244),(152,280),(132,280)],[(258,246),(736,246),(736,284),(258,284)]],l=[(40,224),(120,146),(216,146),(226,138)],r=[(768,137),(778,146),(864,146),(934,228)],iss=(872,0,982,142))}
def go(a,c):
    m=np.zeros(a.shape[:2],np.uint8); P(m,*c['b']); ln(m,c['l']); ln(m,c['r'])
    x0,y0,x1,y1=c['iss']; t=np.zeros_like(m); t[y0:y1,x0:x1]=1; m|=t
    f=a.astype(np.float32); l=f@np.array([.3,.55,.15],np.float32)
    arc=np.zeros_like(m); arc[20:110,200:775]=1; hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV); arc&=((hsv[...,1]<95)&(l>90)&(a[...,0]>=a[...,2])).astype(np.uint8); m|=arc
    lines=np.zeros_like(m); ln(lines,c['l']); ln(lines,c['r']); lines[y0:y1,x0:x1]=1; w=np.zeros_like(m); 
    # letters keep their wear but reach Issue 2's brightness; gold lines lift to silver
    L=l[(m>0)&(l>170)]; g=236/np.percentile(L,60); k=np.clip((l-45)/70,0,1); k=np.where(lines>0,np.clip((l-60)/60,0,1),k)
    gain=np.where((lines>0)&(l<200),1.18,g); v=np.clip(l*(1+(gain-1)*k),0,250)[...,None]*np.array([.986,1.0,1.016]); 
    M=(cv2.GaussianBlur(m.astype(np.float32),(0,0),.8)*k)[...,None]; return (f*(1-M)+v*M).clip(0,255).astype(np.uint8)
if __name__=='__main__':
    z=Image.new('RGB',(1984,1220))
    for i,n in enumerate((3,4,5,6)):
        a=np.array(Image.open(f'{R}{n}/dt_e00{n}_cover.png').convert('RGB')); b=go(a,C[n]); Image.fromarray(b).save(f'{N}fix/DT_E00{n}_COVER_silver.png')
        t=b[80:260,120:860].reshape(-1,3).astype(int); print(n,t[t.mean(1)>215].mean(0).round(),'outside unchanged',(a[300:]==b[300:]).all()); z.paste(Image.fromarray(b[:400]),(i%2*992,i//2*406))
    for i,n in enumerate((1,2)): z.paste(Image.open(f'{R}{n}/dt_e00{n}_cover.png').convert('RGB').crop((0,0,992,400)),(i*992,812))
    z.save('/dev/shm/a.png')
