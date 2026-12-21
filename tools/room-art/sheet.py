import sys;from PIL import Image,ImageDraw
out,cols,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);fs=sys.argv[5:];r=-(-len(fs)//cols);S=Image.new('RGB',(cols*w,r*h),'#4a4058')
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGBA');im.thumbnail((w-6,h-6));S.paste(im,((i%cols)*w+3,(i//cols)*h+3),im);ImageDraw.Draw(S).text(((i%cols)*w+5,(i//cols)*h+4),f.split('/')[-1][:-4],fill='#fff')
S.save(out)
