import json,hashlib
from pathlib import Path
import numpy as np
import trimesh
R=Path(__file__).resolve().parents[1]
def test_real_packs_integrity_geometry_and_catalogue():
 c=json.load(open(R/'public/catalog.json'));seen=set()
 for p in c['packs']:
  path=R/'public'/p['url'].lstrip('/');assert hashlib.sha256(path.read_bytes()).hexdigest()==p['sha256']
  scene=trimesh.load(path)
  assert set(scene.graph.nodes_geometry)==set(p['meshIds'])
  for node in scene.graph.nodes_geometry:
   transform,key=scene.graph[node];mesh=scene.geometry[key];assert len(mesh.faces)>0 and np.isfinite(mesh.vertices).all()
   assert len(mesh.faces)==c['meshes'][node]['triangles'];assert node not in seen;seen.add(node)
  fallback=R/'public'/p['softwareUrl'].lstrip('/');assert hashlib.sha256(fallback.read_bytes()).hexdigest()==p['softwareSha256']
 assert seen==set(c['meshes'])
