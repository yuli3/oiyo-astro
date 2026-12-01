# Bake a N×N height grid (decimeters, uint16 LE) from AWS Terrain Tiles (terrarium) for a lat/lon box.
# 2026-12-01 labs/ski 지형. 실행 예:
# python3 scripts/ski/bake-terrain.py '[{"name":"montblanc","lat":45.875,"lon":6.885,"size":12000,"n":320,"out":"public/labs/ski/montblanc.bin"},{"name":"balwang","lat":37.627,"lon":128.675,"size":6000,"n":256,"out":"public/labs/ski/balwang.bin"}]'
# n이나 상자를 바꾸면 src/components/ski/terrain.ts의 SKI_MAPS(n·size·starts)를 함께 고친다.
import math, io, sys, json, urllib.request, numpy as np
from PIL import Image
Z=13
def tile(x,y):
    u=f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png"
    a=np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(u).read())).convert('RGB')).astype(np.float64)
    return a[...,0]*256+a[...,1]+a[...,2]/256-32768
def px(lat,lon):
    n=2**Z; x=(lon+180)/360*n; y=(1-math.log(math.tan(math.radians(lat))+1/math.cos(math.radians(lat)))/math.pi)/2*n
    return x*256,y*256
def bake(name,lat,lon,size_m,N,out):
    dlat=size_m/2/111320; dlon=size_m/2/(111320*math.cos(math.radians(lat)))
    x0,y0=px(lat+dlat,lon-dlon); x1,y1=px(lat-dlat,lon+dlon)
    tx0,ty0,tx1,ty1=int(x0//256),int(y0//256),int(x1//256),int(y1//256)
    big=np.zeros(((ty1-ty0+1)*256,(tx1-tx0+1)*256))
    for ty in range(ty0,ty1+1):
        for tx in range(tx0,tx1+1):
            big[(ty-ty0)*256:(ty-ty0+1)*256,(tx-tx0)*256:(tx-tx0+1)*256]=tile(tx,ty)
    xs=np.linspace(x0-tx0*256,x1-tx0*256,N); ys=np.linspace(y0-ty0*256,y1-ty0*256,N)
    g=np.zeros((N,N))
    for j,yy in enumerate(ys):
        for i,xx in enumerate(xs):
            xi,yi=int(xx),int(yy); fx,fy=xx-xi,yy-yi
            g[j,i]=(big[yi,xi]*(1-fx)*(1-fy)+big[yi,xi+1]*fx*(1-fy)+big[yi+1,xi]*(1-fx)*fy+big[yi+1,xi+1]*fx*fy)
    g=np.clip(g,0,6553)
    (np.round(g*10).astype('<u2')).tofile(out)
    print(name,'min',g.min().round(),'max',g.max().round(),'size',size_m)
cfg=json.loads(sys.argv[1])
for c in cfg: bake(c['name'],c['lat'],c['lon'],c['size'],c['n'],c['out'])
