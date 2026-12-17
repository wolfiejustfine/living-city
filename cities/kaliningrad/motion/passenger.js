import {B,hull} from "../../../web/src/live/models.ts";
// Low sightseeing launch and port service boat. Local bow points along -Z.
export function passengerVessel(port=false){
 const b=new B(), glass='#1d4557',white='#fffcf0',blue=port?'#dc5c24':'#146379',l=port?5.8:10.4,z=port?-2.5:-.72;
 hull(b,16,3.8,.72,blue,.83,.225);
 b.box(0,.72,.75,3.48,.13,13.7,white)
  .box(0,.85,z,3.04,1.34,l,white,{tx:.16,tz:.28})
  .box(0,1.21,z-l/2+.065,2.77,.84,.16,glass,{glow:1})
  .box(0,2.19,z,3.28,.13,l+.32,blue)
  .box(0,2.32,z,3.08,.08,l+.12,white);
 for(const side of [-1,1]){
  const n=port?4:7;
  for(let i=0;i<n;i++)b.box(side*1.46,1.24,z-l/2+(i+.5)*l/n,.15,.8,l/n-.15,glass,{glow:1});
  b.box(side*1.68,1.39,4.98,.065,.06,5.25,white)
   .box(side*1.52,2.33,z-l/2+.55,.14,.12,.17,white,{glow:side<0?4:5});
  for(let i=0;i<6;i++)b.box(side*1.68,.82,2.4+i*1.03,.06,.6,.06,white);
  for(let i=0;i<4;i++)b.box(side*1.86,.42,-3.9+3.45*i,.15,.49,.43,'#233645');
  if(!port)for(let i=0;i<3;i++)b.box(side*.86,.86,5+i,1.18,.49,.52,'#ae653e');
 }
 if(port)b.box(0,.85,3.52,2.6,.68,4.45,'#344e5b').box(0,1.53,3.52,2.45,.12,4.24,blue);
 return b.build();
}
