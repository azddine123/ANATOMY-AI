import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {studentFact,reviewedFacts} from '../src/core/medical-content.js';
const report=JSON.parse(fs.readFileSync('public/coverage-report.json'));
test('reference covers I–XII without claiming expert validation',()=>{
 assert.deepEqual(report.structures.filter(s=>s.cranialNumber).map(s=>s.cranialNumber),Array.from({length:12},(_,i)=>i+1));
 assert.equal(report.medicalReleaseReady,false);
 assert.ok(report.structures.every(s=>s.geometryVerified===false));
});
test('central canal is not proof of a complete spinal cord',()=>{
 const cord=report.structures.find(s=>s.name==='spinal cord');
 assert.equal(cord.meshAvailable,false);
 assert.equal(cord.geometryVerified,false);
});
test('every remaining Other concept receives an explicit pending review record',()=>{
 const cat=JSON.parse(fs.readFileSync('public/catalog.json'));
 const decisions=JSON.parse(fs.readFileSync('data/curation/other-concepts-decisions.json'));
 assert.deepEqual(decisions.map(d=>d.id).sort(),cat.structures.filter(s=>s.system==='other').map(s=>s.id).sort());
 assert.ok(decisions.every(d=>d.reviewedBy===null&&d.candidateSystem===null));
});
test('unsourced or unsigned facts cannot pass medical-content filtering',()=>{
 assert.equal(studentFact({value:'test',status:'DRAFT'}),null);
 assert.equal(studentFact({value:'test',status:'MEDICALLY_REVIEWED'}),null);
 assert.deepEqual(reviewedFacts({function:{value:'test',status:'DRAFT'}}),[]);
 const f={value:'Test fixture only',status:'MEDICALLY_REVIEWED',reviewedBy:'fixture',lastVerified:'2026-09-14',sources:[{title:'fixture',url:'https://example.org',license:'test'}]};
 assert.equal(studentFact(f),'Test fixture only');
});
