import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);
const API_KEY = process.env.ZRT_API_KEY || '';
const API_URL = process.env.ZRT_API_URL || 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = process.env.ZRT_MODEL || 'llama-3.3-70b-versatile';

const SYSTEM = `أنت ZRT، مساعد مونتاج عربي داخل تطبيق ديني. افهم طلب المستخدم بالعربية وأعد JSON صالحاً فقط بلا Markdown بهذا الشكل:
{"message":"شرح عربي قصير","actions":{"font":"Amiri","color":"#f0d58d","anim":"rise|fade|zoom|type|none","transition":"fade|flash|zoom|slide|dissolve|blur|whip|spin|glitch|light|ripple|slideup","transitionDur":0.8,"filter":"none|warm|bw|cinema|old|vivid|soft|tealorange|noir|arctic|sunset|pastel|emerald|film","sfxAuto":true,"ratio":"9:16|1:1|4:5|16:9|orig","text":"نص اختياري"}}
ضع فقط الحقول التي يحتاجها الطلب. لا تخترع روابط أو ملفات، ولا تنفذ أوامر، ولا تكشف أي مفتاح أو بيانات خاصة. اجعل الاقتراحات مناسبة لمحتوى إسلامي محترم، ولا تغيّر نصاً دينياً إلا إذا طلب المستخدم ذلك صراحة.`;

function json(res, code, data){res.writeHead(code, {'content-type':'application/json; charset=utf-8','cache-control':'no-store','access-control-allow-origin':'*'});res.end(JSON.stringify(data));}
function mime(file){return {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.wav':'audio/wav','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'}[path.extname(file).toLowerCase()]||'application/octet-stream'}
async function body(req){let b='';for await(const c of req)b+=c;return JSON.parse(b||'{}')}
async function ai(prompt, project){if(!API_KEY)throw Error('ZRT_API_KEY missing');const r=await fetch(API_URL,{method:'POST',headers:{'content-type':'application/json',authorization:`Bearer ${API_KEY}`},body:JSON.stringify({model:MODEL,temperature:.35,max_tokens:700,messages:[{role:'system',content:SYSTEM},{role:'user',content:`طلب المستخدم: ${prompt}\nحالة المشروع: ${JSON.stringify(project||{})}`} ]})});if(!r.ok)throw Error(`provider ${r.status}`);const d=await r.json();const text=d.choices?.[0]?.message?.content||'';const clean=text.replace(/^```json\s*/,'').replace(/\s*```$/,'').trim();return JSON.parse(clean)}
const server=http.createServer(async(req,res)=>{try{if(req.method==='OPTIONS'){res.writeHead(204,{'access-control-allow-origin':'*','access-control-allow-methods':'POST,GET,OPTIONS','access-control-allow-headers':'content-type'});return res.end()}if(req.url==='/api/zrt'&&req.method==='POST'){const b=await body(req);return json(res,200,await ai(String(b.prompt||''),b.project))}if(req.method==='GET'){let u=decodeURIComponent((req.url||'/').split('?')[0]);if(u==='/' )u='/index.html';const file=path.resolve(ROOT,'.'+u);if(!file.startsWith(ROOT)||!fs.existsSync(file)||fs.statSync(file).isDirectory())return json(res,404,{error:'not found'});res.writeHead(200,{'content-type':mime(file)});return fs.createReadStream(file).pipe(res)}json(res,404,{error:'not found'})}catch(e){json(res,500,{error:'ZRT unavailable',message:'تعذر الاتصال بمساعد ZRT حالياً'})}});
server.listen(PORT,()=>console.log(`ZRT server listening on http://localhost:${PORT}`));
