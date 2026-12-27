const http=require('http'),fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'index.html'));
http.createServer((req,res)=>{
  if(req.url==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('ok')}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);
}).listen(process.env.PORT||3000,()=>console.log('listening',process.env.PORT||3000));
