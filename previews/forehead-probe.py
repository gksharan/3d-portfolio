import bpy
from mathutils import Vector
bpy.ops.import_scene.gltf(filepath=r'E:\ko\web\public\models\me.glb')
face=bpy.data.objects['face']; dg=bpy.context.evaluated_depsgraph_get()
for x,y in [(0.18,0.46),(0.18,0.48),(0.18,0.5),(0.12,0.47)]:
 orig=Vector((x,-10,y)); ok,loc,norm,idx=face.ray_cast(orig,Vector((0,1,0)),distance=20,depsgraph=dg)
 print('target gltf',x,y,'hit',ok,'local bl',tuple(round(v,4) for v in loc),'normal',tuple(round(v,4) for v in norm),'gltf xyz',tuple(round(v,4) for v in (loc.x,loc.z,-loc.y)))
