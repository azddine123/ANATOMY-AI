import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import fs from 'node:fs';
test('Generated service worker caches downloaded geometry and returns it after network loss',async()=>{
const listeners={},stores=new Map();let offline=false,claimed=false;const store=()=>({data:new Map(),async addAll(urls){for(const u of urls)this.data.set(u,new Response('shell'))},async match(req){return this.data.get(typeof req==='string'?req:new URL(req.url).pathname)?.clone()},async put(req,res){this.data.set(typeof req==='string'?req:new URL(req.url).pathname,res.clone())}});
const caches={async open(k){if(!stores.has(k))stores.set(k,store());return stores.get(k)}};
vm.runInNewContext(fs.readFileSync('dist/sw.js','utf8'),{URL,Response,Request,caches,fetch:async()=>{if(offline)throw new Error('offline');return new Response('real-mesh-bytes');},self:{location:{origin:'https://atlas.test'},addEventListener:(k,fn)=>listeners[k]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{claimed=true}}}});
let done;listeners.install({waitUntil:p=>done=p});await done;listeners.activate({waitUntil:p=>done=p});await done;assert.equal(claimed,true);
let result;const req=new Request('https://atlas.test/packs/urinary-00.glb');listeners.fetch({request:req,respondWith:p=>result=p});assert.equal(await(await result).text(),'real-mesh-bytes');offline=true;listeners.fetch({request:req,respondWith:p=>result=p});assert.equal(await(await result).text(),'real-mesh-bytes');
});
