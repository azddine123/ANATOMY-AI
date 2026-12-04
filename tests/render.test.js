import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {anatomyMaterial} from '../src/render/material.js';

test('All real anatomy meshes receive finite usable normals before lit rendering',async()=>{
 let count=0,repaired=0;
 for(const file of fs.readdirSync('public/packs').filter(x=>x.endsWith('.glb'))){
  const bytes=fs.readFileSync('public/packs/'+file);
  const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
  gltf.scene.traverse(m=>{
   if(!m.isMesh)return;
   const before=m.geometry.getAttribute('normal');
   m.material.dispose();const material=anatomyMaterial(m.geometry,'#ac514e');
   const normals=m.geometry.getAttribute('normal');
   assert.equal(normals.count,m.geometry.getAttribute('position').count,m.name);
   let usable=0;
   for(let i=0;i<normals.count;i++){
    const length=Math.hypot(normals.getX(i),normals.getY(i),normals.getZ(i));
    assert.ok(Number.isFinite(length),`${m.name}: invalid normal`);
    if(length>.99&&length<1.01)usable++;
   }
   assert.ok(material.flatShading||usable===normals.count,`${m.name}: insufficient valid normals`);
   if(before)assert.equal(normals,before);
   else repaired++;
   assert.ok(material.color.r>0);count++;material.dispose();m.geometry.dispose();
  });
 }
 assert.equal(count,2235);assert.ok(repaired>0);
});
