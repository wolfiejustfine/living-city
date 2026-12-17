import {Box3} from 'three';
// Limits in metres in the 4 km tile frame. All current far vertices are
// inside this volume, including skirt edges. See visibility.test.mjs.
export const extent=2100, bottom=-100, top=420;
const volume=new Box3();
export function farVisible(frustum,x,z){
 volume.min.set(x-extent,bottom,z-extent);
 volume.max.set(x+extent,top,z+extent);
 return frustum.intersectsBox(volume);
}
