// Coordinates are local X east, Z south, Y up. A pose is [x,z,range,bearing,pitch,y,screenX,screenY].
const anapa={
 city:'anapa',coast:['Чёрное море','Black Sea'], intro:['Анапа','Anapa'],logo:null, accent:'#98ebe2',
 address:['Анапская бухта','Anapa Bay'],name:['Живая Анапа','Living Anapa'],
 title:['Вдоль моря','Along the sea'],sub:['От маяка к бухте','From the lighthouse to the bay'],
 button:['Открыть экскурсию','Explore the coast'],action:'tour=coast&stop=1&light=sunset',
 sound:{sea:[-1780,4770],port:[-1085,3700],quay:[-815,3895],gain:1},
 photos:[
  {file:'media/cape.webp',id:'cape',label:['Анапский маяк','Anapa Lighthouse'],number:3283,
   ratio:2200/1457, landmark:[.806,.281],pose:[-1567.3,4890.3,307,-20,-2.85,32.03,.718,.32]},
  {file:'media/gate.jpg',id:'gate',label:['Русские ворота','Russian Gates'],number:3438,
   ratio:1280/848, paired:true,pose:[-593.51,4046.86,49,94,-3,18.5,.5,.5]}
 ],
 // Each cut has its own easing and can be reordered. Last frame stays interactive.
 order:['russia','bay','sail','cape','portrait','quay','pier','return','end'],
 shots:{
  russia:{seconds:6,title:['К Чёрному морю','To the Black Sea']},
  bay:{seconds:2.9,title:['Анапская бухта','Anapa Bay'],a:[-1280,3800,6400,10,57,5,.51,.51],b:[-1460,4130,3020,29,39,8,.52,.48]},
  sail:{seconds:3.1,title:['Под парусом','Under sail'],ship:true,a:[0,0,208,92,10,7,.54,.61],b:[0,0,139,82,6,6,.48,.56]},
  cape:{seconds:3.6,title:['Высокий берег','The High Bank'],a:[-1567.3,4890.3,738,-35,12,27,.62,.48],match:true},
  portrait:{seconds:7.4,title:['Анапский маяк','Anapa Lighthouse'],photo:0},
  quay:{seconds:4.7,title:['На набережной','The promenade'],a:[-643,3865,888,213,28,10,.5,.51],b:[-920,3890,520,198,23,12,.54,.5]},
  pier:{seconds:5.3,title:['Морской вокзал','Marine terminal'],a:[-1082.6,3830,315,159,18,14,.60,.48],b:[-1082.6,3830,212,182,13,16,.55,.49]},
  return:{seconds:4.6,title:['Вечер у бухты','Twilight on the bay'],a:[-980,3830,1340,7,40,9,.5,.49],b:[-808,3770,2470,23,35,12,.54,.5]},
  end:{seconds:2.4}
 }
};
const star={...anapa,accent:'#ffda96',demo:true,cover:['От маяка до «Старинной Анапы»','From the lighthouse to Starinnaya Anapa'],
 name:['Старинная Анапа','Starinnaya Anapa'],address:['Набережная, 2','2 Naberezhnaya St'],
 title:['Старинная Анапа','Starinnaya Anapa'],sub:['Прогулка по набережной','A walk along the waterfront'],
 button:['Начать прогулку','Start the walk'],action:'tour=coast&stop=6&light=sunset',
 poi:{node:4207881839,relation:11979734,lat:44.8964522,lon:37.3075871,x:-900.93,z:3950.44,roof:28.2,
 footprint:[[-886.4,3936.8],[-853.2,3942.5],[-854.3,3985.1],[-862,3984.4],[-861.2,3967.2],[-867.6,3966.4],[-869.5,3972.4],[-881.4,3970.4],[-881.9,3963],[-887.7,3959.2],[-940.2,3949.1],[-948.7,3947.6],[-943.7,3924.6],[-910.7,3931.2],[-912.4,3943.3],[-904.8,3944.5],[-904.2,3940.7],[-894.9,3942.1],[-895.2,3946.7],[-887.9,3947.8]]},
 shots:{...anapa.shots,return:{seconds:4.6,title:['Набережная, 2','2 Naberezhnaya St'],
 a:[-992,3870,1430,6,46,16,.53,.49],b:[-900.93,3950.44,775,20,40,23,.64,.445]}}
};
export const profiles={anapa,'starinnaya':star};
