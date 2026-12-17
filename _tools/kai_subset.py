import struct,sys,zlib,os
STRIP=os.environ.get('STRIP')=='1'
def tables(d):
    n=struct.unpack('>H',d[4:6])[0];T={}
    for i in range(n):
        tag,cs,off,ln=struct.unpack('>4sIII',d[12+16*i:28+16*i]);T[tag.decode('latin1')]=d[off:off+ln]
    return T
def cmap_map(c):
    n=struct.unpack('>H',c[2:4])[0];best=None;m={}
    for i in range(n):
        pid,eid,off=struct.unpack('>HHI',c[4+8*i:12+8*i]);fmt=struct.unpack('>H',c[off:off+2])[0]
        if fmt==12: best=('12',off)
        elif fmt==4 and best is None: best=('4',off)
    kind,off=best
    if kind=='12':
        ng=struct.unpack('>I',c[off+12:off+16])[0]
        for i in range(ng):
            s,e,g=struct.unpack('>III',c[off+16+12*i:off+28+12*i])
            for u in range(s,e+1): m[u]=g+u-s
    else:
        segx2=struct.unpack('>H',c[off+6:off+8])[0];seg=segx2//2;b=off+14
        ends=struct.unpack('>%dH'%seg,c[b:b+segx2]);b+=segx2+2
        starts=struct.unpack('>%dH'%seg,c[b:b+segx2]);b+=segx2
        deltas=struct.unpack('>%dh'%seg,c[b:b+segx2]);ro_b=b+segx2
        ros=struct.unpack('>%dH'%seg,c[ro_b:ro_b+segx2])
        for i in range(seg):
            for u in range(starts[i],ends[i]+1):
                if u==0xFFFF: continue
                if ros[i]==0: g=(u+deltas[i])&0xFFFF
                else:
                    a=ro_b+2*i+ros[i]+2*(u-starts[i]);g=struct.unpack('>H',c[a:a+2])[0]
                    if g: g=(g+deltas[i])&0xFFFF
                if g: m[u]=g
    return m
def build_cmap(pairs):
    pairs=sorted(pairs)

    groups=[]
    for u,g in pairs:
        if groups and u==groups[-1][1]+1 and g==groups[-1][2]+(u-groups[-1][0]): groups[-1][1]=u
        else: groups.append([u,u,g])
    f12=struct.pack('>HHIII',12,0,16+12*len(groups),0,len(groups))+b''.join(struct.pack('>III',s,e,g) for s,e,g in groups)

    bmp=[(u,g) for u,g in pairs if u<0xFFFF];segs=[]
    for u,g in bmp:
        if segs and u==segs[-1][1]+1 and g-u==segs[-1][2]: segs[-1][1]=u
        else: segs.append([u,u,g-u])
    segs.append([0xFFFF,0xFFFF,1]);n=len(segs)
    import math;es=1<<int(math.log2(n));sr=2*es
    f4=struct.pack('>HHHHH',2*n,sr,int(math.log2(es)),2*n-sr,0)
    f4=struct.pack('>%dH'%n,*[s[1] for s in segs]);f4b=struct.pack('>H',0)+struct.pack('>%dH'%n,*[s[0] for s in segs])+struct.pack('>%dh'%n,*[((s[2]+0x8000)&0xFFFF)-0x8000 for s in segs])+struct.pack('>%dH'%n,*([0]*n))
    body=struct.pack('>HHHH',2*n,sr,int(math.log2(es)),2*n-sr)+f4+f4b
    f4=struct.pack('>HHH',4,6+len(body),0)+body
    hdr=struct.pack('>HH',0,2)+struct.pack('>HHI',3,1,4+16)+struct.pack('>HHI',3,10,4+16+len(f4))
    return hdr+f4+f12
