// Local review server. Serves only the published flat file set.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),http=require('node:http')
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.svg':'image/svg+xml','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2'}
const files=new Map()
for(const entry of fs.readdirSync(path.join(__dirname,'dist'),{withFileTypes:true})){
 const ext=path.extname(entry.name)
 if(!entry.isFile()||!mime[ext])continue
 const body=fs.readFileSync(path.join(__dirname,'dist',entry.name))
 files.set('/'+entry.name,{type:mime[ext],body,br:['.html','.css','.svg','.js'].includes(ext)?zlib.brotliCompressSync(body,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:5}}):null})
}
function server(){return http.createServer((req,res)=>{
 const pathname=req.url.split('?')[0]
 const file=files.get(pathname==='/'?'/index.html':pathname)
 if(!file){res.writeHead(404);return res.end()}
 const useBr=file.br&&/\bbr\b/.test(req.headers['accept-encoding']||'')
 res.setHeader('Content-Type',file.type);res.setHeader('Vary','Accept-Encoding')
 if(useBr)res.setHeader('Content-Encoding','br')
 res.end(useBr?file.br:file.body)
})}
if(require.main===module){const port=Number(process.env.PORT||4173);server().listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))}
module.exports=server
