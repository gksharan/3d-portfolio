import bpy
from mathutils import Vector
bpy.ops.import_scene.gltf(filepath=r'E:\ko\web\public\models\me.glb')
for name in ('eye_L','eye_R'):
 o=bpy.data.objects[name]; print('\n',name,'parent',o.parent.name if o.parent else None,'loc',tuple(round(x,4) for x in o.location),'scale',tuple(round(x,4) for x in o.scale),'rot',tuple(round(x,4) for x in o.rotation_euler))
 print('local bounds',tuple(round(x,4) for x in o.dimensions))
 for axis in [(1,0,0),(0,1,0),(0,0,1)]:
  direction=o.matrix_world.to_3x3() @ Vector(axis);print('world axis',axis,tuple(round(x,4) for x in direction.normalized()))
 print('world bounds',tuple(round(x,4) for x in [o.dimensions.x,o.dimensions.y,o.dimensions.z]))
PY
