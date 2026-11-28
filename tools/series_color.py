#!/usr/bin/env python3
"""Deterministic 8-bit SDR color finishing; no generation or geometry changes to masters.

New implementation reconstructed in 2026 from the surviving grade-image-series
procedure (docs/standards/source/grade-image-series.md). It is NOT the original
series_color.py, whose bytes were not recovered. In RexPrompt, call it through
tools/grade_issue_masters.py, which supplies canonical book order, approved
source bytes and provenance; this CLI remains usable on any flat staging folder.
"""
import argparse, hashlib, io, json, math, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageCms, ImageDraw

EXT={'.png','.jpg','.jpeg','.tif','.tiff','.webp'}
SRGB=ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB'))
ICC=SRGB.tobytes()
RANGES={'exposure':(-1,1),'contrast':(.7,1.3),'black_point':(-.05,.05),'highlight_rolloff':(0,.25),'saturation':(.5,1.5),'temperature':(-.08,.08),'tint':(-.08,.08),'protect_neutrals':(0,1),'protect_skin':(0,1),'strength':(0,1)}
DEFAULT=dict(exposure=0,contrast=1,black_point=0,highlight_rolloff=0,saturation=1,temperature=0,tint=0,protect_neutrals=1,protect_skin=0,strength=1)
HUES=dict(red=0,orange=30,yellow=60,green=120,cyan=180,blue=240,magenta=300)

def require(ok,msg):
    if not ok: raise ValueError(msg)
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def write_json(p,obj):
    p=Path(p); p.parent.mkdir(parents=True,exist_ok=True); tmp=p.with_suffix(p.suffix+'.tmp'); tmp.write_text(json.dumps(obj,indent=2,allow_nan=False)+'\n'); tmp.replace(p)
def natural(s): return [int(x) if x.isdigit() else x.casefold() for x in re.split(r'(\d+)',s)]
def files(root):
    require(root.is_dir(),'Input directory missing')
    out=sorted((p for p in root.iterdir() if p.is_file() and p.suffix.lower() in EXT),key=lambda p:(natural(p.name),p.name))
    require(out,'No supported raster files'); return out

def output_name(p): return p.stem+'.png' if p.suffix.lower()!='.png' else p.name

def load(p,assume=False):
    with Image.open(p) as im:
        im.load(); require(getattr(im,'n_frames',1)==1,f'{p}: multiframe unsupported')
        require(im.getexif().get(274,1)==1,f'{p}: noncanonical EXIF orientation; resolve upstream')
        if im.format=='PNG':
            with p.open('rb') as f: header=f.read(29)
            require(len(header)>=29 and header[24]<=8,f'{p}: >8-bit PNG unsupported')
        if im.format=='TIFF':
            bits=im.tag_v2.get(258,(8,)); bits=(bits,) if isinstance(bits,int) else bits
            require(max(bits)<=8 and im.tag_v2.get(339,1) in (1,(1,)),f'{p}: unsupported TIFF depth/sample format')
        require(im.mode in ('RGB','RGBA','L','LA','P','CMYK'),f'{p}: unsupported mode {im.mode}')
        require(im.mode!='CMYK' or im.info.get('icc_profile'),f'{p}: CMYK without ICC')
        alpha=im.convert('RGBA').getchannel('A') if ('A' in im.getbands() or 'transparency' in im.info) else None
        profile=im.info.get('icc_profile'); mode=im.mode; fmt=im.format
        rgb=im if mode=='CMYK' else im.convert('L') if mode in ('L','LA') and profile else im.convert('RGB')
        if profile:
            src=ImageCms.ImageCmsProfile(io.BytesIO(profile)); desc=ImageCms.getProfileDescription(src).strip()
            rgb=ImageCms.profileToProfile(rgb,src,SRGB,outputMode='RGB',renderingIntent=1)
        else:
            require(assume,f'{p}: untagged; explicitly use --assume-srgb after review')
            desc='untagged; assumed sRGB'; rgb=rgb.convert('RGB')
        return rgb,alpha,dict(mode=mode,format=fmt,profile=desc,profile_sha256=hashlib.sha256(profile).hexdigest() if profile else None,dimensions=list(im.size),alpha=alpha is not None)

