import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {createHash} from 'node:crypto';
import {SceneStore,visibleMeshIds} from '../src/core/state.js';
import {nervousCoverage,medicalReleaseStatus} from '../src/core/coverage.js';
const cat=JSON.parse(fs.readFileSync('public/catalog.json'));const corrections=JSON.parse(fs.readFileSync('docs/nervous-corrections.json'));
test('Corrected CNS structures are visible under nervous system and packaged for nervous downloads',()=>{
 const store=new SceneStore(cat);store.state.systems=['nervous'];const visible=visibleMeshIds(cat,store.state);
 assert.equal(corrections.length,26);
 for(const row of corrections){const m=cat.meshes[row.mesh];assert.equal(m.system,'nervous');assert.ok(visible.has(row.mesh));assert.equal(cat.packs.find(p=>p.id===m.packId).system,'nervous');assert.equal(cat.structures.find(s=>s.id===row.structure).system,'nervous');}
 assert.equal(visible.size,146);
});
test('Repacked geometry and software packs have valid hashes and no duplicate mesh membership',()=>{
 const seen=new Set();for(const p of cat.packs){for(const [url,hash] of [[p.url,p.sha256],[p.softwareUrl,p.softwareSha256]])assert.equal(createHash('sha256').update(fs.readFileSync('public'+url)).digest('hex'),hash);
 const software=JSON.parse(fs.readFileSync('public'+p.softwareUrl));assert.deepEqual(software.map(m=>m.id).sort(),[...p.meshIds].sort());
 for(const id of p.meshIds){assert.ok(!seen.has(id));seen.add(id);assert.equal(cat.meshes[id].packId,p.id);assert.equal(cat.meshes[id].system,p.system);}}
 assert.equal(seen.size,2235);
});
test('Missing spinal cord is never satisfied by the central canal and medical release remains blocked',()=>{
 assert.ok(cat.structures.find(s=>s.id==='FMA78497'));assert.ok(!cat.structures.find(s=>s.id==='FMA7647'));
 for(const name of ['median nerve','ulnar nerve','sciatic nerve','brachial plexus'])assert.ok(!cat.structures.some(s=>s.canonicalName===name));
 assert.equal(nervousCoverage.find(x=>x.key==='cord').state,'missing');assert.equal(medicalReleaseStatus.ready,false);assert.equal(medicalReleaseStatus.anatomicalReviewer,null);
});
