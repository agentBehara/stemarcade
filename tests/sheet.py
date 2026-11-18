import sys
from PIL import Image
ids=sys.argv[2:]; out=sys.argv[1]
ims=[Image.open(f'n_{g}.png').crop((0,180,1100,900)).resize((550,360)) for g in ids]
rows=(len(ims)+1)//2; Wd=Image.new('RGB',(1100,360*rows),'white')
for i,im in enumerate(ims): Wd.paste(im,((i%2)*550,(i//2)*360))
Wd.save(out)