def metrics(rgb,alpha):
    t=rgb.copy(); t.thumbnail((1000,1000)); x=np.asarray(t,dtype=np.float32)/255
    if alpha is not None:
        a=alpha.resize(t.size,Image.Resampling.NEAREST); x=x[np.asarray(a)>0]
    else: x=x.reshape(-1,3)
    require(len(x)>0,'Fully transparent image')
    y=x@np.array([.2126,.7152,.0722],dtype=np.float32); c=x.max(1)-x.min(1); sat=c/np.maximum(x.max(1),1e-6)
    # Hue calculation without creating an excessively tall Pillow raster.
    mx=x.max(1); d=np.maximum(c,1e-6); h=np.where(mx==x[:,0],((x[:,1]-x[:,2])/d)%6,np.where(mx==x[:,1],(x[:,2]-x[:,0])/d+2,(x[:,0]-x[:,1])/d+4))*60
    neutral=(c<.05)&(y>.7)
    return dict(luma_percentiles=[round(float(v),5) for v in np.percentile(y,[1,5,50,95,99])],mean_saturation=float(sat.mean()),black_fraction=float((y<=1/255).mean()),white_fraction=float((y>=254/255).mean()),channel_clip_fraction=float(((x<=0)|(x>=1)).mean()),neutral_rgb=x[neutral].mean(0).tolist() if neutral.any() else None,hue_saturation={k:float(sat[m].mean()) if m.any() else None for k,v in HUES.items() for m in [(np.abs((h-v+180)%360-180)<30)&(c>.06)]})

def contact(items,path):
    path=Path(path); path.parent.mkdir(parents=True,exist_ok=True); cols=5; w,h=200,300
    sheet=Image.new('RGB',(cols*w,math.ceil(len(items)/cols)*h),'#dedede'); draw=ImageDraw.Draw(sheet)
    for i,(name,img) in enumerate(items):
        img=img.copy(); img.thumbnail((w-12,h-30)); x=i%cols*w; y=i//cols*h; sheet.paste(img,(x+(w-img.width)//2,y+4)); draw.text((x+5,y+h-22),name[:28],fill='black')
    sheet.save(path,quality=92)

def params(obj):
    require(isinstance(obj,dict),'Grade parameters must be object')
    for k,v in obj.items():
        if k=='hue_saturation':
            require(isinstance(v,dict),'hue_saturation must be object')
            for h,f in v.items(): require(h in HUES and isinstance(f,(int,float)) and not isinstance(f,bool) and .5<=f<=1.5,f'Invalid hue multiplier {h}')
        else:
            require(k in RANGES and isinstance(v,(int,float)) and not isinstance(v,bool) and RANGES[k][0]<=v<=RANGES[k][1],f'Invalid grade parameter {k}: {v}')
    return obj

def merge(*objs):
    out=DEFAULT.copy(); hue={}
    for obj in objs:
        obj=params(obj); out.update({k:v for k,v in obj.items() if k!='hue_saturation'}); hue.update(obj.get('hue_saturation',{}))
    out['hue_saturation']=hue; return out

def smooth(a,b,x):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)