def subset(src,chars):
    d=open(src,'rb').read();T=tables(d)
    head=T['head'];loc_long=struct.unpack('>h',head[50:52])[0]==1
    ng=struct.unpack('>H',T['maxp'][4:6])[0];loca=T['loca']
    offs=struct.unpack('>%dI'%(ng+1),loca) if loc_long else [x*2 for x in struct.unpack('>%dH'%(ng+1),loca)]
    glyf=T['glyf'];cm=cmap_map(T['cmap'])
    want=[0];seen={0}
    for u in sorted(chars):
        g=cm.get(u)
        if g and g not in seen: seen.add(g);want.append(g)

    i=0
    while i<len(want):
        g=want[i];data=glyf[offs[g]:offs[g+1]]
        if len(data)>=10 and struct.unpack('>h',data[:2])[0]<0:
            p=10
            while True:
                fl,cg=struct.unpack('>HH',data[p:p+4]);
                if cg not in seen: seen.add(cg);want.append(cg)
                p+=4+(4 if fl&1 else 2)+(2 if fl&8 else 4 if fl&0x40 else 8 if fl&0x80 else 0)
                if not fl&0x20: break
        i+=1
    remap={g:n for n,g in enumerate(want)}
    newglyf=b'';newoffs=[0]
    for g in want:
        data=bytearray(glyf[offs[g]:offs[g+1]])
        if len(data)>=10 and struct.unpack('>h',data[:2])[0]<0:
            p=10
            while True:
                fl,cg=struct.unpack('>HH',data[p:p+4]);struct.pack_into('>H',data,p+2,remap[cg])
                p+=4+(4 if fl&1 else 2)+(2 if fl&8 else 4 if fl&0x40 else 8 if fl&0x80 else 0)
                if not fl&0x20: break
        if STRIP and len(data)>=10 and struct.unpack('>h',data[:2])[0]>=0:
            nc=struct.unpack('>h',data[:2])[0];p=10+2*nc;il=struct.unpack('>H',data[p:p+2])[0]
            data=data[:p]+b'\0\0'+data[p+2+il:]
        data=bytes(data)+b'\0'*((-len(data))%4);newglyf+=data;newoffs.append(len(newglyf))
    N=len(want)
    newloca=struct.pack('>%dI'%(N+1),*newoffs)
    head=bytearray(head);struct.pack_into('>h',head,50,1);struct.pack_into('>I',head,8,0)
    def metrics(tab,nlong,ng):
        L=[struct.unpack('>Hh',tab[4*i:4*i+4]) for i in range(nlong)]
        lsb=struct.unpack('>%dh'%(ng-nlong),tab[4*nlong:4*nlong+2*(ng-nlong)])
        full=[(L[min(i,nlong-1)][0],L[i][1] if i<nlong else lsb[i-nlong]) for i in range(ng)]
        return b''.join(struct.pack('>Hh',*full[g]) for g in want)
    hh=bytearray(T['hhea']);nh=struct.unpack('>H',hh[34:36])[0];struct.pack_into('>H',hh,34,N)
    out={'head':bytes(head),'hhea':bytes(hh),'hmtx':metrics(T['hmtx'],nh,ng),'loca':newloca,'glyf':newglyf}
    if 'vhea' in T and 'vmtx' in T:
        vh=bytearray(T['vhea']);nv=struct.unpack('>H',vh[34:36])[0];struct.pack_into('>H',vh,34,N)
        out['vhea']=bytes(vh);out['vmtx']=metrics(T['vmtx'],nv,ng)
    mx=bytearray(T['maxp']);struct.pack_into('>H',mx,4,N);out['maxp']=bytes(mx)
    out['post']=struct.pack('>I',0x00030000)+T['post'][4:32]
    pairs=[(u,remap[cm[u]]) for u in chars if u in cm and cm[u] in remap]
    out['cmap']=build_cmap(pairs)
    for k in (('OS/2','name') if STRIP else ('OS/2','name','cvt ','fpgm','prep','gasp')):
        if k in T: out[k]=T[k]
    return out,len(pairs),N
def cks(b):
    b=b+b'\0'*((-len(b))%4);return sum(struct.unpack('>%dI'%(len(b)//4),b))&0xFFFFFFFF
def to_sfnt(out):
    tags=sorted(out);n=len(tags);import math
    es=1<<int(math.log2(n));hdr=struct.pack('>IHHHH',0x00010000,n,es*16,int(math.log2(es)),n*16-es*16)
    off=12+16*n;dirs=b'';body=b''
    for t in tags:
        b=out[t];dirs+=struct.pack('>4sIII',t.encode('latin1'),cks(b),off+len(body),len(b));body+=b+b'\0'*((-len(b))%4)
    f=bytearray(hdr+dirs+body)
    adj=(0xB1B0AFBA-cks(bytes(f)))&0xFFFFFFFF
    ho=12+16*tags.index('head');hoff=struct.unpack('>I',f[ho+8:ho+12])[0];struct.pack_into('>I',f,hoff+8,adj)
    return bytes(f)
def to_woff(out):
    tags=sorted(out);n=len(tags);sfnt_size=12+16*n+sum(len(out[t])+((-len(out[t]))%4) for t in tags)
    off=44+20*n;dirs=b'';body=b''

    s=to_sfnt(out);T=tables(s)
    for t in tags:
        orig=T[t];comp=zlib.compress(orig,9)
        if len(comp)>=len(orig): comp=orig
        dirs+=struct.pack('>4sIIII',t.encode('latin1'),off+len(body),len(comp),len(orig),cks(orig))
        body+=comp+b'\0'*((-len(comp))%4)
    total=44+len(dirs)+len(body)
    hdr=struct.pack('>4sIIHHIHHIIIII',b'wOFF',0x00010000,total,n,0,sfnt_size,1,0,0,0,0,0,0)
    return hdr+dirs+body,s
if __name__=='__main__':
    src,charfile,outp=sys.argv[1:4]
    chars={ord(c) for c in open(charfile,encoding='utf-8').read() if c not in '\n\r'}
    out,np_,N=subset(src,chars)
    w,s=to_woff(out);open(outp,'wb').write(w)
    if len(sys.argv)>4: open(sys.argv[4],'wb').write(s)
    print('chars',np_,'glyphs',N,'woff',len(w),'sfnt',len(s))
