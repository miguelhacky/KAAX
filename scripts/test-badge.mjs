import sharp from 'sharp'
const { data, info } = await sharp('assets-src/kaax-badge.jpg').ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const bg=[data[0],data[1],data[2]]
let minX=info.width,minY=info.height,maxX=0,maxY=0
for(let y=0;y<info.height;y++){for(let x=0;x<info.width;x++){const i=(y*info.width+x)*4;const diff=Math.abs(data[i]-bg[0])+Math.abs(data[i+1]-bg[1])+Math.abs(data[i+2]-bg[2]);if(diff>40){if(x<minX)minX=x;if(y<minY)minY=y;if(x>maxX)maxX=x;if(y>maxY)maxY=y}}}
console.log({info, minX,minY,maxX,maxY, bg})
const content=await sharp('assets-src/kaax-badge.jpg').extract({left:minX,top:minY,width:maxX-minX+1,height:maxY-minY+1}).png().toBuffer()
const meta=await sharp(content).metadata(); console.log('content',meta.width,meta.height)
const side=Math.round(Math.max(meta.width,meta.height)*1.03)
const horizontal=side-meta.width, vertical=side-meta.height
const out=await sharp(content).extend({top:Math.floor(vertical/2),bottom:Math.ceil(vertical/2),left:Math.floor(horizontal/2),right:Math.ceil(horizontal/2),background:{r:bg[0],g:bg[1],b:bg[2],alpha:1}}).resize(900,900).png().toBuffer({resolveWithObject:true})
console.log('out',out.info)
