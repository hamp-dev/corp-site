import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const port = Number(process.env.PORT || 4173);
const types = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8' };
try { await stat(path.join(root,'index.html')); } catch { console.error('Run npm run build before npm start.'); process.exit(1); }
http.createServer(async (request,response) => {
  if (!['GET','HEAD'].includes(request.method)) { response.writeHead(405,{'Allow':'GET, HEAD'}); response.end(); return; }
  try {
    const pathname = decodeURIComponent(new URL(request.url,'http://localhost').pathname);
    let file = path.resolve(root, '.'+pathname);
    if ((file !== root && !file.startsWith(root + path.sep)) || pathname.includes('\\')) throw new Error('Invalid path');
    const info=await stat(file);
    if(info.isDirectory()) {
      if(!pathname.endsWith('/')) { response.writeHead(308,{'Location':pathname+'/'}); response.end(); return; }
      file=path.join(file,'index.html');
    }
    const body=await readFile(file);
    response.writeHead(200, {'Content-Type':types[path.extname(file)] || 'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow'});
    response.end(request.method==='HEAD' ? undefined : body);
  } catch { response.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}); response.end('ページが見つかりません。'); }
}).listen(port,'127.0.0.1',()=>console.log(`Filix preview: http://127.0.0.1:${port}`));