def transform(rgb,p,mask=None):
    # Chunking bounds memory; tonal transform in display-referred RGB; exposure in linear light.
    src=np.asarray(rgb); result=np.empty_like(src)
    for start in range(0,src.shape[0],256):
        x=src[start:start+256].astype(np.float32)/255; y=x@np.array([.2126,.7152,.0722],np.float32); c=x.max(-1)-x.min(-1)
        lin=np.where(x<=.04045,x/12.92,((x+.055)/1.055)**2.4)*2**p['exposure']; z=np.where(lin<=.0031308,lin*12.92,1.055*np.power(lin,1/2.4)-.055)
        z=(z-.5)*p['contrast']+.5; z+=p['black_point']*(1-np.clip(z,0,1)); z-=p['highlight_rolloff']*np.maximum(z-.7,0)**2/.3
        z+=np.array([p['temperature']+p['tint']/2,-p['tint'], -p['temperature']+p['tint']/2],np.float32)*(4*y*(1-y))[...,None]
        lum=z@np.array([.2126,.7152,.0722],np.float32); mx=x.max(-1); d=np.maximum(c,1e-6); h=np.where(mx==x[...,0],((x[...,1]-x[...,2])/d)%6,np.where(mx==x[...,1],(x[...,2]-x[...,0])/d+2,(x[...,0]-x[...,1])/d+4))*60
        sat=np.full(y.shape,p['saturation'],np.float32)
        for k,v in p['hue_saturation'].items(): sat*=1+(v-1)*(1-smooth(0,45,np.abs((h-HUES[k]+180)%360-180)))
        z=lum[...,None]+(z-lum[...,None])*sat[...,None]
        neutral=(1-smooth(.015,.09,c))*np.maximum(1-smooth(.02,.17,y),smooth(.78,.96,y)); skin=(1-smooth(12,38,np.abs((h-30+180)%360-180)))*smooth(.08,.2,c)*smooth(.12,.35,y)
        weight=p['strength']*(1-p['protect_neutrals']*neutral)*(1-p['protect_skin']*skin)
        if mask is not None: weight*=1-mask[start:start+256]
        result[start:start+256]=np.round(np.clip(x+(z-x)*weight[...,None],0,1)*255).astype('uint8')
    return Image.fromarray(result)

def audit(args):
    root=Path(args.input); out=Path(args.output_dir); require(not out.resolve().is_relative_to(root.resolve()),'Audit output must be outside source')
    rows=[]; thumbs=[]
    for p in files(root):
        rgb,a,meta=load(p,args.assume_srgb); rows.append(dict(file=p.name,sha256=sha(p),**meta,**metrics(rgb,a))); rgb.thumbnail((200,270)); thumbs.append((p.name,rgb))
    write_json(out/'audit.json',dict(order_basis='natural filename order; confirm authoritative order',images=rows)); contact(thumbs,args.contact_sheet or out/'contact-sheet.jpg')

def apply(args):
    root=Path(args.input); out=Path(args.output); require(not out.resolve().is_relative_to(root.resolve()),'Output must be outside source'); require(not out.exists() or (out.is_dir() and not any(out.iterdir())),'Output must be new or empty')
    plan_path=Path(args.plan); plan=json.loads(plan_path.read_text()); require(plan.get('schema_version')==1,'Expected schema_version 1'); actual={p.name:p for p in files(root)}; order=plan.get('order'); require(isinstance(order,list) and len(order)==len(set(order)) and set(order)==set(actual),'Plan order must cover input exactly once')
    pages=plan.get('pages',{}); families=plan.get('scene_families',{}); require(set(pages)==set(actual),'Each page needs an explicit decision'); require(plan.get('series_anchor') and plan.get('identity_anchors'),'Record series and identity anchors'); require(len({output_name(p).casefold() for p in actual.values()})==len(actual),'Output filename collision')
    jobs=[]
    for name in order:
        page=pages[name]; family=page.get('scene_family'); require(family in families and families[family].get('anchor') and page.get('reason'),'Each page needs scene family, anchor and reason'); require('grade' in page,'Explicit per-page grade required ({} allowed)'); require(not set(page)-{'scene_family','reason','grade','protect_mask'},f'Unknown page keys: {name}')
        p=merge(plan.get('defaults',{}),families[family].get('grade',{}),page['grade']); jobs.append((name,page,p))
    out.mkdir(parents=True,exist_ok=True); records=[]; before=[]; after=[]
    for name,page,p in jobs:
        src=actual[name]; rgb,a,meta=load(src,args.assume_srgb); mask=None
        if page.get('protect_mask'):
            with Image.open(plan_path.parent/page['protect_mask']) as m:
                require(m.mode=='L' and m.size==rgb.size,'Protection mask must be native-size grayscale'); mask=np.asarray(m,dtype=np.float32)/255
        graded=transform(rgb,p,mask); b=rgb.copy(); b.thumbnail((200,270)); before.append((name,b)); g=graded.copy(); g.thumbnail((200,270)); after.append((name,g))
        if a is not None: graded.putalpha(a)
        if args.preview_max: graded.thumbnail((args.preview_max,args.preview_max),Image.Resampling.LANCZOS)
        dest=out/output_name(src); tmp=dest.with_suffix('.tmp'); graded.save(tmp,format='PNG',icc_profile=ICC); tmp.replace(dest)
        records.append(dict(source=name,output=dest.name,source_sha256=sha(src),output_sha256=sha(dest),grade=p,scene_family=page['scene_family'],reason=page['reason'],source_profile=meta['profile']))
    write_json(out/'grade-manifest.json',dict(schema_version=1,preview=bool(args.preview_max),plan_sha256=sha(plan_path),order=records)); contact(before,out/'before.jpg'); contact(after,out/'after.jpg')

