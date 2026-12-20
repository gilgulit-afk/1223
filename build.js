const fs=require('fs'),path=require('path'),https=require('https');
function cp(s,d){fs.mkdirSync(d,{recursive:true});for(const f of fs.readdirSync(s)){const a=path.join(s,f),b=path.join(d,f);fs.statSync(a).isDirectory()?cp(a,b):fs.copyFileSync(a,b);}}
fs.mkdirSync('public',{recursive:true});
fs.copyFileSync('index.html','public/index.html');cp('img','public/img');
function get(u,dest,n){return new Promise((res,rej)=>{https.get(u,r=>{if(r.statusCode>=300&&r.statusCode<400&&r.headers.location&&n<5){return res(get(new URL(r.headers.location,u).href,dest,n+1));}if(r.statusCode!==200)return rej(new Error('HTTP '+r.statusCode+' '+u));const w=fs.createWriteStream(dest);r.pipe(w);w.on('finish',()=>w.close(res));}).on('error',rej);});}
const srcs=['https://gili-site-vercel.vercel.app/images/gili-window.jpg','https://wild-woman-retreat.vercel.app/img/gili-site.jpg','https://gili-site-vercel.vercel.app/site/images/gili-window.jpg'];
(async()=>{for(const u of srcs){try{await get(u,'public/img/gili-site.jpg',0);const s=fs.statSync('public/img/gili-site.jpg').size;if(s>20000){console.log('ok',u,s);return;}}catch(e){console.error('miss',u,e.message);}}console.error('WARNING: gili-site.jpg not fetched');})();
