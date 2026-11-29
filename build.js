const fs=require('fs'),path=require('path'),https=require('https');
function cp(s,d){fs.mkdirSync(d,{recursive:true});for(const f of fs.readdirSync(s)){const a=path.join(s,f),b=path.join(d,f);fs.statSync(a).isDirectory()?cp(a,b):fs.copyFileSync(a,b);}}
fs.mkdirSync('public',{recursive:true});
fs.copyFileSync('index.html','public/index.html');cp('img','public/img');
function get(u,dest,n){return new Promise((res,rej)=>{https.get(u,r=>{if(r.statusCode>=300&&r.statusCode<400&&r.headers.location&&n<5){return res(get(new URL(r.headers.location,u).href,dest,n+1));}if(r.statusCode!==200)return rej(new Error('HTTP '+r.statusCode+' '+u));const w=fs.createWriteStream(dest);r.pipe(w);w.on('finish',()=>w.close(res));}).on('error',rej);});}
get('https://gili-site-vercel.vercel.app/images/gili-window.jpg','public/img/gili-site.jpg',0).then(()=>{const s=fs.statSync('public/img/gili-site.jpg').size;if(s<20000)throw new Error('image too small '+s);console.log('ok',s);}).catch(e=>{console.error(e);process.exit(1);});