def validate(args):
    out=Path(args.output); src=Path(args.source_dir); manifest=json.loads((out/'grade-manifest.json').read_text()); problems=[]; rows=[]
    if manifest['preview']: problems.append('Preview is not an archival master')
    records=manifest['order']; expected={p.name:p for p in files(src)}; names=[r['source'] for r in records]; outputs=[r['output'] for r in records]
    if len(names)!=len(set(names)) or set(names)!=set(expected) or len(outputs)!=len(set(outputs)): problems.append('Inventory mismatch')
    actual={p.name for p in out.glob('*.png')};
    if actual!=set(outputs): problems.append('Output inventory mismatch')
    for r in records:
        try:
            require(r['source'] in expected and r['output']==output_name(expected[r['source']]),'Invalid mapping'); s=expected[r['source']]; d=out/r['output']; require(sha(s)==r['source_sha256'] and sha(d)==r['output_sha256'],'Hash mismatch'); x,a,_=load(s,args.assume_srgb); y,b,meta=load(d); require(x.size==y.size,'Dimensions changed'); require((a is None)==(b is None) and (a is None or a.tobytes()==b.tobytes()),'Alpha changed'); require(meta['profile_sha256']==hashlib.sha256(ICC).hexdigest() or is_embedded_srgb(d),'Not embedded sRGB'); m0=metrics(x,a); m1=metrics(y,b); delta={k:m1[k]-m0[k] for k in ['black_fraction','white_fraction','channel_clip_fraction']}; require(max(delta.values())<=args.max_clip_increase,f'Clipping increase {delta}'); rows.append(dict(file=r['output'],clipping_delta=delta,pass_technical=True))
        except Exception as e: problems.append(f"{r['output']}: {e}")
    write_json(args.report,dict(pass_technical=not problems,problems=problems,images=rows,visual_review='required; not certified')); return 1 if problems else 0

def is_embedded_srgb(p):
    with Image.open(p) as im:
        raw=im.info.get('icc_profile'); return bool(raw and 'srgb' in ImageCms.getProfileDescription(ImageCms.ImageCmsProfile(io.BytesIO(raw))).casefold())

def main():
    ap=argparse.ArgumentParser(description=__doc__); sub=ap.add_subparsers(dest='cmd',required=True)
    a=sub.add_parser('analyze'); a.add_argument('input'); a.add_argument('--output-dir',required=True); a.add_argument('--contact-sheet'); a.set_defaults(func=audit)
    a=sub.add_parser('apply'); a.add_argument('input'); a.add_argument('plan'); a.add_argument('output'); a.add_argument('--preview-max',type=int); a.set_defaults(func=apply)
    a=sub.add_parser('validate'); a.add_argument('output'); a.add_argument('--source-dir',required=True); a.add_argument('--report',required=True); a.add_argument('--max-clip-increase',type=float,default=.02); a.set_defaults(func=validate)
    for a in sub.choices.values(): a.add_argument('--assume-srgb',action='store_true')
    args=ap.parse_args();
    try:
        require(not getattr(args,'preview_max',None) or args.preview_max>0,'Preview size must be positive'); return args.func(args) or 0
    except Exception as e: print(f'ERROR: {e}',file=sys.stderr); return 1
if __name__=='__main__': sys.exit(main())
