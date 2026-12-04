const http=require('http');
const server=http.createServer((req,res)=>{
res.writeHead(200,{'Content-Type':'text/html'});
res.end(`
<html><head><meta charset="UTF-8"><title>Salma Ajelyan</title><style>
body{margin:0;font-family:Arial;background:#0f1e33;color:white;min-height:100vh;display:flex;justify-content:center;align-items:center;padding:20px;text-align:center}
.live{background:#22c55e;color:#000;padding:10px 22px;border-radius:25px;font-weight:bold;display:inline-block}
h1{font-size:34px;margin:20px 0 5px}
h2{font-size:28px;margin:5px 0}
p{color:#cbd5e1;font-size:16px;line-height:1.6}
.badge{background:#1e2f4a;color:#e2e8f0;padding:10px 16px;border-radius:10px;display:inline-block;margin:5px}
.small{color:#7a8ba0;font-size:14px;margin-top:20px}
a{color:#7dd3fc;text-decoration:none;font-weight:bold}
.box{margin-top:20px;color:#cbd5e1}
</style></head><body><div>
<span class="live">LIVE - PRODUCTION</span>
<h1>Salma Ajelyan</h1>
<p style="color:#7dd3fc;font-weight:bold">ENSATE - Telecommunications et Reseaux</p>
<h2>Cloud & DevOps Engineer</h2>
<p>Building scalable, secure and automated cloud infrastructure.<br>Deployed with Docker, Nginx and AWS EC2.</p>
<div><span class="badge">Docker</span><span class="badge">Nginx</span><span class="badge">AWS EC2</span><span class="badge">Linux</span><span class="badge">CI/CD</span></div>
<div class="box"><b>Projects</b><br>Deep Learning - Investment Blockchain<br>Traitement de Signal<br><br><a href="https://github.com/salmaajelyan-source">github.com/salmaajelyan-source</a> | salmaajelyan@gmail.com</div>
<p class="small">Server IP: 13.60.38.55 | Status: Running</p>
</div></body></html>
`);
});
server.listen(3000,()=>console.log('Running'));
