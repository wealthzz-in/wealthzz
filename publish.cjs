// Current routes are static server-rendered React with plain JS interactions.
// Keep the HTML and locally served assets, omit the unused Next runtime for offline viewing.
const fs=require('node:fs'),path=require('node:path')
const to='dist'
fs.mkdirSync(to,{recursive:true})
fs.cpSync('public',to,{recursive:true})
for(const file of fs.readdirSync('out').filter(f=>f.endsWith('.html')&&!['404.html','500.html','_not-found.html'].includes(f))){
 const raw=fs.readFileSync(path.join('out',file),'utf8')
 let html=raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<link[^>]+(?:_next|as="script")[^>]*>/g,'').replace('</body>','<script defer src="gsap.min.js"></script><script defer src="ScrollTrigger.min.js"></script><script defer src="lenis.min.js"></script><script defer src="run.js"></script></body>')
 // Preload the display font on HTTP hosts. File previews cannot use CORS preloads.
 const hint=`<script>if(location.protocol!=='file:'){for(const name of ['inter-tight','figtree']){const f=document.createElement('link');f.rel='preload';f.as='font';f.type='font/woff2';f.href=name+'.woff2';f.crossOrigin='anonymous';document.head.append(f)}}</script>`
 html=html.replace('<meta name="viewport"',hint+'<meta name="viewport"')
 if(file==='index.html'){
  const css=fs.readFileSync('public/style.css','utf8')
  html=html.replace(/<link rel="stylesheet" href="style.css"[^>]*>/,'<style>'+css+'</style>')
 }
 if(!html.includes('wealthzz'))throw Error(file)
 fs.writeFileSync(path.join(to,file),html)
}