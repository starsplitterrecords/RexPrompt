import sys,os,glob; N='/tmp/claude-0/s/140211293560/scratchpad/'; sys.path[:0]=[N+'ret58']
import dtfix as D
from PIL import Image
U=[os.path.basename(f)[:-4] for f in sorted(glob.glob(N+'raw/DT_E006_*.png'))]
for u in U:
    o=f'/dev/shm/o_{u}.png'; i=Image.open(o if os.path.exists(o) else f'{N}raw/{u}.png').convert('RGB')
    if u.endswith(('COVER','INTRO')): i=i.resize((992,1586),3)
    else: i=D.fit(i)[0]
    assert i.size==(992,1586); i.save(f'{N}fix/{u}.png')
z=Image.new('RGB',(6*404+4,5*646+4),'white')
for k,u in enumerate(U): z.paste(Image.open(f'{N}fix/{u}.png').resize((400,640),3),(4+k%6*404,4+k//6*646))
z.save(N+'division-threshold-6.jpg',quality=90); print(U)
