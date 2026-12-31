const MAP_FILES={"packs":["data/cc832d6fb4134a9c.bin","data/cb2fd153a696ef6c.bin","data/7383e5ddc23c2248.bin","data/ea5abc03623d59f5.bin","../../khadyzhensk/data/9b815d798f17d6fa.bin","../../khadyzhensk/data/e2444ab42e9c4954.bin","../../khadyzhensk/data/c92662dbbe0cf49a.bin","../../khadyzhensk/data/95f7eafe1425d7ee.bin","../../khadyzhensk/data/b64e85e7e5f7cb13.bin","../../khadyzhensk/data/b3a35b1eddc07ae0.bin","../../khadyzhensk/data/77fcbff5cd109392.bin","../../khadyzhensk/data/59aea3854affb366.bin","../../khadyzhensk/data/a4522fe271fdffbc.bin","../../khadyzhensk/data/bf82980856b4e11c.bin"],"index":{"meta.json":[0,0,655],"height.bin":[0,655,185584],"shore.bin":[0,186239,2530],"places.json":[0,188769,4701],"f/-1_-1.bin":[1,0,105437],"f/0_-1.bin":[1,105437,120499],"m/-1_-1.bin":[1,225936,15032],"m/-1_-2.bin":[1,240968,21842],"m/-1_-3.bin":[1,262810,9062],"m/-1_0.bin":[1,271872,16390],"m/-1_1.bin":[1,288262,11970],"m/-2_-1.bin":[1,300232,7018],"m/-2_0.bin":[1,307250,4432],"m/0_-1.bin":[1,311682,25439],"m/0_-2.bin":[1,337121,14381],"m/0_0.bin":[1,351502,14302],"t/-1_-1.bin":[1,365804,11230],"t/-1_-2.bin":[1,377034,16489],"t/-1_-3.bin":[1,393523,10390],"t/-1_0.bin":[1,403913,12599],"t/-1_1.bin":[1,416512,9128],"t/-2_-1.bin":[1,425640,8339],"t/-2_0.bin":[1,433979,7395],"t/0_-1.bin":[1,441374,15025],"t/0_-2.bin":[1,456399,10301],"t/0_0.bin":[1,466700,11941],"f/-1_0.bin":[2,0,113368],"m/1_-2.bin":[2,113368,2244],"t/1_-2.bin":[2,115612,4418],"g/-1_-1.bin":[3,0,71934],"g/-1_0.bin":[3,71934,69712],"g/-2_-1.bin":[3,141646,60638],"g/-2_0.bin":[3,202284,56496],"g/0_0.bin":[3,258780,69467],"m/-2_-2.bin":[3,328247,5418],"m/-2_-3.bin":[3,333665,2953],"m/1_-1.bin":[3,336618,4567],"t/-2_-2.bin":[3,341185,10062],"t/-2_-3.bin":[3,351247,8350],"t/1_-1.bin":[3,359597,6091],"f/0_0.bin":[4,339304,85311],"g/-1_-2.bin":[4,496549,66414],"g/-1_-3.bin":[4,562963,64708],"g/-1_1.bin":[5,69712,64758],"g/0_-1.bin":[5,251604,65921],"g/0_-2.bin":[5,317525,69028],"g/0_-3.bin":[5,386553,48649],"g/1_-2.bin":[5,435202,85687],"l/-1_-1.bin":[5,520889,3103],"l/-1_0.bin":[5,523992,5787],"l/0_-1.bin":[5,529779,1333],"l/0_0.bin":[5,531112,2027],"b/-1_-1.bin":[6,11450,23670],"b/-1_0.bin":[6,35120,26400],"b/-1_1.bin":[6,61520,19001],"b/-2_-1.bin":[6,80521,11377],"b/-2_0.bin":[6,91898,6785],"b/0_0.bin":[6,98683,23192],"g/-2_-2.bin":[6,121875,69625],"g/1_-1.bin":[6,260967,46622],"g/-2_-3.bin":[7,0,56202],"g/-3_-1.bin":[7,56202,46607],"g/-4_-1.bin":[7,102809,57065],"g/-3_-2.bin":[7,159874,65353],"g/-1_-4.bin":[7,225227,55223],"g/-4_-2.bin":[7,280450,62776],"g/-3_-3.bin":[7,343226,49041],"g/-2_-4.bin":[7,392267,62427],"g/-4_-3.bin":[7,454694,55385],"g/-3_-4.bin":[7,510079,48755],"g/-4_-4.bin":[7,558834,48830],"g/2_-1.bin":[8,0,56387],"g/0_-4.bin":[8,56387,45521],"g/1_-3.bin":[8,101908,52454],"g/2_-2.bin":[8,154362,71999],"g/3_-1.bin":[8,226361,65070],"g/1_-4.bin":[8,291431,47174],"g/2_-3.bin":[8,338605,64539],"g/3_-2.bin":[8,403144,60486],"g/2_-4.bin":[8,463630,46205],"g/3_-3.bin":[8,509835,59248],"g/3_-4.bin":[8,569083,54727],"g/-3_0.bin":[9,0,49160],"g/-2_1.bin":[9,49160,61760],"g/-1_2.bin":[9,110920,54233],"g/-4_0.bin":[9,165153,57108],"g/-3_1.bin":[9,222261,60756],"g/-2_2.bin":[9,283017,61377],"g/-1_3.bin":[9,344394,35328],"g/-4_1.bin":[9,379722,82264],"g/-3_2.bin":[9,461986,56317],"g/-2_3.bin":[9,518303,64974],"g/-4_2.bin":[9,583277,51386],"g/-3_3.bin":[10,0,55467],"g/-4_3.bin":[10,55467,50376],"g/0_1.bin":[10,105843,65301],"g/1_0.bin":[10,171144,55402],"g/0_2.bin":[10,226546,52493],"g/1_1.bin":[10,279039,58359],"g/2_0.bin":[10,337398,60250],"g/0_3.bin":[10,397648,46734],"g/1_2.bin":[10,444382,48079],"g/2_1.bin":[10,492461,52377],"g/3_0.bin":[10,544838,51317],"g/1_3.bin":[10,596155,49358],"g/2_2.bin":[11,0,46578],"g/3_1.bin":[11,46578,52743],"g/2_3.bin":[11,99321,46779],"g/3_2.bin":[11,146100,50143],"g/3_3.bin":[11,196243,46862],"b/-1_-2.bin":[12,0,34299],"b/-1_-3.bin":[12,34299,14425],"b/0_-1.bin":[12,48724,41761],"b/0_-2.bin":[12,90485,22744],"b/1_-2.bin":[12,113229,3532],"b/-2_-2.bin":[12,134016,8448],"b/-2_-3.bin":[12,142464,4663],"b/1_-1.bin":[12,147127,7230],"m/-1_-4.bin":[12,154357,231],"m/-2_-4.bin":[12,154588,4031],"m/2_-2.bin":[12,158619,338],"m/-3_0.bin":[12,158957,151],"m/-2_1.bin":[12,159108,6377],"m/-1_2.bin":[12,165485,9874],"m/-2_2.bin":[12,175359,9288],"m/-1_3.bin":[12,184647,15274],"m/-4_1.bin":[12,199921,2408],"m/-2_3.bin":[12,202329,6694],"m/0_1.bin":[12,209023,7710],"m/1_0.bin":[12,216733,943],"m/0_2.bin":[12,217676,2060],"m/1_3.bin":[12,219736,225],"b/-1_-4.bin":[12,219961,327],"b/-2_-4.bin":[12,220288,6268],"b/2_-2.bin":[12,226556,499],"b/-3_0.bin":[12,227055,209],"b/-2_1.bin":[12,227264,9796],"b/-1_2.bin":[12,237060,15219],"b/-2_2.bin":[12,252279,14407],"b/-1_3.bin":[12,266686,23463],"b/-4_1.bin":[12,290149,3817],"b/-2_3.bin":[12,293966,10367],"b/0_1.bin":[12,304333,12288],"b/1_0.bin":[12,316621,1421],"b/0_2.bin":[12,318042,3082],"b/1_3.bin":[12,321124,321],"t/0_-3.bin":[13,52205,6297],"t/-3_-1.bin":[13,87423,6325],"t/-4_-1.bin":[13,93748,6287],"t/-3_-2.bin":[13,100035,5973],"t/-1_-4.bin":[13,106008,5891],"t/-4_-2.bin":[13,111899,5785],"t/-3_-3.bin":[13,117684,6277],"t/-2_-4.bin":[13,123961,8029],"t/-4_-3.bin":[13,131990,6368],"t/-3_-4.bin":[13,138358,6418],"t/-4_-4.bin":[13,144776,6381],"t/2_-1.bin":[13,151157,5802],"t/0_-4.bin":[13,156959,6361],"t/1_-3.bin":[13,163320,5297],"t/2_-2.bin":[13,168617,3162],"t/3_-1.bin":[13,171779,6402],"t/1_-4.bin":[13,178181,6293],"t/2_-3.bin":[13,184474,5872],"t/3_-2.bin":[13,190346,5430],"t/2_-4.bin":[13,195776,6364],"t/3_-3.bin":[13,202140,5725],"t/3_-4.bin":[13,207865,6272],"t/-3_0.bin":[13,214137,6104],"t/-2_1.bin":[13,220241,6919],"t/-1_2.bin":[13,227160,6554],"t/-4_0.bin":[13,233714,6055],"t/-3_1.bin":[13,239769,4865],"t/-2_2.bin":[13,244634,8358],"t/-1_3.bin":[13,252992,5550],"t/-4_1.bin":[13,258542,6672],"t/-3_2.bin":[13,265214,4834],"t/-2_3.bin":[13,270048,7065],"t/-4_2.bin":[13,277113,4616],"t/-3_3.bin":[13,281729,6044],"t/-4_3.bin":[13,287773,6169],"t/0_1.bin":[13,293942,9673],"t/1_0.bin":[13,303615,6525],"t/0_2.bin":[13,310140,5782],"t/1_1.bin":[13,315922,6044],"t/2_0.bin":[13,321966,7064],"t/0_3.bin":[13,329030,3405],"t/1_2.bin":[13,332435,6254],"t/2_1.bin":[13,338689,7231],"t/3_0.bin":[13,345920,7033],"t/1_3.bin":[13,352953,6147],"t/2_2.bin":[13,359100,6364],"t/3_1.bin":[13,365464,6284],"t/2_3.bin":[13,371748,6279],"t/3_2.bin":[13,378027,6305],"t/3_3.bin":[13,384332,6292],"mirror/m/-1_1.bin":[5,637529,11970],"mirror/t/0_0.bin":[6,366265,11941]}};
var Ce={v:1,id:"khadyzhensk",name:"Хадыженск",nameEn:"Khadyzhensk",title:"Живой Хадыженск",tz:"Europe/Moscow",center:{lat:44.424,lon:39.534},bounds:{south:44.388133,north:44.459867,west:39.483905,east:39.584095},region:"Краснодарский край, Россия",description:"Хадыженск. В петлях Пшиша.",units:"metric",air:{lat:44.424,lon:39.534,nm:40},places:[["Хадыженск",{id:"panorama",x:-435,z:320,az:146,dist:3470,tilt:46}],["Смотровая площадка",{id:"hill",x:-3048,z:-1347,az:285,dist:1370,tilt:30}],["Первомайский парк",{id:"park",x:-577,z:-721,az:84,dist:708,tilt:44}],["Мост через Пшиш",{id:"bridge",x:-107,z:-257,az:161,dist:921,tilt:40}],["Дом культуры «Нефтяник»",{id:"palace",x:303,z:78,az:347,dist:250,tilt:36}],["Городская администрация",{id:"hall",x:118,z:776,az:60,dist:250,tilt:36}],["Православный храм",{id:"church",x:-275,z:1354,az:133,dist:250,tilt:36}],["Излучина Пшиша",{id:"river",x:-2366,z:1614,az:245,dist:2030,tilt:48}]],by:{name:"Алан Кодзаев",url:"https://github.com/wolfiejustfine"},repo:"https://github.com/wolfiejustfine/living-city",credit:!0,view:{open:{x:-435,z:320,az:146,dist:3470,tilt:46},openPhone:{x:-435,z:320,az:146,tilt:50,dist:5170}},weather:{lat:44.4231032,lon:39.5369484,elevation:124}};var Te={"0_0":[-82,55,-1082,1082,222,82,1],"-1_0":[-1082,50,-1082,82,164,82,1],"0_-1":[-82,64,-82,1082,161,1082,1],"0_1":[-82,55,-2082,1078,231,-918,1],"1_0":[976,118,-1020,2020,299,23,0],"-2_0":[-2020,119,-1024,-976,203,24,0],"-1_-1":[-1024,51,-24,24,154,1024,0],"-1_1":[-1024,47,-2024,24,151,-976,0],"0_-2":[-82,68,918,1082,210,2076,1],"0_2":[-24,46,-3018,1020,219,-1976,0],"1_-1":[976,119,-23,2018,236,1024,0],"1_1":[980,168,-2020,2018,287,-980,0],"2_0":[1980,215,-1020,3020,349,18,0],"-3_0":[-3020,153,-1019,-1980,253,20,0],"-2_-1":[-2020,53,-24,-976,185,1024,0],"-2_1":[-2024,114,-2023,-976,202,-976,0],"-1_-2":[-1024,79,976,24,163,2024,0],"-1_2":[-1024,47,-3024,24,151,-1976,0],"0_-3":[-18,132,1982,1018,245,3018,0],"0_3":[-18,44,-4018,1018,232,-2982,0],"1_-2":[976,74,976,2024,229,2020,0],"1_2":[980,153,-3020,2018,285,-1980,0],"2_-1":[1982,145,-18,3020,334,1020,0],"2_1":[1982,213,-2018,3020,334,-980,0],"3_0":[2980,222,-1018,4020,365,20,0],"-4_0":[-4020,72,-1020,-2980,282,18,0],"-3_-1":[-3018,143,-20,-1980,276,1018,0],"-3_1":[-3021,155,-2024,-1976,253,-981,0],"-2_-2":[-2024,54,976,-976,175,2024,0],"-2_2":[-2020,113,-3024,-976,195,-1977,0],"-1_-3":[-1024,82,1976,18,228,3018,0],"-1_3":[-1024,52,-4024,18,133,-2976,0],"0_-4":[-18,160,2982,1018,289,4018,0],"1_-3":[982,85,1980,2018,246,3018,0],"1_3":[982,136,-4020,2018,237,-2980,0],"2_-2":[1976,88,980,3024,273,2020,0],"2_2":[1982,164,-3018,3018,288,-1982,0],"3_-1":[2980,201,-20,4020,366,1020,0],"3_1":[2980,195,-2020,4018,311,-982,0],"-4_-1":[-4018,68,-18,-2982,331,1018,0],"-4_1":[-4082,72,-2076,-2922,256,-922,1],"-3_-2":[-3023,58,982,-1976,276,2020,0],"-3_2":[-3024,138,-3020,-1980,253,-1976,0],"-2_-3":[-2020,93,1976,-976,240,3023,0],"-2_3":[-2082,103,-4082,-918,197,-2918,1],"-1_-4":[-1024,93,2982,18,249,4024,0],"1_-4":[982,183,2982,2018,281,4018,0],"2_-3":[1982,96,1980,3020,251,3018,0],"2_3":[1982,138,-4018,3018,228,-2982,0],"3_-2":[2976,208,980,4024,320,2018,0],"3_2":[2982,163,-3018,4020,274,-1980,0],"-4_-2":[-4020,60,982,-2977,300,2020,0],"-4_2":[-4024,138,-3020,-2976,257,-1981,0],"-3_-3":[-3018,128,1980,-1980,240,3018,0],"-3_3":[-3024,126,-4018,-1976,247,-2980,0],"-2_-4":[-2018,93,2977,-976,268,4024,0],"2_-4":[1982,176,2982,3018,303,4018,0],"3_-3":[2980,112,1982,4020,282,3018,0],"3_3":[2982,150,-4018,4018,246,-2982,0],"-4_-3":[-4020,61,1980,-2982,341,3018,0],"-4_3":[-4024,138,-4018,-2976,281,-2980,0],"-3_-4":[-3018,176,2982,-1982,337,4018,0],"3_-4":[2982,135,2982,4018,306,4018,0],"-4_-4":[-4018,220,2982,-2982,366,4018,0]};var Ie={"0_0":"lFUUVVVEVFFWBVEVVFVBUFVVVVQVUREVERUVFEFFSVVFVUUVVVVEVRBRUUUFVVVVEVAFVVVVVFRFFVRUFVRVBVERVVVVEVVUUVlUBVBURVRVVVVVURUREUBEVUQVUVVVUVFFUFVFVVVFVVUVUhQRVVYVRVUVRAFVVFVVEVFVUVVVFVVVVVFVVVVVEVVRVVUFFVVVFVVVVVUUEVVUVVUVFFVVEUVVVVVVVVVVVVRVVRFVWUBVVFVVRVFVVUVUVZVQVVFVVFERFVUUVRFRVVEBVVBUEVVVVVVVRVVVFVUFVRRRRUVVRVVRRBVFVVVUQRUUFVVRFVFVVVFUVRBVEVFUVVRUVRVVRFEVRVQQVVVVRRURRURVVVVFVAQFUFVFUVVRVFBEVVRVVUVFVVVhVVRUVUFVVVVRVQAFVVlRVZVVUhAVVRVVFRUVBRVEUZBUVlUVVVFFUUUBVVUQVVVRRVVVFVQUVUVVUVVEVVVVRRVFVEVVUVVEFVVVFRFRVVVVVFVRVVVVVUVRVAVVZVRRBUBFVUVVRVVVVVVQFVUVBRVVVAVRQUVVVVVVUVVVRVRVVFQEVRFVURRRVVRFRBRVVVBFQVVEVQVEVVFVVVUF","-1_0":"FRFFFQlFUUZRFVURQUVVWVUUVVFJVFRAqUVVVFRUVlVUQVVVRVUVRVWVZVEBVQFlVFBRVRBQRVFEJRBUVERVVVFRGRBRYZVVVFJEBUVRVRVVUUVVVVVpVVUEYYVSFVVVVVUUVVRVFVEVVVQVVRFBVZRRlVVBFaFWFRZSRUVUSURVVmRVFVFFFUFVVRVVkVBUUVVElUVBVFZVVFEVSVEQUZFRVZUWVVSBWlFJBVVVVRUWFVUVFVVQVVWRFFUVVVVVVVEUFlaWVRFZIFQUVFRFkVpVVYVBZVGUGZVVFIFVVQFQVRVQRVBVVVZFGUVFVVWQVFVVVRRVVVVWRUUlFZURQVVVVYYRRVVRVSJUlVRFUQUVJVFVRRUWFYUWRkUVVUCFFVFURWVVUVUFQSYRVFUmYVhUQVZRVUaFVVRUEVGWCCZFVVWFWVZVUBRFlCUURBQRVRlVWVUVVVFVVBVVUFUFSRVIVFVVVVRVVWRVVFVRVVVUQRVFFFRVVFUVVREZRRFVVWUEZgVFFRFlEFVVRFVUZUVWFRBRVZVVVJVVUUVVUBQqVRUFVFFVVURFVUhVVRRVlVkWRFUElUVJWVVSRYhQGkVVVVlVVgJVFAQRVVUVVFVUFRVVVVUEVVUFVVUURVhRVVFVUFRVVkVVYFVSRUVV","0_-1":"FRURFVRVUVUBQUVQQVFRUUVRVVRVGVEFFRUQVFVVRVFAVRZVRURRBUVFBUQRVUVVVVVVQVVUVVlBREBQBEEQRFVVVFEFSVVVFVVVEEBRFEBUQZVAQVUEVRVFREUFVRFVRAQWVEREVFUURVRVFUUVVFYkVlURVZRVRUVQFUUFVEEFVUVEVFVFFUVBVFVUQFVRFRFVVlUVUUFVVRRVFAVUBRFUVBQBUVRVVUVBUFGFRUVEUVBVFVQVUQFVVVRURUVVVVVFEVUVVQRVVFABQRUUVFFAFRJVVFVUEVQUUEVBVEEBVGUUUUURRVRVVFURRVBRUFVVRVVRQVGVSFVVUUUQVFEVVREEVUFVFRFEUVURRUUVRRRVRUQAFUZWVRVRAVVUBVRVRlUVERRVUVVQUVFFUUUEEFVZVYUVVVEZVFUUEQVUVRRRRUVAERBVFQRFVVVVVVQERQVVURVFUAQEVVVZRUVQRVVVFERUVAFVVVUEVVRRARRZVVRBBUBVlVEBUUFBVFVFBEQVFFFFVVFVVBRFVVBVUAVVRFVRVECRVBUUVVBUEUVBVFQAVUVUVVARVZWBUVVVFUVVUVEVVVRVVURUVERVVRFRQUFVAVVFQFRRVVVREQUVVVFVVFRFVRVURVFFVRVFVUUUVEBVVURBVFVRFEVFQBVRVZRUEVVFUBFURURVURQVRUVVVFERVURVEVQUVAURQVVBUFFFVUVRVVVVVVGVRRRUVEVVYUQVRFBVRUVEVRVFVVVVUAZEUQU=","0_1":"VFRBRRQERQQURFAFVAFUQFVUFBQFRRFBBBVhUVRVVFVSERUFUVFUFQRURFVRVBFVQFVVVVFQVVElAUEVUVERVERVFBVVBVUVFAFVUVQRVVVEVBRVVFVUUURVFVFUQURFVUVEUUFEFQFAEFQVRUUEAUBAVUAFBEFQBVRABVRVRFUkERRUURRRRRRRBQREFRVVBERFRBRFFVVFBFBRRBVRUFUFVQRFVUQRRFCUVFBUVURUFFQVQFVkQVVkFFUVEBQEGRVQAEFERFEVEQRVQQUVVVVRFZRUVVUFVVVBVRBRREVEVEVFEUVRVEFAURAEARABVREFRBVFRUQFRFRUAEVFFQVBAEEUUARARRFRUQUVVVERVUZAFRRVREVBUEUQRRURVVQVFVkRQFBQEQEUQVAFVFFBQVFUEBFZUBVBVBAQVRUQVBQRVBFQVEUQBQBFVEVFVFBUEFFEUEBFBUEVBAVEVVQB","-2_0":"UFBVUARRAAVUEEEAQRRQRAVBQAQREERFEBBABUAUFUFAVRAUUUEBUUAFBEUFEFAVBAUBAQEVQFQBBEEQBQQQVAQEFVAFQFBAFERABQAQFAEQAEAQFFEVEFBUUAAQBFRVBREUAQQBBFEBBERQUBRFFBAAEQFUAUEQEQQFFUUAEFBBEAQRREAFBAFFUARBAAQBVVQVQQEQUBFBFFQRUQRAAVEBBRQUARQQRFAABQFAEUQFAFAFRAQFBAQVQUVFQBVBABVEBUARQUURERUUQQQRQUEAFRFBVBVQBEUARFEQVRBBUUAQRBBFRABERFFBQEQABFABBAUAVFAAAVVUQQURQRUQBQQEAEAEUVBRBUFARABQRQ==","-1_-1":"VRWVURVlVVEVRVVRVVRVRVUVRVVFVVVVFVVVVVVlVVFVVVVRVVVVVVVURVVVVVVVVVVUVVVURVVVVUVVFVFVVVWVVVVWVVVRVVRVVVVlVEVVVVRUUVVUVVFVVRVVVRVVUVVVBVVVVVVFVVVVVFVVVVVVFVRVVVVVUVVVUVVRVVUFVVVRVVVVVZVVVVRVVVVVVFVVVVVVVVVVVRFRVQRVFVVVFVVVVVVVVVRVVVUVVVVVVVVVVVVVVVRVVUVVBVVVVVVVVVFVVVVVVVVVVVVVVEVVVVVVVVVFVUVVFUUEVVUVVVVVVVVVVVFVVUVVFVVVVVVUVWVWVVVVVVVEUVVVVVVFFlVVUVFVVVFFVVUVVVVVVRVVVVVVVVVVVVVVVVVVFFVVVVUVVlVVVVVVVUVVVVURRFFVVVVUFVVFVVVVUVVVVVRVVVVVUVVVVVVFVVUVZlVFVRVVVVVVZVVVVVRVVVRVVZVRUVlVVVVVVgVVVVVVVVVVVVRVVRVVVFVRRVVRUVFVVVVVVVVWRUVRVVVVFVVVVVVVUVVUVUVVVVVkVVRVVBVVRVRVAQ==","-1_1":"VVFVVVFVVVVVVVVVVQVVVVVURVVVVVZVVVVVVWVlVVVUVVUVVVVWFVVVWZVVVVVVVVVRVRaVVVZVFVVVVVVVVVVVVVVVVVRVVVZVFVVVVVVVVVVVVVVRVVVUVVUZVVVVWVVWFVVVVVZVVVVVVVVVVVVVVVVVVVVVVUVVRVVlVVQVVmVFVVWVVVUVVVVVVVVVVVVVVVVVVVVVVVVFVVVVVFVVlVVVVVVVVVFVVVVWVVVVVVVVVVVVVVVVVZFVVVFVVVRRVVlVVFUVYVVVUVVUVVVZRVVVVVVVVVlVVVVVVVVVVFFVVVWVVVVVVVVZVVVRVVlVVRVVVVWVVVVVVlVRVVVVFVVVVVVVVVVVVVVVVVVRVVVVVVVVVVVVRVVVVZZVZVVmVVVVVVVVVWVRWFVVVVRVVVUVVUVVVJVVVVVVUVVaRVVVVVVJVFVVZVVVVVUVUVVFVaVVVVVVkVVVVVVWVQE=","0_-2":"VJVFUVVVUVVVVRJVVVVYVUVVJUVFVUVZRVVVVVVVFAVVVEVVUVVVUhEVVVUVVFVVRVUVCVVBVVRVFRVVVRhVBFRVVVFUVVVVFZURRVRVERVVVQRVSVVVUZFVVVVWVVVVWVFVUFVVVVVUVVVVFFFVVUVFUZEUEFVVVVQVURVVVVVUWFVVRRVVVUVWRVVVVVVRVUVUVRURFVZVVVVRUVZVUVFVWVVVRVVVRFVVlVWVVVVFVVRVVVUVEURUVRRVVZRVVVVVVVUBUWUUFUVVRVVVRUFVQVVVAVUVVFVVVVVVhVVVEZVVVVUVVVBZVFVVVVRRFUVQFFFUVVVVUVFRVVERVRVUEURUVVVVVVVUVUVQVFVVVVBUVFVBVFFVVGVRFRVVkVVVVVVERFUFRRVWFVVEVVVFFVVRVVUVVVUVVVUlFUVlVVVhVVVFVZVUVVFVVUVVVVVVFVUEVVURFVUkFWVVVVFVEVVQVRVVVVVVVZRWVWVUVRVUVVVVVlVUVQRGURBRVlRVFVVV","0_2":"AAEAABUEAQEAFAAABBBQAAAAABAEQBAAQQBAABBAAQAQBAAEAFQABAABQEAAFQQQQBAQBAQFAABAAQQAUQAQEAAARRBABAFAEVAAAAAEEABAAAEIAEAREAAUARBAEQQEAFQBAAEEAQBAABREFAAAAFQRQAREAEAAQAQABAEARQVBEBRRQUBQAEQABAAAAABARAEVRFAQAAUAAQBEAAARARQAABBAEAAFRBABAQAAAUAEQEEBBABEEAEAAEQBAAQAABBBAAAAUEBEAUFQVFQBFAAQAQA=","1_1":"AAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAA=","-2_-1":"UBURVEFVVVFVBQBVREQUVFEUQRVhERVFVAVRVUBQUBFQAUUVUBVVRQRRFAVVVUFRVRBFRUVVQFFFFVREFQRUABUVVRUERVFVFURFQEBQVUVVQVVQVVEUBQAFRQAFUEVVQVFUBBVFRUBQFFVVFUFVERIBUAFQREBFRQRRVFRUFBVVVVVVVUVAURRUUFRVFQFQEREFBUQUFRVARVVVEVFUUUUVRBRVVVEUQRQRVUURVRQQJQBFRRQBURRVRUQFRVUVAVBFURBFREQVVBVEVBBVVVBFRQBFUFEVVUUUUUAFAUQAFBRVVFFRVUUVUUVARVVBEEZBRUURVUQFVURUQRQVRVBFFFFQBVFBRRFRFUFVVQVEVFURRRUVUBVVRBUEURVRQFUVQAVEQBVBRRAQRAU=","-2_1":"FBFBVEUAFBVEUBQBVABQEFVFFUFUAQUVQFABVQUREVFQEUUUFVVUUUEEEVFQRRFRRVBRURVUQBQRRUFVVVVEVFRBVVRUFBAEVVRURVRQURURUQVVABRUFEQUABVBVRBFUARVUREVEVVVVVRUAVVQVBVUVAVUQFRBRFERRRFFVEQQUUQRRUFRVQVVVAEUAFFRQUBRUFUEBRUUBURAQUUUBRFFVVQVQVFVFVFEAVUQEARERFFAEUVRFFBFFERUVUVRFAQFRREURQVFQQBFFVFBBFRRFAQURVREEERBFVUEUEFQBRVEVVRVRQVFQQREEFBQEUQFEVVUBVQVFVUF","-1_-2":"VVVVVVVVVVZVVVVVVVVVVVZVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVZVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVZVVVVVVVVVVVVVVVVVVVVVVVVVVWVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVZVVVVVZVVVVVVVVVVVVVVVVVVVVVVVVVVlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWlVVVVVVVVVVVVlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVZVVVVVVVVVVVVVWVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVZVVVVVVVVVVVVVVVVVVZVZVVlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVZVVVlVVVVVVVVVVVVVVZVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVZVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUV","-1_2":"RFRVFVVVFVVVVVVFVFVVVRVUVVUVVVYVVRJVVVRRFRVVlVVVVQVRVFVVVVVFFVVVVUVVVVVUVFVVVRVREVVVVVVFVURVVFVVVFVVVFUVRVVUFVVVVRVRFFVVVVVVVRVVVUFFVERVVVVVVVFFRVBVVVVUVFFVURRVZVVVVVRFFREVVRVVVBVVVVVVRRUVVVVVVVUVAUUVFVFVEFVVVVVVQVVVFRVVVVVVVVQRVVVVVVEVVVVVVFVVVVFFVVVFVVVRRFVVVVVRFVVVVEFRVVUVVVRUUVVRVVURFVUVFVUFUVVVRVVVVVBVFFVAVVFVVVVVVVVVREVVQRFVVVVFVVVRVA==","1_-2":"AAAAAAAAAAAAAAAAAIAAAACAIAACAAAAAACggAACAAAAAAAgCAAgAIAAiAAAAACIAAAAgAgAAAAAgAAAACAAAAAAACAAAAACAAACAAAAIIAAAAgIoAAAAACAAAAIAgAAAACAAAAgAICgAAAAIACCACAAAICAAAAAAAAAACAgAAAAAAAAAACAAAAAAAAAAIAIAAIAAAIAAAAAAAAAAg==","-4_0":"CAAAAAAAAAAAAAIAAAgAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAICAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAgAAgAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","-2_-2":"VVZVJQVQERFRQFVUQFSVYBJVVRAVRVkVQVVEVFUQVFUUURFBFFUFUFURUERVVRUVVFREAQUVAVVFVVVRFVRVUUQVFBUVRVUVVQRVBQRQFQVVURVFEBVVUWRRVVRFVFEUUFUQFQUBFQVFVAVVEUURUBFVVEAVVVVVVREQRRVVURBVVRREQVRVUkVFVRQRVFBURVVVVRAVVUVRFRQUVVRVBVVUFVQVUUVFVRRSRAVUVFYREBVVVURVAFVEQRAUFARVRBUVBFlVAAFlVVVQFVEVEAVVVUBUJBURVRUVRRREFVEFRBRBFVIERUBBVVVRVVVRBEBQBEBURAEVUUQUlEUVVUVBVEUEUURRVRURVVWVRFUFFUUUVVUVQFVFVEVFREVRUFUFVFRFURVVQFEVRUVRVBEVUUAUVFEAUVVQVUUVQRUZRUEVBVBAUVRFUFFUWFFVEBVVEFVgVSEUVQVVBGVQVUVERBBQVRRJRFWQAUVUFRUEVVVFUQUVRRU=","-2_2":"FVRUVVUUURRBFVUVVFVVVVVFVVRVRVVVVVVQUVRVVRVVVVVFVVQVVFFRVVVFFBVVQRRVVVVVVVFVVRVFRVVVEVVVFVVVVVVVVVVFVVVRVUUVVVVFVFURVRVRUUQVVVVVUVVVVVUVVFFVVVVRVUVVVVFFREVVVVVUVVQFVVVVVQVVVVVVUVBUEVVUVRVVRVVVFUVURRVVVFFRVVVVFVFUVRVVVVVVFVRVVRVVRFVVVVRVVVFVBFFFVVVVFVQVVRVVVVUVVVVRVVVVVVVVVVVUVEVVVVUVVVVVUUBQFVVRQVVVUFVVVEVVRVRVFFVVFVVBVUVVVVRRVVVVVVVVVFVVVFVQQVVVUVVVVVVVVVFFVVUVVFRVEFRVVRVVVVVVVVVVVVUUVRVFVVRVVUFFVVFVVRVVFVVVVFVVVVVVVVUVRFUF","-1_-3":"ZVVVVUVRBVVYEUVUVRUVVUVBUkRFVFRVFUFFVUFVVUVVUFFVRUFFZERQVUkVRRFFUUVkVUUhQFFFQFUVUCVAVVVRVVFRRBRUFRVVVVVFUVFVRVVVBVFVUVVZUFBZEVVFWgVFVVVBBVUFRVVVJVFUURFVUBVVRRVFVQVVVUVUFUFVVBVVVERFVVlVUFWBFWUBVARRUVRFVQlRFVFlVVVRUUFlRVRFVVZFVUVVREVUVRVUVRRVFVREVFFFRFVGVFQVURVVVVFRVURRVVVFRVRRUVVQVEQUVVVCQFVRVUVVEVFRVVVVVVVFZUBQUVBBhVFQUVVBUBUURAGAZVVFFFVFFBYVVVVlUFFUFYRVVVFVRFkEVVVVUAFVVVVVUVUFVVURVQUVFVUIRZVVUQVVUVUVFFRBVVVURVVVRFQUEBWZVVFVFVBEVFVFRQVWVVVFQVUREFVVQVUUVEWEVVVERFgFFFRVBVRVVFVVFARUABVVlVRUVVBFURWREFRVZVFVFWUEERFUElAF","-1_3":"BQABEBAEAQABAAAQEQERAAEBAAAEQAEQEEEAAEAAEAAEAAUEBBAEAFQAEBABAAUQBQAAAAAAAEAAAEAABAAEFEAAUAAFAAAAEABQQAAEAAAAAEAABBABARAAFAAAAQARQEAEAAAAECAAABBABAAQAEQQQEAEAAAAAAAAABRAAAAABAQAFRAAQVAAARFBBBAFBAAAAUEAQABAAAABAAAEAgABAAEEAAAAAABAAFRABAAAAQQEAAUBABABEFARARAQAAAAQEQAQAQUBAABAAAAAAARAABAEBEBABQEQAAAAAUAAAAABBEAAQAEEABQ","1_-3":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","2_-2":"AAAAAAgAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAIAgAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAACAAAAIAAAAiAAAAAAAI=","-4_-1":"AAAACAAAAAAgAAAAAAAgAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAIAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAIAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAgAAIAAAACAAAgAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACACCAAAAAAAAAAAAAAACAA","-4_1":"VlKUhQUJYRRFJRVUgBFVhUFUklVVQFVWRVBIFQEFUBVBUVlWVQGAUlUUVFAUQYVFBVRUBGRFQUAFYQQRRVkRQgVAVEkFVFFVAlBUEVgUQpVRVBBBBYAAQURRVVUFUVQVREUGplYVFVhlEARFRlkEBBBCRUWUFRUFEVFRRFlVRBQQVBpQVRVBkFVFVUQlZVKpRUGZVoGVRFkQgUREUZEUVBGVRQFQUlUQVFBFQURUZUVAlQVARVSFGQGQQUVRRRFBVVGFRhVEVVkFQVQURFUERBgFGBFYlRBhQUBZBUVRVBVAVWEQRUVEURVUABBQFgFZQlFFVVUERkVVBVRUUQE=","-3_-2":"AAAAgIAAgAAAIAAIAAAAAgICAAAAAAAAAAAAAAAAIAAAAAAAAgAAAAAAAAAgAAAIAACAAIAAAAAAAAAAAAAAAAAAAAAICAAAIAAAAAAAAAAAACAAgAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAIAAAACAACAAAAAAAAAgAAAAAAAgAIAAAAAAAAAAAAAAAAAAACAAAACAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAACAAAAAAAAAACAAAAA=","-2_-3":"RUEQBEBQQAABRSRFBRFSAWAWBVVBBhRAERRQUFFVAUQRRFRUQEYACFkAFAQAEFQRUFESAFQQRUQVEUEUAFEUEUUUUEBEFUEFQBUQQQUVBFVVBAEVAEQBARBQUQUAAFFVEVQEUBQQREVlEAZBBRVFFRVAFQhAFESEUARUUFEVVFBFVQABAQAEEFVREVQEQYEEARFQEFAUVABRFBVVAARAhFVREQVQQEFQQAAEEEAEFFEFBRRBEFQEUQVQVAAVAVRFVABQRERFFFFAVAAQQAVABAAVUBBQFFRRBRRUVAVRUEEABRRQJRAQEVRRFFEAAFAEgQURUQQFFEIVAQEQEFFABVQBEQFERREAUQAAEQEQRVAAARBAFBQFFQRAFVREBERQUBQREUAVFQFREVBUQAAFQRBABEVVEQFUAA==","-2_3":"AURUAVEQEBQAVUBEQQEVREAFAUQQREBBFQEAUQRFUFERFBAUFFQBVQFVVEFABBRQBAFBRABFFUEUFFFFFQRAQUFRQBUFFFVVAFEUFABAFFFQFRUEVAUBUUUQQEVFFUBREAQFBRFRBFBUBVEUBQRFUQRBBBBQBARFUUAUFBFAQEVQAAQUQUQRFRBQAQQEEQREUVEUBBFFRURBUAVEAQFFEBEQFAURVFUVQARFBVARVQBBABVRBRRUAVUAVQUFAVBRAFBRRQEUFFUFRUUBEVARARQEEUVUFEAAQUQAAUBUAQEARBAREBRBEVBRVAFEEVBQFEAEABFQUABUAUFABEABQREFFABURUERBVBVBQ==","-1_-4":"AAAAAAAAAAAAAAAAAAAAAAIAAAAAAAACAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAgACAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAACAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAgAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAA=","2_-3":"AAAAAAIAACAACAAAAAIAggAAAAAAAIACAAgAAAACCAAICAAAAAAAgAAAAAAAAACAAIAAAAAAAAACAgAAAAAAAgAAgAAAAAAgAAAAAAAAAAAIAAAAAAAAgAAAACAAAAACgAACAAIgAAAAAIAAAgAAAgAAAACCAAAgAAAAAAAAAAAAAgIAAAAAAAAAAAAAAAAAAgAgAAAAAAAAAAAAAACAAAAAAAAAAAAAAICAAgCACAggAAAAAAAIAAIAACgAgAAAIAAAAAAAAAAAAAACACAAIIAAAAAAAAAAAIAAAAAAAA==","-4_-2":"AIAgAAAggAAACCAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAACAAAAAgAAAAAAIAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIgAAAAAAAAoAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAIAAAAAACAAAAAAAAAAAAAAAAAAACAACAAAAACAAACAAAAAAAAAAAAAgAAAAAAAAACAAAAAAAICgAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","-2_-4":"EUEEEVRUQQBABBERAEVBBEQEFRQRFBEEBQFVFQRVVRVVQUEERZFQVBBEREVRRAAURFAFUQRRQRVBUVFVBCARVQJVREBREFRFEREBRFEFQRBAEUVUBUEQFVRBUBVRBUBREQVVUBVBBUUABgAUVBRUUVUVAFFUQFREVFAVARBUFVUUVVAEFERFRFUABVRBZVBAEUQAAEQRFFQVAVVAQFFUUEUAQQEVEBFRQBUVFRERARUVFAVBFEYVAAQQEBVBBBURUEBFBQUFVVVEAFVBAVVBBBAEQFEBRQVUFAVBSEAARVRRVFURFFBUAQRAEVUQBRVREAUERUAUERUQEFUVEUBVBAFURUQBAUBFABEEEVBIEVQAABQFQVEBFBFVEUVUABFEEFUQAUFRBQEUEVQFFBA=","3_-3":"AAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAIAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAACAAAAAAAAAACAAAIAAAAAAAAAAAAACAIAAAAACAAAAAAAAIAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","-4_-3":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAgAAACAAAAAAAAAAAAKAAAAACAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAA","3_-4":"AAAAAAAAAACAgAAAAAAIAAAAAAAIAIAAgAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAgAAAIAIAAgAAAAAAIgACAAIAAAAACAAAAIAAAAAAAAAAAAAAAAAAAAAAAACAgAAAACAICgAAAAAAAAAAAAAAAAAIAAAACCAAAAAAAAAAAAgAAAAACgAAAAAAAAAAAAAAAAACAAAAACCAAACAAIAAgAAAAAAAAAAAAgAAAAAAAAAAAAAAgAAAAAACAAAAAAAAgAAAAAAAIAAAAAAAAAAAAAAAAAAAIAAAAAAgAAAACAAAAAAAAAAAAAAAAAIIA"};var Be={zone:"foothill",climate:{name:["Предгорья Кавказа","Caucasus foothills"],offset:180,bud:80,full:125,bloom:104,gold:289,drop:327,grass:.43,dry:.14,snow:.24},mix:{street:[55,14,6,14,11],garden:[36,9,4,42,9],bank:[30,14,41,8,7]},coast:!1,distance:6400,x:3610,z:3610};var Cu=0,_c=1,Ru=2;var zr=1,Tu=2,Ks=3,ni=0,An=1,zt=2,hs=0,Xi=1,us=2,Ec=3,bc=4,Iu=5;var fs=100,Bu=101,Fu=102,Uu=103,Du=104,Pu=200,Lu=201,Nu=202,Ou=203,Mc=204,wc=205,zu=206,ku=207,Qu=208,Hu=209,Gu=210,Wu=211,Xu=212,Yu=213,qu=214,ka=0,Qa=1,Ha=2,ks=3,Ga=4,Wa=5,Xa=6,Ya=7,Sc=0,Zu=1,Ju=2,Pn=0,Vc=1,Cc=2,Rc=3,Tc=4,Ic=5,Bc=6,Fc=7;var Uc=300,ds=301,js=302,mo=303,go=304,Qs=1e3,Fn=1001,qa=1002,Zt=1003,Ku=1004;var kr=1005;var wt=1006,vo=1007;var Zn=1008;var Kt=1009,Dc=1010,Pc=1011,$s=1012,xo=1013,pn=1014,Ln=1015,cn=1016,yo=1017,_o=1018,As=1020,Lc=35902,Nc=35899,Oc=1021,zc=1022,Jn=1023,yi=1026,bi=1027,ii=1028,Eo=1029,Nn=1030,bo=1031;var Mo=1033,Qr=33776,Hr=33777,Gr=33778,Wr=33779,wo=35840,So=35841,Vo=35842,Co=35843,Ro=36196,To=37492,Io=37496,Bo=37488,Fo=37489,Xr=37490,Uo=37491,Do=37808,Po=37809,Lo=37810,No=37811,Oo=37812,zo=37813,ko=37814,Qo=37815,Ho=37816,Go=37817,Wo=37818,Xo=37819,Yo=37820,qo=37821,Zo=36492,Jo=36494,Ko=36495,jo=36283,$o=36284,Yr=36285,el=36286;var br=2300,Za=2301,Oa=2302,dc=2303,Ac=2400,pc=2401,mc=2402;var ju=3200;var kc=0,$u=1,Mi="",Mn="srgb",as="srgb-linear",Mr="linear",_t="srgb";var za=7680;var ef=519,tf=512,nf=513,sf=514,qr=515,rf=516,af=517,Qc=518,Hc=519,of=35044,mn=35048;var Gc="300 es",Un=2e3,wr=2001;function PA(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function LA(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=Sr("canvas");return i.style.display="block",i}var eu={},Hs=null;function Wc(...i){let e="THREE."+i.shift();Hs?Hs("log",e,...i):console.log(e,...i)}function cf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=cf(i);let e="THREE."+i.shift();if(Hs)Hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=cf(i);let e="THREE."+i.shift();if(Hs)Hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yr(...i){let e=i.join(" ");e in eu||(eu[e]=!0,Xe(...i))}function hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uf={[ka]:ka,[Ha]:Xa,[Ga]:Ga,[ks]:Wa,[Qa]:Qa,[Xa]:Ha,[Ya]:Ya,[Wa]:ks},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,_r=Math.PI/180,Gs=180/Math.PI;function er(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Xc(i,e){return(i%e+e)%e}function NA(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function OA(i,e,t){return i!==e?(t-i)/(e-i):0}function Er(i,e,t){return(1-t)*i+t*e}function zA(i,e,t,n){return Er(i,e,1-Math.exp(-t*n))}function kA(i,e=1){return e-Math.abs(Xc(i,e*2)-e)}function QA(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function HA(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function GA(i,e){return i+Math.floor(Math.random()*(e-i+1))}function WA(i,e){return i+Math.random()*(e-i)}function XA(i){return i*(.5-Math.random())}function YA(i){i!==void 0&&(tu=i);let e=tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qA(i){return i*_r}function ZA(i){return i*Gs}function JA(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function KA(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jA(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*u,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ff(i,e){if(e.constructor===Float32Array)return i;let t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function df(i,e){if(e.constructor===Float32Array)return i;let t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Zr={DEG2RAD:_r,RAD2DEG:Gs,generateUUID:er,clamp:ot,euclideanModulo:Xc,mapLinear:NA,inverseLerp:OA,lerp:Er,damp:zA,pingpong:kA,smoothstep:QA,smootherstep:HA,randInt:GA,randFloat:WA,randFloatSpread:XA,seededRandom:YA,degToRad:qA,radToDeg:ZA,isPowerOfTwo:JA,ceilPowerOfTwo:KA,floorPowerOfTwo:Yc,setQuaternionFromProperEuler:jA,normalize:df,denormalize:ff},We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(f!==g||l!==h||c!==d||u!==m){let A=l*h+c*d+u*m+f*g;A<0&&(h=-h,d=-d,m=-m,g=-g,A=-A);let p=1-o;if(A<.9995){let v=Math.acos(A),_=Math.sin(v);p=Math.sin(p*v)/_,o=Math.sin(o*v)/_,l=l*p+h*o,c=c*p+d*o,u=u*p+m*o,f=f*p+g*o}else{l=l*p+h*o,c=c*p+d*o,u=u*p+m*o,f=f*p+g*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-o*d,e[t+2]=c*m+u*d+o*h-l*f,e[t+3]=u*m-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new k,nu=new ti,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],g=s[0],A=s[3],p=s[6],v=s[1],_=s[4],y=s[7],E=s[2],M=s[5],x=s[8];return r[0]=a*g+o*v+l*E,r[3]=a*A+o*_+l*M,r[6]=a*p+o*y+l*x,r[1]=c*g+u*v+f*E,r[4]=c*A+u*_+f*M,r[7]=c*p+u*y+f*x,r[2]=h*g+d*v+m*E,r[5]=h*A+d*_+m*M,r[8]=h*p+d*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=t*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=f*g,e[1]=(s*c-u*n)*g,e[2]=(o*n-s*a)*g,e[3]=h*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new Je,iu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $A(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:e,whitePoint:n,transfer:Mr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var ht=$A();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=Sr("canvas")),Ss.width=e.width,Ss.height=e.height;let s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jl(s[a].image)):r.push(Jl(s[a]))}else r=Jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var tp=0,Kl=new k,gn=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=wt,a=Zn,o=Jn,l=Kt,c=i.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=er(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qs:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qs:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Uc;gn.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],g=l[2],A=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(m-A)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(m+A)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,E=(p+1)/2,M=(u+h)/4,x=(f+g)/4,b=(m+A)/4;return _>y&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((A-m)*(A-m)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(A-m)/v,this.y=(f-g)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vr=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,f,h,d,m,g,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,d,m,g,A)}set(e,t,n,s,r,a,o,l,c,u,f,h,d,m,g,A){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=g,p[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,m=o*u,g=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-g*c,t[9]=-o*l,t[2]=g-h*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,m=c*u,g=c*f;t[0]=h+g*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=g+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,m=c*u,g=c*f;t[0]=h-g*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=g-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,m=o*u,g=o*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+g,t[1]=l*f,t[5]=g*c+h,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,m=o*l,g=o*c;t[0]=l*u,t[4]=g-h*f,t[8]=m*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-g*f}else if(e.order==="XZY"){let h=a*l,d=a*c,m=o*l,g=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+g,t[5]=a*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*u,t[10]=g*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,ip)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Fi.crossVectors(n,En),Fi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Fi.crossVectors(n,En)),Fi.normalize(),ma.crossVectors(En,Fi),s[0]=Fi.x,s[4]=ma.x,s[8]=En.x,s[1]=Fi.y,s[5]=ma.y,s[9]=En.y,s[2]=Fi.z,s[6]=ma.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],g=n[6],A=n[10],p=n[14],v=n[3],_=n[7],y=n[11],E=n[15],M=s[0],x=s[4],b=s[8],V=s[12],R=s[1],I=s[5],U=s[9],Q=s[13],T=s[2],z=s[6],O=s[10],P=s[14],j=s[3],G=s[7],K=s[11],ee=s[15];return r[0]=a*M+o*R+l*T+c*j,r[4]=a*x+o*I+l*z+c*G,r[8]=a*b+o*U+l*O+c*K,r[12]=a*V+o*Q+l*P+c*ee,r[1]=u*M+f*R+h*T+d*j,r[5]=u*x+f*I+h*z+d*G,r[9]=u*b+f*U+h*O+d*K,r[13]=u*V+f*Q+h*P+d*ee,r[2]=m*M+g*R+A*T+p*j,r[6]=m*x+g*I+A*z+p*G,r[10]=m*b+g*U+A*O+p*K,r[14]=m*V+g*Q+A*P+p*ee,r[3]=v*M+_*R+y*T+E*j,r[7]=v*x+_*I+y*z+E*G,r[11]=v*b+_*U+y*O+E*K,r[15]=v*V+_*Q+y*P+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],g=e[7],A=e[11],p=e[15],v=l*d-c*h,_=o*d-c*f,y=o*h-l*f,E=a*d-c*u,M=a*h-l*u,x=a*f-o*u;return t*(g*v-A*_+p*y)-n*(m*v-A*E+p*M)+s*(m*_-g*E+p*x)-r*(m*y-g*M+A*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],g=e[13],A=e[14],p=e[15],v=t*o-n*a,_=t*l-s*a,y=t*c-r*a,E=n*l-s*o,M=n*c-r*o,x=s*c-r*l,b=u*g-f*m,V=u*A-h*m,R=u*p-d*m,I=f*A-h*g,U=f*p-d*g,Q=h*p-d*A,T=v*Q-_*U+y*I+E*R-M*V+x*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/T;return e[0]=(o*Q-l*U+c*I)*z,e[1]=(s*U-n*Q-r*I)*z,e[2]=(g*x-A*M+p*E)*z,e[3]=(h*M-f*x-d*E)*z,e[4]=(l*R-a*Q-c*V)*z,e[5]=(t*Q-s*R+r*V)*z,e[6]=(A*y-m*x-p*_)*z,e[7]=(u*x-h*y+d*_)*z,e[8]=(a*U-o*R+c*b)*z,e[9]=(n*R-t*U-r*b)*z,e[10]=(m*M-g*y+p*v)*z,e[11]=(f*y-u*M-d*v)*z,e[12]=(o*V-a*I-l*b)*z,e[13]=(t*I-n*V+s*b)*z,e[14]=(g*_-m*E-A*v)*z,e[15]=(u*E-f*_+h*v)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,g=a*u,A=a*f,p=o*f,v=l*c,_=l*u,y=l*f,E=n.x,M=n.y,x=n.z;return s[0]=(1-(g+p))*E,s[1]=(d+y)*E,s[2]=(m-_)*E,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(h+p))*M,s[6]=(A+v)*M,s[7]=0,s[8]=(m+_)*x,s[9]=(A-v)*x,s[10]=(1-(h+g))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,u=1/o,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===Un)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===wr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===Un)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===wr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new k,Gn=new qe,np=new k(0,0,0),ip=new k(1,1,1),Fi=new k,ma=new k,En=new k,ru=new qe,au=new ti,Oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sp=0,ou=new k,Cs=new ti,di=new qe,ga=new k,Ar=new k,rp=new k,ap=new ti,lu=new k(1,0,0),cu=new k(0,1,0),hu=new k(0,0,1),uu={type:"added"},op={type:"removed"},Rs={type:"childadded",child:null},jl={type:"childremoved",child:null},wn=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Oi,n=new ti,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Je}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return ou.copy(e).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Ar,ga,this.up):di.lookAt(ga,Ar,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(di),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wn.DEFAULT_UP=new k(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let A=t.getJointPose(g,n),p=this._getHandJoint(c,g);A!==null&&(p.matrix.fromArray(A.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=A.radius),p.visible=A!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},va={h:0,s:0,l:0};function $l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Xc(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$l(a,r,e+1/3),this.g=$l(a,r,e),this.b=$l(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=Af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return ht.workingToColorSpace(ln.copy(this),e),Math.round(ot(ln.r*255,0,255))*65536+Math.round(ot(ln.g*255,0,255))*256+Math.round(ot(ln.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Mn){ht.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(va);let n=Er(Ui.h,va.h,t),s=Er(Ui.s,va.s,t),r=Er(Ui.l,va.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ze;ze.NAMES=Af;var _i=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new k,Ai=new k,ec=new k,pi=new k,Ts=new k,Is=new k,fu=new k,tc=new k,nc=new k,ic=new k,sc=new At,rc=new At,ac=new At,Ni=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),Ai.subVectors(n,t),ec.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(Ai),l=Wn.dot(ec),c=Ai.dot(Ai),u=Ai.dot(ec),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return sc.setScalar(0),rc.setScalar(0),ac.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),ac.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sc,r.x),a.addScaledVector(rc,r.y),a.addScaledVector(ac,r.z),a}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),Ai.subVectors(e,t),Wn.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Wn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,n),Is.subVectors(r,n),tc.subVectors(e,n);let l=Ts.dot(tc),c=Is.dot(tc);if(l<=0&&c<=0)return t.copy(n);nc.subVectors(e,s);let u=Ts.dot(nc),f=Is.dot(nc);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ts,a);ic.subVectors(e,r);let d=Ts.dot(ic),m=Is.dot(ic);if(m>=0&&d<=m)return t.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Is,o);let A=u*m-d*f;if(A<=0&&f-u>=0&&d-m>=0)return fu.subVectors(r,s),o=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(fu,o);let p=1/(A+g+h);return a=g*p,o=h*p,t.copy(n).addScaledVector(Ts,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ot=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),ya.subVectors(this.max,pr),Bs.subVectors(e.a,pr),Fs.subVectors(e.b,pr),Us.subVectors(e.c,pr),Di.subVectors(Fs,Bs),Pi.subVectors(Us,Fs),ns.subVectors(Bs,Us);let t=[0,-Di.z,Di.y,0,-Pi.z,Pi.y,0,-ns.z,ns.y,Di.z,0,-Di.x,Pi.z,0,-Pi.x,ns.z,0,-ns.x,-Di.y,Di.x,0,-Pi.y,Pi.x,0,-ns.y,ns.x,0];return!oc(t,Bs,Fs,Us,ya)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,Bs,Fs,Us,ya))?!1:(_a.crossVectors(Di,Pi),t=[_a.x,_a.y,_a.z],oc(t,Bs,Fs,Us,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new k,new k,new k,new k,new k,new k,new k,new k],Xn=new k,xa=new Ot,Bs=new k,Fs=new k,Us=new k,Di=new k,Pi=new k,ns=new k,pr=new k,ya=new k,_a=new k,is=new k;function oc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=e.dot(is),c=t.dot(is),u=n.dot(is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var vi=cp();function cp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function hp(i){Math.abs(i)>65504&&Xe("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),vi.floatView[0]=i;let e=vi.uint32View[0],t=e>>23&511;return vi.baseTable[t]+((e&8388607)>>vi.shiftTable[t])}function up(i){let e=i>>10;return vi.uint32View[0]=vi.mantissaTable[vi.offsetTable[e]+(i&1023)]+vi.exponentTable[e],vi.floatView[0]}var os=class{static toHalfFloat(e){return hp(e)}static fromHalfFloat(e){return up(e)}},Nt=new k,Ea=new We,fp=0,Mt=class extends ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=of,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ff(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):df(e,this.array)}};var Cr=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rr=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dp=new Ot,mr=new k,lc=new k,Ft=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(lc)),this.expandByPoint(mr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ap=0,Bn=new qe,cc=new wn,Ds=new k,bn=new Ot,gr=new Ot,qt=new k,Et=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(PA(e)?Rr:Cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(bn.min,gr.min),bn.expandByPoint(qt),qt.addVectors(bn.max,gr.max),bn.expandByPoint(qt)):(bn.expandByPoint(gr.min),bn.expandByPoint(gr.max))}bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qt.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(e,c),qt.add(Ds)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let V=0;V<n.count;V++)o[V]=new k,l[V]=new k;let u=new k,f=new k,h=new k,d=new We,m=new We,g=new We,A=new k,p=new k;function v(V,R,I){c[V]=c[R]=c[I]=1,u.fromBufferAttribute(n,V),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,I),d.fromBufferAttribute(r,V),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,I),f.sub(u),h.sub(u),m.sub(d),g.sub(d);let U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(A.copy(f).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(U),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(U),o[V].add(A),o[R].add(A),o[I].add(A),l[V].add(p),l[R].add(p),l[I].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let V=0,R=_.length;V<R;++V){let I=_[V],U=I.start,Q=I.count;for(let T=U,z=U+Q;T<z;T+=3)v(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let y=new k,E=new k,M=new k,x=new k;function b(V){M.fromBufferAttribute(s,V),x.copy(M);let R=o[V];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),E.crossVectors(x,R);let U=E.dot(l[V])<0?-1:1;a.setXYZW(V,y.x,y.y,y.z,U)}for(let V=0,R=n.count;V<R;++V)c[V]&&b(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,f=new k;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),g=e.getX(h+1),A=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,A),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let g=0,A=l.length;g<A;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*u;for(let p=0;p<u;p++)h[m++]=c[d++]}return new Mt(h,u,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hc=new k,pp=new k,mp=new Je,Yn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hc.subVectors(n,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mp.getNormalMatrix(e),s=this.coplanarPoint(hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gp=0,zi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Xi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=wc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gi=new k,uc=new k,ba=new k,Ma=new k,qs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uc.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(uc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ba),o=Ma.dot(this.direction),l=-Ma.dot(ba),c=Ma.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let g=1/u;f*=g,h*=g,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uc).addScaledVector(ba,h),d}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,m=t.x-a.x,g=t.y-a.y,A=t.z-a.z,p=n.x-a.x,v=n.y-a.y,_=n.z-a.z,y=Math.abs(l),E=Math.abs(c),M=Math.abs(u),x,b,V,R,I,U,Q,T,z,O,P,j;if(y>=E&&y>=M?(V=l,U=f,z=m,j=p,l>=0?(x=c,b=u,R=h,I=d,Q=g,T=A,O=v,P=_):(x=u,b=c,R=d,I=h,Q=A,T=g,O=_,P=v)):E>=M?(V=c,U=h,z=g,j=v,c>=0?(x=u,b=l,R=d,I=f,Q=A,T=m,O=_,P=p):(x=l,b=u,R=f,I=d,Q=m,T=A,O=p,P=_)):(V=u,U=d,z=A,j=_,u>=0?(x=l,b=c,R=f,I=h,Q=m,T=g,O=p,P=v):(x=c,b=l,R=h,I=f,Q=g,T=m,O=v,P=p)),V===0)return null;let G=x/V,K=b/V,ee=1/V,de=R-G*U,Se=I-K*U,L=Q-G*z,B=T-K*z,H=O-G*j,te=P-K*j,Z=H*B-te*L,le=de*te-Se*H,Ge=L*Se-B*de;if(s){if(Z<0||le<0||Ge<0)return null}else if((Z<0||le<0||Ge<0)&&(Z>0||le>0||Ge>0))return null;let ye=Z+le+Ge;if(ye===0)return null;let je=ee*(Z*U+le*z+Ge*j);return(ye>0?je<0:je>0)?null:this.at(je/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},du=new qe,ss=new qs,wa=new Ft,Au=new k,Sa=new k,Va=new k,Ca=new k,fc=new k,Ra=new k,pu=new k,Ta=new k,at=class extends wn{constructor(e=new Et,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(fc.fromBufferAttribute(f,e),a?Ra.addScaledVector(fc,u):Ra.addScaledVector(fc.sub(t),u))}t.add(Ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(wa.containsPoint(ss.origin)===!1&&(ss.intersectSphere(wa,Au)===null||ss.origin.distanceToSquared(Au)>(e.far-e.near)**2))&&(du.copy(r).invert(),ss.copy(e.ray).applyMatrix4(du),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){let A=h[m],p=a[A.materialIndex],v=Math.max(A.start,d.start),_=Math.min(o.count,Math.min(A.start+A.count,d.start+d.count));for(let y=v,E=_;y<E;y+=3){let M=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=Ia(this,p,e,n,c,u,f,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let A=m,p=g;A<p;A+=3){let v=o.getX(A),_=o.getX(A+1),y=o.getX(A+2);s=Ia(this,a,e,n,c,u,f,v,_,y),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){let A=h[m],p=a[A.materialIndex],v=Math.max(A.start,d.start),_=Math.min(l.count,Math.min(A.start+A.count,d.start+d.count));for(let y=v,E=_;y<E;y+=3){let M=y,x=y+1,b=y+2;s=Ia(this,p,e,n,c,u,f,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let A=m,p=g;A<p;A+=3){let v=A,_=A+1,y=A+2;s=Ia(this,a,e,n,c,u,f,v,_,y),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}}};function vp(i,e,t,n,s,r,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ni,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:i}}function Ia(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Sa),i.getVertexPosition(l,Va),i.getVertexPosition(c,Ca);let u=vp(i,e,t,n,Sa,Va,Ca,pu);if(u){let f=new k;Ni.getBarycoord(pu,Sa,Va,Ca,f),s&&(u.uv=Ni.getInterpolatedAttribute(s,o,l,c,f,new We)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,o,l,c,f,new We)),a&&(u.normal=Ni.getInterpolatedAttribute(a,o,l,c,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Ni.getNormal(Sa,Va,Ca,h.normal),u.face=h,u.barycoord=f}return u}var vn=class extends gn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Zt,u=Zt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new qe,mu=new qe,Ba=[],gu=new Ot,xp=new qe,vr=new at,xr=new Ft,ls=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ot),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),gu.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ft),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),xr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),mu.multiplyMatrices(n,Ps),vr.matrixWorld=mu,vr.raycast(e,Ba);for(let a=0,o=Ba.length;a<o;a++){let l=Ba[a];l.instanceId=r,l.object=this,t.push(l)}Ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(s*this.count),s,this.count,ii,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rs=new Ft,yp=new We(.5,.5),Fa=new k,Dn=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],g=r[9],A=r[10],p=r[11],v=r[12],_=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-u,p-m,E-v).normalize(),s[1].setComponents(c+a,d+u,p+m,E+v).normalize(),s[2].setComponents(c+o,d+f,p+g,E+_).normalize(),s[3].setComponents(c-o,d-f,p-g,E-_).normalize(),n)s[4].setComponents(l,h,A,y).normalize(),s[5].setComponents(c-l,d-h,p-A,E-y).normalize();else if(s[4].setComponents(c-l,d-h,p-A,E-y).normalize(),t===Un)s[5].setComponents(c+l,d+h,p+A,E+y).normalize();else if(t===wr)s[5].setComponents(l,h,A,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=yp.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fa.x=s.normal.x>0?e.max.x:e.min.x,Fa.y=s.normal.y>0?e.max.y:e.min.y,Fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new qe,$a=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Dn),n[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Dn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var eo=class extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xu=new qe,gc=new qs,Ua=new Ft,Da=new k,Ei=class extends wn{constructor(e=new Et,t=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;xu.copy(s).invert(),gc.copy(e.ray).applyMatrix4(xu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,g=d;m<g;m++){let A=c.getX(m);Da.fromBufferAttribute(f,A),yu(Da,A,l,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,g=d;m<g;m++)Da.fromBufferAttribute(f,m),yu(Da,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yu(i,e,t,n,s,r,a){let o=gc.distanceSqToPoint(i);if(o<t){let l=new k;gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Tr=class extends gn{constructor(e=[],t=ds,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Sn=class extends gn{constructor(e,t,n=pn,s,r,a,o=Zt,l=Zt,c,u=yi,f=1){if(u!==yi&&u!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ir=class extends Sn{constructor(e,t=pn,n=ds,s,r,a=Zt,o=Zt,l,c=yi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Br=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zs=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2));function m(g,A,p,v,_,y,E,M,x,b,V){let R=y/x,I=E/b,U=y/2,Q=E/2,T=M/2,z=x+1,O=b+1,P=0,j=0,G=new k;for(let K=0;K<O;K++){let ee=K*I-Q;for(let de=0;de<z;de++){let Se=de*R-U;G[g]=Se*v,G[A]=ee*_,G[p]=T,c.push(G.x,G.y,G.z),G[g]=0,G[A]=0,G[p]=M>0?1:-1,u.push(G.x,G.y,G.z),f.push(de/x),f.push(1-K/b),P+=1}}for(let K=0;K<b;K++)for(let ee=0;ee<x;ee++){let de=h+ee+z*K,Se=h+ee+z*(K+1),L=h+(ee+1)+z*(K+1),B=h+(ee+1)+z*K;l.push(de,Se,B),l.push(Se,L,B),j+=6}o.addGroup(d,j,V),d+=j,h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fr=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,u=new We;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ur=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,g=[],A=n/2,p=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(d,2));function v(){let y=new k,E=new k,M=0,x=(t-e)/n;for(let b=0;b<=r;b++){let V=[],R=b/r,I=R*(t-e)+e;for(let U=0;U<=s;U++){let Q=U/s,T=Q*l+o,z=Math.sin(T),O=Math.cos(T);E.x=I*z,E.y=-R*n+A,E.z=I*O,f.push(E.x,E.y,E.z),y.set(z,x,O).normalize(),h.push(y.x,y.y,y.z),d.push(Q,1-R),V.push(m++)}g.push(V)}for(let b=0;b<s;b++)for(let V=0;V<r;V++){let R=g[V][b],I=g[V+1][b],U=g[V+1][b+1],Q=g[V][b+1];(e>0||V!==0)&&(u.push(R,I,Q),M+=3),(t>0||V!==r-1)&&(u.push(I,U,Q),M+=3)}c.addGroup(p,M,0),p+=M}function _(y){let E=m,M=new We,x=new k,b=0,V=y===!0?e:t,R=y===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,A*R,0),h.push(0,R,0),d.push(.5,.5),m++;let I=m;for(let U=0;U<=s;U++){let T=U/s*l+o,z=Math.cos(T),O=Math.sin(T);x.x=V*O,x.y=A*R,x.z=V*z,f.push(x.x,x.y,x.z),h.push(0,R,0),M.x=z*.5+.5,M.y=O*.5*R+.5,d.push(M.x,M.y),m++}for(let U=0;U<s;U++){let Q=E+U,T=I+U;y===!0?u.push(T,T+1,Q):u.push(T+1,T,Q),b+=3}c.addGroup(p,b,y===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dr=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new k,y=new k,E=new k;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],y),d(t[M+2],E),l(_,y,E,v)}function l(v,_,y,E){let M=E+1,x=[];for(let b=0;b<=M;b++){x[b]=[];let V=v.clone().lerp(y,b/M),R=_.clone().lerp(y,b/M),I=M-b;for(let U=0;U<=I;U++)U===0&&b===M?x[b][U]=V:x[b][U]=V.clone().lerp(R,U/I)}for(let b=0;b<M;b++)for(let V=0;V<2*(M-b)-1;V++){let R=Math.floor(V/2);V%2===0?(h(x[b][R+1]),h(x[b+1][R]),h(x[b][R])):(h(x[b][R+1]),h(x[b+1][R+1]),h(x[b+1][R]))}}function c(v){let _=new k;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){let v=new k;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=A(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(y,1-E)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],E=a[v+4],M=Math.max(_,y,E),x=Math.min(_,y,E);M>.9&&x<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let v=new k,_=new k,y=new k,E=new k,M=new We,x=new We,b=new We;for(let V=0,R=0;V<r.length;V+=9,R+=6){v.set(r[V+0],r[V+1],r[V+2]),_.set(r[V+3],r[V+4],r[V+5]),y.set(r[V+6],r[V+7],r[V+8]),M.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),E.copy(v).add(_).add(y).divideScalar(3);let I=A(E);g(M,R+0,v,I),g(x,R+2,_,I),g(b,R+4,y,I)}}function g(v,_,y,E){E<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=E/2/Math.PI+.5)}function A(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var cs=class i extends Dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Pr=class i extends Dr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vn=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],m=[],g=[],A=[];for(let p=0;p<u;p++){let v=p*h-a;for(let _=0;_<c;_++){let y=_*f-r;m.push(y,-v,0),g.push(0,0,1),A.push(_/o),A.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,y=v+c*(p+1),E=v+1+c*(p+1),M=v+1+c*p;d.push(_,y,M),d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_u(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _p(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var pf={clone:ps,merge:hn},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=_p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},to=class extends ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var no=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},io=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},so=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=e,o=2*t-n;break;case mc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:a=e,l=2*n-t;break;case mc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),g=m*m,A=g*m,p=-h*A+2*h*g-h*m,v=(1+h)*A+(-1.5-2*h)*g+(-.5+h)*m+1,_=(-1-d)*A+(1.5+d)*g+.5*m,y=d*A-d*g;for(let E=0;E!==o;++E)r[E]=p*a[u+E]+v*a[c+E]+_*a[l+E]+y*a[f+E];return r}},ro=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},ao=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oo=class extends Qi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),g=1-m;for(let A=0;A!==o;++A)r[A]=a[c+A]*g+a[l+A]*m;return r}let h=o*2,d=e-1;for(let m=0;m!==o;++m){let g=a[c+m],A=a[l+m],p=d*h+m*2,v=f[p],_=f[p+1],y=e*h+m*2,E=u[y],M=u[y+1],x=wp(n,t,v,E,s);r[m]=mf(x,g,_,M,A)}return r}};function mf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=mf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Mp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Pa(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break;case dc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Pa(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Pa(this.settings)&&(bu(this.settings.inTangents,e),bu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&LA(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let g=t[f+m];if(g!==t[h+m]||g!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Za;var Hi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=br;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="color";var co=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};co.prototype.ValueTypeName="number";var ho=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=br;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="vector";var fo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gf=new fo,Ao=class{constructor(e){this.manager=e!==void 0?e:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var La=new k,Na=new ti,$n=new k,Nr=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(La,Na,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Na,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(La,Na,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Na,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new k,Mu=new We,wu=new We,en=class extends Nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Mu,wu),t.subVectors(wu,Mu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wi=class extends Nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var qn=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ns=-90,Os=1,Js=class extends wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ns,Os,e,t);s.layers=this.layers,this.add(s);let r=new en(Ns,Os,e,t);r.layers=this.layers,this.add(r);let a=new en(Ns,Os,e,t);a.layers=this.layers,this.add(a);let o=new en(Ns,Os,e,t);o.layers=this.layers,this.add(o);let l=new en(Ns,Os,e,t);l.layers=this.layers,this.add(l);let c=new en(Ns,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},po=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jc="\\[\\]\\.:\\/",Sp=new RegExp("["+Jc+"]","g"),Kc="[^"+Jc+"]",Vp="[^"+Jc.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Kc),Rp=/(WCOD+)?/.source.replace("WCOD",Vp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),Bp=new RegExp("^"+Cp+Rp+Tp+Ip+"$"),Fp=["material","materials","bones","map"],vc=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(e){let t=Bp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=vc;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qv=new Float32Array(1);var Su=new qe,Or=class{constructor(e,t,n=0,s=1/0){this.ray=new qs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Su.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(e,t=!0,n=[]){return xc(e,this,n,t),n.sort(Vu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xc(e[s],this,n,t);return n.sort(Vu),n}};function Vu(i,e){return i.distance-e.distance}function xc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xc(r[a],e,t,!0)}}var yc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function jc(i,e,t,n){let s=Up(n);switch(t){case Oc:return i*e;case ii:return i*e/s.components*s.byteLength;case Eo:return i*e/s.components*s.byteLength;case Nn:return i*e*2/s.components*s.byteLength;case bo:return i*e*2/s.components*s.byteLength;case zc:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case Mo:return i*e*4/s.components*s.byteLength;case Qr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:case Co:return Math.max(i,16)*Math.max(e,8)/4;case wo:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Ro:case To:case Bo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:case Xr:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zo:case Jo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yr:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Up(i){switch(i){case Kt:case Dc:return{byteLength:1,components:1};case $s:case Pc:case cn:return{byteLength:2,components:1};case yo:case _o:return{byteLength:2,components:4};case pn:case xo:case Ln:return{byteLength:4,components:1};case Lc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Of(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pp(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],g=f[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++h,f[h]=g)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let g=f[d];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,am=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,om=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Cm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Um=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,I0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,H0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,G0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,W0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,K0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ig=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,og=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ug=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ag=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:Lp,alphahash_pars_fragment:Np,alphamap_fragment:Op,alphamap_pars_fragment:zp,alphatest_fragment:kp,alphatest_pars_fragment:Qp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:Yp,beginnormal_vertex:qp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:Kp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:em,clipping_planes_vertex:tm,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:fm,colorspace_pars_fragment:dm,envmap_fragment:Am,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Cm,envmap_vertex:vm,fog_vertex:xm,fog_pars_vertex:ym,fog_fragment:_m,fog_pars_fragment:Em,gradientmap_pars_fragment:bm,lightmap_pars_fragment:Mm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Sm,lights_pars_begin:Vm,lights_toon_fragment:Rm,lights_toon_pars_fragment:Tm,lights_phong_fragment:Im,lights_phong_pars_fragment:Bm,lights_physical_fragment:Fm,lights_physical_pars_fragment:Um,lights_fragment_begin:Dm,lights_fragment_maps:Pm,lights_fragment_end:Lm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Qm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:qm,morphinstance_vertex:Zm,morphcolor_vertex:Jm,morphnormal_vertex:Km,morphtarget_pars_vertex:jm,morphtarget_vertex:$m,normal_fragment_begin:e0,normal_fragment_maps:t0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:h0,packing:u0,premultiplied_alpha_fragment:f0,project_vertex:d0,dithering_fragment:A0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:v0,shadowmap_pars_vertex:x0,shadowmap_vertex:y0,shadowmask_pars_fragment:_0,skinbase_vertex:E0,skinning_pars_vertex:b0,skinning_vertex:M0,skinnormal_vertex:w0,specularmap_fragment:S0,specularmap_pars_fragment:V0,tonemapping_fragment:C0,tonemapping_pars_fragment:R0,transmission_fragment:T0,transmission_pars_fragment:I0,uv_pars_fragment:B0,uv_pars_vertex:F0,uv_vertex:U0,worldpos_vertex:D0,background_vert:P0,background_frag:L0,backgroundCube_vert:N0,backgroundCube_frag:O0,cube_vert:z0,cube_frag:k0,depth_vert:Q0,depth_frag:H0,distance_vert:G0,distance_frag:W0,equirect_vert:X0,equirect_frag:Y0,linedashed_vert:q0,linedashed_frag:Z0,meshbasic_vert:J0,meshbasic_frag:K0,meshlambert_vert:j0,meshlambert_frag:$0,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:Ag,sprite_frag:pg},we={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ri={basic:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:hn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:hn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ze(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:hn([we.points,we.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:hn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:hn([we.common,we.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:hn([we.sprite,we.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:hn([we.common,we.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:hn([we.lights,we.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ri.physical={uniforms:hn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var tl={r:0,b:0,g:0},mg=new qe,zf=new Je;zf.set(-1,0,0,0,1,0,0,0,1);function gg(i,e,t,n,s,r){let a=new ze(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function d(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let y=v.backgroundBlurriness>0;_=e.get(_,y)}return _}function m(v){let _=!1,y=d(v);y===null?A(a,o):y&&y.isColor&&(A(y,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,_){let y=d(_);y&&y.isCubeTexture?(c===void 0&&(c=new at(new Zs(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:ps(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zf),c.material.toneMapped=ht.getTransfer(y.colorSpace)!==_t,(u!==y||f!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new at(new Vn(2,2),new ft({name:"BackgroundMaterial",uniforms:ps(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ht.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function A(v,_){v.getRGB(tl,Zc(i)),t.buffers.color.setClear(tl.r,tl.g,tl.b,_,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,A(a,o)},render:m,addToRenderList:g,dispose:p}}function vg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(I,U,Q,T,z){let O=!1,P=f(I,T,Q,U);r!==P&&(r=P,c(r.object)),O=d(I,T,Q,z),O&&m(I,T,Q,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(I,U,Q,T),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,U,Q,T){let z=T.wireframe===!0,O=n[U.id];O===void 0&&(O={},n[U.id]=O);let P=I.isInstancedMesh===!0?I.id:0,j=O[P];j===void 0&&(j={},O[P]=j);let G=j[Q.id];G===void 0&&(G={},j[Q.id]=G);let K=G[z];return K===void 0&&(K=h(l()),G[z]=K),K}function h(I){let U=[],Q=[],T=[];for(let z=0;z<t;z++)U[z]=0,Q[z]=0,T[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Q,attributeDivisors:T,object:I,attributes:{},index:null}}function d(I,U,Q,T){let z=r.attributes,O=U.attributes,P=0,j=Q.getAttributes();for(let G in j)if(j[G].location>=0){let ee=z[G],de=O[G];if(de===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),ee===void 0||ee.attribute!==de||de&&ee.data!==de.data)return!0;P++}return r.attributesNum!==P||r.index!==T}function m(I,U,Q,T){let z={},O=U.attributes,P=0,j=Q.getAttributes();for(let G in j)if(j[G].location>=0){let ee=O[G];ee===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor));let de={};de.attribute=ee,ee&&ee.data&&(de.data=ee.data),z[G]=de,P++}r.attributes=z,r.attributesNum=P,r.index=T}function g(){let I=r.newAttributes;for(let U=0,Q=I.length;U<Q;U++)I[U]=0}function A(I){p(I,0)}function p(I,U){let Q=r.newAttributes,T=r.enabledAttributes,z=r.attributeDivisors;Q[I]=1,T[I]===0&&(i.enableVertexAttribArray(I),T[I]=1),z[I]!==U&&(i.vertexAttribDivisor(I,U),z[I]=U)}function v(){let I=r.newAttributes,U=r.enabledAttributes;for(let Q=0,T=U.length;Q<T;Q++)U[Q]!==I[Q]&&(i.disableVertexAttribArray(Q),U[Q]=0)}function _(I,U,Q,T,z,O,P){P===!0?i.vertexAttribIPointer(I,U,Q,z,O):i.vertexAttribPointer(I,U,Q,T,z,O)}function y(I,U,Q,T){g();let z=T.attributes,O=Q.getAttributes(),P=U.defaultAttributeValues;for(let j in O){let G=O[j];if(G.location>=0){let K=z[j];if(K===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let ee=K.normalized,de=K.itemSize,Se=e.get(K);if(Se===void 0)continue;let L=Se.buffer,B=Se.type,H=Se.bytesPerElement,te=B===i.INT||B===i.UNSIGNED_INT||K.gpuType===xo;if(K.isInterleavedBufferAttribute){let Z=K.data,le=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Ge=K.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let ye=0;ye<G.locationSize;ye++)p(G.location+ye,Z.meshPerAttribute);I.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ye=0;ye<G.locationSize;ye++)A(G.location+ye);i.bindBuffer(i.ARRAY_BUFFER,L);for(let ye=0;ye<G.locationSize;ye++)_(G.location+ye,de/G.locationSize,B,ee,le*H,(Ge+de/G.locationSize*ye)*H,te)}else{if(K.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)p(G.location+Z,K.meshPerAttribute);I.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Z=0;Z<G.locationSize;Z++)A(G.location+Z);i.bindBuffer(i.ARRAY_BUFFER,L);for(let Z=0;Z<G.locationSize;Z++)_(G.location+Z,de/G.locationSize,B,ee,de*H,de/G.locationSize*Z*H,te)}}else if(P!==void 0){let ee=P[j];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(G.location,ee);break;case 3:i.vertexAttrib3fv(G.location,ee);break;case 4:i.vertexAttrib4fv(G.location,ee);break;default:i.vertexAttrib1fv(G.location,ee)}}}}v()}function E(){V();for(let I in n){let U=n[I];for(let Q in U){let T=U[Q];for(let z in T){let O=T[z];for(let P in O)u(O[P].object),delete O[P];delete T[z]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let Q in U){let T=U[Q];for(let z in T){let O=T[z];for(let P in O)u(O[P].object),delete O[P];delete T[z]}}delete n[I.id]}function x(I){for(let U in n){let Q=n[U];for(let T in Q){let z=Q[T];if(z[I.id]===void 0)continue;let O=z[I.id];for(let P in O)u(O[P].object),delete O[P];delete z[I.id]}}}function b(I){for(let U in n){let Q=n[U],T=I.isInstancedMesh===!0?I.id:0,z=Q[T];if(z!==void 0){for(let O in z){let P=z[O];for(let j in P)u(P[j].object),delete P[j];delete z[O]}delete Q[T],Object.keys(Q).length===0&&delete n[U]}}}function V(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:A,disableUnusedAttributes:v}}function xg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Jn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Kt&&x!==Ln&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:A,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,maxSamples:E,samples:M}}function _g(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,g=f.clipIntersection,A=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!A)r?u(null):c();else{let v=r?0:n,_=v*4,y=p.clippingState||null;l.value=y,y=u(m,h,_,d);for(let E=0;E!==_;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){let g=f!==null?f.length:0,A=null;if(g!==0){if(A=l.value,m!==!0||A===null){let p=d+g*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(A===null||A.length<p)&&(A=new Float32Array(p));for(let _=0,y=d;_!==g;++_,y+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(A,y),A[y+3]=a.constant}l.value=A,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,A}}var jr=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zs(5,5,5),r=new ft({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:hs});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=wt),new Js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vf=256,Eg=3,bg=20,kf=256,Qf=16,Mg=3,wg=new k,Sg=new ze,il=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Js(1,10,null),this._boxMesh=new at(new Zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=wg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(Sg));let A=new Js(n,s,u);return A.position.copy(o),A.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vf,Yc(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===js?this._setSize(e.image.length===0?vf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xf(e,!1,!1),n=Math.log2(e)-Eg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vg(),this._integrationMaterial=Cg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Mg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Rg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function xf(i,e,t){return new jr(i,{minFilter:Zn,generateMipmaps:e,type:cn,colorSpace:as,depthBuffer:t})}function $r(i,e,t){return new ft({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:An,blending:hs,depthTest:!1,depthWrite:!1})}function Vg(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cg(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rg(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yf(){return $r("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _f(){return $r("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===mo||d===go)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let g=new jr(m.height);return g.fromEquirectangularTexture(i,h),e.set(h,g),h.addEventListener("dispose",c),o(g.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===mo||d===go,g=d===ds||d===js;if(m||g){let A=t.get(h),p=A!==void 0?A.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new il(i)),A=m?n.fromEquirectangular(h,A):n.fromCubemap(h,A),A.texture.pmremVersion=h.pmremVersion,t.set(h,A),A.texture;if(A!==void 0)return A.texture;{let v=h.image;return m&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new il(i)),A=m?n.fromEquirectangular(h):n.fromCubemap(h),A.texture.pmremVersion=h.pmremVersion,t.set(h,A),h.addEventListener("dispose",u),A.texture):null}}}return h}function o(h,d){return d===mo?h.mapping=ds:d===go&&(h.mapping=js),h}function l(h){let d=0,m=6;for(let g=0;g<m;g++)h[g]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yr("WebGLRenderer: "+n+" extension not supported."),s}}}function Bg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let A in m.attributes)e.remove(m.attributes[A]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(e.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function u(m){let g=m.attributes;for(let A in g)e.update(g[A],i.ARRAY_BUFFER)}function f(m){let g=m.index,A=m.attributes.position,p=0;if(A===void 0)return;let v=g!==null?g.array.length:A.array.length/3-1,_=A.count>=65535?Rr:Cr,y=new _(Math.ceil(v/3)*6,1),E=y.array;if(g!==null){let x=g.array;p=g.version;for(let b=0,V=0;b<v;b+=3){let R=x[b+0],I=x[b+1],U=x[b+2];E[V++]=R,E[V++]=I,E[V++]=I,E[V++]=U,E[V++]=U,E[V++]=R}}else{p=A.version;for(let x=0,b=0;x<v;x+=3){let V=x+0,R=x+1,I=x+2;E[b++]=V,E[b++]=R,E[b++]=R,E[b++]=I,E[b++]=I,E[b++]=V}}y.version=p;let M=r.get(m);M&&e.remove(M),r.set(m,y)}function h(m){let g=r.get(m);if(g){let A=m.index;A!==null&&g.version<A.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Fg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let g=0;for(let A=0;A<d;A++)g+=h[A];t.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dg(i,e,t){let n=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let V=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",V)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,A=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let y=o.attributes.position.count*_,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*E*4*f),x=new Vr(M,y,E,f);x.type=Ln,x.needsUpdate=!0;let b=_*4;for(let R=0;R<f;R++){let I=A[R],U=p[R],Q=v[R],T=y*E*4*R;for(let z=0;z<I.count;z++){let O=z*b;d===!0&&(s.fromBufferAttribute(I,z),M[T+O+0]=s.x,M[T+O+1]=s.y,M[T+O+2]=s.z,M[T+O+3]=0),m===!0&&(s.fromBufferAttribute(U,z),M[T+O+4]=s.x,M[T+O+5]=s.y,M[T+O+6]=s.z,M[T+O+7]=0),g===!0&&(s.fromBufferAttribute(Q,z),M[T+O+8]=s.x,M[T+O+9]=s.y,M[T+O+10]=s.z,M[T+O+11]=Q.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new We(y,E)},n.set(o,h),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Pg(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Lg={[Vc]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Tc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function Ng(i,e,t,n,s,r){let a=new Jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Et;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let f=new to({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new at(u,f),d=new Wi(-1,1,1,-1,0,1),m=null,g=null,A=!1,p,v=null,_=[],y=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),l!==null&&l.setSize(E,M);for(let x=0;x<_.length;x++){let b=_[x];b.setSize&&b.setSize(E,M)}},this.setEffects=function(E){_=E,y=_.length>0&&_[0].isRenderPass===!0;let M=a.width,x=a.height;_.length>0&&o===null&&(o=new Jt(M,x,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new Jt(M,x,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&_.some(V=>V.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Sn(M,x),r===!0&&(c.format=bi,c.type=As)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let V=0;V<_.length;V++){let R=_[V];R.setSize&&R.setSize(M,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,M){if(A||E.toneMapping===Pn&&_.length===0)return!1;if(v=M,M!==null){let x=M.width,b=M.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return y===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Pn,!0},this.hasRenderPass=function(){return y},this.end=function(E,M){E.toneMapping=p,A=!0;let x=a,b=o;for(let V=0;V<_.length;V++){let R=_[V];R.enabled!==!1&&(R.render(E,b,x,M),R.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(m!==E.outputColorSpace||g!==E.toneMapping){m=E.outputColorSpace,g=E.toneMapping,f.defines={},ht.getTransfer(m)===_t&&(f.defines.SRGB_TRANSFER="");let V=Lg[g];V&&(f.defines[V]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(h,d),v=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Hf=new gn,Gf=new Sn(1,1),Wf=new Ir(1),Xf=new Vr,Yf=new ja,qf=new Tr,Ef=[],bf=[],Mf=new Float32Array(16),wf=new Float32Array(9),Sf=new Float32Array(4);function nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=bf[e];t===void 0&&(t=new Int32Array(e),bf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(kt(t,n))return;Sf.set(n),i.uniformMatrix2fv(this.addr,!1,Sf),Qt(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(kt(t,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),Qt(t,n)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(kt(t,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),Qt(t,n)}}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function al(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function e1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(Gf):r=Hf,t.setTexture2D(e||r,s)}function t1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yf,s)}function n1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(Wf):r=qf,t.setTextureCube(e||r,s)}function i1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xf,s)}function s1(i){switch(i){case 5126:return Og;case 35664:return zg;case 35665:return kg;case 35666:return Qg;case 35674:return Hg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return Yg;case 35668:case 35672:return qg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function r1(i,e){i.uniform1fv(this.addr,e)}function a1(i,e){let t=nr(e,this.size,2);i.uniform2fv(this.addr,t)}function o1(i,e){let t=nr(e,this.size,3);i.uniform3fv(this.addr,t)}function l1(i,e){let t=nr(e,this.size,4);i.uniform4fv(this.addr,t)}function c1(i,e){let t=nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h1(i,e){let t=nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u1(i,e){let t=nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f1(i,e){i.uniform1iv(this.addr,e)}function d1(i,e){i.uniform2iv(this.addr,e)}function A1(i,e){i.uniform3iv(this.addr,e)}function p1(i,e){i.uniform4iv(this.addr,e)}function m1(i,e){i.uniform1uiv(this.addr,e)}function g1(i,e){i.uniform2uiv(this.addr,e)}function v1(i,e){i.uniform3uiv(this.addr,e)}function x1(i,e){i.uniform4uiv(this.addr,e)}function y1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=al(Gf):a=Hf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yf,r[a])}function E1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=al(Wf):a=qf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function b1(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xf,r[a])}function M1(i){switch(i){case 5126:return r1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return A1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return v1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return b1}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s1(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M1(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function Vf(i,e){i.seq.push(e),i.map[e.id]=e}function w1(i,e,t){let n=i.name,s=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),a=$c.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vf(t,c===void 0?new th(o,i,e):new nh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new ih(o),Vf(t,f)),t=f}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);w1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Cf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var S1=37297,V1=0;function C1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Rf=new Je;function R1(i){ht._getMatrix(Rf,ht.workingColorSpace,i);let e=`mat3( ${Rf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Mr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+C1(i.getShaderSource(e),o)}else return r}function T1(i,e){let t=R1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I1={[Vc]:"Linear",[Cc]:"Reinhard",[Rc]:"Cineon",[Tc]:"ACESFilmic",[Bc]:"AgX",[Fc]:"Neutral",[Ic]:"Custom"};function B1(i,e){let t=I1[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new k;function F1(){ht.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function D1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Kr(i){return i!==""}function If(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(L1,N1)}function N1(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sh(t)}var O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(O1,z1)}function z1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var k1={[zr]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function Q1(i){return k1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H1={[js]:"ENVMAP_MODE_REFRACTION"};function G1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W1={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function X1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W1[i.combine]||"ENVMAP_BLENDING_NONE"}function Y1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Q1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=G1(t),f=X1(t),h=U1(t),d=D1(r),m=s.createProgram(),g,A,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Kr).join(`
`),g.length>0&&(g+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Kr).join(`
`),A.length>0&&(A+=`
`)):(g=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),A=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Pn?B1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,T1("linearToOutputTexel",t.outputColorSpace),F1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=sh(a),a=If(a,t),a=Bf(a,t),o=sh(o),o=If(o,t),o=Bf(o,t),a=Ff(a),o=Ff(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let v=p+g+a,_=p+A+o,y=Cf(s,s.VERTEX_SHADER,v),E=Cf(s,s.FRAGMENT_SHADER,_);s.attachShader(m,y),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(y)||"",Q=s.getShaderInfoLog(E)||"",T=I.trim(),z=U.trim(),O=Q.trim(),P=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,E);else{let G=Tf(s,y,"vertex"),K=Tf(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+T+`
`+G+`
`+K)}else T!==""?Xe("WebGLProgram: Program Info Log:",T):(z===""||O==="")&&(j=!1);j&&(R.diagnostics={runnable:P,programLog:T,vertexShader:{log:z,prefix:g},fragmentShader:{log:O,prefix:A}})}s.deleteShader(y),s.deleteShader(E),x=new tr(s,m),b=P1(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(m,S1)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var q1=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ah(e),t.set(e,n)),n}},ah=class{constructor(e){this.id=q1++,this.code=e,this.usedTimes=0}};function Z1(i){return i===Nn||i===Xr||i===Yr}function J1(i,e,t,n,s,r){let a=new Xs,o=new rh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,V,R,I,U){let Q=R.fog,T=I.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=e.get(x.envMap||z,O),j=h[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let K=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,ee=K!==void 0?K.length:0,de=0;T.morphAttributes.position!==void 0&&(de=1),T.morphAttributes.normal!==void 0&&(de=2),T.morphAttributes.color!==void 0&&(de=3);let Se,L,B,H;if(j){let Me=ri[j];Se=Me.vertexShader,L=Me.fragmentShader}else{Se=x.vertexShader,L=x.fragmentShader;let Me=o.getVertexShaderStage(x),bt=o.getFragmentShaderStage(x);o.update(x,Me,bt),B=Me.id,H=bt.id}let te=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),le=I.isInstancedMesh===!0,Ge=I.isBatchedMesh===!0,ye=!!x.map,je=!!x.matcap,Qe=!!P,Le=Qe&&P.isPMREMTexture===!0,$e=!!x.aoMap,yt=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Rt=!!x.displacementMap,dt=!!x.emissiveMap,ae=!!x.metalnessMap,he=!!x.roughnessMap,Ae=x.anisotropy>0,F=x.clearcoat>0,ke=x.diffuseRoughness>0,Ye=x.dispersion>0,et=x.retroreflectivity>0,ce=x.iridescence>0,tt=x.sheen>0,oe=x.transmission>0,Re=Ae&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,w=F&&!!x.clearcoatNormalMap,X=F&&!!x.clearcoatRoughnessMap,ue=ke&&!!x.diffuseRoughnessMap,re=ce&&!!x.iridescenceMap,me=ce&&!!x.iridescenceThicknessMap,Ee=tt&&!!x.sheenColorMap,ne=tt&&!!x.sheenRoughnessMap,ie=!!x.specularMap,ve=!!x.specularColorMap,D=!!x.specularIntensityMap,se=oe&&!!x.transmissionMap,$=oe&&!!x.thicknessMap,xe=!!x.gradientMap,pe=!!x.alphaMap,ge=x.alphaTest>0,Ne=!!x.alphaHash,st=!!x.extensions,fe=Pn;x.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(fe=i.toneMapping);let He=Le?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,it={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:L,defines:x.defines,customVertexShaderID:B,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ge,batchingColor:Ge&&I._colorsTexture!==null,instancing:le,instancingColor:le&&I.instanceColor!==null,instancingMorph:le&&I.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ye,matcap:je,envMap:Qe,envMapMode:Qe&&P.mapping,envMapPMREM:Le,envMapMaxLod:Le?He.length-1:null,envMapSize:Le?He[0].width:null,aoMap:$e,lightMap:yt,bumpMap:Pt,normalMap:mt,displacementMap:Rt,emissiveMap:dt,normalMapObjectSpace:mt&&x.normalMapType===$u,normalMapTangentSpace:mt&&x.normalMapType===kc,packedNormalMap:mt&&x.normalMapType===kc&&Z1(x.normalMap.format),metalnessMap:ae,roughnessMap:he,anisotropy:Ae,anisotropyMap:Re,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:ke,diffuseRoughnessMap:ue,dispersion:Ye,retroreflection:et,iridescence:ce,iridescenceMap:re,iridescenceThicknessMap:me,sheen:tt,sheenColorMap:Ee,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:ve,specularIntensityMap:D,transmission:oe,transmissionMap:se,thicknessMap:$,gradientMap:xe,opaque:x.transparent===!1&&x.blending===Xi&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:ge,alphaHash:Ne,combine:x.combine,mapUv:ye&&d(x.map.channel),aoMapUv:$e&&d(x.aoMap.channel),lightMapUv:yt&&d(x.lightMap.channel),bumpMapUv:Pt&&d(x.bumpMap.channel),normalMapUv:mt&&d(x.normalMap.channel),displacementMapUv:Rt&&d(x.displacementMap.channel),emissiveMapUv:dt&&d(x.emissiveMap.channel),metalnessMapUv:ae&&d(x.metalnessMap.channel),roughnessMapUv:he&&d(x.roughnessMap.channel),anisotropyMapUv:Re&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(x.sheenRoughnessMap.channel),specularMapUv:ie&&d(x.specularMap.channel),specularColorMapUv:ve&&d(x.specularColorMap.channel),specularIntensityMapUv:D&&d(x.specularIntensityMap.channel),transmissionMapUv:se&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:pe&&d(x.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(mt||Ae),vertexNormals:!!T.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!T.attributes.uv&&(ye||pe),fog:!!Q,useFog:x.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||T.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:de,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:ye&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:dt&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zt,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:st&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&x.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function g(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let V in x.defines)b.push(V),b.push(x.defines[V]);return x.isRawShaderMaterial===!1&&(A(b,x),p(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function A(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=h[x.type],V;if(b){let R=ri[b];V=pf.clone(R.uniforms)}else V=x.uniforms;return V}function _(x,b){let V=u.get(b);return V!==void 0?++V.usedTimes:(V=new Y1(i,b,x,s),c.push(V),u.set(b,V)),V}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:_,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:M}}function K1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function j1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Df(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,g,A,p){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:g,renderOrder:h.renderOrder,z:A,group:p},i[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=m,v.materialVariant=a(h),v.groupOrder=g,v.renderOrder=h.renderOrder,v.z=A,v.group=p),e++,v}function l(h,d,m,g,A,p,v){v.reversedDepth===!0&&(A=-A);let _=o(h,d,m,g,A,p);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function c(h,d,m,g,A,p){let v=o(h,d,m,g,A,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||j1),n.length>1&&n.sort(d||Df),s.length>1&&s.sort(d||Df)}function f(){for(let h=e,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function $1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Pf,i.set(n,[a])):s>=r.length?(a=new Pf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function e2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ze};break;case"SpotLight":t={position:new k,direction:new k,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function t2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var n2=0;function i2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function s2(i){let e=new e2,t=t2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new qe,a=new qe;function o(c){let u=0,f=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,m=0,g=0,A=0,p=0,v=0,_=0,y=0,E=0,M=0,x=0,b=0,V=0,R=0;c.sort(i2);for(let U=0,Q=c.length;U<Q;U++){let T=c[U],z=T.color,O=T.intensity,P=T.distance,j=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Nn?j=T.shadow.map.texture:j=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=z.r*O,f+=z.g*O,h+=z.b*O;else if(T.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(T.sh.coefficients[G],O);R++}else if(T.isSunLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let K=T.shadow,ee=t.get(T);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=ee,n.sunShadowMap[m]=j;let de=K.getViewportCount();for(let Se=0;Se<de;Se++)n.sunShadowMatrix[g+Se]=K.getMatrix(Se),n.sunShadowCascade[g+Se]=K._cascadeData[Se];g+=de,m++}n.sun[d]=G,d++}else if(T.isDirectionalLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let K=T.shadow,ee=t.get(T);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.directionalShadow[A]=ee,n.directionalShadowMap[A]=j,n.directionalShadowMatrix[A]=T.shadow.matrix,E++}n.directional[A]=G,A++}else if(T.isSpotLight){let G=e.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(z).multiplyScalar(O),G.distance=P,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,n.spot[v]=G;let K=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,K.updateMatrices(T),T.castShadow&&V++),n.spotLightMatrix[v]=K.matrix,T.castShadow){let ee=t.get(T);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=j,x++}v++}else if(T.isRectAreaLight){let G=e.get(T);G.color.copy(z).multiplyScalar(O),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),n.rectArea[_]=G,_++}else if(T.isPointLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){let K=T.shadow,ee=t.get(T);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,ee.shadowCameraNear=K.camera.near,ee.shadowCameraFar=K.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=T.shadow.matrix,M++}n.point[p]=G,p++}else if(T.isHemisphereLight){let G=e.get(T);G.skyColor.copy(T.color).multiplyScalar(O),G.groundColor.copy(T.groundColor).multiplyScalar(O),n.hemi[y]=G,y++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.sunLength!==d||I.directionalLength!==A||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==_||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==M||I.numSpotShadows!==x||I.numSpotMaps!==b||I.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=A,n.spot.length=v,n.rectArea.length=_,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-V,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=V,n.numLightProbes=R,I.sunLength=d,I.directionalLength=A,I.pointLength=p,I.spotLength=v,I.rectAreaLength=_,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=M,I.numSpotShadows=x,I.numSpotMaps=b,I.numLightProbes=R,n.version=n2++)}function l(c,u){let f=0,h=0,d=0,m=0,g=0,A=0,p=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let y=c[v];if(y.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(y.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let E=n.hemi[A];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),A++}}}return{setup:o,setupView:l,state:n}}function Lf(i){let e=new s2(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lf(i),e.set(s,[o])):r>=a.length?(o=new Lf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var a2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l2=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],c2=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Nf=new qe,Jr=new k,eh=new k;function h2(i,e,t){let n=new Dn,s=new We,r=new We,a=new At,o=new no,l=new io,c={},u=t.maxTextureSize,f={[ni]:An,[An]:ni,[zt]:zt},h=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:a2,fragmentShader:o2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new at(m,h),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let p=this.type;this.render=function(M,x,b){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||M.length===0)return;this.type===Tu&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let V=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(hs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let Q=p!==this.type;Q&&x.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(z=>z.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,z=M.length;T<z;T++){let O=M[T],P=O.shadow;if(P===void 0){Xe("WebGLShadowMap:",O,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let j=P.getFrameExtents();s.multiply(j),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,P.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=G,P.map===null||Q===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Ks){if(O.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Jt(s.x,s.y,{format:Nn,type:cn,minFilter:wt,magFilter:wt,generateMipmaps:!1}),P.map.texture.name=O.name+".shadowMap",P.map.depthTexture=new Sn(s.x,s.y,Ln),P.map.depthTexture.name=O.name+".shadowMapDepth",P.map.depthTexture.format=yi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Zt,P.map.depthTexture.magFilter=Zt}else O.isPointLight?(P.map=new jr(s.x),P.map.depthTexture=new Ir(s.x,pn)):(P.map=new Jt(s.x,s.y),P.map.depthTexture=new Sn(s.x,s.y,pn)),P.map.depthTexture.name=O.name+".shadowMap",P.map.depthTexture.format=yi,this.type===zr?(P.map.depthTexture.compareFunction=G?Qc:qr,P.map.depthTexture.minFilter=wt,P.map.depthTexture.magFilter=wt):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Zt,P.map.depthTexture.magFilter=Zt);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let K=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();O.isPointLight!==!0&&P.updateMatrices(O,b);let ee=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:b.layers;for(let de=0;de<K;de++){let Se=P.getCamera(de);if(O.isPointLight){let L=P.camera,B=P.matrix,H=O.distance||L.far;H!==L.far&&(L.far=H,L.updateProjectionMatrix()),Jr.setFromMatrixPosition(O.matrixWorld),L.position.copy(Jr),eh.copy(L.position),eh.add(l2[de]),L.up.copy(c2[de]),L.lookAt(eh),L.updateMatrixWorld(),B.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Nf.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Nf,L.coordinateSystem,L.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,de),i.clear();else{de===0&&(i.setRenderTarget(P.map),i.clear());let L=P.getViewport(de);a.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),U.viewport(a)}n=P.getFrustum(de),y(x,b,Se,O,ee,this.type)}P.isPointLightShadow!==!0&&this.type===Ks&&v(P,b),P.needsUpdate=!1}p=this.type,A.needsUpdate=!1,i.setRenderTarget(V,R,I)};function v(M,x){let b=e.update(g);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Jt(s.x,s.y,{format:Nn,type:cn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,h,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,d,g,null)}function _(M,x,b,V){let R=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,Q=x.uuid,T=c[U];T===void 0&&(T={},c[U]=T);let z=T[Q];z===void 0&&(z=R.clone(),T[Q]=z,x.addEventListener("dispose",E)),R=z}if(R.visible=x.visible,R.wireframe=x.wireframe,V===Ks?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=b}return R}function y(M,x,b,V,R,I){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Ks)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let T=e.update(M),z=M.material;if(Array.isArray(z)){let O=T.groups;for(let P=0,j=O.length;P<j;P++){let G=O[P],K=z[G.materialIndex];if(K&&K.visible){let ee=_(M,K,V,I);M.onBeforeShadow(i,M,x,b,T,ee,G),i.renderBufferDirect(b,null,T,ee,M,G),M.onAfterShadow(i,M,x,b,T,ee,G)}}}else if(z.visible){let O=_(M,z,V,I);M.onBeforeShadow(i,M,x,b,T,O,null),i.renderBufferDirect(b,null,T,O,M,null),M.onAfterShadow(i,M,x,b,T,O,null)}}let Q=M.children;for(let T=0,z=Q.length;T<z;T++)y(Q[T],x,b,V,R,I)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let V=c[b],R=M.target.uuid;R in V&&(V[R].dispose(),delete V[R])}}}function u2(i,e){function t(){let D=!1,se=new At,$=null,xe=new At(0,0,0,0);return{setMask:function(pe){$!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),$=pe)},setLocked:function(pe){D=pe},setClear:function(pe,ge,Ne,st,fe){fe===!0&&(pe*=st,ge*=st,Ne*=st),se.set(pe,ge,Ne,st),xe.equals(se)===!1&&(i.clearColor(pe,ge,Ne,st),xe.copy(se))},reset:function(){D=!1,$=null,xe.set(-1,0,0,0)}}}function n(){let D=!1,se=!1,$=null,xe=null,pe=null;return{setReversed:function(ge){if(se!==ge){let Ne=e.get("EXT_clip_control");ge?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),se=ge;let st=pe;pe=null,this.setClear(st)}},getReversed:function(){return se},setTest:function(ge){ge?Z(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(ge){$!==ge&&!D&&(i.depthMask(ge),$=ge)},setFunc:function(ge){if(se&&(ge=uf[ge]),xe!==ge){switch(ge){case ka:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=ge}},setLocked:function(ge){D=ge},setClear:function(ge){pe!==ge&&(pe=ge,se&&(ge=1-ge),i.clearDepth(ge))},reset:function(){D=!1,$=null,xe=null,pe=null,se=!1}}}function s(){let D=!1,se=null,$=null,xe=null,pe=null,ge=null,Ne=null,st=null,fe=null;return{setTest:function(He){D||(He?Z(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(He){se!==He&&!D&&(i.stencilMask(He),se=He)},setFunc:function(He,it,Me){($!==He||xe!==it||pe!==Me)&&(i.stencilFunc(He,it,Me),$=He,xe=it,pe=Me)},setOp:function(He,it,Me){(ge!==He||Ne!==it||st!==Me)&&(i.stencilOp(He,it,Me),ge=He,Ne=it,st=Me)},setLocked:function(He){D=He},setClear:function(He){fe!==He&&(i.clearStencil(He),fe=He)},reset:function(){D=!1,se=null,$=null,xe=null,pe=null,ge=null,Ne=null,st=null,fe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],g=null,A=!1,p=null,v=null,_=null,y=null,E=null,M=null,x=null,b=new ze(0,0,0),V=0,R=!1,I=null,U=null,Q=null,T=null,z=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,j=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),P=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),P=j>=2);let K=null,ee={},de=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),L=new At().fromArray(de),B=new At().fromArray(Se);function H(D,se,$,xe){let pe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(D,ge),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<$;Ne++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(se+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ge}let te={};te[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(ks),Pt(!1),mt(_c),Z(i.CULL_FACE),$e(hs);function Z(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function le(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ge(D,se){return h[D]!==se?(i.bindFramebuffer(D,se),h[D]=se,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function ye(D,se){let $=m,xe=!1;if(D){$=d.get(se),$===void 0&&($=[],d.set(se,$));let pe=D.textures;if($.length!==pe.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ne=pe.length;ge<Ne;ge++)$[ge]=i.COLOR_ATTACHMENT0+ge;$.length=pe.length,xe=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,xe=!0);xe&&i.drawBuffers($)}function je(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let Qe={[fs]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};Qe[Uu]=i.MIN,Qe[Du]=i.MAX;let Le={[Pu]:i.ZERO,[Lu]:i.ONE,[Nu]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[ku]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[Yu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(D,se,$,xe,pe,ge,Ne,st,fe,He){if(D===hs){A===!0&&(le(i.BLEND),A=!1);return}if(A===!1&&(Z(i.BLEND),A=!0),D!==Iu){if(D!==p||He!==R){if((v!==fs||E!==fs)&&(i.blendEquation(i.FUNC_ADD),v=fs,E=fs),He)switch(D){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",D);break}else switch(D){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ec:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",D);break}_=null,y=null,M=null,x=null,b.set(0,0,0),V=0,p=D,R=He}return}pe=pe||se,ge=ge||$,Ne=Ne||xe,(se!==v||pe!==E)&&(i.blendEquationSeparate(Qe[se],Qe[pe]),v=se,E=pe),($!==_||xe!==y||ge!==M||Ne!==x)&&(i.blendFuncSeparate(Le[$],Le[xe],Le[ge],Le[Ne]),_=$,y=xe,M=ge,x=Ne),(st.equals(b)===!1||fe!==V)&&(i.blendColor(st.r,st.g,st.b,fe),b.copy(st),V=fe),p=D,R=!1}function yt(D,se){D.side===zt?le(i.CULL_FACE):Z(i.CULL_FACE);let $=D.side===An;se&&($=!$),Pt($),D.blending===Xi&&D.transparent===!1?$e(hs):$e(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let xe=D.stencilWrite;o.setTest(xe),xe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),dt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function mt(D){D!==Cu?(Z(i.CULL_FACE),D!==U&&(D===_c?i.cullFace(i.BACK):D===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),U=D}function Rt(D){D!==Q&&(P&&i.lineWidth(D),Q=D)}function dt(D,se,$){D?(Z(i.POLYGON_OFFSET_FILL),(T!==se||z!==$)&&(T=se,z=$,a.getReversed()&&(se=-se,$=-$),i.polygonOffset(se,$))):le(i.POLYGON_OFFSET_FILL)}function ae(D){D?Z(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function he(D){D===void 0&&(D=i.TEXTURE0+O-1),K!==D&&(i.activeTexture(D),K=D)}function Ae(D,se,$){$===void 0&&(K===null?$=i.TEXTURE0+O-1:$=K);let xe=ee[$];xe===void 0&&(xe={type:void 0,texture:void 0},ee[$]=xe),(xe.type!==D||xe.texture!==se)&&(K!==$&&(i.activeTexture($),K=$),i.bindTexture(D,se||te[D]),xe.type=D,xe.texture=se)}function F(){let D=ee[K];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ke(){try{i.compressedTexImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function et(){try{i.texSubImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function ce(){try{i.texSubImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function Re(){try{i.texStorage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function C(){try{i.texStorage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function w(){try{i.texImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function X(){try{i.texImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function ue(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function re(D,se){f[D]!==se&&(i.pixelStorei(D,se),f[D]=se)}function me(D){L.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),L.copy(D))}function Ee(D){B.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),B.copy(D))}function ne(D,se){let $=c.get(se);$===void 0&&($=new WeakMap,c.set(se,$));let xe=$.get(D);xe===void 0&&(xe=i.getUniformBlockIndex(se,D.name),i.uniformBlockBinding(se,xe,xe),$.set(D,xe))}function ie(D,se,$){let pe=c.get(se).get(D);l[pe]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,$),l[pe]=$)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},K=null,ee={},h={},l={},d=new WeakMap,m=[],g=null,A=!1,p=null,v=null,_=null,y=null,E=null,M=null,x=null,b=new ze(0,0,0),V=0,R=!1,I=null,U=null,Q=null,T=null,z=null,L.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:le,bindFramebuffer:Ge,drawBuffers:ye,useProgram:je,setBlending:$e,setMaterial:yt,setFlipSided:Pt,setCullFace:mt,setLineWidth:Rt,setPolygonOffset:dt,setScissorTest:ae,activeTexture:he,bindTexture:Ae,unbindTexture:F,compressedTexImage2D:ke,compressedTexImage3D:Ye,texImage2D:w,texImage3D:X,pixelStorei:re,getParameter:ue,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:Re,texStorage3D:C,texSubImage2D:et,texSubImage3D:ce,compressedTexSubImage2D:tt,compressedTexSubImage3D:oe,scissor:me,viewport:Ee,reset:ve}}function f2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,g=new FinalizationRegistry(C=>m.delete(C)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return A?new OffscreenCanvas(C,w):Sr("canvas")}function v(C,w,X){let ue=1,re=Re(C);if((re.width>X||re.height>X)&&(ue=X/Math.max(re.width,re.height)),ue<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let me=Math.floor(ue*re.width),Ee=Math.floor(ue*re.height);h===void 0&&(h=p(me,Ee));let ne=w?p(me,Ee):h;return ne.width=me,ne.height=Ee,ne.getContext("2d").drawImage(C,0,0,me,Ee),Xe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+me+"x"+Ee+")."),ne}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function _(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,w,X,ue,re,me=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ee;ue&&(Ee=e.get("EXT_texture_norm16"),Ee||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=w;if(w===i.RED&&(X===i.FLOAT&&(ne=i.R32F),X===i.HALF_FLOAT&&(ne=i.R16F),X===i.UNSIGNED_BYTE&&(ne=i.R8),X===i.UNSIGNED_SHORT&&Ee&&(ne=Ee.R16_EXT),X===i.SHORT&&Ee&&(ne=Ee.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.R8UI),X===i.UNSIGNED_SHORT&&(ne=i.R16UI),X===i.UNSIGNED_INT&&(ne=i.R32UI),X===i.BYTE&&(ne=i.R8I),X===i.SHORT&&(ne=i.R16I),X===i.INT&&(ne=i.R32I)),w===i.RG&&(X===i.FLOAT&&(ne=i.RG32F),X===i.HALF_FLOAT&&(ne=i.RG16F),X===i.UNSIGNED_BYTE&&(ne=i.RG8),X===i.UNSIGNED_SHORT&&Ee&&(ne=Ee.RG16_EXT),X===i.SHORT&&Ee&&(ne=Ee.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RG8UI),X===i.UNSIGNED_SHORT&&(ne=i.RG16UI),X===i.UNSIGNED_INT&&(ne=i.RG32UI),X===i.BYTE&&(ne=i.RG8I),X===i.SHORT&&(ne=i.RG16I),X===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),X===i.UNSIGNED_INT&&(ne=i.RGB32UI),X===i.BYTE&&(ne=i.RGB8I),X===i.SHORT&&(ne=i.RGB16I),X===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),X===i.UNSIGNED_INT&&(ne=i.RGBA32UI),X===i.BYTE&&(ne=i.RGBA8I),X===i.SHORT&&(ne=i.RGBA16I),X===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&Ee&&(ne=Ee.RGB16_EXT),X===i.SHORT&&Ee&&(ne=Ee.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){let ie=me?Mr:ht.getTransfer(re);X===i.FLOAT&&(ne=i.RGBA32F),X===i.HALF_FLOAT&&(ne=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ne=ie===_t?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Ee&&(ne=Ee.RGBA16_EXT),X===i.SHORT&&Ee&&(ne=Ee.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(C,w){let X;return C?w===null||w===pn||w===As?X=i.DEPTH24_STENCIL8:w===Ln?X=i.DEPTH32F_STENCIL8:w===$s&&(X=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===pn||w===As?X=i.DEPTH_COMPONENT24:w===Ln?X=i.DEPTH_COMPONENT32F:w===$s&&(X=i.DEPTH_COMPONENT16),X}function b(C,w){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Zt&&C.minFilter!==wt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function V(C){let w=new WeakRef(C);n.get(C).__ref=w,m.add(w),g.register(C,w,w)}function R(C){let w=n.get(C).__ref;w!==void 0&&(m.delete(w),g.unregister(w))}function I(C){Q(C.target)}function U(C){T(C.target)}function Q(C){C.removeEventListener("dispose",I),R(C),O(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function T(C){C.removeEventListener("dispose",U),R(C),j(C)}function z(){for(let C of m){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?T(w):Q(w))}m.clear(),f.clear()}function O(C){let w=n.get(C);if(w.__webglInit===void 0)return;let X=C.source,ue=d.get(X);if(ue){let re=ue[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&P(C),Object.keys(ue).length===0&&d.delete(X)}n.remove(C)}function P(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let X=C.source,ue=d.get(X);delete ue[w.__cacheKey],a.memory.textures--}function j(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&Q(X),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let me=0;me<w.__webglFramebuffer[re].length;me++)i.deleteFramebuffer(w.__webglFramebuffer[re][me]);else i.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)i.deleteFramebuffer(w.__webglFramebuffer[re]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ue=C.textures;for(let re=0,me=ue.length;re<me;re++){let Ee=n.get(ue[re]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(ue[re])}n.remove(C)}let G=0;function K(){G=0}function ee(){return G}function de(C){G=C}function Se(){let C=G;return C>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function L(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function B(C,w){let X=n.get(C);if(C.isVideoTexture&&tt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let ue=C.image;if(ue===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(X,C,w);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function H(C,w){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){yt(X,C,w);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function te(C,w){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){yt(X,C,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function Z(C,w){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Pt(X,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let le={[Qs]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Ge={[Zt]:i.NEAREST,[Ku]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},ye={[tf]:i.NEVER,[Hc]:i.ALWAYS,[nf]:i.LESS,[qr]:i.LEQUAL,[sf]:i.EQUAL,[Qc]:i.GEQUAL,[rf]:i.GREATER,[af]:i.NOTEQUAL};function je(C,w){if(w.type===Ln&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===wt||w.magFilter===vo||w.magFilter===kr||w.magFilter===Zn||w.minFilter===wt||w.minFilter===vo||w.minFilter===kr||w.minFilter===Zn)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,le[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,le[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,le[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ge[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ge[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ye[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Zt||w.minFilter!==kr&&w.minFilter!==Zn||w.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Qe(C,w){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),V(w));let ue=w.source,re=d.get(ue);re===void 0&&(re={},d.set(ue,re));let me=L(w);if(me!==C.__cacheKey){re[me]===void 0&&(re[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),re[me].usedTimes++;let Ee=re[C.__cacheKey];Ee!==void 0&&(re[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&P(w)),C.__cacheKey=me,C.__webglTexture=re[me].texture}return X}function Le(C,w,X){return Math.floor(Math.floor(C/X)/w)}function $e(C,w,X,ue){let me=C.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,ue,w.data);else{me.sort((D,se)=>D.start-se.start);let Ee=0;for(let D=1;D<me.length;D++){let se=me[Ee],$=me[D],xe=se.start+se.count,pe=Le($.start,w.width,4),ge=Le(se.start,w.width,4);$.start<=xe+1&&pe===ge&&Le($.start+$.count-1,w.width,4)===pe?se.count=Math.max(se.count,$.start+$.count-se.start):(++Ee,me[Ee]=$)}me.length=Ee+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let D=0,se=me.length;D<se;D++){let $=me[D],xe=Math.floor($.start/4),pe=Math.ceil($.count/4),ge=xe%w.width,Ne=Math.floor(xe/w.width),st=pe,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,ge,Ne,st,fe,X,ue,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function yt(C,w,X){let ue=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=i.TEXTURE_3D);let re=Qe(C,w),me=w.source;t.bindTexture(ue,C.__webglTexture,i.TEXTURE0+X);let Ee=n.get(me);if(me.version!==Ee.__version||re===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let fe=ht.getPrimaries(ht.workingColorSpace),He=w.colorSpace===Mi?null:ht.getPrimaries(w.colorSpace),it=w.colorSpace===Mi||fe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=v(w.image,!1,s.maxTextureSize);ie=oe(w,ie);let ve=r.convert(w.format,w.colorSpace),D=r.convert(w.type),se=M(w.internalFormat,ve,D,w.normalized,w.colorSpace,w.isVideoTexture);je(ue,w);let $,xe=w.mipmaps,pe=w.isVideoTexture!==!0,ge=Ee.__version===void 0||re===!0,Ne=me.dataReady,st=b(w,ie);if(w.isDepthTexture)se=x(w.format===bi,w.type),ge&&(pe?t.texStorage2D(i.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,ve,D,null));else if(w.isDataTexture)if(xe.length>0){pe&&ge&&t.texStorage2D(i.TEXTURE_2D,st,se,xe[0].width,xe[0].height);for(let fe=0,He=xe.length;fe<He;fe++)$=xe[fe],pe?Ne&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,$.width,$.height,ve,D,$.data):t.texImage2D(i.TEXTURE_2D,fe,se,$.width,$.height,0,ve,D,$.data);w.generateMipmaps=!1}else pe?(ge&&t.texStorage2D(i.TEXTURE_2D,st,se,ie.width,ie.height),Ne&&$e(w,ie,ve,D)):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,ve,D,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){pe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,se,xe[0].width,xe[0].height,ie.depth);for(let fe=0,He=xe.length;fe<He;fe++)if($=xe[fe],w.format!==Jn)if(ve!==null)if(pe){if(Ne)if(w.layerUpdates.size>0){let it=jc($.width,$.height,w.format,w.type);for(let Me of w.layerUpdates){let bt=$.data.subarray(Me*it/$.data.BYTES_PER_ELEMENT,(Me+1)*it/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Me,$.width,$.height,1,ve,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,$.width,$.height,ie.depth,ve,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,se,$.width,$.height,ie.depth,0,$.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,$.width,$.height,ie.depth,ve,D,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,se,$.width,$.height,ie.depth,0,ve,D,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{pe&&ge&&t.texStorage2D(i.TEXTURE_2D,st,se,xe[0].width,xe[0].height);for(let fe=0,He=xe.length;fe<He;fe++)$=xe[fe],w.format!==Jn?ve!==null?pe?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,$.width,$.height,ve,$.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,se,$.width,$.height,0,$.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ne&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,$.width,$.height,ve,D,$.data):t.texImage2D(i.TEXTURE_2D,fe,se,$.width,$.height,0,ve,D,$.data)}else if(w.isDataArrayTexture)if(pe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,se,ie.width,ie.height,ie.depth),Ne)if(w.layerUpdates.size>0){let fe=jc(ie.width,ie.height,w.format,w.type);for(let He of w.layerUpdates){let it=ie.data.subarray(He*fe/ie.data.BYTES_PER_ELEMENT,(He+1)*fe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ie.width,ie.height,1,ve,D,it)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,D,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,ve,D,ie.data);else if(w.isData3DTexture)pe?(ge&&t.texStorage3D(i.TEXTURE_3D,st,se,ie.width,ie.height,ie.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,D,ie.data)):t.texImage3D(i.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,ve,D,ie.data);else if(w.isFramebufferTexture){if(ge)if(pe)t.texStorage2D(i.TEXTURE_2D,st,se,ie.width,ie.height);else{let fe=ie.width,He=ie.height;for(let it=0;it<st;it++)t.texImage2D(i.TEXTURE_2D,it,se,fe,He,0,ve,D,null),fe>>=1,He>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let fe=i.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),ie.parentNode!==fe){fe.appendChild(ie),f.add(w),fe.onpaint=He=>{let it=He.changedElements;for(let Me of f)it.includes(Me.image)&&(Me.needsUpdate=!0)},fe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let it=i.RGBA,Me=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,Me,bt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(pe&&ge){let fe=Re(xe[0]);t.texStorage2D(i.TEXTURE_2D,st,se,fe.width,fe.height)}for(let fe=0,He=xe.length;fe<He;fe++)$=xe[fe],pe?Ne&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ve,D,$):t.texImage2D(i.TEXTURE_2D,fe,se,ve,D,$);w.generateMipmaps=!1}else if(pe){if(ge){let fe=Re(ie);t.texStorage2D(i.TEXTURE_2D,st,se,fe.width,fe.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,D,ie)}else t.texImage2D(i.TEXTURE_2D,0,se,ve,D,ie);_(w)&&w.mipmapsAutoUpdate===!0&&y(ue),Ee.__version=me.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Pt(C,w,X){if(w.image.length!==6)return;let ue=Qe(C,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let me=n.get(re);if(re.version!==me.__version||ue===!0){t.activeTexture(i.TEXTURE0+X);let Ee=ht.getPrimaries(ht.workingColorSpace),ne=w.colorSpace===Mi?null:ht.getPrimaries(w.colorSpace),ie=w.colorSpace===Mi||Ee===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ve=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,se=[];for(let Me=0;Me<6;Me++)!ve&&!D?se[Me]=v(w.image[Me],!0,s.maxCubemapSize):se[Me]=D?w.image[Me].image:w.image[Me],se[Me]=oe(w,se[Me]);let $=se[0],xe=r.convert(w.format,w.colorSpace),pe=r.convert(w.type),ge=M(w.internalFormat,xe,pe,w.normalized,w.colorSpace),Ne=w.isVideoTexture!==!0,st=me.__version===void 0||ue===!0,fe=re.dataReady,He=b(w,$);je(i.TEXTURE_CUBE_MAP,w);let it;if(w.isDepthTexture){if(ge=x(w.format===bi,w.type),st)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,$.width,$.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,$.width,$.height,0,xe,pe,null)}else if(ve){Ne&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ge,$.width,$.height);for(let Me=0;Me<6;Me++){it=se[Me].mipmaps;for(let bt=0;bt<it.length;bt++){let Xt=it[bt];w.format!==Jn?xe!==null?Ne?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,bt,0,0,Xt.width,Xt.height,xe,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,bt,ge,Xt.width,Xt.height,0,Xt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,bt,0,0,Xt.width,Xt.height,xe,pe,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,bt,ge,Xt.width,Xt.height,0,xe,pe,Xt.data)}}}else{if(it=w.mipmaps,Ne&&st){it.length>0&&He++;let Me=Re(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ge,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(D){Ne?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,se[Me].width,se[Me].height,xe,pe,se[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,se[Me].width,se[Me].height,0,xe,pe,se[Me].data);for(let bt=0;bt<it.length;bt++){let Ii=it[bt].image[Me].image;Ne?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,bt+1,0,0,Ii.width,Ii.height,xe,pe,Ii.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,bt+1,ge,Ii.width,Ii.height,0,xe,pe,Ii.data)}}else{Ne?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,xe,pe,se[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ge,xe,pe,se[Me]);for(let bt=0;bt<it.length;bt++){let Xt=it[bt];Ne?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,bt+1,0,0,xe,pe,Xt.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,bt+1,ge,xe,pe,Xt.image[Me])}}}_(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),me.__version=re.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function mt(C,w,X,ue,re,me){let Ee=r.convert(X.format,X.colorSpace),ne=r.convert(X.type),ie=M(X.internalFormat,Ee,ne,X.normalized,X.colorSpace),ve=n.get(w),D=n.get(X);if(D.__renderTarget=w,!ve.__hasExternalTextures){let se=Math.max(1,w.width>>me),$=Math.max(1,w.height>>me);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,me,ie,se,$,w.depth,0,Ee,ne,null):t.texImage2D(re,me,ie,se,$,0,Ee,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ce(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,re,D.__webglTexture,0,et(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,re,D.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(C,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let ue=w.depthTexture,re=ue&&ue.isDepthTexture?ue.type:null,me=x(w.stencilBuffer,re),Ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(w),me,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(w),me,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,C)}else{let ue=w.textures;for(let re=0;re<ue.length;re++){let me=ue[re],Ee=r.convert(me.format,me.colorSpace),ne=r.convert(me.type),ie=M(me.internalFormat,Ee,ne,me.normalized,me.colorSpace);ce(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(w),ie,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(w),ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(C,w,X){let ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(w.depthTexture);re.__renderTarget=w;let me=ue?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||me.width!==w.width||me.height!==w.height)&&(me.width=w.width,me.height=w.height,w.depthTexture.needsUpdate=!0),ue?Z(w.depthTexture,0):B(w.depthTexture,0);let Ee=re.__webglTexture,ne=et(w),ie=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ve=w.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===yi)ce(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,Ee,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,Ee,0);else if(w.depthTexture.format===bi)ce(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,Ee,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(C){let w=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ue=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",re)};ue.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=ue}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ue=0;ue<6;ue++)dt(w.__webglFramebuffer[ue],C,ue);else C.texture.mipmaps.length>0?dt(w.__webglFramebuffer[0],C,0):dt(w.__webglFramebuffer,C,0);else if(X){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=i.createRenderbuffer(),Rt(w.__webglDepthbuffer[ue],C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,me)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Rt(w.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(C,w,X){let ue=n.get(C);w!==void 0&&mt(ue.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ae(C)}function Ae(C){let w=C.texture,X=n.get(C),ue=n.get(w);C.addEventListener("dispose",U),V(C);let re=C.textures,me=C.isWebGLCubeRenderTarget===!0,Ee=re.length>1;if(Ee||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=w.version,a.memory.textures++),me){X.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0){X.__webglFramebuffer[ne]=[];for(let ie=0;ie<w.mipmaps.length;ie++)X.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else X.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)X.__webglFramebuffer[ne]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let ne=0,ie=re.length;ne<ie;ne++){let ve=n.get(re[ne]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ce(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){let ie=re[ne];X.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ne]);let ve=r.convert(ie.format,ie.colorSpace),D=r.convert(ie.type),se=M(ie.internalFormat,ve,D,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),$=et(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,X.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),je(i.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)mt(X.__webglFramebuffer[ne][ie],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else mt(X.__webglFramebuffer[ne],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);_(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let ne=0,ie=re.length;ne<ie;ne++){let ve=re[ne],D=n.get(ve),se=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,D.__webglTexture),je(se,ve),mt(X.__webglFramebuffer,C,ve,i.COLOR_ATTACHMENT0+ne,se,0),_(ve)&&y(se)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ue.__webglTexture),je(ne,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)mt(X.__webglFramebuffer[ie],C,w,i.COLOR_ATTACHMENT0,ne,ie);else mt(X.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ne,0);_(w)?y(ne):w.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ae(C)}function F(C){let w=C.textures;for(let X=0,ue=w.length;X<ue;X++){let re=w[X];if(_(re)&&re.mipmapsAutoUpdate===!0){let me=E(C),Ee=n.get(re).__webglTexture;t.bindTexture(me,Ee),y(me),t.unbindTexture()}}}let ke=[];function Ye(C){if(C.samples>0){if(ce(C)===!1){let w=C.textures,X=C.width,ue=C.height,re=i.COLOR_BUFFER_BIT,me=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(C),ne=w.length>1;if(ne)for(let ve=0;ve<w.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ve=0;ve<w.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);let D=n.get(w[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,X,ue,0,0,X,ue,re,i.NEAREST),l===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ke.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ve=0;ve<w.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);let D=n.get(w[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function et(C){return Math.min(s.maxSamples,C.samples)}function ce(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function tt(C){let w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function oe(C,w){let X=C.colorSpace,ue=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==as&&X!==Mi&&(ht.getTransfer(X)===_t?(ue!==Jn||re!==Kt)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",X)),w}function Re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=K,this.getTextureUnits=ee,this.setTextureUnits=de,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=Z,this.rebindTextures=he,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ce,this.dispose=z}function d2(i,e){function t(n,s=Mi){let r,a=ht.getTransfer(s);if(n===Kt)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Pc)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===xo)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===zc)return i.RGB;if(n===Jn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===ii)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===Nn)return i.RG;if(n===bo)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===Qr||n===Hr||n===Gr||n===Wr)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===So||n===Vo||n===Co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===To||n===Io||n===Bo||n===Fo||n===Xr||n===Uo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ro||n===To)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bo)return r.COMPRESSED_R11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xr)return r.COMPRESSED_RG11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Do||n===Po||n===Lo||n===No||n===Oo||n===zo||n===ko||n===Qo||n===Ho||n===Go||n===Wo||n===Xo||n===Yo||n===qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===Jo||n===Ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zo)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jo||n===$o||n===Yr||n===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var A2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ft({vertexShader:A2,fragmentShader:p2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends ei{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,g=typeof XRWebGLBinding<"u",A=new oh,p={},v=t.getContextAttributes(),_=null,y=null,E=[],M=[],x=new We,b=null,V=null,R=new en;R.viewport=new At;let I=new en;I.viewport=new At;let U=[R,I],Q=new po,T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let B=E[L];return B===void 0&&(B=new Ys,E[L]=B),B.getTargetRaySpace()},this.getControllerGrip=function(L){let B=E[L];return B===void 0&&(B=new Ys,E[L]=B),B.getGripSpace()},this.getHand=function(L){let B=E[L];return B===void 0&&(B=new Ys,E[L]=B),B.getHandSpace()};function O(L){let B=M.indexOf(L.inputSource);if(B===-1)return;let H=E[B];H!==void 0&&(H.update(L.inputSource,L.frame,c||a),H.dispatchEvent({type:L.type,data:L.inputSource}))}function P(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",j);for(let L=0;L<E.length;L++){let B=M[L];B!==null&&(M[L]=null,E[L].disconnect(B))}T=null,z=null,A.reset();for(let L in p)delete p[L];if(e.setRenderTarget(_),d=null,h=null,f=null,s=null,y=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),V!==null){let L=V.camera;L.fov=V.fov,L.zoom=V.zoom,L.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",P),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,te=null,Z=null;v.depth&&(Z=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=v.stencil?bi:yi,te=v.stencil?As:pn);let le={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(le),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Jt(h.textureWidth,h.textureHeight,{format:Jn,type:Kt,depthTexture:new Sn(h.textureWidth,h.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let H={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Jt(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function j(L){for(let B=0;B<L.removed.length;B++){let H=L.removed[B],te=M.indexOf(H);te>=0&&(M[te]=null,E[te].disconnect(H))}for(let B=0;B<L.added.length;B++){let H=L.added[B],te=M.indexOf(H);if(te===-1){for(let le=0;le<E.length;le++)if(le>=M.length){M.push(H),te=le;break}else if(M[le]===null){M[le]=H,te=le;break}if(te===-1)break}let Z=E[te];Z&&Z.connect(H)}}function G(L,B){B===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(B.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let B=L.near,H=L.far;A.texture!==null&&(A.depthNear>0&&(B=A.depthNear),A.depthFar>0&&(H=A.depthFar)),Q.near=I.near=R.near=B,Q.far=I.far=R.far=H,(T!==Q.near||z!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),T=Q.near,z=Q.far),Q.layers.mask=L.layers.mask|6,R.layers.mask=Q.layers.mask&-5,I.layers.mask=Q.layers.mask&-3;let te=L.parent,Z=Q.cameras;G(Q,te);for(let le=0;le<Z.length;le++)G(Z[le],te);Q.projectionMatrix.copy(R.projectionMatrix),Q.projectionMatrixInverse.copy(R.projectionMatrixInverse),V===null&&L.isPerspectiveCamera&&(V={camera:L,fov:L.fov,zoom:L.zoom}),K(L,Q,te)};function K(L,B,H){H===null?L.matrix.copy(B.matrixWorld):(L.matrix.copy(H.matrixWorld),L.matrix.invert(),L.matrix.multiply(B.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(B.projectionMatrix),L.projectionMatrixInverse.copy(B.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Gs*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(L){l=L,h!==null&&(h.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(Q)},this.getCameraTexture=function(L){return p[L]};let ee=null;function de(L,B){if(u=B.getViewerPose(c||a),m=B,u!==null){let H=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let te=!1;H.length!==Q.cameras.length&&(Q.cameras.length=0,te=!0);for(let ye=0;ye<H.length;ye++){let je=H[ye],Qe=null;if(d!==null)Qe=d.getViewport(je);else{let $e=f.getViewSubImage(h,je);Qe=$e.viewport,ye===0&&(e.setRenderTargetTextures(y,$e.colorTexture,$e.depthStencilTexture),e.setRenderTarget(y))}let Le=U[ye];Le===void 0&&(Le=new en,Le.layers.enable(ye),Le.viewport=new At,U[ye]=Le),Le.matrix.fromArray(je.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(je.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ye===0&&(Q.matrix.copy(Le.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),te===!0&&Q.cameras.push(Le)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let ye=f.getDepthInformation(H[0]);ye&&ye.isValid&&ye.texture&&A.init(ye,s.renderState)}if(Z&&Z.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let ye=0;ye<H.length;ye++){let je=H[ye].camera;if(je){let Qe=p[je];Qe||(Qe=new Br,p[je]=Qe);let Le=f.getCameraImage(je);Qe.sourceTexture=Le}}}}for(let H=0;H<E.length;H++){let te=M[H],Z=E[H];te!==null&&Z!==void 0&&Z.update(te,B,c||a)}ee&&ee(L,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),m=null}let Se=new Of;Se.setAnimationLoop(de),this.setAnimationLoop=function(L){ee=L},this.dispose=function(){}}},m2=new qe,Zf=new Je;Zf.set(-1,0,0,0,1,0,0,0,1);function g2(i,e){function t(A,p){A.matrixAutoUpdate===!0&&A.updateMatrix(),p.value.copy(A.matrix)}function n(A,p){p.color.getRGB(A.fogColor.value,Zc(i)),p.isFog?(A.fogNear.value=p.near,A.fogFar.value=p.far):p.isFogExp2&&(A.fogDensity.value=p.density)}function s(A,p,v,_,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(A,p):p.isMeshLambertMaterial?(r(A,p),p.envMap&&(A.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(A,p),f(A,p)):p.isMeshPhongMaterial?(r(A,p),u(A,p),p.envMap&&(A.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(A,p),h(A,p),p.isMeshPhysicalMaterial&&d(A,p,y)):p.isMeshMatcapMaterial?(r(A,p),m(A,p)):p.isMeshDepthMaterial?r(A,p):p.isMeshDistanceMaterial?(r(A,p),g(A,p)):p.isMeshNormalMaterial?r(A,p):p.isLineBasicMaterial?(a(A,p),p.isLineDashedMaterial&&o(A,p)):p.isPointsMaterial?l(A,p,v,_):p.isSpriteMaterial?c(A,p):p.isShadowMaterial?(A.color.value.copy(p.color),A.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(A,p){A.opacity.value=p.opacity,p.color&&A.diffuse.value.copy(p.color),p.emissive&&A.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(A.map.value=p.map,t(p.map,A.mapTransform)),p.alphaMap&&(A.alphaMap.value=p.alphaMap,t(p.alphaMap,A.alphaMapTransform)),p.bumpMap&&(A.bumpMap.value=p.bumpMap,t(p.bumpMap,A.bumpMapTransform),A.bumpScale.value=p.bumpScale,p.side===An&&(A.bumpScale.value*=-1)),p.normalMap&&(A.normalMap.value=p.normalMap,t(p.normalMap,A.normalMapTransform),A.normalScale.value.copy(p.normalScale),p.side===An&&A.normalScale.value.negate()),p.displacementMap&&(A.displacementMap.value=p.displacementMap,t(p.displacementMap,A.displacementMapTransform),A.displacementScale.value=p.displacementScale,A.displacementBias.value=p.displacementBias),p.emissiveMap&&(A.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,A.emissiveMapTransform)),p.specularMap&&(A.specularMap.value=p.specularMap,t(p.specularMap,A.specularMapTransform)),p.alphaTest>0&&(A.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(A.envMap.value=_,A.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(Zf),A.reflectivity.value=p.reflectivity,A.ior.value=p.ior,A.refractionRatio.value=p.refractionRatio),p.lightMap&&(A.lightMap.value=p.lightMap,A.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,A.lightMapTransform)),p.aoMap&&(A.aoMap.value=p.aoMap,A.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,A.aoMapTransform))}function a(A,p){A.diffuse.value.copy(p.color),A.opacity.value=p.opacity,p.map&&(A.map.value=p.map,t(p.map,A.mapTransform))}function o(A,p){A.dashSize.value=p.dashSize,A.totalSize.value=p.dashSize+p.gapSize,A.scale.value=p.scale}function l(A,p,v,_){A.diffuse.value.copy(p.color),A.opacity.value=p.opacity,A.size.value=p.size*v,A.scale.value=_*.5,p.map&&(A.map.value=p.map,t(p.map,A.uvTransform)),p.alphaMap&&(A.alphaMap.value=p.alphaMap,t(p.alphaMap,A.alphaMapTransform)),p.alphaTest>0&&(A.alphaTest.value=p.alphaTest)}function c(A,p){A.diffuse.value.copy(p.color),A.opacity.value=p.opacity,A.rotation.value=p.rotation,p.map&&(A.map.value=p.map,t(p.map,A.mapTransform)),p.alphaMap&&(A.alphaMap.value=p.alphaMap,t(p.alphaMap,A.alphaMapTransform)),p.alphaTest>0&&(A.alphaTest.value=p.alphaTest)}function u(A,p){A.specular.value.copy(p.specular),A.shininess.value=Math.max(p.shininess,1e-4)}function f(A,p){p.gradientMap&&(A.gradientMap.value=p.gradientMap)}function h(A,p){A.metalness.value=p.metalness,p.metalnessMap&&(A.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,A.metalnessMapTransform)),A.roughness.value=p.roughness,p.roughnessMap&&(A.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,A.roughnessMapTransform)),p.envMap&&(A.envMapIntensity.value=p.envMapIntensity)}function d(A,p,v){A.ior.value=p.ior,p.diffuseRoughness>0&&(A.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),p.sheen>0&&(A.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),A.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(A.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,A.sheenColorMapTransform)),p.sheenRoughnessMap&&(A.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,A.sheenRoughnessMapTransform))),p.clearcoat>0&&(A.clearcoat.value=p.clearcoat,A.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(A.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,A.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(A.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&A.clearcoatNormalScale.value.negate())),p.dispersion>0&&(A.dispersion.value=p.dispersion),p.retroreflectivity>0&&(A.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(A.iridescence.value=p.iridescence,A.iridescenceIOR.value=p.iridescenceIOR,A.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(A.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,A.iridescenceMapTransform)),p.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),p.transmission>0&&(A.transmission.value=p.transmission,A.transmissionSamplerMap.value=v.texture,A.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(A.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,A.transmissionMapTransform)),A.thickness.value=p.thickness,p.thicknessMap&&(A.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=p.attenuationDistance,A.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(A.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(A.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=p.specularIntensity,A.specularColor.value.copy(p.specularColor),p.specularColorMap&&(A.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,A.specularColorMapTransform)),p.specularIntensityMap&&(A.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,A.specularIntensityMapTransform))}function m(A,p){p.matcap&&(A.matcap.value=p.matcap)}function g(A,p){let v=e.get(p).light;A.referencePosition.value.setFromMatrixPosition(v.matrixWorld),A.nearDistance.value=v.shadow.camera.near,A.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v2(i,e,t,n){let s={},r={};function a(v,_){let y=_.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,_){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",A));let E=_.program;n.updateUBOMapping(v,E);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let _=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,x=y.length;M<x;M++){let b=y[M];if(Array.isArray(b))for(let V=0,R=b.length;V<R;V++)u(b[V],M,V,E);else u(b,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,_,y,E){if(h(v,_,y,E)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let V=0;V<x.length;V++){let R=x[V],I=g(R,!0);f(R,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,_,y){typeof v=="number"||typeof v=="boolean"?_[y]=v:v.isMatrix3?(_[y]=v.elements[0],_[y+1]=v.elements[1],_[y+2]=v.elements[2],_[y+3]=0,_[y+4]=v.elements[3],_[y+5]=v.elements[4],_[y+6]=v.elements[5],_[y+7]=0,_[y+8]=v.elements[6],_[y+9]=v.elements[7],_[y+10]=v.elements[8],_[y+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-y),y):v.toArray(_,y)}function h(v,_,y,E){let M=v.value,x=_+"_"+y;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let b=E[x],V=!1;for(let R=0;R<M.length;R++)d(M[R],b,R)===!0&&(V=!0);return V}return d(M,E,x)}function d(v,_,y){if(_[y]===void 0)return typeof v=="number"||typeof v=="boolean"?_[y]=v:ArrayBuffer.isView(v)?_[y]=v.slice():_[y]=v.clone(),!0;{let E=_[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return _[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let _=v.uniforms,y=0,E=16;for(let x=0,b=_.length;x<b;x++){let V=Array.isArray(_[x])?_[x]:[_[x]];for(let R=0,I=V.length;R<I;R++){let U=V[R],Q=Array.isArray(U.value)?U.value:[U.value],T=Array.isArray(_[x])||Array.isArray(U.value),z=y;for(let P=0,j=Q.length;P<j;P++){let G=Q[P],K=g(G,T),ee=y%E,de=ee%K.boundary,Se=ee+de;y+=de,Se!==0&&E-Se<K.storage&&(y+=E-Se),P===0&&(z=y),y+=K.storage}let O=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new O((y-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let M=y%E;return M>0&&(y+=E-M),v.__size=y,v.__cache={},this}function g(v,_){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function A(v){let _=v.target;_.removeEventListener("dispose",A),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var x2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function y2(){return si===null&&(si=new vn(x2,16,16,Nn,cn),si.name="DFG_LUT",si.minFilter=wt,si.magFilter=wt,si.wrapS=Fn,si.wrapT=Fn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var sl=class{constructor(e={}){let{canvas:t=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Kt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=d,A=new Set([Mo,bo,Eo]),p=new Set([Kt,pn,$s,As,yo,_o]),v=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,M=null,x=[],b=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,Q=null,T=null,z=null;this._outputColorSpace=Mn;let O=0,P=0,j=null,G=-1,K=null,ee=new At,de=new At,Se=null,L=new ze(0),B=0,H=t.width,te=t.height,Z=1,le=null,Ge=null,ye=new At(0,0,H,te),je=new At(0,0,H,te),Qe=!1,Le=new Dn,$e=new $a,yt=!1,Pt=!1,mt=new qe,Rt=new k,dt=new At,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Ae(){return j===null?Z:1}let F=n;function ke(S,N){return t.getContext(S,N)}let Ye,et,ce,tt,oe,Re,C,w,X,ue,re,me,Ee,ne,ie,ve,D,se,$,xe,pe,ge,Ne;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Me,!1),F===null){let N="webgl2";if(F=ke(N,S),F===null)throw ke(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(S){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ze("WebGLRenderer: "+S.message),S}function st(){Ye=new Ig(F),Ye.init(),pe=new d2(F,Ye),et=new yg(F,Ye,e,pe),ce=new u2(F,Ye),et.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),Q=F.createFramebuffer(),T=F.createFramebuffer(),z=F.createFramebuffer(),tt=new Ug(F),oe=new K1,Re=new f2(F,Ye,ce,oe,et,pe,tt),C=new Tg(R),w=new Pp(F),ge=new vg(F,w),X=new Bg(F,w,tt,ge),ue=new Pg(F,X,w,ge,tt),se=new Dg(F,et,Re),ie=new _g(oe),re=new J1(R,C,Ye,et,ge,ie),me=new g2(R,oe),Ee=new $1,ne=new r2(Ye),D=new gg(R,C,ce,ue,m,l),ve=new h2(R,ue,et),Ne=new v2(F,tt,et,ce),$=new xg(F,Ye,tt),xe=new Fg(F,Ye,tt),tt.programs=re.programs,R.capabilities=et,R.extensions=Ye,R.properties=oe,R.renderLists=Ee,R.shadowMap=ve,R.state=ce,R.info=tt}g!==Kt&&(V=new Ng(g,t.width,t.height,o,s,r));let fe=new lh(R,F);this.xr=fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=Ye.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ye.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(S){S!==void 0&&(Z=S,this.setSize(H,te,!1))},this.getSize=function(S){return S.set(H,te)},this.setSize=function(S,N,q=!0){if(fe.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,te=N,t.width=Math.floor(S*Z),t.height=Math.floor(N*Z),q===!0&&(t.style.width=S+"px",t.style.height=N+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(H*Z,te*Z).floor()},this.setDrawingBufferSize=function(S,N,q){H=S,te=N,Z=q,t.width=Math.floor(S*q),t.height=Math.floor(N*q),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(g===Kt){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ee)},this.getViewport=function(S){return S.copy(ye)},this.setViewport=function(S,N,q,W){S.isVector4?ye.set(S.x,S.y,S.z,S.w):ye.set(S,N,q,W),ce.viewport(ee.copy(ye).multiplyScalar(Ae()).round())},this.getScissor=function(S){return S.copy(je)},this.setScissor=function(S,N,q,W){S.isVector4?je.set(S.x,S.y,S.z,S.w):je.set(S,N,q,W),ce.scissor(de.copy(je).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(S){ce.setScissorTest(Qe=S)},this.setOpaqueSort=function(S){le=S},this.setTransparentSort=function(S){Ge=S},this.getClearColor=function(S){return S.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,q=!0){let W=0;if(S){let Y=!1;if(j!==null){let be=j.texture.format;Y=A.has(be)}if(Y){let be=j.texture.type,Fe=p.has(be),_e=D.getClearColor(),Ve=D.getClearAlpha(),Pe=_e.r,nt=_e.g,lt=_e.b;Fe?(v[0]=Pe,v[1]=nt,v[2]=lt,v[3]=Ve,F.clearBufferuiv(F.COLOR,0,v)):(_[0]=Pe,_[1]=nt,_[2]=lt,_[3]=Ve,F.clearBufferiv(F.COLOR,0,_))}else W|=F.COLOR_BUFFER_BIT}N&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),D.dispose(),Ee.dispose(),ne.dispose(),Re.dispose(),oe.dispose(),C.dispose(),ue.dispose(),X.dispose(),ge.dispose(),Ne.dispose(),re.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Gh),fe.removeEventListener("sessionend",Wh),$i.stop()};function He(S){S.preventDefault(),Wc("WebGLRenderer: Context Lost."),I=!0}function it(){Wc("WebGLRenderer: Context Restored."),I=!1;let S=tt.autoReset,N=ve.enabled,q=ve.autoUpdate,W=ve.needsUpdate,Y=ve.type;st(),tt.autoReset=S,ve.enabled=N,ve.autoUpdate=q,ve.needsUpdate=W,ve.type=Y}function Me(S){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function bt(S){let N=S.target;N.removeEventListener("dispose",bt),Xt(N)}function Xt(S){Ii(S),oe.remove(S)}function Ii(S){let N=oe.get(S).programs;N!==void 0&&(N.forEach(function(q){re.releaseProgram(q)}),S.isShaderMaterial&&re.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,q,W,Y,be){N===null&&(N=ae);let Fe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_e=RA(S,N,q,W,Y);ce.setMaterial(W,Fe);let Ve=q.index,Pe=1;if(W.wireframe===!0){if(Ve=X.getWireframeAttribute(q),Ve===void 0)return;Pe=2}let nt=q.drawRange,lt=q.attributes.position,Ue=nt.start*Pe,ct=(nt.start+nt.count)*Pe;be!==null&&(Ue=Math.max(Ue,be.start*Pe),ct=Math.min(ct,(be.start+be.count)*Pe)),Ve!==null?(Ue=Math.max(Ue,0),ct=Math.min(ct,Ve.count)):lt!=null&&(Ue=Math.max(Ue,0),ct=Math.min(ct,lt.count));let Lt=ct-Ue;if(Lt<0||Lt===1/0)return;ge.setup(Y,W,_e,q,Ve);let Vt,St=$;if(Ve!==null&&(Vt=w.get(Ve),St=xe,St.setIndex(Vt)),Y.isMesh)W.wireframe===!0?(ce.setLineWidth(W.wireframeLinewidth*Ae()),St.setMode(F.LINES)):St.setMode(F.TRIANGLES);else if(Y.isLine){let rn=W.linewidth;rn===void 0&&(rn=1),ce.setLineWidth(rn*Ae()),Y.isLineSegments?St.setMode(F.LINES):Y.isLineLoop?St.setMode(F.LINE_LOOP):St.setMode(F.LINE_STRIP)}else Y.isPoints?St.setMode(F.POINTS):Y.isSprite&&St.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))St.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let rn=Y._multiDrawStarts,De=Y._multiDrawCounts,fn=Y._multiDrawCount,gt=Ve?w.get(Ve).bytesPerElement:1,es=oe.get(W).currentProgram.getUniforms();for(let an=0;an<fn;an++)es.setValue(F,"_gl_DrawID",an),St.render(rn[an]/gt,De[an])}else if(Y.isInstancedMesh)St.renderInstances(Ue,Lt,Y.count);else if(q.isInstancedBufferGeometry){let rn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,De=Math.min(q.instanceCount,rn);St.renderInstances(Ue,Lt,De)}else St.render(Ue,Lt)};function Hh(S,N,q,W){U!==null&&S.isNodeMaterial&&U.setObject(W,S),yt===!0&&ie.setState(S,q,!1),S.transparent===!0&&S.side===zt&&S.forceSinglePass===!1?(S.side=An,S.needsUpdate=!0,dr(S,N,W),S.side=ni,S.needsUpdate=!0,dr(S,N,W),S.side=zt):dr(S,N,W)}this.compile=function(S,N,q=null){q===null&&(q=S),U!==null&&U.renderStart(S,N,q),M=ne.get(q),M.init(N),b.push(M),q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),S!==q&&S.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Pt=this.localClippingEnabled,yt=ie.init(this.clippingPlanes,Pt),yt===!0&&ie.setGlobalState(this.clippingPlanes,N),U!==null&&ve.render(M.state.shadowsArray,q,N);let W=new Set;return S.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let be=Y.material;if(be)if(Array.isArray(be))for(let Fe=0;Fe<be.length;Fe++){let _e=be[Fe];Hh(_e,q,N,Y),W.add(_e)}else Hh(be,q,N,Y),W.add(be)}),M=b.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(S,N,q=null){let W=this.compile(S,N,q);return new Promise(Y=>{function be(){if(W.forEach(function(Fe){let Ve=oe.get(Fe).currentProgram;(Ve===void 0||Ve.isReady())&&W.delete(Fe)}),W.size===0){Y(S);return}setTimeout(be,10)}Ye.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Xl=null;function VA(S){Xl&&Xl(S)}function Gh(){$i.stop()}function Wh(){$i.start()}let $i=new Of;$i.setAnimationLoop(VA),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(S){Xl=S,fe.setAnimationLoop(S),S===null?$i.stop():$i.start()},fe.addEventListener("sessionstart",Gh),fe.addEventListener("sessionend",Wh),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(S,N);let q=fe.enabled===!0&&fe.isPresenting===!0,W=V!==null&&(j===null||q)&&V.begin(R,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(N),N=fe.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,N,j),M=ne.get(S,b.length),M.init(N),M.state.textureUnits=Re.getTextureUnits(),b.push(M),mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?$e.setFromArrayCamera(N):Le.setFromProjectionMatrix(mt,Un,N.reversedDepth),Pt=this.localClippingEnabled,yt=ie.init(this.clippingPlanes,Pt),E=Ee.get(S,x.length),E.init(),x.push(E),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Fe=R.xr.getDepthSensingMesh();Fe!==null&&Yl(Fe,N,-1/0,R.sortObjects)}Yl(S,N,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(le,Ge),he=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,he&&D.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),yt===!0&&ie.beginShadows();let Y=M.state.shadowsArray;if(ve.render(Y,S,N),yt===!0&&ie.endShadows(),(W&&V.hasRenderPass())===!1){let Fe=E.opaque,_e=E.transmissive;if(M.setupLights(),N.isArrayCamera){let Ve=N.cameras;if(_e.length>0)for(let Pe=0,nt=Ve.length;Pe<nt;Pe++){let lt=Ve[Pe];Yh(Fe,_e,S,lt)}he&&D.render(S);for(let Pe=0,nt=Ve.length;Pe<nt;Pe++){let lt=Ve[Pe];Xh(E,S,lt,lt.viewport)}}else _e.length>0&&Yh(Fe,_e,S,N),he&&D.render(S),Xh(E,S,N)}j!==null&&P===0&&(Re.updateMultisampleRenderTarget(j),Re.updateRenderTargetMipmap(j)),W&&V.end(R),S.isScene===!0&&S.onAfterRender(R,S,N),ge.resetDefaultState(),G=-1,K=null,b.pop(),b.length>0?(M=b[b.length-1],Re.setTextureUnits(M.state.textureUnits),yt===!0&&ie.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function Yl(S,N,q,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Fe=N.isArrayCamera?$e:Le;if(!S.frustumCulled||S.intersectsFrustum(Fe)){W&&dt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(mt);let _e=ue.update(S),Ve=S.material;Ve.visible&&E.push(S,_e,Ve,q,dt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Fe=N.isArrayCamera?$e:Le;if(!S.frustumCulled||S.intersectsFrustum(Fe)){let _e=ue.update(S),Ve=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),dt.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),dt.copy(_e.boundingSphere.center)),dt.applyMatrix4(S.matrixWorld).applyMatrix4(mt)),Array.isArray(Ve)){let Pe=_e.groups;for(let nt=0,lt=Pe.length;nt<lt;nt++){let Ue=Pe[nt],ct=Ve[Ue.materialIndex];ct&&ct.visible&&E.push(S,_e,ct,q,dt.z,Ue,N)}}else Ve.visible&&E.push(S,_e,Ve,q,dt.z,null,N)}}}let be=S.children;for(let Fe=0,_e=be.length;Fe<_e;Fe++)Yl(be[Fe],N,q,W)}function Xh(S,N,q,W){let{opaque:Y,transmissive:be,transparent:Fe}=S;M.setupLightsView(q),yt===!0&&ie.setGlobalState(R.clippingPlanes,q),W&&ce.viewport(ee.copy(W)),Y.length>0&&Aa(Y,N,q),be.length>0&&Aa(be,N,q),Fe.length>0&&Aa(Fe,N,q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Yh(S,N,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Ue=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Jt(1,1,{generateMipmaps:!0,type:Ue?cn:Kt,minFilter:Zn,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let be=M.state.transmissionRenderTarget[W.id],Fe=W.viewport||ee;be.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),Ve=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(L),B=R.getClearAlpha(),B<1&&R.setClearColor(16777215,.5),R.clear(),he&&D.render(q);let nt=R.toneMapping;R.toneMapping=Pn;let lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),yt===!0&&ie.setGlobalState(R.clippingPlanes,W),Aa(S,q,W),Re.updateMultisampleRenderTarget(be),Re.updateRenderTargetMipmap(be),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ct=0,Lt=N.length;ct<Lt;ct++){let Vt=N[ct],{object:St,geometry:rn,material:De,group:fn}=Vt;if(De.side===zt&&St.layers.test(W.layers)){let gt=De.side;De.side=An,De.needsUpdate=!0,qh(St,q,W,rn,De,fn),De.side=gt,De.needsUpdate=!0,Ue=!0}}Ue===!0&&(Re.updateMultisampleRenderTarget(be),Re.updateRenderTargetMipmap(be))}R.setRenderTarget(_e,Ve,Pe),R.setClearColor(L,B),lt!==void 0&&(W.viewport=lt),R.toneMapping=nt}function Aa(S,N,q){let W=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,be=S.length;Y<be;Y++){let Fe=S[Y],{object:_e,geometry:Ve,group:Pe}=Fe,nt=Fe.material;nt.allowOverride===!0&&W!==null&&(nt=W),_e.layers.test(q.layers)&&qh(_e,N,q,Ve,nt,Pe)}}function qh(S,N,q,W,Y,be){U!==null&&Y.isNodeMaterial&&U.setObject(S,Y),S.onBeforeRender(R,N,q,W,Y,be),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Y.onBeforeRender(R,N,q,W,S,be),Y.transparent===!0&&Y.side===zt&&Y.forceSinglePass===!1?(Y.side=An,Y.needsUpdate=!0,R.renderBufferDirect(q,N,W,Y,S,be),Y.side=ni,Y.needsUpdate=!0,R.renderBufferDirect(q,N,W,Y,S,be),Y.side=zt):R.renderBufferDirect(q,N,W,Y,S,be),S.onAfterRender(R,N,q,W,Y,be)}function Zh(S){let N=0;for(let q of S)q.texture!==null&&N++;return N}function dr(S,N,q){N.isScene!==!0&&(N=ae);let W=oe.get(S),Y=M.state.lights,be=M.state.shadowsArray,Fe=Y.state.version,_e=re.getParameters(S,Y.state,be,N,q,M.state.lightProbeGridArray),Ve=re.getProgramCacheKey(_e),Pe=W.programs;W.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let nt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;W.envMap=C.get(S.envMap||W.environment,nt),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Pe===void 0&&(S.addEventListener("dispose",bt),Pe=new Map,W.programs=Pe,W.programVariants=new Map);let lt=Pe.get(Ve);if(lt!==void 0){if(W.currentProgram===lt&&W.lightsStateVersion===Fe)return Kh(S,_e),lt}else _e.uniforms=re.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,q,_e),S.onBeforeCompile(_e,R),lt=re.acquireProgram(_e,Ve),Pe.set(Ve,lt),W.uniforms=_e.uniforms;let Ue=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ue.clippingPlanes=ie.uniform),Kh(S,_e),W.needsLights=IA(S),W.lightsStateVersion=Fe,W.needsLights&&(Ue.ambientLightColor.value=Y.state.ambient,Ue.lightProbe.value=Y.state.probe,Ue.sunLights.value=Y.state.sun,Ue.sunLightShadows.value=Y.state.sunShadow,Ue.directionalLights.value=Y.state.directional,Ue.directionalLightShadows.value=Y.state.directionalShadow,Ue.spotLights.value=Y.state.spot,Ue.spotLightShadows.value=Y.state.spotShadow,Ue.rectAreaLights.value=Y.state.rectArea,Ue.ltc_1.value=Y.state.rectAreaLTC1,Ue.ltc_2.value=Y.state.rectAreaLTC2,Ue.pointLights.value=Y.state.point,Ue.pointLightShadows.value=Y.state.pointShadow,Ue.hemisphereLights.value=Y.state.hemi,Ue.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ue.sunShadowCascade.value=Y.state.sunShadowCascade,Ue.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ue.spotLightMatrix.value=Y.state.spotLightMatrix,Ue.spotLightMap.value=Y.state.spotLightMap,Ue.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=Zh(M.state.lightProbeGridArray),W.currentProgram=lt,W.uniformsList=null,lt}function CA(S,N,q,W,Y){let be=oe.get(S),Fe=be.currentProgram.id+","+W+","+Y,_e=be.programVariants.get(Fe);return _e===void 0?(_e=dr(S,N,q),be.programVariants.set(Fe,_e)):(be.currentProgram=_e,be.uniformsList=null,be.outputColorSpace=W,be.toneMapping=Y),_e}function Jh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=tr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Kh(S,N){let q=oe.get(S);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function RA(S,N,q,W,Y){N.isScene!==!0&&(N=ae),Re.resetTextureUnits();let be=N.fog,Fe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,_e=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ht.workingColorSpace,Ve=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pe=C.get(W.envMap||Fe,Ve),nt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,lt=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ue=!!q.morphAttributes.position,ct=!!q.morphAttributes.normal,Lt=!!q.morphAttributes.color,Vt=Pn;W.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Vt=R.toneMapping);let St=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rn=St!==void 0?St.length:0,De=oe.get(W),fn=M.state.lights;if(yt===!0&&(Pt===!0||S!==K)){let Tt=S===K&&W.id===G;ie.setState(W,S,Tt)}let gt=!1,es=!1;W.version===De.__version?De.needsLights&&De.lightsStateVersion!==fn.state.version||Y.isBatchedMesh&&De.batching===!1||!Y.isBatchedMesh&&De.batching===!0||Y.isBatchedMesh&&De.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&De.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&De.instancing===!1||!Y.isInstancedMesh&&De.instancing===!0||Y.isSkinnedMesh&&De.skinning===!1||!Y.isSkinnedMesh&&De.skinning===!0||Y.isInstancedMesh&&De.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&De.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&De.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&De.instancingMorph===!1&&Y.morphTexture!==null||De.envMap!==Pe||W.fog===!0&&De.fog!==be||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ie.numPlanes||De.numIntersection!==ie.numIntersection)||De.vertexAlphas!==nt||De.vertexTangents!==lt||De.morphTargets!==Ue||De.morphNormals!==ct||De.morphColors!==Lt||De.morphTargetsCount!==rn||De.numLightProbeGrids!==Zh(M.state.lightProbeGridArray)?gt=!0:(De.outputColorSpace!==_e||De.toneMapping!==Vt)&&(es=!0):(gt=!0,De.__version=W.version);let an=De.currentProgram;(gt===!0||es===!0)&&(an=es===!0?CA(W,N,Y,_e,Vt):dr(W,N,Y),U&&W.isNodeMaterial&&U.onUpdateProgram(W,an,De));let pa=!1,Bi=!1,ts=!1,pt=an.getUniforms(),$t=De.uniforms;if(ce.useProgram(an.program)&&(pa=!0,Bi=!0,ts=!0),W.id!==G&&(G=W.id,Bi=!0),pa||K!==S){ce.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pt.setValue(F,"projectionMatrix",S.projectionMatrix),pt.setValue(F,"viewMatrix",S.matrixWorldInverse);let Yt=pt.map.cameraPosition;Yt!==void 0&&Yt.setValue(F,Rt.setFromMatrixPosition(S.matrixWorld)),et.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,Bi=!0,ts=!0)}if(De.needsLights&&(fn.state.sunShadowMap.length>0&&pt.setValue(F,"sunShadowMap",fn.state.sunShadowMap,Re),fn.state.directionalShadowMap.length>0&&pt.setValue(F,"directionalShadowMap",fn.state.directionalShadowMap,Re),fn.state.spotShadowMap.length>0&&pt.setValue(F,"spotShadowMap",fn.state.spotShadowMap,Re),fn.state.pointShadowMap.length>0&&pt.setValue(F,"pointShadowMap",fn.state.pointShadowMap,Re)),Y.isSkinnedMesh){pt.setOptional(F,Y,"bindMatrix"),pt.setOptional(F,Y,"bindMatrixInverse");let Tt=Y.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),pt.setValue(F,"boneTexture",Tt.boneTexture,Re))}Y.isBatchedMesh&&(pt.setOptional(F,Y,"batchingTexture"),pt.setValue(F,"batchingTexture",Y._matricesTexture,Re),pt.setOptional(F,Y,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",Y._indirectTexture,Re),pt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",Y._colorsTexture,Re));let Hn=q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&se.update(Y,q,an),(Bi||De.receiveShadow!==Y.receiveShadow)&&(De.receiveShadow=Y.receiveShadow,pt.setValue(F,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&($t.envMapIntensity.value=N.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=y2()),Bi){if(pt.setValue(F,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&TA($t,ts),be&&W.fog===!0&&me.refreshFogUniforms($t,be),me.refreshMaterialUniforms($t,W,Z,te,M.state.transmissionRenderTarget[S.id]),De.needsLights&&De.numLightProbeGrids>0){let Tt=y,Yt=0;for(let fi of M.state.lightProbeGridArray)fi.texture!==null&&(Tt.textures[Yt]=fi.texture,Tt.min[Yt]=fi.boundingBox.min,Tt.max[Yt]=fi.boundingBox.max,Tt.resolution[Yt]=fi.resolution,Yt++);for(let fi in Tt)Tt[fi].length=Yt;$t.probesSH.value=Tt.textures,$t.probesMin.value=Tt.min,$t.probesMax.value=Tt.max,$t.probesResolution.value=Tt.resolution}tr.upload(F,Jh(De),$t,Re)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(tr.upload(F,Jh(De),$t,Re),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pt.setValue(F,"center",Y.center),pt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),pt.setValue(F,"normalMatrix",Y.normalMatrix),pt.setValue(F,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Tt=W.uniformsGroups;for(let Yt=0,fi=Tt.length;Yt<fi;Yt++){let $h=Tt[Yt];Ne.update($h,an),Ne.bind($h,an)}}return an}function TA(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function IA(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,N,q){let W=oe.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),oe.get(S.texture).__webglTexture=N,oe.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let q=oe.get(S);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,q=0){j=S,O=N,P=q;let W=null,Y=!1,be=!1;if(S){let _e=oe.get(S);if(_e.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),ee.copy(S.viewport),de.copy(S.scissor),Se=S.scissorTest,ce.viewport(ee),ce.scissor(de),ce.setScissorTest(Se),G=-1;return}else if(_e.__webglFramebuffer===void 0)Re.setupRenderTarget(S);else if(_e.__hasExternalTextures)Re.rebindTextures(S,oe.get(S.texture).__webglTexture,oe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let nt=S.depthTexture;if(_e.__boundDepthTexture!==nt){if(nt!==null&&oe.has(nt)&&(S.width!==nt.image.width||S.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(S)}}let Ve=S.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(be=!0);let Pe=oe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[N])?W=Pe[N][q]:W=Pe[N],Y=!0):S.samples>0&&Re.useMultisampledRTT(S)===!1?W=oe.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?W=Pe[q]:W=Pe,ee.copy(S.viewport),de.copy(S.scissor),Se=S.scissorTest}else ee.copy(ye).multiplyScalar(Z).floor(),de.copy(je).multiplyScalar(Z).floor(),Se=Qe;if(q!==0&&(W=Q),ce.bindFramebuffer(F.FRAMEBUFFER,W)&&ce.drawBuffers(S,W),ce.viewport(ee),ce.scissor(de),ce.setScissorTest(Se),Y){let _e=oe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,q)}else if(be){let _e=N;for(let Ve=0;Ve<S.textures.length;Ve++){let Pe=oe.get(S.textures[Ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ve,Pe.__webglTexture,q,_e)}}else if(S!==null&&q!==0){let _e=oe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,q)}G=-1};function jh(S){let N=oe.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=et.textureFormatReadable(S.format),N.__typeReadable=et.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,q,W,Y,be,Fe,_e=0){if(!(S&&S.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ve=Ve[Fe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){ce.bindFramebuffer(F.FRAMEBUFFER,Ve);try{let Pe=S.textures[_e],nt=Pe.format,lt=Pe.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let Ue=jh(Pe);if(Ue.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&q>=0&&q<=S.height-Y&&F.readPixels(N,q,W,Y,pe.convert(nt),pe.convert(lt),be)}finally{let Pe=j!==null?oe.get(j).__webglFramebuffer:null;ce.bindFramebuffer(F.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(S,N,q,W,Y,be,Fe,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ve=Ve[Fe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(N>=0&&N<=S.width-W&&q>=0&&q<=S.height-Y){ce.bindFramebuffer(F.FRAMEBUFFER,Ve);let Pe=S.textures[_e],nt=Pe.format,lt=Pe.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let Ue=jh(Pe);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.bufferData(F.PIXEL_PACK_BUFFER,be.byteLength,F.STREAM_READ),F.readPixels(N,q,W,Y,pe.convert(nt),pe.convert(lt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Lt=j!==null?oe.get(j).__webglFramebuffer:null;ce.bindFramebuffer(F.FRAMEBUFFER,Lt);let Vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await hf(F,Vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,be),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ct),F.deleteSync(Vt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,q=0){let W=Math.pow(2,-q),Y=Math.floor(S.image.width*W),be=Math.floor(S.image.height*W),Fe=N!==null?N.x:0,_e=N!==null?N.y:0;Re.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Fe,_e,Y,be),ce.unbindTexture()},this.copyTextureToTexture=function(S,N,q=null,W=null,Y=0,be=0){let Fe,_e,Ve,Pe,nt,lt,Ue,ct,Lt,Vt=S.isCompressedTexture?S.mipmaps[be]:S.image;if(q!==null)Fe=q.max.x-q.min.x,_e=q.max.y-q.min.y,Ve=q.isBox3?q.max.z-q.min.z:1,Pe=q.min.x,nt=q.min.y,lt=q.isBox3?q.min.z:0;else{let pt=Math.pow(2,-Y);Fe=Math.floor(Vt.width*pt),_e=Math.floor(Vt.height*pt),S.isDataArrayTexture?Ve=Vt.depth:S.isData3DTexture?Ve=Math.floor(Vt.depth*pt):Ve=1,Pe=0,nt=0,lt=0}W!==null?(Ue=W.x,ct=W.y,Lt=W.z):(Ue=0,ct=0,Lt=0);let St=pe.convert(N.format),rn=pe.convert(N.type),De;N.isData3DTexture?(Re.setTexture3D(N,0),De=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Re.setTexture2DArray(N,0),De=F.TEXTURE_2D_ARRAY):(Re.setTexture2D(N,0),De=F.TEXTURE_2D),ce.activeTexture(F.TEXTURE0),ce.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ce.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ce.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let fn=ce.getParameter(F.UNPACK_ROW_LENGTH),gt=ce.getParameter(F.UNPACK_IMAGE_HEIGHT),es=ce.getParameter(F.UNPACK_SKIP_PIXELS),an=ce.getParameter(F.UNPACK_SKIP_ROWS),pa=ce.getParameter(F.UNPACK_SKIP_IMAGES);ce.pixelStorei(F.UNPACK_ROW_LENGTH,Vt.width),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Vt.height),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,Pe),ce.pixelStorei(F.UNPACK_SKIP_ROWS,nt),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);let Bi=S.isDataArrayTexture||S.isData3DTexture,ts=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let pt=oe.get(S),$t=oe.get(N),Hn=oe.get(pt.__renderTarget),Tt=oe.get($t.__renderTarget);ce.bindFramebuffer(F.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Yt=0;Yt<Ve;Yt++)Bi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,oe.get(S).__webglTexture,Y,lt+Yt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,oe.get(N).__webglTexture,be,Lt+Yt)),F.blitFramebuffer(Pe,nt,Pe+Fe,nt+_e,Ue,ct,Ue+Fe,ct+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||S.isRenderTargetTexture||oe.has(S)){let pt=oe.get(S),$t=oe.get(N);ce.bindFramebuffer(F.READ_FRAMEBUFFER,T),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Hn=0;Hn<Ve;Hn++)Bi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.__webglTexture,Y,lt+Hn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,Y),ts?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.__webglTexture,be,Lt+Hn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$t.__webglTexture,be),Y!==0?F.blitFramebuffer(Pe,nt,Pe+Fe,nt+_e,Ue,ct,Ue+Fe,ct+_e,F.COLOR_BUFFER_BIT,F.NEAREST):ts?F.copyTexSubImage3D(De,be,Ue,ct,Lt+Hn,Pe,nt,Fe,_e):F.copyTexSubImage2D(De,be,Ue,ct,Pe,nt,Fe,_e);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ts?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(De,be,Ue,ct,Lt,Fe,_e,Ve,St,rn,Vt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(De,be,Ue,ct,Lt,Fe,_e,Ve,St,Vt.data):F.texSubImage3D(De,be,Ue,ct,Lt,Fe,_e,Ve,St,rn,Vt):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,be,Ue,ct,Fe,_e,St,rn,Vt.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,be,Ue,ct,Vt.width,Vt.height,St,Vt.data):F.texSubImage2D(F.TEXTURE_2D,be,Ue,ct,Fe,_e,St,rn,Vt);ce.pixelStorei(F.UNPACK_ROW_LENGTH,fn),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gt),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,es),ce.pixelStorei(F.UNPACK_SKIP_ROWS,an),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,pa),be===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(De),ce.unbindTexture()},this.initRenderTarget=function(S){oe.get(S).__webglFramebuffer===void 0&&Re.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Re.setTextureCube(S,0):S.isData3DTexture?Re.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Re.setTexture2DArray(S,0):Re.setTexture2D(S,0),ce.unbindTexture()},this.resetState=function(){O=0,P=0,j=null,ce.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Yi=(i=0,e=0,t=0)=>({value:new k(i,e,t)}),vt=(i=0)=>({value:i}),J={uSunDir:Yi(.4,.7,.3),uSunCol:Yi(2.6,2.4,2.1),uSkyCol:Yi(.5,.6,.75),uGndCol:Yi(.3,.28,.25),uHorizon:Yi(.8,.85,.9),uZenith:Yi(.3,.5,.8),uFogCol:Yi(.8,.85,.9),uFogDen:vt(2e-5),uHaze:vt(0),uFocusDist:vt(5e3),uYear:vt(9999),uNight:vt(0),uLamps:vt(0),uTime:vt(0),uHour:vt(12),uWet:vt(0),uSnow:vt(0),uFlower:vt(0),uLeaf:vt(1),uAutumn:vt(0),uSpring:vt(0),uGrass:vt(1),uShadowMap:{value:null},uShadowMat:{value:new qe},uShadowOn:vt(1),uShadowTexel:vt(1/4096),uShadowWorld:vt(1),uShadowOffset:vt(55e-6),uAccents:{value:null},uNoise:{value:null},uHeight:{value:null},uHeightBox:{value:new At(0,0,1,1)},uCloudOff:{value:new We},uCloud:vt(.2),uWind:{value:new We(1,0)},uTide:vt(0),uWave:vt(.4),uRefl:vt(0),uReflOn:vt(0),uReflTex:{value:null},uRes:{value:new We(1,1)},uTraffic:vt(.5),uTrafficOn:vt(0),uXray:vt(0),uPx:vt(.001),uMoonDir:Yi(-.4,.5,.2),uMoon:vt(0),uFlash:vt(0),uPlain:vt(0)},xn=`
precision highp float; precision highp sampler2D; precision highp sampler2DShadow;
uniform sampler2D uAccents;
uniform vec3 uSunDir,uSunCol,uSkyCol,uGndCol,uHorizon,uZenith,uFogCol,uMoonDir;
uniform float uFogDen,uHaze,uFocusDist,uNight,uLamps,uTime,uHour,uWet,uSnow,uLeaf,uFlower,uAutumn,uSpring,uGrass,uShadowOn,uShadowTexel,uShadowWorld,uShadowOffset,uCloud,uXray,uPx,uMoon,uFlash,uPlain,uTraffic,uTrafficOn,uTide,uWave,uRefl,uReflOn;
uniform vec2 uCloudOff,uWind; uniform vec4 uHeightBox;
uniform sampler2DShadow uShadowMap; uniform sampler2D uNoise,uHeight; uniform mat4 uShadowMat;
// true where a 4 km far tile must give way to a loaded 1 km tile. Integer maths, because floating-point powers of two are not exact on every GPU.
bool farMasked(vec2 L,float mask){ vec2 c=floor((vec2(L.x,-L.y)+2000.)/1000.); if(c.x<0.||c.x>3.||c.y<0.||c.y>3.) return false; int b=int(c.y)*4+int(c.x); return ((int(mask+.5)>>b)&1)==1; }
// the mirrored pass for water reflections keeps only what stands above the water
#define REFLCLIP if(uRefl>.5&&vW.y<uTide+.05) discard;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float noise(vec2 p){return texture(uNoise,p).r;}
  #ifndef LC_STUDIO
  #define LC_STUDIO 0
  #endif
  #ifndef LC_MINI
  #define LC_MINI 0
  #endif
  #ifndef LC_EARLY
  #define LC_EARLY 0
  #endif
#define TIGHT_SHADOW
float shadowAt(vec3 wp, vec3 N){
  if(uShadowOn<.5) return 1.;
  float ndl=clamp(dot(N,uSunDir),0.,1.);
  #if LC_STUDIO
  // Synthetic foliage normals diverge from the faceted crown. Allow for
  // that curvature as well as the footprint of the comparison sampler.
  #ifdef LC_FOLIAGE
  vec3 p=wp+N*min(.68,uShadowWorld*(2.25-ndl))+uSunDir*min(.42,uShadowWorld*1.1);
  #else
  vec3 p=wp+N*uShadowWorld*(1.35-ndl)*(.94-.46*smoothstep(.22,.62,uShadowWorld));
  #endif
  #else
  vec3 p=wp+N*uShadowWorld*(1.2-ndl)*.48;
  #endif
  vec4 c=uShadowMat*vec4(p,1.); vec3 s=c.xyz/c.w*.5+.5;
  if(s.z>1.||s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.;
  float e=min(min(s.x,1.-s.x),min(s.y,1.-s.y)); float fade=smoothstep(0.,.06,e);
  #if LC_STUDIO
  s.z-=uShadowOffset;
  const float radius=1.28;
  #elif defined(TIGHT_SHADOW)
  // At city scale the default bias can remove an entire low-rise shadow.
  s.z-=.000055;
  const float radius=1.08;
  #else
  s.z-=.0006;
  const float radius=2.1;
  #endif
  #if LC_MINI
  // Each lookup already interpolates four depth comparisons. Fixed offsets
  // avoid a trigonometric kernel and temporal noise on a one-pixel silhouette.
  vec2 k=vec2(.32,.23)*radius*uShadowTexel;
  float v=texture(uShadowMap,vec3(s.xy+k,s.z))+texture(uShadowMap,vec3(s.xy-k,s.z));
  return mix(1.,v*.5,fade);
  #else
  #if LC_STUDIO
  // Fixed pattern in the light's texel space. No camera-space random grain.
  vec2 step0=vec2(.82,.34)*radius*uShadowTexel;
  vec2 step1=vec2(-step0.y,step0.x);
  float q=texture(uShadowMap,s)*2.;
  q+=texture(uShadowMap,vec3(s.xy+step0,s.z))+texture(uShadowMap,vec3(s.xy-step0,s.z));
  q+=texture(uShadowMap,vec3(s.xy+step1,s.z))+texture(uShadowMap,vec3(s.xy-step1,s.z));
  return mix(1.,q/6.,fade);
  #else
  float a=h21(gl_FragCoord.xy)*6.283; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a)); float r=0.;
  for(int i=0;i<7;i++){float t=(float(i)+.5)/7.;vec2 o=R*(vec2(cos(float(i)*2.4),sin(float(i)*2.4))*sqrt(t)*radius);r+=texture(uShadowMap,vec3(s.xy+o*uShadowTexel,s.z));}
  return mix(1.,r/7.,fade);
  #endif
  #endif
}
float cloudAt(vec2 xz){
  vec2 p=xz*.000055+uCloudOff; float n=noise(p)*.62+noise(p*2.7+.3)*.26+noise(p*7.1+.7)*.12;
  return smoothstep(.74-uCloud*.5,.98-uCloud*.42,n+.06);
}
float cloudShadow(vec3 wp){ if(uCloud<=0.||uCloud>=1.)return 1.;return 1.-.5*cloudAt(wp.xz-uSunDir.xz/max(uSunDir.y,.25)*1400.)*smoothstep(0.,.15,uCloud)*(1.-smoothstep(.8,1.,uCloud)); }
vec3 sky(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHorizon,uZenith,1.-exp(-h*3.6)); float s=max(dot(d,uSunDir),0.); c+=uSunCol*(pow(s,350.)*1.2+pow(s,9.)*.055)*(1.-uCloud*.85); return c; }
#if LC_STUDIO
// Direct and reflected sunlight share the same visibility test. The ground
// and sky supply different fill colours, including on vertical facades.
vec3 studioLight(vec3 alb,vec3 N,vec3 wp,float ao,out float beam){
  float nl=dot(N,uSunDir),hemi=clamp(N.y*.5+.5,0.,1.);
  beam=nl>0.?shadowAt(wp,N)*cloudShadow(wp):0.;
  float clear=1.-uCloud*.76;
  vec3 fill=mix(uGndCol*vec3(1.13,.97,.84),uSkyCol*vec3(.86,.95,1.05),hemi);
  float side=1.-abs(N.y);
  float bounce=side*max(0.,-nl)*.116*clear;
  fill+=uSunCol*vec3(1.,.79,.61)*bounce*(.38+.62*uSunDir.y);
  fill*=1.-.22*clear*(1.-beam)*(.38+.62*hemi)*(1.-uNight);
  fill+=vec3(.078,.106,.183)*uMoon*max(dot(N,uMoonDir),0.);
  fill+=vec3(.009,.013,.024)*uNight*(.32+.68*hemi);
  vec3 sun=uSunCol*(max(nl,0.)*beam)*vec3(1.015,.996,.966);
  return alb*(sun+fill*ao+uFlash*vec3(1.6,1.7,2.1));
}
vec3 lit(vec3 alb,vec3 N,vec3 wp,float ao){
  float beam;
  return studioLight(alb,N,wp,ao,beam);
}
#else
vec3 lit(vec3 alb, vec3 N, vec3 wp, float ao){
  float ndl=max(dot(N,uSunDir),0.); float sh=ndl>0.?shadowAt(wp,N)*cloudShadow(wp):0.;
  vec3 amb=mix(uGndCol,uSkyCol,N.y*.5+.5);
  vec3 moon=vec3(.10,.14,.24)*uMoon*max(dot(N,uMoonDir),0.);
  return alb*(uSunCol*ndl*sh+(amb+moon)*ao+uFlash*vec3(1.6,1.7,2.1));
}
#endif
vec3 fog(vec3 c, vec3 wp, vec3 cam){
  float d=distance(wp,cam), k=1./(1.+uFocusDist/7000.); float x=max(0.,d-uFocusDist*.8);
  float f=1.-exp(-x*uFogDen*(.25+.75*k)); f=max(f,uHaze*(1.-exp(-d/uFocusDist*1.1))*(.35+.65*k)); f*=mix(1.,exp(-max(wp.y,0.)*.0016),.6);
  vec2 edge=min(wp.xz-uHeightBox.xy,uHeightBox.zw-(wp.xz-uHeightBox.xy));
  float width=mix(135.,1750.,smoothstep(1650.,6500.,d));
  f=max(f,1.-smoothstep(0.,width,min(edge.x,edge.y)));
  return mix(c,uFogCol,clamp(f,0.,1.));
}
vec3 terrainN(vec2 xz,float k){
  vec2 uv=(xz-uHeightBox.xy)/uHeightBox.zw, e=1./vec2(textureSize(uHeight,0));
  float l=texture(uHeight,uv-vec2(e.x,0.)).r,r=texture(uHeight,uv+vec2(e.x,0.)).r,d=texture(uHeight,uv-vec2(0.,e.y)).r,t=texture(uHeight,uv+vec2(0.,e.y)).r;
  return normalize(vec3((l-r)*k,31.25,(d-t)*k));
}
`,yn="precision highp float; uniform float uTime,uTide;";function Jf(i=256){let e=new Uint8Array(i*i),t=[8,16,32,64],n=new Float32Array(i*i),s=1337,r=()=>(s=s*16807%2147483647)/2147483647;t.forEach((c,u)=>{let f=Float32Array.from({length:c*c},r),h=.5**u;for(let d=0;d<i;d++)for(let m=0;m<i;m++){let g=m/i*c,A=d/i*c,p=Math.floor(g),v=Math.floor(A),_=g-p,y=A-v;_=_*_*(3-2*_),y=y*y*(3-2*y);let E=(M,x)=>f[x%c*c+M%c];n[d*i+m]+=h*((E(p,v)*(1-_)+E(p+1,v)*_)*(1-y)+(E(p,v+1)*(1-_)+E(p+1,v+1)*_)*y)}});let a=1/0,o=-1/0;for(let c of n)a=Math.min(a,c),o=Math.max(o,c);for(let c=0;c<n.length;c++)e[c]=(n[c]-a)/(o-a)*255;let l=new vn(e,i,i,ii);return l.wrapS=l.wrapT=Qs,l.minFilter=Zn,l.magFilter=wt,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l}function Kf(i){let e=new Float32Array(i.reduce((r,a)=>r+(a.length?8:0),0)),t=new Int16Array(i.reduce((r,a)=>r+a.length,0)),n=0,s=0;for(let r of i){if(!r.length)continue;t.set(r,n);let a=1/0,o=1/0,l=1/0,c=-1/0,u=-1/0,f=-1/0;for(let h=0;h<r.length;h+=4){let d=(r[h+3]&511)*.1,m=d*.92+1.01,g=r[h]/16,A=r[h+1]/16+d*.52,p=r[h+2]/16;a=Math.min(a,g-m),o=Math.min(o,A-m),l=Math.min(l,p-m),c=Math.max(c,g+m),u=Math.max(u,A+m),f=Math.max(f,p+m)}e.set([a,o,l,c,u,f,n/4,r.length/4],s),s+=8,n+=r.length}return{cells:e,data:t,bytes:e.byteLength+t.byteLength}}function jf(i,e,t,n,s){let r=1,a=e[t]+n,o=e[t+1],l=e[t+2]+s,c=e[t+3]+n,u=e[t+4],f=e[t+5]+s;for(let h=0;h<6;h++){let d=i.planes[h],m=d.normal.x,g=d.normal.y,A=d.normal.z;if(m*(m>0?c:a)+g*(g>0?u:o)+A*(A>0?f:l)+d.constant<0)return-1;r&&m*(m>0?a:c)+g*(g>0?o:u)+A*(A>0?l:f)+d.constant<0&&(r=0)}return r}var $f=`
uniform vec4 uSight;
attribute vec4 inst; varying vec3 vW; varying vec3 vN; varying float vR; varying float vY; varying vec3 vLp; uniform float uKeep,uLeaf;
float hh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
void main(){
  vec4 I=inst*32767.; float r=hh(I.xyz*.01); float H=I.w*.1; vec3 p=position; float rad=min(H*(.39+.15*r),8.0); bool con=r>.94; if(!con) rad*=mix(.84,1.,uLeaf); vR=r; vY=position.y;
  if(con){ float t=clamp((p.y-.12)/.88,0.,1.); p.xz*=mix(1.25,.18,t)*.62; rad*=.85; H*=1.08; }
  else { float w=.82+.36*hh(position*3.1+I.xyz*.01); p.xz*=w; p.y*=.92+.16*hh(position+I.zxy*.013); }
  float a=r*40.; p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz; vec3 q=vec3(p.x*rad,p.y*H,p.z*rad); q.x+=sin(uTime*1.3+I.x*.02+I.z*.013)*.02*H*p.y*p.y; vLp=position;
  if(hh(I.zyx*.017)>uKeep) q*=0.;
  // Only for the active tracking camera. Hide full instances whose crown
  // envelope crosses the line to the subject. Neither the tile nor its
  // shadow map is edited. The guard radius includes rider and frame.
  if(uSight.w>0.){
    vec3 ray=uSight.xyz-cameraPosition;
    vec3 c=(modelMatrix*vec4(I.xyz*.0625,1.)).xyz+vec3(0.,.55*H,0.);
    float k=clamp(dot(c-cameraPosition,ray)/max(dot(ray,ray),1.),0.,1.);
    float bound=length(vec2(1.3*rad+.04*H,.66*H));
    if(distance(c,cameraPosition+k*ray)<bound+uSight.w) q*=0.;
  }
  vec4 w=modelMatrix*vec4(I.xyz*.0625+q,1.); vW=w.xyz; vN=normalize(vec3(p.x/max(rad*.4,.1),(position.y-.55)*1.6,p.z/max(rad*.4,.1)));
  gl_Position=projectionMatrix*viewMatrix*w; }`,_2=`#define LC_FOLIAGE 1
`+xn+`
uniform float uA2C; varying vec3 vW; varying vec3 vN; varying float vR; varying float vY; varying vec3 vLp;
void main(){
  bool con=vR>.94; float r2=fract(vR*13.7), r3=fract(vR*31.3); vec3 N=normalize(vN); float bare=con?0.:1.-uLeaf;
  float alpha=1.;
  if(bare>.02){
    
    float px=length(dFdx(vW)), ang=atan(vLp.x,vLp.z), crown=smoothstep(.14,.36,vLp.y);
    float l1=abs(fract(ang*3.5+vR*9.)-.5), reach=.62+.6*h11(floor(ang*3.5+vR*9.)+vR*31.);
    float limb=smoothstep(.17,.06,l1)*step(vLp.y,reach), l2=abs(fract(ang*9.3+vR*3.+vLp.y*1.7)-.5), twig=smoothstep(.22,.08,l2)*.55*smoothstep(.3,.62,vLp.y);
    float a=mix(max(limb,twig)*.9+.05,.2,smoothstep(.05,.28,px)); alpha=mix(1.,a,bare*crown);
    if(alpha<.1||(uA2C<.5&&alpha<fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))) discard;
  }
  vec3 g=mix(vec3(.038,.127,.065),vec3(.196,.29,.085),r2); if(con) g=mix(vec3(.025,.092,.057),vec3(.072,.160,.093),r2);
  vec3 fall=r3<.28?vec3(.62,.20,.07):r3<.55?vec3(.70,.40,.08):r3<.78?vec3(.66,.52,.12):vec3(.42,.30,.12); vec3 spr=mix(vec3(.42,.50,.20),vec3(.82,.55,.60),step(.9,r3));
  if(!con){ g=mix(g,fall,uAutumn*smoothstep(0.,.35,uAutumn+.35-r2*.5)); g=mix(g,spr,uSpring*.6); g=mix(g,mix(vec3(.20,.17,.15),vec3(.27,.23,.20),r2),bare); }
  float ao=mix(.42,1.,smoothstep(.05,.85,vY)); vec3 alb=mix(g,vec3(.86,.89,.93),uSnow*smoothstep(.1,.8,N.y)*(con?.75:.5)); alb*=.75+.27*h21(floor(vLp.xy*9.)+vR*77.)+.25*noise((vW.xz+vW.y*.4)*.026);
  vec3 c=lit(alb,N,vW,ao); float back=pow(max(dot(normalize(vW-cameraPosition),uSunDir),0.),3.); c+=g*uSunCol*back*.35*(1.-bare);
  float amber=(1.-smoothstep(.055,.21,uSunDir.y))*smoothstep(.1,2.1,uSunCol.r)*(1.-uCloud);
  float outer=max(.0,dot(N,uSunDir))*(.25+.75*smoothstep(.22,.83,vY));
  c+=amber*outer*vec3(.21,.068,.011)*(.48+.52*vR);
  c+=vec3(.007,.017,.031)*uNight*ao*(.55+.45*N.y);
  c+=vec3(1.,.72,.42)*alb*uLamps*.10*(1.-vY);
  if(uXray>.01) c=mix(c,c*.25,uXray);
  gl_FragColor=vec4(fog(c,vW,cameraPosition),alpha);
}`,ir={uKeep:{value:1},uA2C:{value:1}},ea=new At(0,0,0,0),ms=new ft({uniforms:{...J,...ir,uSight:{value:ea}},vertexShader:yn+$f,fragmentShader:_2,alphaToCoverage:!0}),ol=new ft({uniforms:{...J,...ir,uSight:{value:new At(0,0,0,0)}},vertexShader:yn+$f,fragmentShader:"precision highp float; uniform float uLeaf; varying vec3 vLp; varying float vR; void main(){ if(vR<=.86&&vLp.y>.2&&fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<(1.-uLeaf)*.72) discard; }",colorWrite:!1});function ch(i){let e=new cs(i?.62:.68,i),t=e.getAttribute("position");for(let l=0;l<t.count;l++){let c=t.getY(l);t.setXYZ(l,t.getX(l)*1.55,.58+c*.68,t.getZ(l)*1.55)}let n=new Ur(.07,.11,.34,5,1,!0).toNonIndexed();if(n.translate(0,.1,0),!i)return new Et().setAttribute("position",t);let s=t.array,r=n.getAttribute("position").array,a=new Float32Array(s.length+r.length);a.set(s),a.set(r,s.length);let o=new Et;return o.setAttribute("position",new Mt(a,3)),o}var ll=new ft({uniforms:{...J},transparent:!0,depthWrite:!1,blending:us,vertexShader:yn+"uniform float uPx; varying float vA; void main(){ vec4 w=modelMatrix*vec4(position.xyz,1.); w.y+=7.5; vec4 mv=viewMatrix*w; gl_Position=projectionMatrix*mv; float s=2.4/(uPx*-mv.z); gl_PointSize=clamp(s,1.6,22.); vA=min(1.,s/1.6); }",fragmentShader:"precision highp float; uniform float uLamps; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=dot(p,p); if(d>1.) discard; gl_FragColor=vec4(vec3(1.,.70,.40)*(exp(-d*5.)*1.2+exp(-d*28.)*3.2)*uLamps*vA,1.); }"});function nd(i,e,t,n){let s=Math.imul(i,73244475)^Math.imul(e,295559667);s=Math.imul(s^s>>>16,2146121005),s=(s^s>>>15)>>>0;let r=t===2?n.bank:t===1?n.garden:n.street,a=s%100,o=0;for(;o<4&&a>=r[o];)a-=r[o++];return o}function E2(i,e,t){let n=i>>9&7;return n<4&&e+(n===2?.055:n===1?-.025:0)+.0601<.31&&(n!==3||t===0)}function ed(i,e=!1,t=!1,n=!1){let s=[],r=[],a=[],o=[],l=k,c=new qn,u=3617,f=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296;function h(v,_,y,E,M=4){let x=_.clone().sub(v).normalize(),b=new l(0,0,1).cross(x).normalize(),V=x.clone().cross(b),R=s.length/3;for(let I=0;I<M;I++){let U=I*Math.PI*2/M,Q=b.clone().multiplyScalar(Math.cos(U)).addScaledVector(V,Math.sin(U));for(let[O,P]of[[v,y],[_,E]])s.push(...O.clone().addScaledVector(Q,P).toArray()),r.push(...Q.toArray()),a.push(0,0,0,-1);let T=R+2*I,z=R+2*((I+1)%M);o.push(T,z,T+1,T+1,z,z+1)}}let d=new cs(1,0).getAttribute("position"),m=new Pr(1,0).getAttribute("position");function g(v,_,y,E,M,x,b){if(t){for(let I=0;I<(i===3||E<.1?6:12);I++)f();return}let V=new Map,R=i===3||E<.1?m:d;for(let I=0;I<R.count;I++){let U=new l().fromBufferAttribute(R,I),Q=U.toArray().join("/");if(!V.has(Q)){V.set(Q,s.length/3);let T=.92+f()*.16;s.push(v+U.x*E*T,_+U.y*M*T,y+U.z*x*T),r.push(...U.toArray()),a.push(v,_,y,b)}o.push(V.get(Q))}}let A=new l(0,-.045,0),p=new l(.013,.32,-.01);if(i<2){h(A,p,.029,.019,i?4:7),h(p,new l(-.03,.86,.025),.02,.005);let v=i?e?7:4:9;for(let _=0;_<v;_++){let y=_*2.39996,E=_/v,M=.49+E*.35,x=.262-.115*E,b=new l(Math.cos(y)*x,M,Math.sin(y)*x),V=b.clone().multiplyScalar(.52);if(V.y=M-.14,i&&e){let I=new l(.005,.235+E*.36,0);h(I,V,.015,.01,3),h(V,b,.01,.005,3),h(b,b.clone().add(new l(b.x*.21,.13,b.z*.21)),.006,.002,3),h(V,b.clone().add(new l(.09*Math.sin(y),.063,-.09*Math.cos(y))),.007,.002,3)}if(!i){let I=p.clone();I.y=.235+E*.31,h(I,V,.014,.009),h(V,b,.01,.004,3);let U=b.clone().add(new l(Math.sin(y)*.095,.12,-Math.cos(y)*.095));h(V,U,.007,.002,3),h(b,b.clone().add(new l(b.x*.32,.105,b.z*.32)),.005,.001,3),g(U.x,U.y,U.z,.129,.143,.132,.92+.23*f())}let R=i?.284:.183+f()*.048;if(g(b.x,M,b.z,R,R*.93,R,.76+f()*.31),!i)for(let I=0;I<5;I++){let U=y+f()*2.9-1.45,Q=.137+.043*f(),T=.079+.02*f(),z=a.length;g(b.x+Math.cos(U)*Q,M+(f()-.44)*.192,b.z+Math.sin(U)*Q,T,T*1.1,T,.83+.4*f());for(let O=z;O<a.length;O+=4)a[O]=b.x,a[O+1]=M,a[O+2]=b.z}}if(g(-.027,.795,.017,.26,.245,.24,1.08),!i){g(0,.62,0,.31,.238,.31,.79);for(let _=0;_<20;_++){let y=_*2.39996,E=.72*Math.cos(y),M=.72*Math.sin(y),x=s.length/3,b=.43+.64*f(),V=.052*Math.sin(y),R=-.052*Math.cos(y);s.push(E-V,-.12,M-R,E+V,-.12,M+R,E*1.37,b,M*1.37),o.push(x,x+1,x+2,x,x+2,x+1);for(let I=0;I<3;I++)r.push(E,.7,M),a.push(0,0,0,2)}}}else i===2&&h(A,e?new l(0,.63,0):p,.022,.014,3),g(0,.625,0,.47,.45,.45,.97);if(n&&i===1&&t){let y=o.slice(0,48),E=[];for(let M=48;M<o.length;M+=72)y.push(...o.slice(M,M+72/2)),E.push(...o.slice(M+72/2,M+72));c.userData.forks=y.length,o.splice(0,o.length,...y,...E)}return c.setIndex(o),c.setAttribute("position",new ut(s,3)),c.setAttribute("normal",new ut(r,3)),c.setAttribute("bud",new ut(a,4)),c}var b2=`
attribute vec4 inst,bud;
uniform float uTime,uLeaf,uFlower,uWave,uBreeze;
uniform vec2 uWind;
uniform vec4 uSight;
varying vec3 vW,vN; varying vec4 vLeaf;
void main(){
 float H=mod(inst.w,512.)*.1,kind=mod(floor(inst.w/512.),8.);
 vec2 seed=fract(inst.xz*vec2(.0731,.1193));
 float r=fract(seed.x*17.+seed.y*3.1),ang=seed.y*6.283;
 mat2 rot=mat2(cos(ang),sin(ang),-sin(ang),cos(ang));
 bool leaf=bud.w>0.,pine=kind==4.;
 vec3 p=position;
 // Model families open at different times. Depth and visible passes share this vertex shader.
 float offset=(kind==2.?.055:(kind==1.?-.025:0.))+(r-.5)*.12;
 #if LC_FROST
 // Some needle trees represent deciduous larch. The exact same seeded
 // threshold is used by the colour pass and the shadow pass.
 bool larch=pine&&r<.31;
 float fill=pine&&!larch?1.:max(smoothstep(.31,.92,uLeaf+offset),kind==3.?uFlower*.77:0.);
 #else
 float fill=pine?1.:max(smoothstep(.31,.92,uLeaf+offset),kind==3.?uFlower*.77:0.);
 #endif
 if(leaf){
   #if LEVEL < 2
   p=bud.xyz+(p-bud.xyz)*sqrt(fill);
   p.y+=fill*.038*sin(24.*bud.x+12.*bud.z+ang);
   p.xz+=fill*bud.xz*.135*sin(27.*bud.y+ang);
   #else
   #if LC_FROST
   p=bud.xyz+(p-bud.xyz)*mix(.14,1.,fill);
   #else
   p=bud.xyz+(p-bud.xyz)*mix(.38,1.,fill);
   #endif
   #endif
 }
 float spread=.84+.26*r;
 if(kind==1.)spread*=.48+.18*(1.-p.y);
 else if(kind==2.){spread*=1.09; p.y-=dot(p.xz,p.xz)*1.13;}
 else if(kind==3.){spread*=1.06;p.y*=.94;}
 else if(pine)spread*=max(.12,1.34-1.19*p.y);
 p.xz=rot*(p.xz*vec2(spread,spread*(.88+.20*seed.x)));
 p.x+=p.y*p.y*(seed.x-.5)*.12;
 #if LEVEL < 2
 float phase=uTime*1.46+dot(inst.xz,vec2(.045,.037));
 p.xz+=uWind*(sin(phase)+.28*sin(phase*2.4+seed.y*5.))*uBreeze*(.005+.025*uWave)*p.y*p.y;
 #endif
 if(bud.w>1.8){
   p=inst.w>=4096.?position/H:vec3(0.);
   p.xz+=uWind*.082*p.y*sin(uTime*1.8+ang)*uBreeze;
 }
 vN=normalize(vec3((rot*normal.xz).x,normal.y*spread,(rot*normal.xz).y));
 vW=inst.xyz+p*H; vLeaf=vec4(kind,r,bud.w,p.y);
 #if !DEPTH
 if(uSight.w>0.){
   vec3 ray=uSight.xyz-cameraPosition,c=inst.xyz+vec3(0.,H*.52,0.);
   float t=clamp(dot(c-cameraPosition,ray)/max(1.,dot(ray,ray)),0.,1.);
   if(distance(c,cameraPosition+t*ray)<H*.94+uSight.w)vW=inst.xyz;
 }
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
}`,M2=`#define LC_FOLIAGE 1
`+xn+`
varying vec3 vW,vN; varying vec4 vLeaf;
void main(){
 float kind=vLeaf.x,r=vLeaf.y,h=vLeaf.w;
 vec3 n=normalize(vN),a;
 bool wood=vLeaf.z<0.,pine=kind==4.;
 float ao=.53+.47*smoothstep(.19,.92,h);
 if(wood){
   a=mix(vec3(.086,.048,.029),vec3(.225,.151,.093),r);
   a*=.73+.43*noise(vW.xz*8.+vW.y*.4);
   #if LC_FROST
   a=mix(a,vec3(.75,.82,.87),uSnow*.78*smoothstep(.35,.91,n.y));
   #endif
 }else{
   a=mix(vec3(.049,.159,.049),vec3(.224,.353,.068),r);
   if(kind==1.)a*=vec3(.81,1.06,1.18);
   if(kind==2.)a=mix(vec3(.067,.174,.103),vec3(.22,.337,.139),r);
   if(kind==3.)a*=vec3(1.09,.92,.79);
   if(pine)a=mix(vec3(.023,.078,.054),vec3(.086,.193,.103),r);
   else{
     vec3 fall=mix(vec3(.58,.127,.027),vec3(.83,.51,.069),r);
     a=mix(a,fall,clamp(uAutumn*(kind==2.?.58:1.)*(.76+.49*r),0.,1.));
     a=mix(a,kind==3.?vec3(.94,.666,.616):vec3(.39,.55,.128),uSpring*(kind==3.?.82:.35));
     a=mix(vec3(.19,.145,.095),a,smoothstep(.34,.76,uLeaf));
     if(kind==3.&&uFlower>.001)a=mix(a,mix(vec3(1.,.51,.49),vec3(.99,.88,.79),r),uFlower*.93);
   }
   #if LC_FROST
   if(pine&&r<.31){
     a=mix(vec3(.144,.31,.091),vec3(.81,.368,.041),uAutumn);
     a=mix(vec3(.16,.095,.058),a,smoothstep(.25,.68,uLeaf));
   }else if(!pine){
     a=mix(a,vec3(.71,.073,.021),uAutumn*.59*smoothstep(.55,.95,r));
   }
   #endif
   if(vLeaf.z>1.8)a=mix(vec3(.48,.29,.072),vec3(.18,.282,.052),uGrass);
   else a*=vLeaf.z;
   #if LEVEL < 2
   vec2 q=vW.xz+vW.y*vec2(.54,.91);
   float fleck=noise(q*1.19)*.35+noise(vW.xy*2.3)*.27+.38*h21(floor(q*7.+vW.y*6.));
   a*=.90+.23*smoothstep(.55,.7,fleck);
   a*=.70+.64*fleck;
   n=normalize(n+vec3(.14*(fleck-.5),.26*(fleck-.22),.08));
   #endif
   a=mix(a,vec3(.82,.867,.89),uSnow*smoothstep(.08,.75,n.y));
 }
 vec3 c=lit(a,n,vW,ao);
 if(!wood){
   float glow=max(dot(normalize(vW-cameraPosition),uSunDir),0.);
   c+=a*uSunCol*(.06+.29*glow*glow*glow)*ao*(1.-uCloud);
 }
 c+=vec3(.008,.015,.025)*uNight*ao+vec3(1.,.72,.42)*a*uLamps*.085*(1.-h);
 gl_FragColor=vec4(fog(c*(1.-.75*uXray),vW,cameraPosition),1.);
}`,cl=class{constructor(e,t,n,s=!1){this.level=e;this.bare=s;let r=ed(e,s,s,!!t.defines.DEPTH);r.instanceCount=0,r.setAttribute("inst",new tn(new Float32Array(256),4).setUsage(mn));let a=this.mesh=new at(r,t);a.visible=!1,a.frustumCulled=!1,a.renderOrder=8,a.name="canopy-"+e,a.userData.n=1,a.userData.depth=t,n?.add(a)}level;bare;mesh;used=0;dirty=!1;setSparse(e){if(this.bare||this.level!==1&&this.level!==2)return;let t=this.mesh.geometry,n=ed(this.level,e);n.setAttribute("inst",t.getAttribute("inst")),n.instanceCount=0,t.dispose(),this.mesh.geometry=n}push(e,t,n,s){let r=this.mesh.geometry,a=r.getAttribute("inst").array,o=this.used*4;if(o>=a.length){let l=new Float32Array(a.length*2);l.set(a),r.dispose(),r.setAttribute("inst",new tn(l,4).setUsage(mn)),a=l}(a[o]!==e||a[o+1]!==t||a[o+2]!==n||a[o+3]!==s)&&(a[o]=e,a[o+1]=t,a[o+2]=n,a[o+3]=s,this.dirty=!0),this.used++}finish(e){let t=this.mesh.geometry,n=t.getAttribute("inst");t.instanceCount=this.used,this.mesh.visible=e&&this.used>0,this.dirty&&(n.clearUpdateRanges(),n.addUpdateRange(0,this.used*4),n.needsUpdate=!0,this.dirty=!1),this.used=0}};function td(i){return i>64?0:i>26?1:i>6?2:3}var hl=class{constructor(e,t,n){this.palette=t;let s=(r,a)=>new cl(r,new ft({uniforms:{...J,uSight:{value:ea},uBreeze:this.breeze},defines:{LC_FROST:+!!t.frost,LEVEL:r,DEPTH:+a,LC_STUDIO:+n,LC_MINI:1},vertexShader:b2,fragmentShader:a?"void main(){}":M2,colorWrite:!a}),a?void 0:e);this.main=[0,1,2,3].map(r=>s(r,!1)),this.depth=[0,1,2,3].map(r=>s(r,!0))}palette;main;depth;sources=[];regions=[];collectGrove(e,t,n,s,r,a,o,l,c){r&&this.regions.push({g:e,x:t,z:n,density:s}),a&&this.selectCells(e,t,n,s,o,this.main,c,l)}selectCells(e,t,n,s,r,a,o,l){let c=e.cells;for(let u=0;u<c.length;u+=8){let f=jf(r,c,u,t,n);if(f<0)continue;let h=c[u+7],d=Math.round(h*s);d>0&&(d-.5)/h>s&&d--,d<h&&(d+.5)/h<=s&&d++,this.select(e.data,t,n,d,r,a,o,l,c[u+6],f===1)}}ball=new Ft;breeze={value:0};sparse=!1;winter=!1;wood(e,t){if(e.length===4)for(let n=0;n<2;n++){let s=e[n].mesh,r=new cl(n,s.material,s.parent,!0);r.mesh.name="winter-"+n,e.push(r)}return e[4+t]}begin(e,t){this.winter=J.uLeaf.value<.275;let n=J.uLeaf.value<.83;if(n!==this.sparse){for(let s of[...this.main,...this.depth])s.setSparse(n);this.sparse=n}this.regions.length=0,this.sources.length=0,this.breeze.value=+t;for(let{mesh:s}of this.main)s.material.defines.LC_MINI!==+(e<.4)&&(s.material.defines.LC_MINI=+(e<.4),s.material.needsUpdate=!0)}collect(e,t,n,s,r,a,o,l,c){r&&this.sources.push({data:e,x:t,z:n,count:s}),a&&this.select(e,t,n,s,o,this.main,c,l)}select(e,t,n,s,r,a,o,l,c=0,u=!1){let f=this.ball;for(let h=c*4;h<(c+s)*4;h+=4){let d=e[h+3],m=(d&511)*.1,g=t+e[h]/16,A=e[h+1]/16,p=n+e[h+2]/16;if(f.center.set(g,A+.52*m,p),f.radius=.92*m+1,!u&&!r.intersectsSphere(f))continue;let v=l?Math.sqrt(f.center.distanceToSquared(l)):1,_=m*o/(v||1)*(.92+(e[h]&15)*.01),y=l?td(_):Math.max(1,td(_));this.sparse&&_>(l?14:7)&&(d&4095)<2048&&(y=Math.min(1,y)),(this.winter&&y<2&&E2(d,J.uLeaf.value,J.uFlower.value)?this.wood(a,y):a[y]).push(g,A,p,d)}}end(){for(let e of this.main)e.finish(!0)}shadows(e,t,n=!1){for(let s of this.regions)this.selectCells(s.g,s.x,s.z,s.density,e,this.depth,.6/J.uShadowWorld.value);for(let s of this.sources)this.select(s.data,s.x,s.z,s.count,e,this.depth,.6/J.uShadowWorld.value);for(let s of this.depth){s.finish(!1);let r=s.mesh.geometry;r.userData.forks&&r.setDrawRange(0,n&&J.uShadowWorld.value>.13?r.userData.forks:1/0),r.instanceCount&&t.push(s.mesh)}}get bytes(){return[...this.main,...this.depth].reduce((e,t)=>e+t.mesh.geometry.getAttribute("inst").array.byteLength,0)}};var w2=xn+`
varying vec3 vW; varying vec2 vL;
uniform float uMode,uMaskLo,uInland; uniform sampler2D uShore,uReflTex; uniform vec4 uShoreBox; uniform vec2 uRes;

uniform float uIce;
uniform int uWakeCount;
uniform vec4 uWakes[8];

// Fixed world-space seams and snow patches. Drifting surface normals never
// affect solid ice, even when the wind or the camera changes.
vec3 frozen(vec3 light, float px){
  vec2 p=vW.xz;
  float drift=noise(p*.00086)*.54+noise(p*.0041)*.31+noise(p*.016)*.15;
  vec2 q=p/vec2(71.,46.)+vec2(drift,noise(p*.002))*.41;
  vec2 cell=floor(q), f=fract(q);
  float nearD=8.,nextD=8.,slab=0.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 g=vec2(float(i),float(j));
    vec3 n=h33(vec3(cell+g,1.56));
    vec2 d=g+.16+.68*n.xy-f; float ds=dot(d,d);
    if(ds<nearD){nextD=nearD;nearD=ds;slab=n.z;}else nextD=min(nextD,ds);
  }
  float seam=(sqrt(nextD)-sqrt(nearD))*41.;
  float edge=(1.-smoothstep(.0,1.1+px,seam))/(1.+px*.7);
  float snow=smoothstep(.12,.75,drift+.11*slab);
  vec3 ice=mix(vec3(.23,.41,.54),vec3(.85,.91,.94),snow);
  ice*=.88+.12*slab+.08*noise(p*.08);
  return light*(ice*(1.-edge*.49)+vec3(.10)*exp(-abs(seam-1.6)))/(1.+px*.0002);
}

// Each vector holds the stern and a horizontal unit heading. Shading the
// water triangles directly keeps the foam on the surface and off the banks.
float wakeFoam(vec2 p,float px){
  float foam=0.;
  for(int i=0;i<8;i++){
    if(i>=uWakeCount)break;
    vec4 w=uWakes[i];vec2 r=w.xy-p;
    float t=dot(r,w.zw);
    if(t<0.||t>115.)continue;
    float x=abs(r.x*w.w-r.y*w.z);
    if(x>9.+t*.37)continue;
    float grain=noise(p*.061+uTime*.018)*.65+noise(p*.28-uTime*.027)*.35;
    float edge=x-3.1-t*.27+2.6*(grain-.5);
    float v=exp(-abs(edge)/(1.+.017*t+px*.35));
    float spray=exp(-x*x/(6.+t*.92))*exp(-t*.027);
    float ribbon=.28*exp(-abs(edge+3.7)*.56);
    foam+=smoothstep(0.,3.,t)*(1.-smoothstep(15.,115.,t))*(.33+grain)*(.69*v+spray+ribbon);
  }
  return min(1.,foam);
}

// Surface slope from three drifting octaves of the shared noise.
vec2 slope(vec2 p,float t){
  const float e=1./256.; vec2 w=uWind, s=vec2(0.);
  vec2 a=p*.011+w*t*1.1;        float a0=noise(a); s+=vec2(noise(a+vec2(e,0.))-a0,noise(a+vec2(0.,e))-a0)*.9;
  vec2 b=p*.027-w.yx*t*.7+.37;  float b0=noise(b); s+=vec2(noise(b+vec2(e,0.))-b0,noise(b+vec2(0.,e))-b0)*.6;
  vec2 c=p*.0041+w*t*.5;        float c0=noise(c); s+=vec2(noise(c+vec2(e,0.))-c0,noise(c+vec2(0.,e))-c0)*1.4;
  return s*2.;
}
#ifdef RIVER_SURFACE
vec3 riverLight(vec3 c,vec3 p,vec3 V,vec2 slope,float px);
#endif
void main(){
  if(uMode>1.5&&farMasked(vL,uMaskLo)) discard;
  vec3 V=normalize(cameraPosition-vW); float dist=distance(cameraPosition,vW), px=max(length(dFdx(vW)),length(dFdy(vW)));
  float calm=uInland>.5?.55:1., chop=mix(.5,1.7,uWave)*calm, fade=1./(1.+px*.09);
  vec2 sl=slope(vW.xz,uTime*.012)*chop*(.25+.75*fade)*1.7; vec3 N=normalize(vec3(-sl.x,1.,-sl.y));
  float sd=uInland>.5?.12:texture(uShore,(vW.xz-uShoreBox.xy)/uShoreBox.zw).r;

  // body: green-grey in the shallows, deepening to a cold Atlantic blue
  vec3 wc=mix(vec3(.100,.200,.205),vec3(.040,.118,.150),smoothstep(0.,.13,sd)); wc=mix(wc,vec3(.020,.066,.104),smoothstep(.2,1.,sd));
  wc*=.94+.12*noise(vW.xz*.0006+uCloudOff*.3);
  float sh=shadowAt(vW,vec3(0.,1.,0.)); sh=mix(1.,sh,clamp(dot(uSunCol,vec3(.333))*.75-.1,0.,1.))*cloudShadow(vW); /* tower shadows leave the water as the sun does */
  vec3 c=wc*(uSunCol*(.22+.5*max(uSunDir.y,0.))*(.35+.65*sh)+uSkyCol*1.05);

  // sky, then the city itself: the scene mirrored about the waterline, broken by the waves and drawn out toward the viewer
  float fr=.02+.98*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); R.y=abs(R.y);
  vec3 env=sky(R)*(.8+.2*sh); float k=clamp(fr*1.25+.06,0.,1.);
  #ifdef RIVER_SURFACE
  float rk=uReflOn*(1.-smoothstep(3.,10.,abs(vW.y-uTide)))*(1.-uIce);
  #else
  float rk=uReflOn*(1.-smoothstep(2.5,5.,abs(vW.y-uTide)));
  #endif
  vec3 tail=vec3(0.);
  if(rk>.01){
    vec2 q=gl_FragCoord.xy/uRes; q.y=1.-q.y; float amp=(.010+.022*uWave)*calm/(1.+dist*.00022); vec2 d0=sl*amp*7.; vec4 acc=vec4(0.);
    for(int i=0;i<3;i++){ float t=float(i)*.5-.5; acc+=texture(uReflTex,q+d0*(1.+t*.8)+vec2(0.,t*amp*(1.2+abs(sl.y)*14.))); }
    acc/=3.; float w=acc.a*rk; env=mix(env,acc.rgb,w); k=mix(k,clamp(fr*1.6+.16+.14*uLamps,0.,1.),w);
    // Waves tilt toward the viewer and catch lights from far up the shore: each lamp and window becomes a broken column across the water.
    // Only true light sources carry; sunlit walls do not.
    float thr=.2+1.9*dot(uSunCol,vec3(.333)), len=(.09+.15*uWave)*calm*(1.-.55*smoothstep(.45,.95,V.y)), tw=0.;
    for(int i=1;i<=7;i++){ float f=float(i)/7., wt=exp(-f*2.4); vec4 s=texture(uReflTex,q+d0*(1.+f*2.)+vec2(sl.x*amp*9.*f,-f*f*len)); tail+=max(s.rgb-thr,0.)*s.a*wt; tw+=wt; }
    tail*=rk/tw*(.3+1.5*smoothstep(.34,.72,noise(vW.xz*.05+uWind*uTime*.02)+sl.y*3.));
  }
  c=mix(c,env,k)+tail*1.9;

  // sun: a broad glint and a field of sparkle; moon: a soft path
  vec3 Hv=normalize(V+uSunDir); float nh=max(dot(N,Hv),0.), day=smoothstep(-.02,.1,uSunDir.y)*(1.-uCloud*.8)*sh;
  float spark=smoothstep(.56,.9,noise(vW.xz*.23+uWind*uTime*.045))*fade;
  c+=uSunCol*(pow(nh,mix(90.,420.,fade))*.5+pow(nh,700.)*spark*5.)*day;
  c+=vec3(.5,.6,.85)*uMoon*pow(max(dot(N,normalize(V+uMoonDir)),0.),160.)*.4;

  if(uInland<.5){
    float foam=smoothstep(.035,0.,sd)*smoothstep(.42,.75,noise(vW.xz*.02+vec2(uTime*.01,sin(uTime*.4)*.02)))*smoothstep(14.,2.,px);
    float cap=smoothstep(.80-uWave*.16,.94-uWave*.1,noise(vW.xz*.016+uWind*uTime*.006)*.6+noise(vW.xz*.06-uWind*uTime*.02)*.4)*smoothstep(8.,1.,px)*uWave;
    c+=(vec3(.8)*foam*.22+vec3(.75)*cap)*(uSunCol*.19+uSkyCol*.6);
  }
  if(uInland>.5){
    vec3 light=uSunCol*(.18+.65*max(uSunDir.y,0.))*(.37+.63*sh)+uSkyCol*.86;
    #ifdef RIVER_SURFACE
    if(uIce<1.)c=riverLight(c,vW,V,sl,px);
    #endif
    if(uWakeCount>0)c=mix(c,light*vec3(.8,.94,.98),wakeFoam(vW.xz,px));
    if(uIce>.0){
      float pattern=noise(vW.xz*.00082)*.62+noise(vW.xz*.006)*.38;
      float cover=smoothstep(pattern-.055,pattern+.055,uIce*1.12-.06);
      c=mix(c,frozen(light,px),cover);
    }
  }
  if(uXray>.01) c=mix(c,c*.3+vec3(.008,.016,.026),uXray);
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.);
}`,S2=yn+"attribute vec4 pos4; varying vec3 vW; varying vec2 vL; void main(){ vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vL=pos4.xz*2047.9375; gl_Position=projectionMatrix*viewMatrix*w; }",V2={uIce:{value:0},uWakeCount:{value:0},uWakes:{value:Array.from({length:8},()=>new At)}},ul={uShore:{value:null},uShoreBox:{value:new At(0,0,1,1)}};function ta(i){let e=new ft({uniforms:{...J,...ul,...V2,uInland:{value:i==="sea"?0:1},uMode:{value:i==="far"?2:0},uMaskLo:{value:0}},vertexShader:S2,fragmentShader:w2});return i==="sea"?(e.polygonOffset=!0,e.polygonOffsetFactor=2.5,e.polygonOffsetUnits=16):e.side=zt,e}var id="AGFzbQEAAAABKQZgAABgAn9/AX9gAn9/AGAAAX9gBn9/f398fAF/YAh/f39/f39/fwF/AwwLAAEBAgADAAICBAUEBQFwAQEBBQMBAAIGCAF/AUGAgAQLB2AHBm1lbW9yeQIAEV9fd2FzbV9jYWxsX2N0b3JzAAALYmxvb2RfYWxsb2MAAgpibG9vZF9mcmVlAAMVX19ibG9vZF9sYXN0X3RyYXBfcHRyAAUFY292ZXIACQRncmlkAAoKvikLAgALhQoFAn8CfgF/Bn4Ef0EAIQICQCABQYCAgIAESw0AIAFpQQFHDQAgAEEBIABBAUsbIgAgAUEQIAFBEEsbIgNqIgEgAEkNACABQQBIDQBCACADrSIEfSEFIABBD2pBcHEiBq0hBwJAAkACQAJAAkBBACkDgIKEgAAiCEJ/IAZBEGoiA0EeIANnIgFrdkEBcSABQQF0a0E0aq2GgyIJUA0AIARCD3whCgNAAkAgCXqnQQJ0QaSAhIAAaigCACIBRQ0AQQAhAgNAAkAgASgCAEFwcSIAIANJDQAgCiABrSILfCAFgyIMIAd8IACtIAt8WA0FCyACQT5LDQEgAkEBaiECIAEoAhQiAQ0ACwsgCUJ/fCAJgyIJUEUNAAsLQQAhAkEAKAKcgISAACINIQACQCANDQBBoIKEgABBEEGggoSAAEEQSxutQg98QvD///8fgyILQvD///8PVg0FIAunIQALIARBACgCoICEgAAiAyAAIAMbIgGtfEIPfCAFgyIMIAd8IgsgAK0iBVgNAkEAIQIgC0Lw////D1YNBCALp0F/akEQdiIOPwAiD08NASALIQUMAgsgASgCECECAkAgASgCFCIDRQ0AIAMgAjYCEAsCQCACRQ0AIAIgAzYCFCAAIAFqIQAMAwsgAEEeIABnIgJrdkEBcSACQQF0a0E0aiICQQJ0QaSAhIAAaiADNgIAAkAgAw0AQQAgCEJ+IAKtiYM3A4CChIAACyAAIAFqIQAMAgsgCyEFIA4gD2tBAWpAAEF/Rg0CCwJAIA0NAEEAIAA2ApiAhIAACwJAIANFDQAgAygCECECAkAgAygCFCINRQ0AIA0gAjYCEAsCQCACRQ0AIAIgDTYCFAwBCyAAIANrIgJBHiACZyICa3ZBAXEgAkEBdGtBNGoiAkECdEGkgISAAGogDTYCACANDQBBAEEAKQOAgoSAAEJ+IAKtiYM3A4CChIAAC0EAIAWnIgA2ApyAhIAAQQBBADYCoICEgAALIAynIgJBcGoiDSABIA0gAWsiDkEfSyIQGyIPIAYgAmoiAyAAIAAgA2siBkEfSxsgD2tBAUEDIBAbcjYCAAJAAkAgDkEQRw0AIA9BADYCDCANQcyCyZEENgIMIA1BBDYCAAwBCyANQcyCyZEENgIMIA5BIEkNACABQQA2AgwgASAOQQJyNgIAIAJBbGogDjYCACABIA5BHiAOZyIPa3ZBAXEgD0EBdGtBNGoiD0ECdEGkgISAAGoiECgCACIONgIUIAFBADYCECAQIAE2AgACQCAORQ0AIA4gATYCEAtBAEEAKQOAgoSAAEIBIA+thoQ3A4CChIAAAkBBACgCnICEgAAgDUcNAEEAIAE2AqCAhIAADAELIA0gDSgCAEF9cSABRUEBdHI2AgALAkAgBkEgSQ0AIANBADYCDCADIAZBAnI2AgAgAEF8aiAGNgIAIAMgBkEeIAZnIgFrdkEBcSABQQF0a0E0aiINQQJ0QaSAhIAAaiIGKAIAIgE2AhQgA0EANgIQIAYgAzYCAAJAIAFFDQAgASADNgIQC0EAQQApA4CChIAAQgEgDa2GhDcDgIKEgAACQEEAKAKcgISAACAARw0AQQAgAzYCoICEgAAgAg8LIAAgACgCAEF9cSADRUEBdHI2AgAgAg8LAkBBACgCnICEgAAgAEcNAEEAQQA2AqCAhIAAIAIPCyAAIAAoAgBBAnI2AgALIAILDAAgACABEIGAgIAAC6sFAQZ/AkAgAEUNAAJAAkAgAEEgSQ0AIABBD3ENAEEAKAKcgISAACICIABNDQAgAEFwaiIDQQAoApiAhIAAIgRJDQAgAygCDEHMgsmRBEcNAEEgIQUgAyEGAkAgAygCACIHQQRHDQAgAyAETQ0BIABBYGoiBigCACEHQTAhBQsgBkUNACAHQXBxIgAgAiAGa0sNACAHQQ1xQQFHDQAgACAFSQ0AIANBADYCDCADQQA2AgAgBkEANgIAAkAgB0ECcQ0AIAYgBkF8aigCACIFayIGKAIQIQMCQCAGKAIUIgdFDQAgByADNgIQCwJAAkAgA0UNACADIAc2AhQMAQsgBUEeIAVnIgNrdkEBcSADQQF0a0E0aiIDQQJ0QaSAhIAAaiAHNgIAIAcNAEEAQQApA4CChIAAQn4gA62JgzcDgIKEgAALIAUgAGohAAsCQCAAIAZqIgNBACgCnICEgABPDQAgAygCACIFQQFxDQAgAygCECEHAkAgAygCFCIDRQ0AIAMgBzYCEAsgBUFwcSEFAkACQCAHRQ0AIAcgAzYCFAwBCyAFQR4gBWciB2t2QQFxIAdBAXRrQTRqIgdBAnRBpICEgABqIAM2AgAgAw0AQQBBACkDgIKEgABCfiAHrYmDNwOAgoSAAAsgBSAAaiIAIAZqIQMLIAZBADYCDCAGIABBAnI2AgAgA0F8aiAANgIAIAYgAEEeIABnIgdrdkEBcSAHQQF0a0E0aiIHQQJ0QaSAhIAAaiIFKAIAIgA2AhQgBkEANgIQIAUgBjYCAAJAIABFDQAgACAGNgIQC0EAQQApA4CChIAAQgEgB62GhDcDgIKEgABBACgCnICEgAAgA0cNAUEAIAY2AqCAhIAADwsQhICAgAAACyADIAMoAgBBfXEgBkVBAXRyNgIACwsJABCGgICAAAALCABBiIKEgAALvgEBBX9BACEAQQAoAoyAhIAAQYyAhIAAaiIBLQAAIQJBACgCkICEgAAhAwJAAkAgAkEBRw0AIAEoAABBgYTJAUYNAQsDQCABIABqIQIgAEEBaiIEIQAgAi0AAA0AC0EAQRM2AoiChIAAQQAgAzYCjIKEgABBACABNgKQgoSAAEEAIARBf2o2ApSChIAAAAtBAEETNgKIgoSAAEEAIAM2AoyChIAAQQAgASgABDYCkIKEgABBAEEANgKUgoSAAAALLwBBAEEENgKIgoSAAEEAIAE2AoyChIAAQQAgADYCkIKEgABBAEEANgKUgoSAAAALLwBBAEEJNgKIgoSAAEEAIAE2AoyChIAAQQAgADYCkIKEgABBAEEANgKUgoSAAAAL7gwOBH4BfwJ8A34BfwF+AX0BfwF9AX8BfQN8AX8KfAJAAkACQAJAAkACQAJAAkAgAUH/////AUsNACABrSIGQgKGIgcgAK18QoCAgIAQWg0AAkAgAA0AIAENAgsgA0H/////A0sNAiADrSIIQgGGIgkgAq18QoCAgIAQWg0CAkAgAg0AIAMNBAsCQCABRQ0AIANFDQAgACAHp2ogAk0NACACIAmnaiAASw0FCwJAIAMgA0EDbiIBQQNsa0UNAEF/DwtBACEKAkAgA0EDSQ0AIAGtIQkgBUQAAAAAAADwv6AhCyAERAAAAAAAAPC/oCEMIAIhA0IAIQcDQAJAIAMvAQAiAa1C//8Dg0IBhiINQgGEIg4gBlQNAEF/DwsCQCADQQJqIgozAQBCAYYiD0IBhCAGVA0AQX8PCwJAIANBBGoiEDMBAEIBhiIRQgGEIAZUDQBBfw8LAkACQCAAIA2nQQJ0aioCACISIBJcIAAgD6dBAnRqIhMqAgAiFCAUXHINACAAIBGnQQJ0aiIVKgIAIhYgFlwNACASuyIFIRcCQCAWuyIYIBS7IhkgGCAWIBRgGyAWIBRdIhobIgQgBGINAAJAIAQgBWNFDQAgBCEXDAELIAUgBCAEIAVmGyEXCyAZIQQCQCAaDQAgGCEEIBYgFF4NACAZIQQLIAUhGwJAIAQgBGINACAFIRsgBCAFYw0AIAQhGyAEIAVkDQAgBSEbCwJAAkAgF0QAAAAAAADAv6CbIhxEAAAAAAAAAABmRQ0AIBxEAAAAAAAAAABkDQELRAAAAAAAAAAAIRwLIBtEAAAAAAAAwD+gnCEEAkACQCAMIAxhDQAgBCEdDAELIAwhHSAEIARiDQACQCAEIAxjRQ0AIAQhHQwBCyAMIAQgBCAMZhshHQsgHCAdZA0BIBNBBGoqAgAiFrshHiAVQQRqKgIAIhS7Ih8hIAJAIBYgFlwiEw0AIB4hICAUIBRcDQAgHyEgIBQgFl0NACAeIB8gFCAWYBshIAsgACAOp0ECdGoqAgAiErshBAJAAkAgEiASXCIVRQ0AICAhIQwBCyAEISEgICAgYg0AAkAgICAEY0UNACAgISEMAQsgBCAgICAgBGYbISELIB8hIAJAIBMNACAeISAgFCAUXA0AIB4hICAUIBZdDQAgHyEgIBQgFl4NACAeISALAkACQCAVRQ0AICAhIgwBCyAEISIgICAgYg0AIAQhIiAgIARjDQAgICEiICAgBGQNACAEISILAkACQCAhRAAAAAAAAMC/oJsiI0QAAAAAAAAAAGZFDQAgI0QAAAAAAAAAAGQNAQtEAAAAAAAAAAAhIwsgIkQAAAAAAADAP6CcISACQAJAIAsgC2ENACAgISQMAQsgCyEkICAgIGINAAJAICAgC2NFDQAgICEkDAELIAsgICAgIAtmGyEkCyAjICRkDQEgHSAcYg0AICMgJGINACAZIAWhICQgBKGiIB4gBKEgHCAFoaKhISAgGyAXoSAioCAhoUQAAAAAAADAP6IhGyAFIBihICQgH6GiIAQgH6EgHCAYoaKhIgUhBAJAIBggGaEgJCAeoaIgHyAeoSAcIBmhoqEiHCAcYiITDQAgHCEEIAUgBWINACAFIQQgBSAcYw0AIBwgBSAFIBxmGyEECyAbRHsUrkfheqQ/oCEdAkACQCAgICBiIhVFDQAgBCEbDAELICAhGyAEIARiDQACQCAEICBjRQ0AIAQhGwwBCyAgIAQgBCAgZhshGwsgGyAdmmNFDQACQCATDQACQCAFIAViDQAgBSAcYw0AIAUgHGQNAQsgHCEFCwJAIBUNAAJAIAUgBWINACAFICBjDQAgBSAgZA0BCyAgIQULIAUgHWQNAQsgByAIWg0IIAIgB6dBAXRqIAE7AQAgB0IBfCINIAhaDQkgAiANp0EBdGogCi8BADsBACAHQgJ8Ig0gCFoNCiACIA2nQQF0aiAQLwEAOwEAIAdCA3whBwsgA0EGaiEDIAlCf3wiCUIAUg0ACyAHpyEKCyAKDwtBoZPmwQZBfxCIgICAAAALQaGT5sEGQX8QiICAgAAAC0Ghk+bBBkF/EIiAgIAAAAtBoZPmwQZBfxCIgICAAAALQaGT5sEGQX8QiICAgAAAC0Ghk+bBBkHwABCHgICAAAALQaGT5sEGQfkAEIeAgIAAAAtBoZPmwQZBhgEQh4CAgAAAC9QKBAZ+A38BfgR/AkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCABQf////8DSw0AIAGtIghCAYYiCSAArXxCgICAgBBaDQACQCAADQAgAQ0CCyADQf////8DSw0CIAOtIgpCAYYiCyACrXxCgICAgBBaDQICQCACDQAgAw0ECyAFQQBIDQQgBK0gBa0iDHxCgICAgBBaDQQCQCAEDQAgBQ0GCyAHQf////8DSw0GIAetQgGGIg0gBq18QoCAgIAQWg0GAkAgBg0AIAcNCAsgBCAFaiEOIAAgCadqIQ8CQCABRQ0AIAVFDQAgDyAETQ0AIA4gAEsNCQsgBiANp2ohEAJAIAFFDQAgB0UNACAPIAZNDQAgECAASw0KCyACIAunaiEBAkAgA0UNACAFRQ0AIA4gAk0NACABIARLDQsLAkAgA0UNACAHRQ0AIAEgBk0NACAQIAJLDQwLAkAgBUUNACAHRQ0AIA4gBk0NACAQIARLDQ0LAkAgCEIDg0IAUQ0AQQAPCwJAIAxCA34gClENAEEADwsCQCAHQYADRg0AQQAPC0LAACEJIAYhAQNAIAFC///9//f/n4CAfzcBACABQQhqQYCAAjsBACABQRJqQYCAAjsBACABQRRqQYCAgoB4NgEAIAFBCmpCgID+//f/3///ADcBACABQRhqIQEgCUJ+fCIJUEUNAAwOCwtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALAkAgBQ0AQQEPCyAGQQZqIQ8DQAJAIAIzAQBCAoYiDUIChCIKIAhUDQBBAA8LQgAhCUIAIQsCQCAAIA2nIhBBAXRqLgEAIgFBwUFIDQBCByELIAFB7y5KDQAgAUHAPmpB//8DcUHQD26tIQsLAkAgACAKp0EBdGouAQAiBUHBQUgNAEIHIQkgBUHvLkoNACAFQcA+akH//wNxQdAPbq0hCQsgBCAJQgOGIAt8Igk8AAACQCACQQJqMwEAQgKGIgtCAoQiDSAIVA0AQQAPCwJAIAJBBGozAQBCAoYiCkIChCIRIAhUDQBBAA8LIAYgCadBDGwiA2oiByAHLgEAIg4gACAKp0EBdGoiEi4BACIHIA4gB0gbIhMgACALp0EBdGoiFC4BACIOIAEgDiABSBsiFSATIBVIGzsBACAPIANqIhMgEy4BACITIAcgEyAHShsiByAOIAEgDiABShsiASAHIAFKGzsBACAGIANBAnIiE2oiASABLgEAIgcgEkECai4BACIBIAcgAUgbIhIgFEECai4BACIHIAAgEEEBdGpBAmouAQAiDiAHIA5IGyIQIBIgEEgbOwEAIA8gE2oiECAQLgEAIhAgASAQIAFKGyIBIAcgDiAHIA5KGyIHIAEgB0obOwEAIAYgA0EEaiIHaiIBIAEuAQAiAyAAIBGnQQF0ai4BACIBIAMgAUgbIg4gACANp0EBdGouAQAiAyAFIAMgBUgbIhAgDiAQSBs7AQAgDyAHaiIHIAcuAQAiByABIAcgAUobIgEgAyAFIAMgBUobIgUgASAFShs7AQAgAkEGaiECIARBAWohBCAMQn98IgxCAFINAAtBAQsLHAEAQYCABAsUPHN0ZC5ydD4AAAAA9P///wAAAAA=";var hh=448*1024,na=384,C2=()=>Uint8Array.from(atob(id),i=>i.charCodeAt(0));async function sd(i=C2()){let e={state:"unavailable",filtered:0,built:0,fallback:0,bytes:0};try{let{instance:t}=await WebAssembly.instantiate(i,{}),n=t.exports;n.__wasm_call_ctors?.();let s=n.blood_alloc(hh,16)>>>0;if(!s)throw Error("grid workspace");let r=n.memory.buffer,a=s+na*2,o=new Int16Array(r,s,na);return e.bytes=r.byteLength,e.state="ready",{metrics:e,prepare:(u,f,h)=>{if(e.state!=="ready"||!(f instanceof Uint16Array)||u.byteLength+f.byteLength+h.length>hh-na*2){e.fallback++;return}try{let d=a+u.byteLength,m=d+f.byteLength;if(new Int16Array(r,a,u.length).set(u),new Uint16Array(r,d,f.length).set(f),n.grid(a,u.length,d,f.length,m,h.length,s,na)===1)return h.set(new Uint8Array(r,m,h.length)),e.built++,o}catch{e.state="disabled"}e.fallback++},cover:(u,f,h,d,m,g)=>{if(e.state!=="ready"||!(h instanceof Uint16Array)||f*4+d*2>hh-na*2)return;let A=a+f*4;try{new Float32Array(r,a,f).set(u.subarray(0,f));let p=new Uint16Array(r,A,d);p.set(h.subarray(0,d));let v=n.cover(a,f,A,d,m,g)>>>0;if(v<=d&&v%3===0)return v<d&&h.set(p.subarray(0,v)),e.filtered++,v}catch{e.state="disabled"}}}}catch{return{metrics:e,prepare:void 0,cover:void 0}}}async function rd(i,e,t,n){let s=i.city,r=new URLSearchParams(location.search);s.fastView=!0,s.regionScale=!0,s.habitats=n.habitats,s.groundBounds=n.ground,s.canopy=new hl(s.group,n.mix,i.studio);for(let h of Object.values(s.mats))h.defines.LC_MEADOW=1;i.post.efficientBloom=!0,i.post.usePairedBloom();let a=()=>s.breeze=!e.matches&&r.get("wind")!=="0";a(),e.addEventListener("change",a),i.motionBudget=r.get("motion")!=="0",s.streamAhead=r.get("stream")!=="0";let[o,l]=await Promise.all([s.init(()=>{}),sd()]);if(s.prepareGrid=l?.prepare,s.coverage.kernel=l?.cover,s.mats.sea=ta("sea"),n.coast){let h=await(await t("/city/shore.bin?v="+s.version)).arrayBuffer(),d=new Float32Array(h,0,6),[m,g,A,p,v,_]=d;if(v*_!==h.byteLength-24)throw Error("Invalid shore raster");let y=new vn(new Uint8Array(h,24),v,_,ii);y.minFilter=y.magFilter=wt,y.wrapS=y.wrapT=Fn,y.needsUpdate=!0,ul.uShore.value=y,ul.uShoreBox.value.set(m,g,A,p)}let c=new Vn(26e4,26e4,1,1);c.rotateX(-Math.PI/2);{let h=c.getAttribute("position"),d=new Float32Array(h.count*4);for(let m=0;m<h.count;m++)d.set([h.getX(m),h.getY(m),h.getZ(m),0],m*4);c.setAttribute("pos4",new Mt(d,4))}s.sea=new at(c,s.mats.sea),s.sea.frustumCulled=!1,s.sea.renderOrder=9,s.group.add(s.sea),s.sea.visible=n.coast;let u=-1,f="";return document.addEventListener("click",()=>i.lightRevision++,!0),i.onFrame.push(()=>{s.sea.position.y=J.uTide.value,s.sea.visible&&(s.waterInView=!0);let h=Math.floor(i.time*20),d=i.rig.cam.view,m=d?.enabled?[d.offsetX,d.offsetY,d.width,d.height].join("/"):"";f!==m&&(f=m,i.lightRevision++),i.animateMotion=!e.matches||!!s.simulation?.(),!i.manual&&i.animateMotion&&u!==h&&i.skyReady()&&(u=h,i.lightRevision++)}),l}function ad(i,e,t){let n=document.body,s=i.city;n.dataset.engine="4.10",n.dataset.prepared=String(Math.round(performance.now())),i.onPresented=()=>{if(!t()||!s.built||!(s.loadedOnce||s.frame>16&&s.stats().tiles>30))return;i.onPresented=void 0;let r=i.r.getContext(),a=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);i.waitingForBootGPU=!0,r.flush(),n.dataset.submitted=String(Math.round(performance.now()));function o(){let l=a?r.clientWaitSync(a,0,0):r.ALREADY_SIGNALED;if(l===r.TIMEOUT_EXPIRED){setTimeout(o,8);return}if(i.waitingForBootGPU=!1,a&&r.deleteSync(a),!(r.isContextLost()||!t())){if(l===r.WAIT_FAILED){window.bootFailure();return}e.hidden=!0,n.dataset.ms=performance.now().toFixed(0),n.dataset.ready="true"}}setTimeout(o,4)}}var sr={timashevsk:{name:["Кубанская равнина","Kuban plain"],offset:180,bud:83,full:128,bloom:105,gold:288,drop:326,grass:.32,dry:.28,snow:.27},anapa:{name:["Черноморское побережье","Black Sea coast"],offset:180,bud:72,full:116,bloom:93,gold:302,drop:346,grass:.65,dry:.41,snow:0},krasnodar:{name:["Долина Кубани","Kuban valley"],offset:180,bud:77,full:122,bloom:99,gold:294,drop:335,grass:.43,dry:.22,snow:.12},khabarovsk:{name:["Средний Амур","Middle Amur"],offset:600,bud:115,full:150,bloom:134,gold:269,drop:304,grass:.05,dry:.03,snow:.79}},dl=i=>/^20[2-9]\d-\d\d-\d\d$/.test(i)&&Number.isFinite(Date.parse(i))&&new Date(i).toISOString().slice(0,10)===i;var qi=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},fl=(i,e,t,n)=>qi(i,e,n)*(1-qi(e,t,n));function Al(i,e){let t=sr[e];if(!t||!dl(i))throw RangeError("Bad regional date");let n=1+(Date.parse("2024"+i.slice(4))-Date.UTC(2024,0,1))/864e5,a=.23+.77*(qi(t.bud,t.full,n)*(1-qi(t.gold+3,t.drop,n))),o=fl(t.bud,t.bloom+6,t.full+12,n),l=fl(t.bloom-13,t.bloom,t.bloom+16,n),c=fl(t.gold-32,t.gold,t.drop,n),u=t.grass+(1-t.grass)*qi(t.bud-26,t.full-5,n)*(1-qi(t.gold+10,t.drop+12,n))-t.dry*fl(157,226,279,n),f=t.snow*(1-qi(35,t.bud-12,n)+qi(t.drop+2,365,n)),h=[3,3,0,0,0,1,1,1,2,2,2,3][Number(i.slice(5,7))-1];return{leaf:a,spring:o,flower:l,autumn:c,grass:u,snow:f,quarter:h}}function uh(i,e,t){let n=sr[i],s=[n.bloom+4,200,n.gold,15][e];return String(t)+new Date(Date.UTC(2024,0,s)).toISOString().slice(4,10)}var od={tours:[{id:"route",n:"Хадыженск. В петлях Пшиша",name:"Khadyzhensk. The looping Pshish",stops:[{id:"panorama",n:"Хадыженск",name:"Khadyzhensk",x:-435,z:320,title:"Город среди холмов",titleEn:"A town in the hills",t:"Проследи излучины Пшиша с юго-запада на север. Улицы Хадыженска занимают участки, где между склонами и рекой остаётся ровная земля.",en:"Trace the bends of the Pshish from southwest to north. The streets of Khadyzhensk occupy strips of level ground between river and slopes.",seconds:12,shot:"wide"},{id:"hill",n:"Смотровая площадка",name:"Lookout",x:-3048,z:-1347,title:"С высоты западного склона",titleEn:"From the western slope",t:"С западной стороны удобнее рассмотреть перепад высот. Поверни камеру к востоку и найди среди деревьев первые крыши Хадыженска.",en:"The change in elevation is easy to see from the west. Turn east and pick out the first roofs of Khadyzhensk among the trees.",seconds:12,shot:"wide"},{id:"park",n:"Первомайский парк",name:"Pervomaysky Park",x:-577,z:-721,title:"Пруд в парке",titleEn:"The park pond",t:"У Первомайского парка заметна небольшая гладь воды. С высоты сравни форму пруда с петлями Пшиша к югу от него.",en:"Look for the small patch of water by Pervomaysky Park. From above compare the shape of the pond with the bends of the Pshish to the south.",seconds:12,shot:"wide"},{id:"bridge",n:"Мост через Пшиш",name:"Pshish bridge",x:-107,z:-257,title:"Дорога к центру",titleEn:"Towards the centre",t:"У моста Пшиш проходит близко к городскому центру. Взгляни на юго-восток, где за береговой линией стоит Дом культуры.",en:"At the bridge the Pshish runs close to the centre. Look southeast beyond the river bank for the House of Culture.",seconds:12,shot:"wide"},{id:"palace",n:"Дом культуры «Нефтяник»",name:"Neftyanik House of Culture",x:303,z:78,title:"Название с историей",titleEn:"A name with a history",t:"Название «Нефтяник» напоминает о нефтяной истории Хадыженска. Поверни камеру от входа к востоку, в сторону Хадажки.",en:"The name Neftyanik recalls the oil workers of Khadyzhensk. Turn east from the entrance towards the Khadazhka River.",seconds:12,shot:"close"},{id:"hall",n:"Городская администрация",name:"Town administration",x:118,z:776,title:"Между реками",titleEn:"Between rivers",t:"К югу от Дома культуры находится городская администрация. Отдали камеру, чтобы увидеть, как Пшиш и Хадажка огибают кварталы.",en:"The town offices lie south of the House of Culture. Pull back to see the Pshish and Khadazhka curving around the blocks.",seconds:12,shot:"close"},{id:"church",n:"Православный храм",name:"Orthodox church",x:-275,z:1354,title:"За городским центром",titleEn:"Beyond the centre",t:"Облети здание храма. Если посмотреть поверх крыш на запад, за ними видны холмы, отделяющие эту часть города от следующей излучины.",en:"Circle the church and look west across the roofs. The hills beyond separate this part of town from the next bend in the river.",seconds:12,shot:"close"},{id:"river",n:"Излучина Пшиша",name:"Pshish bend",x:-2366,z:1614,title:"Последний поворот",titleEn:"One last turn",t:"Закончим над широкой петлёй Пшиша. Поверни камеру вдоль берега, чтобы разглядеть, как вода огибает выступ склона и уходит к городу.",en:"Finish above a sweeping bend of the Pshish. Turn along the bank to see how the river rounds the foot of the hill on its way towards town.",seconds:12,shot:"wide"}]}]};var gs=od.tours[0],_n=gs.stops;function ld(i){let e=i.get("stop")??"1";return i.get("tour")===gs.id&&/^[1-9]\d?$/.test(e)&&+e<=_n.length?+e-1:-1}function fh(i){return _n[i].seconds*1e3}function cd({engine:i,reduced:e,q:t,visit:n,sync:s,share:r,tr:a,svg:o,warm:l}){let{rig:c,city:u}=i,f=L=>document.getElementById(L),h=f("story"),d=f("chapters"),m=f("chapterlist"),g=-1,A=!1,p=0,v=0,_=!1,y=!1,E=!1,M=!1,x=L=>String(L).padStart(2,"0"),b=L=>'<svg class="line" aria-hidden="true" viewBox="0 0 24 24"><path d="'+L+'"/></svg>',V=(L,B)=>{L.title=B,L.setAttribute("aria-label",B)};function R(){if(g<0){t.delete("tour"),t.delete("stop"),t.delete("auto");return}t.set("tour",gs.id),t.set("stop",String(g+1)),t.set("auto",A?"1":"0")}function I(){if(g<0)return;let L=innerWidth,B=innerHeight,H=L>=960||B<=510||L/B>=1.22,te=H?Math.min(.223,(h.offsetWidth+h.getBoundingClientRect().left)/L*.49):0,Z=H?0:Math.min(.175,(h.offsetHeight+13)/B*.44);c.cam.setViewOffset(L,B,-Math.round(L*te),Math.round(B*Z),L,B),i.lightRevision++}function U(){let L=f("tourplay"),B=g===_n.length-1;L.innerHTML=b(A?"M8 5v14M16 5v14":E?"M4 10a8 8 0 1 1 1 7M4 4v6h6":"M7 4v16l13-8Z");let H=A?a("Пауза","Pause"):E?a("Сначала","Replay"):a("Продолжить","Resume");L.append(H),V(L,H),L.setAttribute("aria-pressed",String(A)),f("tourprev").disabled=g===0,f("tournext").innerHTML=B?b("M4 13l5 5L20 6"):o("right"),V(f("tournext"),B?a("Завершить экскурсию","Finish tour"):a("Далее","Next stop")),f("tourfocus").hidden=!y,h.dataset.state=E?"ended":A?"playing":"paused"}function Q(){if(g<0)return;let L=_n[g];f("storytitle").textContent=a(L.title,L.titleEn),f("storytext").textContent=a(L.t,L.en),f("chaptername").textContent=a(gs.n,gs.name),f("storycount").textContent=x(g+1)+" / "+_n.length,f("storyhint").textContent=a("Смахни карточку, чтобы сменить остановку","Swipe the card to change stops"),f("storylabel").textContent=a("В петлях Пшиша","The looping Pshish"),V(f("tourprev"),a("Назад","Previous stop")),V(f("tourclose"),a("Выйти из экскурсии","Exit tour")),V(f("tourlist"),a("Все остановки","All stops")),V(f("chapterclose"),a("Закрыть","Close")),V(f("tourlink"),a("Скопировать ссылку на остановку","Copy stop link")),V(f("tourfocus"),a("Вернуть ракурс","Recenter")),document.title=x(g+1)+" · "+f("storytitle").textContent+" — "+a(gs.n,gs.name),U(),I()}function T(L,B=A,H=!1){L<0||L>=_n.length||(d.open&&d.close(),g=L,A=B,y=E=_=M=!1,v=0,p=fh(g),c.hold=!1,document.body.classList.add("touring"),h.hidden=!1,f("storycopy").scrollTop=0,f("progressline").style.transform="scaleX(0)",n(_n[g],H),Q())}function z(){g<0||(d.open&&d.close(),g=-1,A=!1,c.hold=!1,h.hidden=!0,c.cam.clearViewOffset(),i.lightRevision++,document.body.classList.remove("touring"),R())}function O(){let L=_n[g];z(),n(L,!0),(f("tourstart").hidden?f("all"):f("tourstart")).focus({preventScroll:!0})}function P(){g<0||!A||(A=!1,v=0,c.hold=!!c.fly,U(),s())}function j(){g<0||y||(P(),y=!0,E=!1,c.hold=!1,U())}function G(){if(A)return P();if(E)return T(0,!0);if(y)return T(g,!0);c.hold=!1,A=!0,v=0,U(),s()}function K(){P(),m.replaceChildren(),_n.forEach((B,H)=>{let te=document.createElement("button"),Z=document.createElement("span");Z.textContent=x(H+1),te.dataset.stop=String(H+1),te.append(Z,a(B.title,B.titleEn)),H===g&&te.setAttribute("aria-current","step"),te.insertAdjacentHTML("beforeend",o("right")),te.onclick=()=>{T(H,!1),f("tourlist").focus({preventScroll:!0})},m.append(te)}),d.showModal();let L=m.children[g];L.focus({preventScroll:!0}),L.scrollIntoView({block:"center"})}function ee(L){g+L===_n.length?O():T(g+L)}f("tourprev").onclick=()=>ee(-1),f("tournext").onclick=()=>ee(1),f("tourplay").onclick=G,f("tourclose").onclick=O,f("tourlink").onclick=r,f("tourfocus").onclick=()=>T(g,!1),f("tourlist").onclick=K,f("chapterclose").onclick=()=>d.close(),d.onclick=L=>{(L.target===d&&L.clientX<d.getBoundingClientRect().left||L.target===d&&L.clientX>d.getBoundingClientRect().right)&&d.close()};let de,Se=f("storycopy");Se.onpointerdown=L=>{L.isPrimary&&(de=[L.clientX,L.clientY],Se.setPointerCapture(L.pointerId))},Se.onpointercancel=()=>{de=null},Se.onpointerup=L=>{if(!de)return;let B=L.clientX-de[0],H=L.clientY-de[1];de=null,Math.abs(B)>42&&Math.abs(B)>Math.abs(H)*1.5&&(B<0?g<_n.length-1:g>0)&&ee(B<0?1:-1)},Se.addEventListener("scroll",()=>{Se.scrollTop>1&&P()}),addEventListener("keydown",L=>{if(g<0||d.open||f("drawer").open||L.target.matches("input")||!f("air").hidden||!f("move").hidden||L.ctrlKey||L.metaKey||L.altKey)return;let B={ArrowRight:()=>ee(1),ArrowLeft:()=>ee(-1),Escape:O," ":G}[L.key];typeof B!="function"||L.key===" "&&L.target.closest("button")||(L.stopImmediatePropagation(),L.preventDefault(),L.repeat||B())},!0);for(let L of["moveopen","atmos","places","info"])f(L).addEventListener("click",P,!0);return addEventListener("resize",()=>{g>=0&&(I(),v=0,c.hold=!1)}),document.addEventListener("visibilitychange",()=>{document.hidden&&P()}),e.addEventListener("change",()=>{e.matches&&g>=0&&T(g,!1,!0)}),document.fonts.ready.then(I),i.onFrame.push((L,B)=>{if(g<0||y||!A||document.hidden||!document.body.dataset.ready||c.fly||u.pending||u.inflight||u.queue.length){v=0;return}if(!_){_=!0,v=B;return}if(v&&(p-=Math.min(1500,Math.max(0,B-v))),v=B,f("progressline").style.transform="scaleX("+Math.min(1,1-p/fh(g))+")",!M&&l&&g+1<_n.length&&p<fh(g)-1400){M=!0;let H=g,te=_n[H+1];l(te.x,te.z,()=>g===H&&A&&!document.hidden)}p<=0&&(g+1<_n.length?T(g+1,!0):(E=!0,P()))}),{go:T,paint:Q,pause:P,dismiss:z,manual:j,write:R,get active(){return g>=0},get state(){return{i:g,playing:A,remaining:p,settled:_,dirty:y,finished:E}}}}var Zi=class{p=[];n=[];c=[];g=[];tri(e,t,n,s,r,a){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],l=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]],u=Math.hypot(c[0],c[1],c[2])||1;for(let f of[e,t,n])this.p.push(...f),this.n.push(c[0]/u,c[1]/u,c[2]/u),this.c.push(...s,r),this.g.push(a)}quad(e,t,n,s,r,a=0,o=0){return this.tri(e,t,n,r,a,o),this.tri(e,n,s,r,a,o),this}box(e,t,n,s,r,a,o,l={}){let c=new ze(o),u=[c.r,c.g,c.b],{tint:f=0,glow:h=0,tx:d=0,tz:m=0,dz:g=0}=l,A=s/2,p=a/2,v=[e-A,t,n-p],_=[e+A,t,n-p],y=[e+A,t,n+p],E=[e-A,t,n+p],M=[e-A+d,t+r,n-p+m+g],x=[e+A-d,t+r,n-p+m+g],b=[e+A-d,t+r,n+p-m+g],V=[e-A+d,t+r,n+p-m+g];return this.quad(M,V,b,x,u,f,h),this.quad(v,M,x,_,u,f,h),this.quad(_,x,b,y,u,f,h),this.quad(y,b,V,E,u,f,h),this.quad(E,V,M,v,u,f,h),this}tube(e,t,n,s,r={}){for(let a=0;a<t.length-1;a++)for(let o=0;o<n;o++){let l=(u,f)=>{let h=f/n*Math.PI*2;return[e+Math.sin(h)*u[1],u[2]+Math.cos(h)*u[1]*(u[3]??1),u[0]]},c=new ze(typeof s=="string"?s:s(a,o));this.quad(l(t[a],o),l(t[a+1],o),l(t[a+1],o+1),l(t[a],o+1),[c.r,c.g,c.b],typeof r.tint=="function"?r.tint(a,o):r.tint??0,r.glow?.(a,o)??0)}return this}flat(e,t,n,s=0){let r=new ze(n),a=[r.r,r.g,r.b];for(let o=1;o<e.length-1;o++){this.tri(e[0],e[o+1],e[o],a,s,0);let l=c=>[c[0],c[1]-t,c[2]];this.tri(l(e[0]),l(e[o]),l(e[o+1]),a,s,0)}return this}fin(e,t,n=0){let s=new ze(t),r=[s.r,s.g,s.b];for(let a=1;a<e.length-1;a++)this.tri(e[0],e[a],e[a+1],r,n,0),this.tri(e[0],e[a+1],e[a],r,n,0);return this}build(){let e=new Et;return e.setAttribute("position",new ut(this.p,3)),e.setAttribute("normal",new ut(this.n,3)),e.setAttribute("col",new ut(this.c,4)),e.setAttribute("glow",new ut(this.g,1)),e.computeBoundingBox(),e}},hd=yn+`attribute vec4 col; attribute float glow; attribute vec3 iTint; attribute vec2 iState; varying vec3 vW; varying vec3 vN; varying vec4 vC; varying float vG; varying vec3 vT; varying vec2 vS;
void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); vC=col; vG=glow; vT=iTint; vS=iState; gl_Position=projectionMatrix*viewMatrix*w; }`,ud=xn+`varying vec3 vW; varying vec3 vN; varying vec4 vC; varying float vG; varying vec3 vT; varying vec2 vS; uniform float uGhost;
void main(){ vec3 N=normalize(vN); vec3 alb=mix(vC.rgb,vC.rgb*vT,vC.a); float g=floor(vG+.5);  
#if LC_STUDIO
  float beam;
  vec3 c=studioLight(alb,N,vW,mix(.69,1.,N.y*.5+.5),beam);
  vec3 V=normalize(cameraPosition-vW),R=reflect(-V,N);
  float grazing=1.-clamp(dot(N,V),0.,1.);
  // Glass and the blue, unlit companion panes in the architectural meshes.
  bool pane=g==1.||(g==0.&&vC.a<.01&&alb.b>alb.r*2.&&alb.g>alb.r*1.35&&abs(N.y)<.2);
  float shine=pane?.43:.038+.08*uWet;
  vec3 env=mix(uGndCol*.42,mix(uHorizon,uZenith,smoothstep(0.,.82,R.y)),smoothstep(-.14,.36,R.y));
  c+=env*shine*(.18+.65*grazing*grazing);
  c+=uSunCol*beam*pow(max(dot(R,uSunDir),0.),pane?84.:22.)*shine;
#else
  vec3 c=lit(alb,N,vW,mix(.7,1.,N.y*.5+.5)); vec3 V=normalize(cameraPosition-vW); vec3 R=reflect(-V,N); c+=sky(vec3(R.x,abs(R.y),R.z))*(g==1.?.28:.05)*pow(1.-max(dot(N,V),0.),2.)+uSunCol*pow(max(dot(R,uSunDir),0.),40.)*.12;
#endif
  c+=vT*vC.a*.10*(uSkyCol+.05); float L=uLamps; if(g==1.) c+=vec3(1.,.80,.50)*L*1.35; else if(g==7.) c+=vec3(1.,.78,.48)*L*1.5; else if(g==2.) c+=vec3(1.,.95,.82)*(L*7.+.25); else if(g==3.) c+=vec3(1.,.05,.02)*(L*3.+.1); else if(g==4.) c+=vec3(1.,.05,.04)*(L*6.+.3); else if(g==5.) c+=vec3(.1,1.,.3)*(L*5.+.3); else if(g==6.){ float s=smoothstep(.9,1.,sin(uTime*5.+vS.x*40.)); c+=vec3(1.,.9,.85)*s*(L*14.+2.); }
  if(g==8.) c+=alb*vec3(.43,.285,.145)*L*(.77-.48*N.y+.18*N.z);
  if(g==9.) c+=alb*vec3(.185,.293,.375)*L*(.82-.52*N.y);
  if(g==10.) c+=vec3(.31,.77,1.)*L*1.2; if(g==11.) c+=vec3(.05,.35,.88)*L*.49; if(g==12.) c+=vec3(.99,.52,.11)*L*1.3;
  c+=alb*L*.10*vC.a*vT; c+=(vec3(1.,.90,.62)*.9+c*.25)*vS.y*pow(1.-max(dot(N,V),0.),2.2);
  if(uGhost>.5){ float f=pow(1.-max(dot(N,V),0.),1.4); gl_FragColor=vec4(vT*(.40+.7*f)*(1.+uLamps*.35+uXray*1.4),(.26+.4*f)*(1.+uXray)); return; }
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.); }`,pl=new ft({uniforms:{...J,uGhost:{value:0}},vertexShader:hd,fragmentShader:ud}),T2=new ft({uniforms:{...J,uGhost:{value:1}},vertexShader:hd,fragmentShader:ud,transparent:!0,depthTest:!1,depthWrite:!1,blending:Xi}),I2=new ft({vertexShader:"void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"void main(){}",colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2}),Ji=class{constructor(e,t,n,s,r=32){this.geo=e;this.ghost=t;this.parent=n;this.reg=s;this.cap=r,this.mesh=null,this.tint=null,this.state=null,this.make()}geo;ghost;parent;reg;mesh;n=0;tint;state;cap;make(){let e=new Et;for(let n of["position","normal","col","glow"])e.setAttribute(n,this.geo.getAttribute(n));this.tint=new tn(new Float32Array(this.cap*3),3),this.state=new tn(new Float32Array(this.cap*2),2),e.setAttribute("iTint",this.tint),e.setAttribute("iState",this.state);let t=new ls(e,this.ghost?T2:pl,this.cap);t.frustumCulled=!1,t.renderOrder=this.ghost?40:10,t.instanceMatrix.setUsage(mn),t.userData.depth=I2,t.matrixAutoUpdate=!1,this.mesh&&(t.instanceMatrix.array.set(this.mesh.instanceMatrix.array),this.parent.remove(this.mesh),this.mesh.dispose()),this.mesh=t,this.parent.add(t),this.ghost||this.reg(t)}add(e,t,n,s){if(this.n>=this.cap){let a=this.tint.array.slice(0),o=this.state.array.slice(0);this.cap*=2,this.make(),this.tint.array.set(a),this.state.array.set(o)}e.toArray(this.mesh.instanceMatrix.array,this.n*16);let r=this.n++;this.tint.setXYZ(r,t.r,t.g,t.b),this.state.setXY(r,n,s)}flush(){let e=this.mesh;if(e.count=this.n,e.visible=this.n>0,this.n)for(let t of[e.instanceMatrix,this.tint,this.state])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0;this.n=0}};var It="#f9f4e3",ai="#355168",ia="#e7ae37";var dh=new Map;function Ah(i){return dh.has(i)||dh.set(i,new ze(i).toArray()),dh.get(i)}var Kn=class extends Zi{turn(e,t){let n=this.p.length,s=Math.cos(e),r=Math.sin(e);t();for(let a of[this.p,this.n])for(let o=n;o<a.length;o+=3){let l=a[o],c=a[o+2];a[o]=s*l+r*c,a[o+2]=s*c-r*l}}beam(e,t,n,s,r,a,o,l,c=0){let u=this.p.length,f=Math.hypot(n-e,s-t),h=(n-e)/f,d=(s-t)/f;this.box(0,-a/2,r,f,a,o,l,{glow:c});for(let m of[this.p,this.n])for(let g=u;g<m.length;g+=3){let A=m[g],p=m[g+1];m[g]=h*A-d*p+(m===this.p?(e+n)/2:0),m[g+1]=d*A+h*p+(m===this.p?(t+s)/2:0)}}lathe(e,t,n,s,r=24){let a=(o,[l,c])=>[e+Math.sin(2*Math.PI*o/r)*c,l,t+Math.cos(2*Math.PI*o/r)*c];for(let o=0;o<r;o++)for(let l=1;l<n.length;l++){let c=n[l-1],u=n[l];this.quad(a(o,c),a(o+1,c),a(o+1,u),a(o,u),Ah(s))}}};var vs={glow:8},xs={glow:1},On="#fefbf0",Vi="#a49981",Rn="#754328",Ht="#304451",gl=class extends Kn{place(e,t,n,s,r){let a=this.p.length;this.turn(s,r);for(let o=a;o<this.p.length;o+=3)this.p[o]+=e,this.p[o+1]+=t,this.p[o+2]+=n}},ml="#e5edf0",B2="#9db9ca",ph="#287198";var F2="#567483",Ki=2*Math.PI;function gh(i,e,t,n,s,r,a=0){i.quad(e,t,n,s,Ah(r),0,a)}function U2(i,e,t,n,s=1){let r=a=>Math.sign(a)*Math.pow(Math.abs(a),s);return[e*r(Math.cos(i)),n,t*r(Math.sin(i))]}function D2(i,e,t,n,s,r=0){for(let a=0;a<n;a++){let o=a*Ki/n,l=(a+1)*Ki/n;gh(i,e(o),t(o),t(l),e(l),typeof s=="function"?s(a):s,r)}}function fd(i,e,t=64){for(let n=1;n<e.length;n++){let s=([r,a,o,,,l,c])=>u=>{let f=U2(u,r,a,o,l);return f[0]+=c||0,f};D2(i,s(e[n-1]),s(e[n]),t,e[n][3],e[n][4])}}function oi(i,e,t,n,s,r=0){let[a,o,l]=e,[c,u,f]=t;i.place(a,o,l,-Math.atan2(f-l,c-a),()=>i.beam(0,0,Math.hypot(c-a,f-l),u-o,0,n,n,s,r))}function wi(i,e,t,n,s,r,a=!0){if(i.box(e,t-.08,n,s+.32,r+.16,.21,On),i.box(e,t,n+.09,s,r,.14,ai,xs),a)for(let[o,l,c]of[[s/2+.16,.107,On],[s/2,.17,ai]])i.tube(e,[[n+l-.08,o,t+r],[n+l,o,t+r],[n+l,0,t+r]],16,c,{glow:()=>c===ai?1:0});i.box(e,t,n+.18,.075,r+(a?s/2:0),.07,It),i.box(e,t+r*.71,n+.18,s,.085,.075,It),i.box(e,t-.14,n+.06,s+.53,.15,.41,On)}function P2(i,e){e||i.box(0,-2,0,36,3,17,Vi);for(let t of[-1,1])for(let n of[-1,1]){let s=[t*13,1,n*6],r=[0,31,n*2.6];e?oi(i,[t*8,1,n*6],r,.44,It,10):oi(i,s,r,1.42,ml,9)}}var Si="#b45536",sa="#346466",mh="#923c23";function L2(i,e,t,n,s){if(e==="boat"){if(t){i.box(-1.3,6,0,.18,4,.21,Ht),i.box(-1.3,8.9,0,2.22,.13,.16,Ht);for(let r of[-1,1]){for(let a=-1;a<=1;a++)i.box(a,5.03,r*1.448,.7,.5,.045,ai,xs);for(let a=-7;a<=7;a++)i.box(1.17*a,3.97,r*1.78,.05,.67,.06,On);i.box(0,4.57,r*1.78,16.47,.07,.07,On)}}else{i.box(0,-3,0,20,5,4.1,Vi,{tx:1.9,tz:.3}),fd(i,[[10,1.67,1.94,,,.57],[11.68,1.92,2.4,mh,0,.62],[12.68,2.13,3.8,F2,0,.55],[12.7,2.14,3.98,Ht,0,.55],[0,0,3.99,Vi]],32),i.box(0,4,0,4.12,1.91,2.88,"#7f9298"),i.box(-.6,5.91,0,2.76,.32,2.94,It);for(let r of[-6.6,6.6])i.lathe(r,0,[[4,1.38],[5,1.29],[5.3,.76],[5.32,0]],"#576c76",14)}return}if(e==="engine"){if(!t){i.box(0,-2,0,24,2.78,4.4,Vi),i.box(0,2.28,0,21,.39,3,Si),i.box(-7.3,2.7,0,6.2,2.16,3,Ht),i.box(-3.23,2.67,0,3.31,3,3.44,"#293640"),i.box(-3.2,5.6,0,3.73,.26,3.85,Ht);for(let r=0;r<12;r++){let a=r*Ki/12,o=(r+1)*Ki/12;gh(i,[-1.6,4+1.3*Math.cos(a),1.3*Math.sin(a)],[8.93,4+1.3*Math.cos(a),1.3*Math.sin(a)],[8.93,4+1.3*Math.cos(o),1.3*Math.sin(o)],[-1.6,4+1.3*Math.cos(o),1.3*Math.sin(o)],Ht)}i.box(8.9,2.91,0,.3,2.12,2.14,Ht),i.lathe(7.46,0,[[5,.36],[6.3,.55],[6.45,.43]],"#18222a"),i.lathe(2.4,0,[[5,.62],[5.73,.61],[5.94,0]],"#26323d")}for(let r of[0,Math.PI])i.turn(r,()=>{let a=r?-1:1;t&&(i.box(-3.15*a,4.1,1.72,1.88,1.2,.06,ai,xs),i.box(0,.84,1,23,.16,.13,Ht),i.box(3.2*a,1.83,1.48,8.04,.18,.09,"#dbbb82"));for(let o of[-9,-7.4,-5.8,-1,1,3,5,7]){let l=o<-4?.64:.91;if(!t)i.tube(a*o,[[.8,l,1+l],[1.24,l,1+l],[1.24,0,1+l]],16,Si);else for(let c=0;c<4;c++)i.beam(a*o,1+l,a*o+l*Math.cos(c*1.57),1+l+l*Math.sin(c*1.57),1.29,.1,.11,It)}});return}if(["station","hall","palace","theatre","museum"].includes(e)){let r=e==="station",a=e==="hall",o=e==="theatre",l=e==="palace",c=e==="museum",u=r?n>56?8:5.7:c?Math.min(8.1,n*.32):a?11:9.5,f=s*.5,h=n*(o?.56:l?.47:r?.29:.33),d=r?"#b7d5ca":c?"#dca571":o?"#e1ddc9":a?"#d7c6a9":"#efdbb4",m=r?"#4b5c6e":c?"#904735":"#6a7478";if(t)for(let g of[0,Math.PI])i.turn(g,()=>{let A=Math.max(2,Math.floor((n-h)/7.6));for(let _=0;_<A;_++)for(let y of[-1,1]){let E=y*(h*.5+(n-h)*.5*(_+.5)/A),M=r&&n>76&&Math.abs(E)>n*.377?f+.53:f;if(a||c&&u>6)for(let x=1.47;x<u-1.6;x+=3.14)wi(i,E,x,M,1.35,1.77,!1);else wi(i,E,1.64,M,Math.min(1.82,(n-h)/A*.28),u*.44,r||l)}let p=f+.73,v=h>15?5:3;for(let _=0;_<v;_++){let y=(_-(v-1)/2)*h/(v+1),E=_===(v-1)/2;wi(i,y,E?.62:1.57,p,Math.min(2.1,h/(v+1)*.52),E?3:2.1,r),(r||a||l)&&wi(i,y,5.33,p,Math.min(2,h/(v+1)*.51),1.63,r)}i.box(0,4.32,p+1,h*.91,.3,2.54,On,vs),(o||c)&&i.box(0,u-.9,p+.08,h*.83,1.3,.17,o?"#176a78":Si,vs);for(let _ of[-1,1])for(let y of[.41,.28])i.box(h*y*_,.28,p+1.76,.29,4.1,.29,It);for(let _=0;_<4;_++)i.box(0,_*.155,p+2.42-_*.32,h*.76,.165,1.54,Vi);r&&u>7&&(i.tube(0,[[p+.01,1.13,u+1.68],[p+.16,1.13,u+1.68],[p+.16,0,u+1.68]],24,It),i.beam(0,u+1.68,.74,u+2.14,p+.19,.105,.1,Ht),i.beam(0,u+1.68,-.46,u+2.02,p+.19,.1,.12,Ht))});else if(i.box(0,-4,0,n,4.65,s,Vi),i.box(0,.65,0,n,u-.65,s,d),i.box(0,u-.25,0,n+.54,.47,s+.54,On),i.box(0,u+.2,0,n+.73,r||c?Math.min(3.3,s*.18):.52,s+.72,m,{tx:r||c?2:0,tz:r||c?f+.34:0}),i.box(0,0,0,h,u+(r?3.6:1.33),s+1.4,d),i.box(0,u+(r?3.6:1.33),0,h+.67,.47,s+1.75,It),(r||l)&&i.box(0,u+(r?4.05:1.74),0,h+.7,Math.min(3,h*.156),s+1.77,m,{tx:h*.5,tz:.4}),r&&n>76)for(let g of[-1,1])i.box(g*n*.438,.01,0,n*.122,u+2,s+1,d),i.box(g*n*.438,u+2,0,n*.127,3.2,s+1.41,m,{tx:n*.048,tz:f*.6});return}if(e.startsWith("yard")){let r=Number(e.slice(4)),a=2.8+r%4*.1;if(!t)i.box(0,-2,0,n,2+a,s,r%4===0?"#eadcc2":It),i.box(0,a,0,n+.74,Math.min(3,s*.51),s+.79,r%2?"#b68b53":"#cdab6e",{tx:n*.24,tz:s/2+.38}),i.box(-n*.26,a+.2,0,.61,s*.49+.24,.59,On);else{for(let o of[-1,1])for(let l of[-.26,.26])i.box(l*n,1.08,o*s/2,.83,1,.12,ph,xs);i.box(0,.1,s/2,1.19,2.1,.1,Rn)}return}if(t&&["hut","smith","office","school"].includes(e))for(let r=-5;r<=5;r++){let a=n*r*.095,o=s/2+2.3;if(!(Math.abs(a)<.79)){i.box(a,-1,o,.082,2.14,.082,Rn);for(let l=0;l<6;l++)i.box(a,.13+l*.147,o+.05*Math.sin(l+r),n*.1,.078,.075,l%2?Rn:"#c6874b");if(e==="hut"){let l=1.53+.22*Math.sin(13*r);i.box(a,-.3,o-.43,.085,l+.32,.085,"#49712d"),i.lathe(a,o-.43,[[l-.27,.17],[l,.32],[l+.21,.13]],"#fbc136",9),i.box(a,l-.13,o-.13,.31,.29,.12,"#713c22")}}}if(e==="grove"||e==="pine"){let r=e==="pine";for(let a=0;a<(r?11:32);a++){let o=a*2.39996,l=Math.sqrt(a)*.093,c=Math.cos(o)*n*l,u=Math.sin(o)*s*l,f=14+4*Math.sin(a*71);if(t)for(let h=0;h<5;h++){let d=1.256*h+a;oi(i,[c,r?f*.57:2.1,u],[c+(r?3:.91)*Math.cos(d),r?f-1:-.33,u+(r?3:.91)*Math.sin(d)],r?.25:.41,Rn)}else{i.lathe(c,u,[[-5,.8],[1,.59],[f*.74,.16]],Rn,9);for(let h=0;h<3;h++){let d=c+Math.sin(a+h*2)*(r?2:.6),m=u+Math.cos(a+h*2)*(r?2:.6),g=f*(.4+h*.15),A=r?["#294d35","#456d3e","#58874b"]:["#7c3c1c","#b35322","#de8231"];i.lathe(d,m,r?[[f-3+h,.2],[f-1+h,3.8],[f+.5+h,2.4],[f+1+h,0]]:[[g-3,1],[g,2.48-h*.35],[g+6,0]],A[h],9)}}}return}if(e==="sail"){let r=["#c0a789","#b39372","#d2b998","#aa8d71"];for(let a=0;a<16;a++){let o=(a-7.5)*1.42,l=21+4*Math.sin(a*.22)+.73*Math.sin(a*3),c=a===5||a===6||a===7;if(!t)i.box(o,-4,0,1.58,5.35,1.8,r[a%4]),i.box(o,c?4.6:1,0,1.56,l-(c?4.6:1),1.52+.22*Math.sin(a),r[(a+2)%4],{tz:.2});else for(let u=0;u<9;u++){let f=1.7+u*2.86+o*.14;f<l&&(!c||f>4.7)&&i.box(o,f,0,1.6,.19,1.85,r[u%4])}}return}if(["estate","hut","depot","smith","school","office"].includes(e)){let r=["smith","school","office","hut"].includes(e),a=e==="depot",o=a?sa:r?e==="smith"?"#906445":e==="school"?"#607878":"#c2974d":"#7a3d32",l=r?3.1:a?3.65:6.4;if(!t)i.box(0,-4,0,n,4.6,s,Vi),i.box(0,.6,0,n,l,s,r?It:a?"#ead7ad":"#f1e4c9"),i.box(0,l+.6,0,n+1.6,s*.38,s+1.74,o,{tx:r?n*.24:.23,tz:s/2+.83}),i.box(-n*.26,l+1,0,.96,s*.4,1,Si),r||i.box(0,3.44,s*.5,n*.9,.27,2.36,o);else for(let c of[0,Math.PI])i.turn(c,()=>{for(let u=-2;u<=2;u++){let f=u*n*.18;u?wi(i,f,1.54,s*.5,Math.min(n*.1,1.2),1.28,!1):i.box(0,.59,s*.5,1.32,2.43,.2,Rn),r||(i.box(f,-1,s*.5+1,.16,4.44,.15,Rn),a||(wi(i,f,4.27,s*.5,1.16,1.54,!1),i.box(f,3.66,s*.5+1,.16,3.39,.16,Rn)))}if(!r)for(let u=0;u<20;u++)i.box((u-9.5)*n*.045,3.68,s*.5+1,.074,.96,.074,On);i.box(0,3.21,s*.5+.11,n,.11,.21,r?ph:On,vs)});return}if(e==="board"){for(let r=-2;r<=2;r++)i.place(r*4,0,Math.sin(r)*1.4,r*.48,()=>{if(t)oi(i,[.12,5.9,0],[3.45,1.2,0],.06,Ht),i.box(.58,.14,0,4,.22,.85,r%2?Si:ph);else{i.lathe(0,0,[[-.5,.1],[6,.04]],Ht);let a=[0,.44,0],o=[3.45,1.2,0],l=[.12,5.9,0],c=[.22,2.45,.38];for(let[u,f,h]of[[a,o,ml],[o,l,r%2?"#e77728":"#1198b1"],[l,a,It]])gh(i,u,f,c,c,h)}});return}if(e==="wheel"){let r=i.p.length;P2(i,t);for(let a=r;a<i.p.length;a++)i.p[a]*=.53;return}if(["church","timber","chapel"].includes(e)){let r=e==="chapel",a=e==="timber",o=a?"#ae7045":r?"#fff5dc":"#f9eee1",l=a?sa:r?Si:"#347689",c=n/23,u=s/16,f=r?.46:a?.61:Math.sqrt(c*u),h=i.p.length;t||(i.box(0,-6,0,22,6.85,13,Vi),i.box(0,.85,0,21,6.7,12.7,o),i.box(0,7.55,0,22,3.8,13.4,l,{tx:.5,tz:6.68}),i.box(2,-4,0,11,12.3,15.8,o),i.box(2,8.29,0,11.44,2.7,16.3,l,{tx:5.7,tz:1}));for(let[d,m,g]of r||a?[[1,2.6,14]]:[[2,3.9,14],[-8.23,2.61,16]])if(!t)i.lathe(d,0,[[6,m],[g-.46,m],[g,m+.36]],o,12),i.lathe(d,0,[[g,m+.37],[g+.66,m*.77],[g+1.6,m*.96],[g+2.55,m*.91],[g+4,m*.39],[g+5.25,.04]],r?l:ia,18),i.box(d,g+5,0,.19,2.62,.16,ia),i.box(d,g+6.6,0,1.67,.17,.17,ia);else for(let A=0;A<12;A++)i.place(d,0,0,Ki*A/12,()=>wi(i,0,g-3.26,m*.966,.89,1.6));if(t)for(let d of[0,Math.PI])i.turn(d,()=>{for(let m=-1;m<=1;m++)wi(i,(d?-2:2)+m*3,2.35,7.91,1.3,3.35);for(let m of[-8.85,-5.7,9.1])wi(i,(d?-1:1)*m,2.3,6.38,1.42,3.07);if(i.box(0,7.36,6.42,21.5,.23,.32,It,vs),a)for(let m=0;m<18;m++)i.box(d?-2:2,1.1+m*.36,7.94,11,.05,.09,Rn)});for(let d=h;d<i.p.length;d+=3)i.p[d]*=c,i.p[d+1]*=f,i.p[d+2]*=u;return}if(e==="beacon"||e==="tower"||e==="tank"){let r=e==="beacon",a=r?17:14,o=r?Math.min(3,n*.48):1.2;if(t){for(let l=0;l<16;l++)i.turn(Ki*l/16,()=>i.box(0,a+.34,o,.073,1.2,.073,Ht));i.lathe(0,0,[[a+1.43,o*1.05],[a+1.56,o*1.05]],It);for(let l=2;l<a;l+=4)i.box(0,l,o*(1-.35*l/a),.46,.94,.13,ai,xs);if(r)for(let l=0;l<8;l++)i.turn(l*Ki/8,()=>i.box(0,a+.67,o*.72,o*.44,1.47,.24,"#fff7c0",vs))}else{for(let l=0;l<5;l++)i.lathe(0,0,[[l?a*l/5:-3,o*(1-l*.07)],[a*(l+1)/5,o*(.93-l*.07)]],r?l%2?Si:It:sa,16);i.lathe(0,0,[[a-1,o],[a,o*1.04],[a+.38,o*1.04]],Ht),i.lathe(0,0,[[a+.38,o*.74],[a+2.4,o*.74]],ai,16,{glow:1}),i.lathe(0,0,[[a+2.4,o*.87],[a+3.46,.01]],Si),r||i.lathe(0,0,[[a-4,1.2],[a-3,2],[a+2.39,2],[a+2.88,0]],"#82989b",16)}return}if(e==="mill"){if(!t)i.lathe(0,0,[[-3,4],[.63,4],[8,2.5]],"#eee6ce",12),i.lathe(0,0,[[7.9,3],[10.27,0]],"#ad8154",12),i.box(0,.1,3.76,1.3,2.26,.29,Rn);else for(let r=0;r<18;r++)i.lathe(0,0,[[r*.4+.8,4.045-r*.083],[r*.4+.86,4.045-r*.083]],Rn,12);for(let r=0;r<4;r++){let a=Ki*r/4+.68,o=(l,c)=>[l*Math.cos(a)-c*Math.sin(a),7+l*Math.sin(a)+c*Math.cos(a),4.27];if(!t)oi(i,o(0,0),o(6,0),.24,Rn),oi(i,o(1.37,.91),o(6,.91),.15,It);else for(let l=0;l<=13;l++)oi(i,o(1.37+l*.35,0),o(1.37+l*.35,1.03),.12,It)}return}if(e==="ship"){if(t){for(let r of[-1,0,1]){let a=n*(r*.226-.046);i.box(a,9,0,1.19,16,1.25,It),oi(i,[a,24,0],[a+14,11,0],.83,"#d7ad64"),oi(i,[a-9,11,0],[a,25,0],.13,Rn)}for(let r of[-1,1])for(let a=-2;a<=2;a++)i.box(-n*.36+a*2.35,19.1,r*s*.5,.14,2.6,.19,It)}else{fd(i,[[n*.43,s*.38,-3,,,.43],[n*.48,s*.46,3.2,mh,0,.44],[n*.5,s*.5,9,Ht,0,.43],[n*.5,s*.5,9.45,It,0,.43],[0,0,9.45,"#ad7762"]],48),i.box(-n*.36,9.3,0,14,9.6,s*.78,It),i.box(-n*.36,18.86,0,12,3,s,ai,xs),i.box(-n*.36,21.83,0,13,.4,s+.45,It),i.box(-n*.4,19,0,4,6,5,Si);for(let r=-1;r<=1;r++)i.box(n*(.07+r*.226),9.38,0,n*.2,1.6,s*.75,mh)}return}if(e==="dolmen"){if(!t)i.box(0,-.8,0,3.24,2.49,2.93,"#a59b85",{tx:.19,tz:.12}),i.box(0,1.65,0,3.81,.59,3.46,"#c7bca6",{tx:.2,tz:.13});else{i.tube(0,[[1.31,.27,.68],[1.53,.27,.68],[1.53,0,.68]],14,"#32332f");for(let r of[-1,1])i.box(r*1.38,-.4,1.27,.33,2,.63,"#928c80",{tx:.08,tz:.1})}return}if(["outcrop","stone","cascade"].includes(e)){let r=e==="cascade";for(let a=-4;a<=4;a++){let o=n*a/9,l=Math.sin(a)*1.25,c=3+Math.sin(a*3.67)*1.74;if(!t)i.box(o,-23,l,n*.18,23+c,s,a%2?"#998e79":"#ac9e83",{tx:.4,tz:1.6});else for(let u=0;u<4;u++)i.box(o,c-1.6*u,l+.16,n*.19,.39,s-1.2,u%2?"#bbb49e":"#8c826d",{tx:.11,tz:.09})}if(!t&&r)for(let a=-2;a<=2;a++)oi(i,[a*.44,5.1,s*.4],[a*.63,-4,s*.83],.56,a%2?B2:ml);return}if(e==="memorial"||e==="cross"){if(t){i.box(0,2.13,.77,.93,.84,.14,Ht);for(let r=0;r<5;r++)i.box(0,2.28+.132*r,.86,.61,.039,.05,ia,vs)}else{for(let r=0;r<5;r++)i.box(0,r*.34-1.1,0,n-r*.41,1.41,s-r*.41,Vi);if(i.box(0,1.55,0,1.59,2.48,1.5,On,{tx:.27,tz:.27}),e==="cross")i.box(0,4,0,.36,5,.32,Ht),i.box(0,7.18,0,3.2,.35,.32,Ht);else for(let r of[-1,1])i.box(r*.92,1.6,0,.94,6.32+r,1.19,Ht,{tx:.37,tz:.22})}return}if(!t)i.box(0,-4,0,n,10,s,It),i.box(0,6,0,n+.74,.46,s+1,sa),i.box(0,1.9,s*.5,n*.87,3.36,.41,ai,xs),i.box(0,5.3,s*.51,n*.98,.37,3,On,vs),e==="museum"&&i.lathe(n*.35,0,[[6.4,s*.37],[8.2,s*.31],[10.41,.4]],ml,24);else for(let r=0;r<=12;r++)i.box((r/12-.5)*n*.88,.04,s*.5+.35,.24,5.19,.47,sa)}function dd(i,[e,,t,n,s,r,a,o],l){i.place(t,o,n,s,()=>L2(i,e,l,r,a))}var Ad=[["hall",162101035,118.06792,776.10805,.81656,30.01811,24.80296,137.72122,.71257],["church",162111393,-274.76923,1354.34673,-.49534,25.58623,16.42205,143.12709,.86248],["palace",162532638,302.73918,78.43201,.63269,67.60824,38.58486,130.58746,.86655]];function pd(i,e){let t=new dn,n=new qe,s=new ze(16777215),r=[];i.scene.add(t);function a(o,l,c){function u(h){let d=new gl;l(d,h);let m=new Ji(d.build(),!1,t,g=>i.casters.push(g),1);return m.add(n,s,.5,0),m.flush(),m.mesh.frustumCulled=!0,m.mesh.computeBoundingSphere(),m.mesh.name=o+(h?"-trim":"-base"),m.mesh}let f=u(!1);r.push({main:f,limit:c,load:()=>u(!0),trim:null})}for(let o of Ad)a(o[0],(l,c)=>dd(l,o,c),o[0]==="ship"?1250:580);return i.onFrame.push(()=>{let o=i.rig.cam;for(let l of r){let{main:c,limit:u}=l,f=c.boundingSphere.distanceToPoint(o.position)<u*(l.trim?.visible?1.16:1);!l.trim&&f&&i.frustum.intersectsObject(c)&&(l.trim=l.load(),i.lightRevision++),l.trim&&l.trim.visible!==f&&(l.trim.visible=f,i.lightRevision++)}}),t}var ys={palace:[302.73918,78.43201,302,35,173,325,6,"Название с историей","A name with a history"],hall:[118.06792,776.10805,291,36,142,220,6,"Между реками","Between rivers"],church:[-274.76923,1354.34673,6,32,99,153,8,"За городским центром","Beyond the centre"]};function md(i){let[e,t,n,s,r,a]=ys[i],o=innerWidth/innerHeight,l=o<1?a*Math.max(.77,.462/o):r*Math.max(1,1.35/o),c=o<1?-.013*l:innerHeight<600?.078*l:.052*l,u=n*Math.PI/180;return{x:e-c*Math.cos(u),z:t-c*Math.sin(u),az:n,tilt:s,dist:l}}function gd([i,e]){let t=atob(e),n=0;function s(){let a=0,o=0,l;do{if(n>=t.length||o>28)throw Error("Invalid motion data");l=t.charCodeAt(n++),a|=(l&127)<<o,o+=7}while(l&128);return a>>>1^-(a&1)}let r={};for(let[a,o]of Object.entries(i)){let l=[0,0,0],c=[0,0,0];r[a]=Array.from({length:o},()=>l.map((u,f)=>(l[f]+=c[f]+=s())/1e4))}if(n!==t.length)throw Error("Bad route length");return r}var vd=gd([{drive:1079,bike:380,walk:367,market:217,park:451,alley:294,shore:592,train:703},"8uKGAqq5lwHqon7L9oYCzbWXAfnmfAAKAAIGAAEIAgAAAQBrAAAIAAAGAAAGAAIGAgEGAQAIAAAEAAAGAAAIAAIGAgEEAQASAAB0AAACAAAEAAAEAgICAQECALsILJoFAAIAAAYAAAICAAgBAAIAAAYAAAAAAAUCAAMBAAMAAAUAAAEAAAUAAAUCAAEBAAUAAAMAAAUAAPcBAACbAQIAAwEAAwAABQACAQABBQAABQIAAwEAAwAAAwAAAwAABQAAswQCABMBAAUAAAcAAAUAAAcCAAUBDgcSAgUBAQcCAgUAAQUAAtYBAAC8AwEBBAICAAABBAACAgABDgACEAEBAQICAwABAAACAwABAQACrAQBAfIBAgIAAAEAAAIAAAEAAAIBAQECAgIAAAEAAAIAAAEBAAIEAQEUAgIEAAECAAICAAECAQICAgECAAICAAEEAAICAAEAAQIEAgExAAJBAAEGAAIIAAEGAQIGAgEIAAIGAAEIAAIGAL0FHYsKAAgAAAgAAJcCAgCtAQEACgACBgIBCAEABgAACgAABgIACgEABgAACAIACAEACAACpQEAAbkDAgADAbQdc5MCAgEAAAACAQABAgEAAQAAAgAAAAAAAQECAgABAQEAAjgAAAoArhg/uAUCBgAACgEABgIACAEACgIABgEACAIBCAACCAEACAIASAEAKAIACACaHgiJCgAUAgASAAAUAQAQAgIWAAEQAQAUAgASAAASAQAUAgD1BQAACwEABgIACgACBgGQEzhDAAwAAgoAAQoAAgoAAQoAAgwAAQgAAkcAAc0FAAIAAAGbAQAACgACDAABCAACCgABDAACCgABCAECDAKHLqkB0A8ABAIADwEADQAABAAACgAACAAABgAACAAACAAABgAACgAABgAACAAACAAAgAMAoSkI5gIABQIAAQECBQABAwIAAwEAAwAAAwIAAwEABQIAAwEAQgAAsgQCAAQBAAQAAAICAAIBAAQAAAICAAQBAAIAAAQC20aJAr0XAQwAAq4BAACqBQABLAACLAABLAICSAEAKAABJgACJAABKAACJgABJAACKAIAJgEBJAACxAIAAT4AAiAAACAAASAAAh4CASABAiAAASAAAiAAACAAAR4AnREB4QcBJgECCgIBEwECDgAADgIBDQECDwABCwICDwEBDQACDQIADwEBDQICDQEBDQACDQIBoQEBApEBAAAJAgEFAQIHAgEFAQIHAAAHAgEFAQIHAAEuAgLGAQEBAAICAgEAAQABHgICLAEBFgACFAIBGAECFAAAFgIBFgECFAIBGAECFAABFgICFgEAFgABFgICagEBZAICGgEBOgACgAICABQBARYAAhYCARYBAhYCARYBAhQAABYCARYBAhYAARYCAhYBARQCAhYBABgAARICAhgBARYAAhQCARgBAhQAABQCAVMBAhYCARQBAqECAADNAQIBBgECCAABBgICCAEBBgICCgEABAABCgICBgEBBgACCgIBBAECCgIAuwEBAXsAAgACAQIBAgEAAdMEAgIzAQAOAAEOAgIOAQEQAgIOAaUMFr0IAg4CARIBAgEAAR8CAhcBARUAAhcAARUCAhcBARUAABUCAhcBARcAApkDAgGvAwECDQABDwICDQEB9QEAApsBAAEdAgIfAQEdAAIdAgEfAQAbAAIhAgEbAQIfAAEdAgIdAQEdAAIfAgEdAQJEAAFQAAJEAgFGAQJEAAFGAgBEAQJGAAFCAgJIAQFCAAJGAgFGAQJEAAFEAgJGAQF2AAJUAAFUAgJSAQFuAACQAgICDgEBEgACDgIBDgECEAABEAICEAEBDgACEAAB5wECAp0GAQEWAAIYAgEYAQAUAAIaAgEUAQIaAAEUAgIfAQE5AAIgAgEeAQIeAAEeAALNAQIBnQIBAiAAARwCACABAiAAARwCAiABAR4AAh4C0QZKvQQAIAAAHgAAIAIAIAEC1gEAARACADMBAB8AAB0AAB8CAB8BAh8AAR0CAB8BAB0AACEAAB0CAB0BACEAAh0CAR0BAEEAAN0BAAAxAgBBAQBfAAJbAgFfAQBbAABfAABbAgBfAQBbAABfAgJdAQFbAABfAABdAgCeCAEAgAEAABECAg0BAQ8AAOICAABaAgAFAQAHAAAJAgAFAQIHAAEHAAAHAgAHAQAHAAD0AwIArgIBAhcAARcAABcCABUBABcAABcCADEBAIkBAAIlAAEnAgAnAQAlAAAnAgAlAQB5AAK9AQABFwIAFQEAFwAAFwIAFwEAFQAAFwACFwIBFwEAFQAA8wECAJUBAQAAAAAAAAICAgFAAQAYAAAYAgAWAQAYAAAYAAAYAgIYAQEWAAAYAgAYAQAWAAAYAAAYAgIWAQHjAwAAvgICAGIBAA4AABAAABACABABAhAAAQ4CABIBAA4AABAAABACABABAg4AARICAA4BAGAAAFgAAFACAFIBAA0AAhECAQ0BAA8AAA8CAA0BABEAAA0AABECAg0BAQ8AAA0CAFMBANEBAAAAAAABAgICAQEAAACUAQIADAEAFwAAFQAAFwIAFwECFwABFQIAGQEAFQAAFQAAJwIAAAECAAABAAIAAAEAAAAAAAAAAAIAVAEAqgIAAgACAQIBAAEAAAAAAAICAAEBAFkAAj8CAR8BAB8AAB0AAB8CAB8BAB8AAB0CAh8BAR0AAB8AAPwDAgCyAgEADwAADQICBQEBFQAAIwCmAS2UAQElAQIlAgAnAAAlAQEnAgInAQAlAgAnAQAlAgEnAQIlAgAnAQCUAwIB9gQBAh8CAB0AAB0BASECAh0BAB0CAB8BAB8CAR8BAh0CAB8BAB0CAR8AAh8BAA0CAGoBAR0CAjUBAIcCAgA9AQA/AgE7AQI/AgA/AQA7AgE/AAI9AQA/AgA7AQA/AgE9AQLTAQIADwEACQIBAwECCQIABwAAJgEBaAICAgEAAAIAAQEAAgIBAQECAgIAAAEAAQIBAgHWBBbTBQEAAAAAAAAAAAIBAAECAAAAAAAAAAAAAAIsAQHaAgIAEAAADAAAEAACDgABGAAAsAEAAAAAAgIAAQEBAAACAAAAAAIAAgEAAQAArwgC2gECAAABAQAAAgACAAABdAAADgACGgABMgAAAQACAAABAgACAQABAgIAAQECAAABAgAAAQACAgABAQAAAAACAgABAQACAgABCAAAEQACDwABDwAADQACEQABDQAADwACDwABDwACDwABDQAADwACEQABDQIADwECDwABEwAACQACBgABEAAACgACBgABCAACCAABCAAACAACBgABCgAACAACBgABCgAABgACQgABJgACAAABAAAAAAACMAABkgECAAIBAgEAAQIAAAAAAgEAAQIAAgEAAQIAAAAAAgEAAS8AAAUAAgcAAQcAAAkAAgUAAQcAAAMAAnwAAQgAAggAAQgAAAgAAggAAQgCAAYBAioAATIAAAgAAggAAQgAAggAAQgAAAgAAgYAAQoAAAYAgAOFAtADADMCABABAQ4CAhABABAAAJABAgAIAQEGAAIKAgAGAQAKAgAGAQEIAAIIAgAIAQAIAgEIAQIIAAACAgAtAQAAAAHPAQICPQEADwIADwEADwABDQICEQEADQIADwEBDwACDwIADQEAEQAADQIBDwECDwIADQEAFQAAFwIBFQECFwIAFwEAFQABGQICFQEAFwAAFwIAFQEBFwICFwEAFwAAFwIBlAEBAsABAgAXAQAVAAAXAgFWAQIWAAAPAgAPAQAPAgEPAQINAAARAgANAQEPAgIPAQAZAAA3AgAXAQEXAAIVAgAZAQATAgAZAQELAAKKAQIAAAEAAgIBAQECAAAAAgIAAQEACAABagICCAEACAIABgEACgABBgICCgEABgIACAEBCgACBgIAIAEAMAAABgIBCgECBgIAHAEAEgAADgIBEAECEgAADgIADgEBEgICEAEADgAAEAIAEAEBEAICEAEAEAAAGwIBnwEBAiEAACACAB4BACACASABAh4AACACACABAB4CASABAiAAACACAB4BASAAAh4CAAUBAAcCACABAS0AAhgCABYBABoCABYBARgAAhYCABoBABYAARgCAhgBABYCABoBABUAAUMCAg4BAA4CABIBABAAAQUCAjEBABcAABcCARUBAhcCABcBABcAABcCARUBAj0CAPcBAQARAAANAgERAQINAAAPAgAPAQENAgIRAQDXAQAAjwECACUBAScCAicBACUAACcCAY8DAQIEAAAaAgAWAQAYAgEYAQIWAAAYAgAYAQAYAgEWAQIaAAAWAv0B2wHjAgAOAAAYAAF4AgI4AQAQAAAQAAAOAgASAQAOAAEQAAIQAgAQAQAQAAAOAgASAQAOAAAQAAEOAgIJAQCOAQAADgAAEgIADgEAEAABDgACEgIADgEAEgAADgAADgIAEgEAEAABDgACEAIAEAEAhAEAADIAACMCAJsBAQEAAAIAAAAAAqm5R+DyhAHdiK4C6N5Iod+EAZ7PrgIAVAECUgIBVAEAUgAAVAIAUgEAVAICVAEBUgLBGdkDxDUCnQYAAMMBAAEIAgIIAQAGAAAIAAEGAAIIAgAIAQE9AALlAQAAKgABLAACLAIAKgHJAgviCwEuAAI5AgDJAQEAAAAAAAIAAAEAAAAAAQIBAgECAAAAAAAAAAIANQEADwAAAAIAAAEBAgACAQIAAAEAwQIAAOsBAgAgAQAgAAAgAgAeAQEeAAIiAAAeAgAeAQAiAAAtAgAUAQAoAAEmAgIoAQAoAAAmAgDJAwEAYQAAKAIAKAEBJgACKAAAKAIAJgEAJgAAKAIAKAEAvQEAAQkCAiYBACgAACYCACgBABoAAI8GAgAYAQEYAAIYAgAYAQAWAAAYAAAYAgAWAQAYAAEYAgKNAgEAHQAAFgIAGAEAGAAAGAIA3wEBAMsFAAEaAgIWAQAYAAAWALsBHi0AFgEAGAIAFgEBGAACFgIALgEAKgIAJgEAJgAAKAIAJAEBbgICmAEBABAAABACAA4BABACABABABAAAA4CARABAg4CABIBAIgCAABSAgAgAQAgAsAPDcsNAh4AANoCAgCmAQEBCQICBQEABwAABwIBBwECBwAABwIABQEBBwICCQEABQABJQICbwEACAIAuQEBAbUBAAIXAgAXAQAVAAEXAgIVAQAXAgAVAQEZAAITAgAZAQAVAAEXAgIVAQAXAgAbAQExAAKpAQIAHgEBIALbAhrYAQEiAgIeAQEeAAAeAgIgAQEgAgIeAQEeAgAeAQIgAgEsAQKqAQIBHgEAIAICHgEBYwICywEBARACAA4BAhACARABAhACAQ4BABACAhABAQ4CAhIBASsAAAgCAiQB1w8R2ggAJAAAJgEAJAIAJgAA7QUAAAEBABYCAhYAARQBABgCABYAiwsOswsAEAAAFAAAnAEAANwCAMce8QKAJwA8AAA+AAA+AAA8AABAAAA6AAAsAAAqAAAqAAAsAAAqAAAqAAAsAAAsAAAqAJs6oQb0HAAUAQAUAAAQAgDSAgEAbAIABAEABgIABAEABgIABgEABAIABgEABgAABAIABgEABALjKr0EtQIAFgAAAAAAAgABAAACAAAAAgAAAAAAAgAAAAAAAAAAAgAAAAABAAACAgAAAAAAAgAAAAAAAACMIOYDDAIAAgEDAQABAgIAAQEBAgABAAK1AQEBawICAQEBAQIAAAECAwIBAAEAAwICAACwLYYFgRAAHgEAAQIABwAAMwAAyQIAAA0AAA8AAA0AAA0AAA0AAA8BAA0CohyWA6MNABMBARMCAg8BABUAARECAiEBATsCAgUBAAUAAQUCAgUBAAcCAQMBAgcCAAUBFwc9AjMCAQcAAgcBAQUCAgUBAIYBAgE+AQIGAsYR3gGQAgIGAAAIAgEIAQIGAAEKAgIGAQAIAAEGAAIKAgEGAQIIAACUAQIB5AIBAjUAAeUBAAIfAgAdAQEbAAIfAgAdAQEdAAIdAAEdAgIfAQAbAAEfAgIdAQG0BAACGgAAGwIBIQECGwAAHQIBHQECHwAB9wIAAqUBAgAXAQEVAAIVAgEVAQIXAAAgAAEQAgIlAQElAAIlAgAlAQEjAAInAAAlAgEjAdHJqAOEgokB8YuNAsLoqQPJgIkBxvyNAgAVAAAMAQACAgBzAAAdAAAdAQAdAgAdAAAdAAAdAQAdAgAdAAAdAAAfAQIbAgEdAAAdAAAdAQCKAQIAXAAAAAAAAQAAAgEAYgIAEAAAEAAADgEADgIAEAAAEAAADgEAEAIADgAAXAAAxAEBABUCABUAABcAABUBABUCABUAABcAABMAABkBADsCAG0AAA0AAA0BAA8CAJEBANgFF8kKAAkAAAUAAAUAAgcAAQcCAAUBAAUAAAcAAAcAAAUAAAcAAgUAAQACANABAQAMAAAOAAAQAAD0AQAAKAAAHgACHAABGgIAHgEAHAAAHgAAGgAAHAAAIAACFgABAAIAAgEAAQAAAAAAAAAAAAAAAAACAgABAQIAAAEAAAAAAQAAYwAAgwIAAMMDAAITAAEXAgARAQAXAAARAAAXAAATAAAVAAATAAITAAEXAgATAQATAKGZAroJ8DQAGAAAFAEAGgIAFAAA4QIAAV0AAgIAAAAAAAAAAAABAAACAAAAAAAAAAAAAAEAAAIAAAAAAAABAAACAIECAAFAAAIIAAAIAAAIAAAGAQAKAgAGAAAIAAAGAAAKAAAGAAAIAAAIAQAIAgAGAAFEAAKMAQAADwAADQAADwAA8wEBACMCAA4AABAAAA4AABAAAA4AABABABACAQ4AAhAAAEwAAD4AAAgAAAYAAAoBAAYCAAgAAAYAAAoAAAYAABoAAAQAAAEBAQACAgAAAAAAADsAACUAABcAABUAABUBABcCABUAABUAABcAABUAABcAABUBARUCAhcAABUAAOUEAACLAgAAFQAAFQAAFwEAFQIAFwAAEwAAGQAAEwAAFwAAFwABEwECGQIAEwAAFwAABwAAMgAAIAAAHAAAMgEAogICABgAABYAABYAABgAARYAAhgBABQCABoAABQAABgAAEYAAE4AACYAACgBACQCACYAACYAACYAACYAAUgAAtwBAAAAAQAAAgAAAAAAAAAAAPdEvQHhewANAQEAAgIGAAAEAAAEAQAGAgEGAAIEAQCpAQIASQAABwABBQECBwIABwAABwEBBQICBQAACQAABQEABQIBCQAC3gEAAK4BAQAFAugxQYBsAQ8AAhEAAA0CAA8BAQ8AAg8AAA8AAA8AAQ8CAg0BABEA5RfcAcn4AQEOAgLyAgEAMgIABgEBCgACBAIACgEABgIBCAECBgAACAIACAEBBgICCAEACAABBgICUAEASAIAHgEBHAACHgIAtwMBAB8CAQcBAgUCAAcBAAcAAQUCAgcBAAUCAAkBAdkBAALlAwIAAgEAAQIBAAECAAAAAAIAAAEBAAICAAEAAgABAQICdwEAOQIAEAEBBgAC1QQCAB4BABwCAR4BAh4CAB4BABwAARwCAiABABwCABwBASAAAhwCABwBACACAR8BAggAABwCACIBASwCAiQBACYAACQCASQBAiQCACYBASQAAiQCACYBACICAZYCAQLeAgIAFgEAFgABGAICFAEAFgIAFgEBFgACFgIAFgGaydcC4o6OAdO00wKL4NYClZSOAbiU0gICDQIADQEBSQACDQIBBwECBQAABwABBwICBQEBBQACBwAABwIBBQECBwABBQACBwIABQEBIQACBQABEAICDgEBRAACqAUAABQCARYBAhYAARQAAhYCkySlAcUTARAAAhAAAA4CAR8BAg4AABYAARQCAhQBABYAARQAAhQCARYBAhYAABQAARQCAhQBAGEAAY0CAAITAgAVAQETAAITAAAVAgETAQIVAACGAQABEgICAwEBBQACBQAAXQIBLwECDQAADwABDwICDwEADwABDQACDwLbHP0B/woCBwABCwAABwACMgABTAAAAAACAAABAAAAAAACAAIBAgECAQABAAAAAAACAAABAAAAjgEAAlIAAQMAAAMAAgEAAQMCAAEBAgMAAQMAAgEAAQMAAAEAAgMAAcACAABAAAIDAAEBAO44xAKQFwLEAQEBIgIAFQECEwIBFQEAEQACFQIBEwEAEwICWAEBAgIAGQECGwABGwIAGwECGQIBGQEAHQICGQEBGQAAHQICGQEBGQIAHAECrAEAAXwCAD4BAgcCAQUBAAUCAgcBAQUAAAcCAgUBAQcCAAUBAgUCAQcBAlIAASwCAAEBAgICAQEBAAICAgEBAQIAAAECAgIBAQECAAIBAq8BAgGpAQEAGwACkwECAQIBAAACAgEBAQIAAAACAgEBAQICAAABAgECAQIBAAAAAgECAQIBAAwCAgoBAQkCAAUBAgUAAQUCAAcBAgcCAQUBAAwCAh4BARoAABwCAhoBARwCAAsBAgUCAQcBAAUAAgcCAQUBAAcCAgUBAQUCAAcBAgUAAQcCAAUBAgcCASEBADcAAg0CkSBv6QgABwICAQEBAAIADQEADQICDwEBDQAADQICDQEBDwIAMwEAQwLLhhKavIQB0bi8CJToELXAhAH2qL0IAJsHAAA2AAAyAAA2AQA0AgI0AAE0AAA0AAA0AQA0AgA2AAAyAAA2AAA0AeYNmALkDwCnBwIBhQQBArsBAAAeAAFOAAJOAABMAABQAgFMAQJOAABOAAFOAAJOAABOAAFMAsAkvgaYFAJEAQE6AgDZAwAAYwAAywMAAIsCAAAjAAAhAAAfAAAhAAAhAAAhAKxExgz4KgAPAAARAAENAAIPAAARAABeAAGiBQACCQAACQAACQABBwACCQAACQAACQABCQACBwAACQAACQABjgEBApgCAgAeAAAaAAEgAAIaAAAeAAAcAAEeAAIcAAAcAAAeAAEcAALdBAAAoQMAAE0AAQsAAgMAAAEAAAUAAQAAAgUAAAEAAAEBAQMCAgMAAP4CAABcAAEKAAIIAAAKAAAIAAEMAAIIAAAMAAAGAAEMAAIKAAACAABhAAEiAAIgAAAeAAAiAAEeAAIiAAAeAQAiAgEeAAIgAAAiAADpAQABgwUAAgQAAAIAAAQAAQQAAgIAAAQAAAIAAQQAAgQAAAIAAAQAATkAAjEAAAgAAAQAAQgAAgYAAAYBAAYCAQYAAggAAAYAAAYAAacBAAIQAAA0AAABAAEAAAICAAABAAAAAAECAAIBAAAAAAAAAAECAAIBAACCBQAAGgABCAACDAEACAIACAABDAACCAAACgAACgABCgACCAAAEwAAXQABIgACJAAAJAAAIgAAIgABJAACJAAAIgAAJAABIgACJAAAtwMAANkEAQEAAgICAAABAAAAAAEAAAIAAAAAAAACAAEBAAIAAAAAAADVAQABZQACBgAACAAABAABCAACBgAABgAACAABRQAC1wEAAAEAAAMBAfYCAgIyAAAKAAAKAAEKAAIIAAAMAAAIAAEKAAIIAAAMAAAIAAEUAAJgAAAgAJoCPqMDABwBAiACARwAAB4BAh4CARwAAB4AAiABARwCAAkAAqMBAQEOAgAQAAIOAQEQAgAOAAIOAAEQAQAOAgIQAAEOAQAOAgIcAAE6AAAAAQABAgICAAEAAQAAAgIBAAECAAAAAQIAAgEAAAABAQIfAgGTAQAAAQACAwEBAQIAAwACAQEBAwIAAwD+L/AEvgUBAQICAgAAAAEBYQICzwEBAQECAgAAAAEBAQECAgEBAAECAQABAgMCAQAAAgEBAAECASwBAhACAQUAAgUBAAMCAQMBAgcCAQEAAgUBAAUCAQMBAgUCAScAAokDAQABAgEAAQIBAgEAAQIAAq8KWSAAAAEAAgIAAQAAAgEAAQIAUwAAYQEAAAIAAgAAAQEAAAIAAAEAAgIAAQCMf+AIwzMAAgAAAQAAAgAAAQAAQQAAbwD8OsIGv3oAAgIAAAEAAgIAAgEAAgICwwQBAZUBAgACAQAGAgAGAQACAgIGAMYDWvkqAAMCAAUBAAcCAAEBAAcCANEGAQDtAQIAAwEAAwIAAwEAAQIAAwEAAwIAAwEAAwIAAwEAAQIABQEA0AICACIBAAYCAAYBAAYCAAQBAggCAQQBAAQCAAgBAAQCAAYBABoCAKwEAAACAQAEAgAEAQAEAgAEAQAEAgACAQAGAgACAQAEAgAEAQBoAqIBhATsEAIAAgEAAAACAAABAAAAAQIAAgEAAAAAAAAAAQAAAgIAAAHgAQAA+AIAAAABAgECAQEAAAAAAAEAAAEBAgECAQEAAAAAAAEBAAECAocBAAFhAAAAAAABAQACAgIBAP8BBcwwAQQAAgICAAQBAAQAAAQAAAIAAL0BAgBNAQAAAAEAAAIAAgACAQABAAAAAAAAAgAAAQACAAAAAAE+AgKXAQEAJwAAAAAAAAAAAAIAAAEAAQAAAgABAAICAAEAAAAAAAAAAQIAFgEACQAABwAACQIBCQECCQCW38wFkLOOAf+vQ5v0ywXLu44BuJJCASsAAicAASsAAicBASsCACsAArACAAFiAALcAQEB7gICAiMAASEAACUAAiEAASEBAiMCASMAAiMAASEA0hjzAfASACcAAiMAAScCACUBACUAACUAACcCAiMBASUAAOAFAAByAgAAAQACAAIBAAEAAgAAAQAAAAAAAAAAAgI4AQGIAQAADwAADwL5O7YB2SQACwIACQAACwABBwACCwAACwEABwIAQAAAZAAADwABMgECFgIACwAACQAACQCIMWOEGQINAQERAgANAAINAAEPAAIPAQENAgAPAAIPAAEOAABKAMcfONcRASECAB0AAB8AAh8BAT4CAAUAABcAABcBAhkCARkAABcAABkAArgBAQF4AgA3AAA5AAA3AQI3AgE3AAA5AL4LgQGiDAA9AAA3AgA9AQA5AAA5AgA7AQCiAQAAxAECADUBAJICAABUAgAfActk3gPLGAAAAgABAQACAAAAAgAAAQABAo4EA80KAaICAgDUBQACAwABAwECAQIBAQACBQABAQAAAQECAwIBAwACAwABAQACuQIBAbcCAgACAAICAAEGAAIAAQEEAgIEAAECAAAEAAICAQECAgIEAAGBBQAChwIAAQIBAAQCAgIAAQAAAgQBAQICAAQAAgAAAQQAAgIBAQACAokCAAETAAACAAICAY4dIZAGABQAARAAAhQAABAAABQAABIAABAAABQAAQUAAgQBAAoCAAYAAAYAAAoAAQgAAgYAAAgAAAoAAAYAAAYAAAoBAUQCuQ8FlwYAAAAAAQAAAQEAAAIAAwAAAgAAAwEAAAIAAQAAAQAAAAEA8AECADAAAQIBAgMCAAAAAAEAAAEBAAACAAMAAAIAAAMBAAACAAMAACMAAAMBAAUCAAEAAAUAAAMBAQMCAgMAAAMAxwUDFQABAAEDAgInAQBpAgEDAQIAAAAAAgEBAQIAAgABAQEAAAIBAgAAAQEBAgIAAQBmAAFsAgIDAQAAAgEDAQIAAgABAQEDAAIAAgEBAQIBAgABAQEDAALsAwIAvgEBAQACAgMBAAAAAQMCAgABAAMCAQABAgEAAAMCAQABAgMCAMcDAYcmYJQCAgoAAAYBAAgCAAoAAQYBAgoCAAgAAAgAAQgBAggCACkAAK8JAAAKAdJGhQMJAg0AAA0AAA0AAQ0AAg0AAA0AAA8AAAsAAQ8AAmMAANsEAAAPAAENAAINAAANAAANAAAPAAELAAIPAAALAAAPAJP0nAXOrYgBrPWJBfyMngXttYgBje6KBQD5AQAAsgECAAkBAAcAAgUAAQkCAAUBAAcAAAcAAAcCAAcBAgUAAQkCAAUBAAcAAAcAABgCAhABARIAAA4AAFYCAMABAQAQAAIQAgEQAQAOAAAQAAAQAgAQAQIOAAEQAgAQAQC4BAAAQgAAFgICGAEBFgCSJogBylYCCAEBCgIABgECCgIBBgECCgIBCAAADAECEgIBAgECAAIBAAECAgIBIAEAAgICAQEBAAICAgEBAQIAAAACbQEBtQECAgABAQECAgIBAQACAAEBAgICAQEBAgICAQAAAgEBAQICAEsBAjUC4AIhpB8CAAABAQACAgABAQACAAABAgACAwABAgACAAABAAAAAQACAgABAQACAAABAAACAAABAAACAQABAgACAQABAgACAQABGAACKgABAQACAAABAAACAAABAAACAQABAAACAAABAQEAAgICAQABlwEAAi0AAQEAAgAAAQAAAgEAAQIAAgEAAQEAAgIAqRG0AfhOAg4BAAgCAIkCAQAlAgEBAQICAgAAAQAAAgABAQECAgJWAQDEAQIABQEAAwIBBwECBgIA3AEBABECAQ8BAhECAA8BAA8CABEBARECAg8BAA8CABEB0QcyigoAEwIAEgEAtAMAAA0CAAsBAQsAAgsAAAsCAA0BAAkAAA0AAAkCAA0BACEAAB8CABsB6A5uuyACagIBGQEAFQAAGQICGQEBFwIAFwEAGQACFwIBFwEAGQAAFwIC1QEBAYUDAgAfAQAhAAIfApkOJYIXACsCAikBAS0AACkCACkBAi0CASsBACkAAt8DAgHfCAEAZQICZwHAFpwB00wAAgACAQABAAAAAgACAQABAgAAAQC9/wHULfWyAQFZAgBZAQBbAABZAABZAgJbAQFZAABZAgBZAQBbAABbAgDXBQECkQQAASsAACsCACcBAC0AACkCACkBAisAw0sTijcCQQEAQQAAPwIAPwEBiwICAtcBAQCTAQAAQwIADwEADQIBDQECDQAADQIADwEADQIADQEBDwDQGSTdDwEPAAILAAENAAILAAENAAIPAAEHAAIMAAEIAKIVGNUeAAgCAAgBAAQCAQgAAgYBAAgCAAYAAAYBAQYCAggAAAYBABYCADYAAQ4BAgwCAAwA7DR4jQ8ABgICBgABBgAABgAABgAABgACBgABBgAAlgEBADYCAGQAAAwAAgYAAQQAAAgAAAgAAAQAAgYBAQYCAAYAAAgAAAUAAgMAAQIAAAYAAAABAAYCkDuHAUsBAAAAAAAAAwACAAABAQAAAQAAMgACPgABAwAAAQACAwABAwAAAQAAAQACAwABAwAAAQAAAwACAQABAwAAAQDWH4cB9gsBBwECBwABBQIAPAECRgABAQICAwEBBQACAQABAwICAwEBjAEA3DBqpgoCIQEBIQIAIwECHwIBIwECIQIBIQEAIwICHwEBIwICIQEBIQIAIQECsAECAboBAQApAgInAQEpAAInAgGUAgEAFwICHwEBIwIAIQECIQLuTYEErlMBGwACHQAAHQAAHwAAGwABGQACbgAALwAALwAA1gEAAXwAAhkAABcAABcCABcBARUAAhkAABcAABcAABUAARkAAhcAABcAsRLCApMZABIAAQcBAgUCAAUAAAcAAQcAAgUBAAUCAAcAAAcAAQUAAgcBAAUCAAcAAQYAAgYAAAABAAICAQEAAgAAAAIAAAEB2RgatyICAAABAAACAAABAAACAQABAgACAgABAQACfAABDgECAAIAAAABAAACAAABAAACAAABAAACAAABAAACAAEBAAICAAABAADlJQCpGQAAAAAAAAEAAAJUAABCAAAAAAEBAAICAAABAAACAAEBAAICAAAAAAABAAAPAAFDAAIAAAACAAABAAEAAAIAAAACAAABAAEAAAIAAAAAAAACAAABAAEWAAIHAAAlAAAGAMEQI9kGAQYAAgYCAAYBAAYCAAYBAAYAAAYCAAQBAAgCAAQBABoAAXACAgABAAACAAIBAAEAAAACAAABAAACAAABAAAAAAICAQEBAgACAAABAAEAAAUCAAUBgAoU7gICBwABBQEABQIABwACAwEBBwIABQAABQECBwIBAwAADgEACAICDQABDQAACwECCwIBDQAACwEADQICCwABCwEADQIADQACXgEBQgIACwAACwECDQIBCwAACwAADQECDQIBCwAACwGTG1fHCwAJAQEJAAIHAgEHAQImAAADAgEFAQIDAAEDAgIFAQADAgEDAQIFAAAFAgEDAQIDAAEDAgJSAQBOAAEGAgIEAQEGAAKiAQIAZgEBCwACDwIADwEBCwICDwHbC0vnAwERAAJNAAAHAQAJAgEFAAIHAAAHAAEJAAIFAAAHAAAHAAEJAQIFAgAHAABXAAELAAIBAAAAAAAAAOiDAeAFwn8CAAEAAAIAAAAAAAAA5AUAAdIDAAIRAAARAAARAAARAQAPAgERAAIRAOHQjRGugqcBv4rVIb7JixGH/aYB0sbWIQGCAgACyggC3THyBbADAOEBAALhAQAB4QEAAOMBAALfAQABrQEAAjcAAYcCAAD6AQACkwIAAZMCAQCTAgIClQIAAdcBAALNAQABxwIAAMUCAALHAgABxQIAAMcCAAL0BAABwAoAAvwBAAFjAABlAAJhAAFlAAJlAAFhAACUBgACQgCPC1ixBQLhAQEBxAQAAv4BAgGXAQECXgIBqgcBAuECAgHhAgEC4QIAAeMCAgLfAgEB4wICAvAGAQHgAQIC6AMBAfQDAAKVAgIBlQIBApUCAgERAQLEDgIBxwMBAscDAAHHAwICxQMBAccDAgLHAwEB/AYCAoYIAQGvAwICqwMBAa8DAAKtAwIBqwMBAp8DAgEFAQKVAwIBkwMBApUDAAGTAwICzgQBAYAPAgLkAwEBmAMCAq0CAQGxAgACrQICAa8CAQKvAgIBrQIBApwCAgHrAgEC+QIAATgCAsQLAQGtAgICsQIBAbEBAgKnAQEBxwIAAscCAgHJAgECxwICAckCAQLJAgIBzwEBAhkAAeYSAgCxAQECsQECAa8BAQKxAQIBUQECIQAByQECAssBAQHJAQICyQEBAckBAgLLAQEBhA0AAg0CAX0BAn0CAX0BAn8CAX0BAisCAUoBAmMAAWUCAmUBAWMCAsQMAQHIAgICgAgBAaoBAAJ/AgF7AQJ/AgF9AQJ9AgFBAQIfAAGXAgIClwIBAZYFAgL0AQEBSQICSwEBlgEAAi8CAZcBAQKZAQIBlQEBApcBAgGXAQECdwABnQECAvAGAQGoBAIC4QEBAeUBAgLhAQEB4wEAApYGAgEyAQKrBAIBqwQBAq0EAgGrBAECqwQAAaQDAgK6FAEB4QICAuECAQHhAgIC4QIBAeECAALjAgIB+AcBAvIDAs4ErwXwBQCDBAAAgwQAAKIGAAGaCAICgQIBAO4IAACbAwAAzQMAAM0DAgDPAwEAzwMAAM0DAACzAQAAXgAAgQQCAJgFAQEKAAKzAgAAswIAALUCAADKBAIAagEAtQIAALMCAACzAgAAtQICALMCAQB5AACaGAABzQEAAs0BAADNAQIAzQEBAM0BAADNAQAAmgMAALQFAgDlAQEA5wEAAOcBAACcAQAAmgQAAbMBAgKmCAEA1gEAALUBAACxAQAAtQEAALEBAgC1AQEAPAAAqAwAAOcBAADEAgIACwEB5QIAAukCAADpAgAAaQAAnwECAM8DAQDNAwAAzwMAAM8DAADNAwAAzwMCALIYAQBgAAG1AgACswIAALUCAgCxAgEAtwIAAMcBAAB6AADPAgAAzQICAM0CAQD6AQAAzg8AAJsCAAGDAgAClQMCAM8DAQDPAwAAzQMAAM0DAADPAwIAzwMBAOICAADhAwAAkAQAAIYGAAC1AgIBswIBArUCAACAAgAAhAkAAIEDAAD/AgIAgwMBAIEDAAD/AgAAgwMAALoXAgDQBwEAmQMAAZsDAAKdAwAAlwMAAJ0DAgCbAwEAiQEAAP0CAACBAwAAgwMAAL8BAtke7BylOwI5AQEMAgInAABhAAFhAAJfAAFhAAJhAQHcAQICSgAAhwEAAYcBAAKJAQABhQEAAokBAAHKAwECnAECAeAKAAKIBAAArwEAAa8BAAKvAQABtgIAAhYBAesBAgLnAQAA6QEAAesBAALnAQABWQACmwIAAfECAQLzAgIA8QIAAfECAAKKAgABggoAAp8BAAGbAQACnQEBAZkBAgKbAQAAnQEAAb4BAAI9AAGtAQACrQEBAbEBAgKtAQAArwEAAboEAAIAAAHTAQAC1wEAAcgNAQIGAgC/AQABFgACiQIAAckCAALLAgABywIAAssCAQHJAgICsgEAAPcBAAHfAgAC3QIAAd0CAALfAgAB3wIBAugGAgCeCAAB/AcAAgAAgwuQAskoAAAAAAAAAIAMAAAFAAAbAQAbAgAbAAAbAAB2AACiAwAAYQAAYQAAYQAAXwAAYwAAAAAAJwAApwEAAKcBAAClAQAAqQEBACQCANQLAABLAACzAQAAtQEAALUBAACzAQAAtQEAALgBAAHLAQAC3wEAAN0BAADfAQAA3wEAALkBAABLAQDdAQIA3wEAAN8BAADdAQAA3wEAAG8AAF0AAPsBAAD7AQAA+wEAAPkBAACwCQAAkgsAAMoBAACXAQEAmQECAJkBAACZAQAAlwEAAPAJAABbAADdAQAA3QEAAOEBAADdAQAAPQAAigUAANEBAADRAQAAzwEAANEBAQDRAQIAyAEAAOIDAABfAABhAABhAACOAQAAqgoAAJQFAACqAgAApQEAAKcBAACnAQAApQEAAKkBAQCKDgIArgEAAFEAAFMAAFMAAFMAAEgAAKwIAAANAAANAAANAAALAAAPAACVCAAAwQ4AAEMBAEcCAEMAAPICAACUAQAA/woAAJcHAAA1AAA3AAA5AAA1AAA3AADhDwAA6wIAAAIAAAABAAACAAAAALEBAACjDgAASAAARAAARgAARgAARgAAlAUAANAJAAAAAAAAAADQAQAAigkA5AcghhMAkgUAAtwDAgExAQAvAAAxAgIxAQExAAAlAgBFAQJRAAFTAgBPAQBTAAJTAgHrAgEAswIAANUBAgLVAQEB1QEAAM8BAgK8CAEB0gUAACICAKMBAQKlAQABowECAKUBAQCjAQACoAYCASoBAC8AADECAi8BATMAAC8CAIIBAQIvAAExAgAvAQAzAAIvAgEwAQCaCgACLwIBMQEAMQAALwICMQEBXgIA1gQBAB8AAiECAR8BACEAAB8CAngBAdQCAABTAgBRAQJRAAFRAgBRAQCfAwAClwQCAbgIAQAgAAAiAgIiAQEgAAD2AwIChgQBAS8AADECAC8BAjMAAS8CALADAQC6AgCgDXnyFwFhAABfAABfAQJfAgHdBgAAwwUBAJQCAgARAAIVAAERAQARAgCVAwAC/wcBAXQCAHIAAHYAAnIBAXQCAGYAACsBAnICAXYAAHIAAK4FAQDkBQICOAAB+AUBAEoCAAEAAgIAAQEBAAICAAEAAjsAAXcBAHUCAHEAAHUBAnECAXMAtivQCZhUALQOAADhAgAA4wIAAOECAALhAgIB4wIBAOMCAADnAgAApwMAALMDAAC1AwAA2hIAAOcBAAKPBQABjQUCAMMEAQDUCQAAxQUAAMUFAADFBQAAxQUAAMMFAAIMAAG5BAIA+BABAGYAsDyQBOovAasEAgKrBAEAqwQCAK0EAQCpBAIBsgUBApsDAgCgIgEAsQEAAcEDAgLBAwEAwQMCjgqLA8wJAL0DAAGAAgECmwMCAIsEAACGCgAB3hMAAokDAACJAwEAiQMCAK0CAAGuDAAC7wIAAO8CAADvAgEA7QIC5CSqCuQTAMwLAALTAQABggQAANoDAAD5AgAC+QIAAfcCAAD5AgAC9wIAAfkCAAAiAAL2BgCXBpwC0wcA7gECAV8BAl0AAF0CAF8BAF0CAPIMAQCKAgIAdwEAcwA="]);var xd={routes:{drive:{way:31152194,metres:1336.79,bankM:249.59},bike:{way:66824666,metres:462.03,bankM:35.09},walk:{way:124737157,metres:453.37,bankM:141.37},market:{way:130015462,metres:266.89,bankM:130.3},park:{way:131251519,metres:556.15,bankM:28.55},alley:{way:277074038,metres:357.32,bankM:11.06},shore:{way:1264067302,metres:723.62,bankM:31.51},train:{ways:["OSM main track, connected dry section"],metres:1664.53}}};function yd(i,e,t=!1,n=!1){let s=[];for(let r of["o","s"]){let a=e[r+"p"],o=e[r+"a"],l=e[r+"i"];if(!a||!o||!l)continue;let c=h=>[i.cx+(a[h]+a[h+4])/32,(a[h+1]+a[h+5])/32,i.cz+(a[h+2]+a[h+6])/32,a[h+3]/4],u=-1,f;for(let h=0;h+5<l.length;h+=3){let d=l[h+2],m=d*4,g=o[m],A=o[m+3];if((n?g!==17&&g!==28&&g!==29:t?g!==35||A!==0:g<30||g>32||A>=250)||l[h]!==d+1||l[h+1]!==d+3||l[h+3]!==d||l[h+5]!==d+2||o[m+1]!==0||o[m+5]!==255)continue;u!==d&&(f={kind:g,info:A,bridge:r==="s",width:o[m+2]/4,points:[c(m)]},s.push(f));let p=c(m+8),v=f.points.at(-1);if(p[3]<=v[3]){let _=Math.hypot(p[0]-v[0],p[2]-v[2]);_>0&&(p[3]=v[3]+_,f.points.push(p))}else f.points.push(p);u=d+2,h+=3}}return s.filter(r=>r.points.length>1)}var vh=[.1,.06,.05,.05,.08,.2,.46,.78,.84,.66,.58,.6,.64,.64,.7,.8,.9,.92,.76,.58,.46,.38,.28,.18];function _d(i,e){let t=Math.floor(i);return(vh[t]+(vh[(t+1)%24]-vh[t])*(i-t))*([0,6].includes(e)?.78:1)}function Ed(i){let e=0;return i.map(([t,n,s],r)=>(r&&(e+=Math.hypot(t-i[r-1][0],s-i[r-1][2])),[t,n,s,e]))}function zn(i,e){let t=0,n=i.length-1;if(e<i[t][3]||e>i[n][3])return;for(;n>t+1;){let d=t+n>>1;i[d][3]<=e?t=d:n=d}let[s,r,a,o]=i[t],[l,c,u,f]=i[n],h=(e-o)/(f-o);return[s+(l-s)*h,r+(c-r)*h,a+(u-a)*h,f-o]}function ra(i){return i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),((i^i>>>16)>>>0)/4294967296}function bd({kind:i,info:e,width:t,points:n,bridge:s},r,a,o){let l=Math.max(1,e&15),c=(t-(i===31?1.6:i===32?2.4:2))/l,u=i===32?40:i===31?30:47,f=a*(i===30?.6:1);if(!(c<1.8))for(let h=0;h<l;h++){let d=e&16||h>=Math.floor(l/2)?1:-1,m=(h+.5-l/2)*c,g=e*131+h*37+i,A=(i===32?19:i===31?10:7)*(.9+.2*ra(g)),p=r*A*d+u*ra(g+9),v=n.at(-1)[3];for(let _=Math.floor((n[0][3]-p)/u);_*u+p<v;_++){if(ra(_+g*101)>=f)continue;let E=(_+.25+.5*ra(_-g))*u+p;if(E<n[0][3]||E>=v)continue;let[M,x,b]=zn(n,E),V=zn(n,Math.max(n[0][3],E-1.6)),R=zn(n,Math.min(v,E+1.6)),I=R[0]-V[0],U=R[2]-V[2],Q=Math.hypot(I,U);Q<.1||o(M-m*U/Q,x,b+m*I/Q,d*I,d*(R[1]-V[1]),d*U,ra(_+g*59),s)}}}var Gt=Object.fromEntries(Object.entries(vd).map(([i,e])=>{let t=Ed(e);return[i,{id:i,points:t,length:t.at(-1)[3],...xd.routes[i]}]})),vl=(i,e)=>(i%e+e)%e;function oa(i,e,t=0,n=1.6){e=Math.max(0,Math.min(i.length,e));let s=zn(i.points,e),r=zn(i.points,Math.max(0,e-n)),a=zn(i.points,Math.min(i.length,e+n)),o=a[0]-r[0],l=a[2]-r[2],c=Math.hypot(o,l),u=o/c,f=l/c;return{s:e,x:s[0]-t*f,y:s[1],z:s[2]+t*u,dx:u,dz:f,dy:(a[1]-r[1])/c}}var rr=8.6,xl=Math.min(153,Gt.drive.length*.16),la=(Gt.drive.length-xl-6)/rr,xh=i=>oa(Gt.drive,xl+Math.min(i,la)*rr,1.66,1.47),jn={train:["trains",173,340,26,38],walk:["walkers",47,131,29,4],bike:["bikes",62,82,28,5.6],drive:["cars",71,76,25,9],park:["walkers",50,290,29,6],shore:["walkers",52,123,30,6]},ca=["trains","walkers","bikes","cars"];function yh(i){let e=new Date(i+108e5),t=e.getUTCMonth();return{day:e.getUTCDay(),winter:t===11||t<2}}var li={train:[10.5,.47]};function yl(i,e){if(i!=="train")return aa(i,e);let t=Gt.train,n=66,s=t.length-2*n,r=vl(e,s*2),a=Math.min(r,s*2-r),o=oa(t,n+a,0,6);return o.y+=.16,o}function Md(i,e,t=0,n=!1,s=0){if(i!=="train")return z2(i,e,t,n,s);let r=Gt.train.length-132,a=vl(e,r);return li.train[0]*Math.max(.085,Math.min(1,Math.sqrt(Math.min(a,r-a)/75)))}function aa(i,e){let t=Gt[i],n=t.hull[0]*.23,s=d=>zn(t.points,vl(d,t.length)),[r,a,o]=s(e),l=s(e-n),c=s(e+n),u=c[0]-l[0],f=c[2]-l[2],h=Math.hypot(u,f);return{x:r,y:a,z:o,s:vl(e,t.length),dx:u/h,dz:f/h}}function z2(i,e,t,n,s){let r=Gt[i].hull[0]*.39,a=aa(i,e-r),o=aa(i,e+r),l=Math.min(1,Math.hypot(a.dx-o.dx,a.dz-o.dz));return li[i][0]*(1-.62*l)*(1-t*.16-(n?.12:0)-s*.1)}function wd(i,e){let[t,n]=Gt[e].hull,s=new Et,r=[],a=[],o=[];for(let u=0;u<=22;u++)for(let f=0;f<4;f++){let h=u*4+f;u&&!(f%2)&&r.push(h-4,h-3,h,h,h-3,h+1),a.push(0,0,0),o.push(.63,.9,.98,(1-u/22)**1.4*(f===0||f===3?.08:.69))}let l=new ut(a,3);s.setIndex(r),s.setAttribute("position",l),s.setAttribute("color",new ut(o,4));let c=new at(s,new ki({transparent:!0,side:zt,vertexColors:!0,depthWrite:!1}));return c.frustumCulled=!1,c.renderOrder=35,i.add(c),(u,f,h)=>{if(c.visible=h,!!h){c.material.opacity=.78-.54*f;for(let d=0;d<=22;d++){let m=aa(e,u-t*(.36+d*.059));for(let g=0;g<4;g++){let A=n*(g<2?-1:1)*(.35+d*.032+(g===0||g===3?.28:0)+.054*Math.sin(u*.53+d*1.85+g));l.setXYZ(4*d+g,m.x-m.dz*A,m.y+.085,m.z+m.dx*A)}}l.needsUpdate=!0}}}var _h="#1c3446",Eh="#236c50",Sd="#eff4ef",k2="#1a3b4e";function Vd(){let i=new Kn;i.box(0,.38,0,3.02,2.9,17.31,Sd,{tx:.04,tz:.14}),i.box(0,3.25,0,3.06,.53,17.4,"#a8b8b8",{tx:.42,tz:.32}),i.box(0,3.78,0,1.83,.21,7.9,_h);for(let e of[-1,1]){i.box(0,.23,e*5.31,2.84,.67,2.18,_h),i.box(0,1.71,e*8.59,2.71,1.35,.2,_h),i.box(0,.75,e*8.63,2.95,.91,.2,Eh),i.box(e*1.51,.91,0,.05,.47,17.28,Eh);for(let t=-5;t<=5;t++){let n=Math.abs(t)===4;n&&i.box(1.51*e,.77,t*1.5,.09,2.51,1.48,Eh),i.box(1.53*e,1.89,t*1.5,.095,1.09,n?.72:1.32,k2,{glow:1})}for(let t of[-1,1])i.box(e*.96,1.04,t*8.77,.5,.25,.16,Sd,{glow:t===-1?2:3})}for(let e=0;e<i.p.length;e++)i.p[e]*=[1,1,1][e%3];return i.build()}var Q2=["walk","bike","alley","park","market","shore"].map(i=>Gt[i]),H2=2*Math.PI;function G2(i,e,t){let n=i.points,s=1/0,r=0,a=0,o=0;for(let l=1;l<n.length;l++){let[c,,u,f]=n[l-1],[h,,d,m]=n[l],g=h-c,A=d-u,p=Math.max(0,Math.min(1,((e-c)*g+(t-u)*A)/(m-f)**2)),v=Math.hypot(e-c-g*p,t-u-A*p);v<s&&(s=v,r=f+p*(m-f),a=c+g*p,o=u+A*p)}return{at:r,dist:s,nx:a,nz:o}}function Cd(i,e,t){let n=zn(i.points,e),s=zn(i.points,Math.max(0,e-1.6)),r=zn(i.points,Math.min(i.length,e+1.6)),a=Math.hypot(r[0]-s[0],r[2]-s[2])||1,o=(r[0]-s[0])/a,l=(r[2]-s[2])/a;return{x:n[0]-l*t,y:n[1],z:n[2]+o*t,dx:o,dz:l,s:e}}function W2(i,e){let t=Math.PI*e,n=i.length-2*e,s=n+t,r=s*2;function a(o){o=(o%r+r)%r;let l=o<s?1:-1,c=o%s;if(c<=n){let m=Cd(i,l>0?e+c:i.length-e-c,l*e);return m.dx*=l,m.dz*=l,m}let u=Cd(i,l>0?i.length-e:e,0),f=(c-n)/e,h=Math.cos(f)*l,d=Math.sin(f)*l;return{s:u.s,y:u.y,x:u.x+e*(d*u.dx-h*u.dz),z:u.z+e*(d*u.dz+h*u.dx),dx:h*u.dx+d*u.dz,dz:h*u.dz-d*u.dx}}return{at:a,length:r,offset:(o,l)=>G2(i,o,l).at-e}}var bh=[.1,.05,.03,.02,.025,.06,.16,.29,.45,.53,.65,.72,.83,.85,.8,.82,.9,1,1,.91,.76,.55,.35,.19];function Rd(i,e,t,n){let s=(i%24+24)%24,r=Math.floor(s),a=bh[r]+(bh[(r+1)%24]-bh[r])*(s-r);return Math.min(1,a*((e===0||e===6)&&s>9&&s<20?1.19:1)*(n?t?.12:.69:1)*(t&&s<7?.38:1))}function Td(){let i=[];for(let[e,t]of Q2.entries()){let n=t.id==="bike",s=W2(t,n?.49:.33),r=n?3.55:1.23+.18*Math.sin(e*3.4),a=Math.floor(s.length/(n?44:t.id==="walk"?7.5:12)),o=Array.from({length:a},(l,c)=>{let u=(c*43+e*71+17)%113/113;return{offset:(c+.24*Math.sin(c*84.84+e))*s.length/a,seed:u,threshold:(c*.61803399+e*.17+.21)%1,phase:u*H2}});i.push({id:t.id,bike:n,route:s,speed:r,slots:o,base:!1})}return i}function Id(i,e){let t=e.bp,n=e.bi,s=new Map;if(!t||!n)return()=>{};let r=a=>Math.max(0,Math.min(31,Math.floor((a+8e3)/500)));for(let a=0;a<n.length;a+=3){let o=n[a]*4,l=n[a+1]*4,c=n[a+2]*4,u=r(Math.min(t[o],t[l],t[c])),f=r(Math.max(t[o],t[l],t[c])),h=r(Math.min(t[o+2],t[l+2],t[c+2])),d=r(Math.max(t[o+2],t[l+2],t[c+2]));for(let m=u;m<=f;m++)for(let g=h;g<=d;g++){let A=m+g*32;s.has(A)||s.set(A,[]),s.get(A).push(a)}}return(a,o)=>{let l=(a-i.cx)*16,c=(o-i.cz)*16;for(let u of s.get(r(l)+32*r(c))||[]){let f=4*n[u],h=4*n[u+1],d=4*n[u+2],m=l-t[f],g=c-t[f+2],A=t[h]-t[f],p=t[h+2]-t[f+2],v=t[d]-t[f],_=t[d+2]-t[f+2],y=A*_-p*v;if(!y)continue;let E=(m*_-g*v)/y,M=(g*A-m*p)/y;if(E>=-1e-6&&M>=-1e-6&&E+M<=1.000001)return(t[f+1]+E*(t[h+1]-t[f+1])+M*(t[d+1]-t[f+1]))/16}}}function Bd(i,e,t){let{op:n,oa:s,oi:r}=e;if(!n||!r)return;let a=[],o=[],l=[],c=n.length/4;function u(f){let h=t(i.cx+n[f]/16,i.cz+n[f+2]/16);h!==void 0&&(n[f+1]=Math.round(h*16)+1)}for(let f=0;f<r.length;f+=3){let h=r[f+2],d=4*h;if(s[d]!==17&&s[d]!==28||r[f]!==h+1||r[f+1]!==h+3||r[f+3]!==h||r[f+4]!==h+3||r[f+5]!==h+2||s[d+1]!==0||s[d+5]!==255){l.push(r[f],r[f+1],r[f+2]);continue}let m=Math.ceil(Math.hypot(n[d+8]-n[d],n[d+10]-n[d+2])/48);for(let A=d;A<d+16;A+=4)u(A);let g=h;for(let A=1;A<m;A++){let p=c+a.length/4;for(let v of[d,d+4]){let _=x=>Math.round(n[v+x]+(n[v+8+x]-n[v+x])*A/m),y=_(0),E=_(2),M=t(i.cx+y/16,i.cz+E/16);a.push(y,M===void 0?_(1):Math.round(M*16)+1,E,_(3)),o.push(s[v],s[v+1],s[v+2],s[v+3])}l.push(g+1,p+1,g,g,p+1,p),g=p}l.push(g+1,h+3,g,g,h+3,h+2),f+=3}a.length&&(e.op=new Int16Array(n.length+a.length),e.op.set(n),e.op.set(a,n.length),e.oa=new Uint8Array(s.length+o.length),e.oa.set(s),e.oa.set(o,s.length),e.oi=c+a.length/4>65535?new Uint32Array(l):new Uint16Array(l))}var wh=i=>i.split(" ").map(e=>new ze("#"+e)),Fd=wh("e75932 198e96 e5ac25 b04564 347eb6 f8ecda 7e9e45 a26040 455a7a"),X2=wh("263148 394a5f 46403d 536582"),Y2=wh("eac19a c98760 d9a07b f3c99e"),Ud=new ze("#ffffff"),q2=new ze("#323239"),Mh=Math.PI*2;function Z2(i){let e=new Kn,t=["#362920","#5b3826","#332c29","#99552b"][i];return e.box(0,-.07,0,.33,.32,.256,"#fff",{tint:1,tx:.035}).box(0,.239,0,.34,.28,.223,"#fff",{tint:1,tx:-.06}).box(0,.508,-.012,.29,.068,.206,"#fff",{tint:.83,tx:.077}).box(0,.54,-.015,.113,.108,.107,"#db9577"),e.lathe(0,-.035,[[.61,.064],[.68,.112],[.788,.116],[.84,.077]],["#eac19a","#c98760","#d9a07b","#f3c99e"][i],8),e.lathe(0,-.019,[[.75,.12],[.838,.119],[.868,.068],[.88,0]],t,8),i===1&&e.box(0,.59,.08,.19,.205,.08,t),i===2&&e.box(0,.815,-.05,.249,.075,.3,"#f9bf40",{tx:.048,tz:.088}),(i===0||i===2)&&e.box(0,.065,.167,.274,.36,.15,"#354554",{tx:.049}).box(0,.13,.245,.199,.085,.025,"#988058"),e.build()}function J2(){let i=new Kn;return i.turn(Math.PI/2,()=>{for(let e=0;e<16;e++){let t=e*Mh/16,n=(e+1)*Mh/16;i.beam(.325*Math.cos(t),.325*Math.sin(t),.325*Math.cos(n),.325*Math.sin(n),0,.044,.042,"#202834"),e%2===0&&i.beam(0,0,.31*Math.cos(t),.31*Math.sin(t),0,.014,.017,"#abb8bf")}i.box(.28,-.022,0,.042,.044,.049,"#ffc251")}),i.build()}function K2(){let i=new Kn;return i.turn(Math.PI/2,()=>{for(let[e,t,n,s]of[[-.54,.345,-.15,.84],[-.54,.345,0,.35],[0,.35,-.15,.84],[-.15,.84,.38,.8],[0,.35,.38,.8],[.54,.345,.33,.95]])i.beam(e,t,n,s,0,.056,.055,"#cc5533")}),i.box(0,.84,.15,.154,.064,.26,"#262631").box(0,.92,-.337,.58,.045,.045,"#263039").box(0,.74,-.45,.07,.07,.09,"#f7f6ce",{glow:2}).box(0,.68,.39,.066,.059,.069,"#f63722",{glow:3}),i.build()}function Dd(i,e,t,n,s,r){let a=t-i,o=n-e,l=Math.max(.001,Math.hypot(a,o)),c=r*Math.sqrt(Math.max(0,s*s-l*l*.25))/l;return[(i+t)*.5-o*c,(e+n)*.5+a*c]}function Pd(i){let e=new dn,t=[];i.scene.add(e);let n=(v,_)=>{let y=new Ji(v,!1,e,()=>{},_);return t.push(y),y},s=[0,1,2,3].map(v=>n(Z2(v),55)),r=n(K2(),64),a=n(J2(),128),o=n(new Zi().box(0,-.5,0,1,1,1,"#fff",{tint:1}).build(),2200),l=new ls(new Fr(1,10).rotateX(-Math.PI/2),new ki({color:"#101829",transparent:!0,opacity:.47,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),180);l.frustumCulled=!1,l.count=0,e.add(l);let c=0,u=new qe,f=new qe,h=new qe,d=new qe;function m(v,_,y,E,M,x=0,b=1,V=1,R=1){let I=Math.cos(x),U=Math.sin(x);f.set(b,0,0,y,0,V*I,-R*U,E,0,V*U,R*I,M,0,0,0,1),v.add(h.multiplyMatrices(u,f),_,.5,0)}function g(v,_,y,E,M,x,b){m(o,b,v,(_+E)*.5,(y+M)*.5,Math.atan2(M-y,E-_),x,Math.hypot(E-_,M-y)+.025,x)}function A(v,_,y,E,M,x,b){let V=Math.floor(x*4),R=Fd[Math.floor(x*Fd.length)],I=X2[V],U=E?1:.92+.14*x;u.makeRotationY(Math.atan2(-v.dx,-v.dz)),E&&u.multiply(d.makeRotationX(y)),u.scale({x:U,y:U,z:U}).setPosition(v.x,_+.035,v.z);let Q=M*Mh/(E?4.7:1.42*U)+b,T=E?.918:.889+.021*Math.cos(2*Q),z=E?.124:0;if(m(s[V],R,0,T,z,E?-.52:-.055),E){m(r,Ud,0,0,0);for(let O of[-.54,.54])m(a,Ud,0,.347,O,-M/.347)}for(let O of[-1,1]){let P=Q+(O<0?Math.PI:0),j=Math.sin(P),G=Math.max(0,Math.cos(P)),K=E?.383+.176*Math.cos(P):.096+.148*G,ee=E?.035-.176*j:-.336*j+.07*G,[de,Se]=Dd(T,z,K,ee,.447,1),L=O*(E?.134:.093);g(L,T,z,de,Se,.135,I),g(L,de,Se,K,ee,.105,I),m(o,q2,L,K-.043,ee-.045,0,.123,.091,.235);let B=T+(E?.395:.455),H=E?-.115:-.027,te=E?.948:B-.555+.07*j*j,Z=E?-.34:.225*j-.086,[le,Ge]=Dd(B,H,te,Z,.306,-1);g(.211*O,B,H,le,Ge,.111,R),g(.211*O,le,Ge,te,Z,.09,R),m(o,Y2[V],.211*O,te,Z,0,.086,.093,.092)}c<180&&(f.makeRotationX(E?0:y).scale({x:E?.4:.36,y:1,z:E?1:.48}),l.setMatrixAt(c++,h.multiplyMatrices(u,f)))}function p(){for(let v of t)v.flush();l.count=c,l.visible=c>0,l.visible&&(l.instanceMatrix.needsUpdate=!0),c=0}return{draw:A,flush:p}}function Sh(i){let e=new Zi,t=i?5.7:4.4;e.box(0,.1,0,1.66,.35,t-.5,"#27282a").box(0,.31,0,1.86,.59,t,"#fff",{tint:1,tx:.05,tz:.12}).box(0,.9,.09,1.77,i?1.09:.6,i?5.22:2.99,"#293b4d",{tx:.16,tz:i?.26:.85,dz:.12}).box(0,i?1.99:1.5,.21,1.61,.12,i?4.96:2.14,"#fff",{tint:1}),i&&e.box(0,.88,1.13,1.83,1.19,3.32,"#fff",{tint:1});for(let s of[-1,1]){for(let r of[-1,1])e.box(.86*s,0,r*(t/2-.87),.21,.56,.63,"#181e26");e.box(.63*s,.56,-t/2,.41,.19,.09,"#fff",{glow:2}).box(.69*s,.54,t/2,.37,.24,.1,"#d33928",{glow:3})}return e.build()}var _s=(i,e)=>Math.floor(i/1e3)+"_"+Math.floor(-e/1e3),Vh="edece6 b9c4cb 2c3742 c84c39 fffdf9 728593 437188 454543 e6bd56 a8adb0".split(" ").map(i=>new ze("#"+i)),j2=new ze("#ffab25"),$2=new ze("#d83729");function Ld(i,e,t,n,s){let{rig:r,city:a}=i,o=new dn,l=[],c=new Map,u=new Map,f=new Set,h=Object.fromEntries(ca.map(ae=>[ae,!0])),d=new Ft,m=new k,g=new qe,A=new qe,p=(ae,he)=>{let Ae=new Ji(ae,!1,o,F=>i.casters.push(F),he);return l.push(Ae),Ae},v=p(Sh(!1),390),_=p(Sh(!0),94),y={},E=Object.fromEntries(Object.keys(y).map(ae=>[ae,wd(o,ae)])),M=p(Vd(),4),x=new ze("#ffffff"),b=Pd(i),V=Td(),R=new Set;i.scene.add(o);for(let ae of V){ae.key=ae.bike?"bikes":"walkers",ae.distance=0;for(let he=0;he<ae.route.length;he++){let Ae=ae.route.at(he);R.add(_s(Ae.x,Ae.z))}}for(let[ae,,he]of Gt.drive.points)R.add(_s(ae,he));a.onGroundTile=(ae,he)=>{let Ae=yd(ae,he);for(let ke of Ae){let Ye=ke.points,[et,ce,tt]=Ye[Ye.length>>1],oe=0;for(let[Re,C,w]of Ye)oe=Math.max(oe,(Re-et)**2+(C-ce)**2+(w-tt)**2);ke.bounds=[et,ce,tt,Math.sqrt(oe)+ke.width+5]}c.set(ae,Ae);let F=ae.tx+"_"+ae.ty;if(R.has(F)){let ke=Id(ae,he);Bd(ae,he,ke),u.set(F,ke)}};let I=(ae,he)=>u.get(_s(ae,he))?.(ae,he),U=(ae,he,Ae,F)=>(d.center.set(ae,he,Ae),d.radius=F,i.frustum.intersectsSphere(d)),Q={value:0},T={value:0};for(let ae of["overlay","structure","farov"]){let he=a.mats[ae];he.uniforms.uMotionTime=Q,he.uniforms.uCarRadius=T,he.uniforms.uCarCenter={value:r.focus},he.fragmentShader=`uniform float uMotionTime,uCarRadius;uniform vec3 uCarCenter;
`+he.fragmentShader.replaceAll("uTime*spd","uMotionTime*spd").replace("if(uTrafficOn>.5&&m>=30","if(uTrafficOn>.5&&distance(vW.xz,uCarCenter.xz)>=uCarRadius&&m>=30")}let z={drive:0};for(let ae in li)z[ae]=li[ae][1]*Gt[ae].length;let O=ae=>Md(ae,z[ae],i.night,yh(e.snapshot.ms).winter,e.snapshot.wet),P="",j=!1,G=n.has("paused")?n.get("paused")==="1":t.matches,K=[1,2,4].includes(+n.get("pace"))?+n.get("pace"):1,ee={},de=!1,Se=null,L,B="",H=!0,te=()=>m,Z=()=>{H=!0,i.lightRevision++,s()};function le(){P&&(j&&r.snap({...r.pose}),r.follow=null,r.goal.x=r.pose.x,r.goal.z=r.pose.z,P="",j=!1,Se=null,r.minDist=20,Z())}r.onFollowLost=le;function Ge(){let ae=oa(Gt.drive,xl+z.drive*rr,0,26);return Math.atan2(ae.dx,-ae.dz)*180/Math.PI-3}let ye=r.focusHeight;r.focusHeight=ae=>P&&Math.hypot(ae.x-m.x,ae.z-m.z)<30?m.y:ye?.(ae);function je(ae,he){let Ae=ae.distance+he.offset,F=ae.route.at(Ae);return F.y=ae.base?F.y:I(F.x,F.z)??a.height(F.x,F.z),F}function Qe(){let ae=P,he,Ae;if(ae in li)he=yl(ae,z[ae]),Ae=ae==="train"?1.87:ae==="cat"?2.4:1.55,Se={speed:O(ae)};else if(ae==="drive")he=xh(z.drive),he.y=I(he.x,he.z)??he.y,Ae=1,Se={speed:rr,gap:(la-z.drive)*rr};else{let F=V.find(ke=>ke.id===P);he=je(F,F.slots[0]),Ae=1,Se={speed:F.v??F.speed}}m.set(he.x,he.y+Ae,he.z)}function Le(ae){if(!Object.hasOwn(jn,ae))return;de=ae==="drive",r.follow=null,P=ae,j=!0,h[jn[ae][0]]=!0;let he=P;if(he in li)z[he]=li[he][1]*Gt[he].length;else if(ae==="drive")z.drive=0;else{let Ae=V.find(F=>F.id===ae);Ae.distance={walk:83,bike:52,park:41,shore:146}[ae]-Ae.slots[0].offset}return Qe(),r.minDist=20,Z(),$e()}function $e(){let[,ae,he,Ae,F]=jn[P],ke=innerWidth/innerHeight,Ye=Math.max(ae,F/(.35*Math.max(.3,ke)));return{x:m.x,z:m.z,dist:Ye,az:de?Ge():he,tilt:Ae}}function yt(ae,he,Ae,F,ke=.066,Ye=1){g.makeRotationY(Math.atan2(-F.dx*Ye,-F.dz*Ye)).multiply(A.makeRotationX(Math.atan2((F.dy||0)*Ye,Math.hypot(F.dx,F.dz)))).setPosition(F.x,F.y+ke,F.z),ae.add(g,he,Ae,0)}function Pt(ae,he,Ae,F,ke,Ye,et,ce){(ae-r.focus.x)**2+(Ae-r.focus.z)**2>=T.value**2||P==="drive"&&Math.hypot(Ae-m.z,ae-m.x)<12||v.n+_.n>=(i.tier==="mini"?260:460)||!U(ae,he,Ae,4)||(ce||(he=I(ae,Ae)??he),yt(et>.91?_:v,Vh[Math.floor(et*Vh.length)],et,{x:ae,y:he,z:Ae,dx:F,dy:ke,dz:Ye}))}function mt(ae,he){let Ae=0,F=0;for(let ke of[...V].sort((Ye,et)=>+(et.id===P)-+(Ye.id===P))){let Ye=ke.id===P;if(!h[ke.key]||i.mpp>.54&&!Ye)continue;let et=Rd(J.uHour.value,ae,ke.bike,he)*Math.max(0,1-e.snapshot.wet*.45-e.snapshot.snow*(ke.bike?1:.35));for(let ce of ke.slots){let tt=Ye&&ce===ke.slots[0];if(!tt&&(ce.threshold>et||Ae>=(i.tier==="mini"?58:110)))continue;let oe=je(ke,ce);if(!f.has(_s(oe.x,oe.z))||!U(oe.x,oe.y+1,oe.z,2))continue;let Re=ke.bike?.54:.27,C=ke.base?0:(I(oe.x+Re*oe.dx,oe.z+Re*oe.dz)??oe.y)-(I(oe.x-Re*oe.dx,oe.z-Re*oe.dz)??oe.y);b.draw(oe,oe.y+(ke.base?.025:.063),Math.atan2(C,2*Re),ke.bike,ke.distance+ce.offset,tt?.055:ce.seed,ce.phase),Ae++,ke.bike&&F++}}b.flush(),ee.people=Ae-F,ee.bikes=F}function Rt(ae){for(let he in li)h[jn[he][0]]&&(z[he]+=ae*O(he));P==="drive"&&(z.drive=Math.min(la,z.drive+ae),z.drive===la&&le()),h.cars&&(Q.value+=ae);for(let he of V)if(h[he.key]){let Ae=(he.distance+he.slots[0].offset)%(he.route.length/2);he.v=he.bike?1.14+(he.speed-1.14)*Math.min(1,Math.max(0,Math.min(Ae,Gt.bike.length-Ae)-1)/5):he.speed,he.distance+=ae*he.v}}let dt=!1;return i.beforeCamera=(ae,he)=>{let Ae=i.tier==="mini",F=document.body.dataset.ready==="true"&&!G&&!document.hidden&&!j&&ca.some(et=>h[et]),ke=L==null?0:Math.min(.38,(he-L)/1e3);(L==null||!F)&&(L=he);let Ye=!P&&i.mpp>.94;i.animateMotion=F,dt=F&&he-L>=(Ye?Ae?260:130:Ae?65:29)&&i.skyReady(),dt&&(Rt(ke*K),L=he),P&&(Qe(),!j&&r.follow===te&&(r.focusY=m.y,de&&(r.pose.az=r.goal.az=Ge())))},i.onFrame.push((ae,he)=>{let{winter:Ae,day:F}=yh(e.snapshot.ms),ke=J.uHour.value,Ye=_d(ke,F)*(Ae?.87:1)*(1-.24*e.snapshot.snow-.1*e.snapshot.wet),et=i.tier==="mini";ea.set(m.x,m.y,m.z,P&&!j?P==="drive"?2.8:1.55:0);let ce=[r.pose.x,r.pose.z,r.pose.az,r.pose.tilt,r.pose.dist,r.focus.y,i.canvas.width,i.canvas.height,a.built,a.pending,i.tier,ke,Ae,F,e.snapshot.wet,e.snapshot.snow].join("/");if(!H&&!j&&B===ce&&(!dt||i.mpp>3.7&&!P))return;H=!1,B=ce,dt&&(i.lightRevision++,P&&(i.sDirty=!0)),f.clear();let tt=i.mpp<.72;T.value=tt?et?500:760:0,J.uTraffic.value=Ye,J.uTrafficOn.value=h.cars?1:0;for(let[oe,Re]of c){if(oe.state!==2){c.delete(oe),u.delete(oe.tx+"_"+oe.ty);continue}if(!(!oe.objs[0]?.visible&&!(P&&oe.tx+"_"+oe.ty===_s(m.x,m.z)))&&(f.add(oe.tx+"_"+oe.ty),tt&&h.cars&&Math.abs(oe.cx-r.focus.x)<T.value+525&&Math.abs(oe.cz-r.focus.z)<T.value+525))for(let C of Re)U(...C.bounds)&&bd(C,Q.value,Ye,Pt)}if(j&&!r.fly&&(f.has(_s(m.x,m.z))||P in li)&&!a.pending&&(j=!1,r.focusY=m.y,r.startFollow(te),L=he,Z()),P==="drive"&&f.has(_s(m.x,m.z))){let oe=xh(z.drive);oe.y=I(oe.x,oe.z)??oe.y,yt(v,j2,.2,oe,.078)}if(h.trains){let oe=yl("train",z.train);for(let Re=-1;Re<=1;Re++)yt(M,x,.6,oa(Gt.train,oe.s+Re*18,0,7),.16)}ee.train=M.n,ee.boats=0;for(let oe of Object.keys(y)){let Re=yl(oe,z[oe]),C=Gt[oe].hull[0],w=h.boats&&U(Re.x,Re.y+1,Re.z,C);E[oe](Re.s,i.night,w&&i.mpp<1.6),w&&(yt(y[oe],oe==="cat"?Vh[6]:$2,.48,Re,0),ee.boats++)}mt(F,Ae),Object.assign(ee,{cars:v.n+_.n,density:Ye,winter:Ae,clock:Q.value});for(let oe of l)oe.flush()}),t.addEventListener("change",()=>{G=t.matches,Z()}),{manual(){de=!1},state:h,view:Le,framing:$e,stop:le,stats:ee,aim:m,times:z,get trip(){return Se},get active(){return P},get waiting(){return j},get paused(){return G},get pace(){return K},toggle(ae){h[ae]=!h[ae],P&&jn[P][0]===ae?le():Z()},speed(ae){K=ae,Z()},pause(){G=!G,L=void 0,Z()}}}var Bt=i=>document.querySelector(i),_l=i=>[...document.querySelectorAll(i)],ar=(i,e)=>document.documentElement.lang==="ru"?i:e,ev={boats:["Суда","Boats"],trains:["Поезда","Trains"],cars:["Машины","Cars"],walkers:["Пешком","Walkers"],bikes:["Вело","Bikes"],drive:["По дороге","On the road"],walk:["Прогулка","Walk"],bike:["Велосипед","Cycling"],park:["Улицы","Streets"],shore:["По тропе","Along the trail"],launch:["Катер","Motorboat"],cat:["Катамаран","Catamaran"],train:["Поезд","Train"],motion:["Движение","Motion"],pause:["Пауза","Pause"],resume:["Продолжить","Resume"],layers:["Слои","Layers"],sim:["Симуляция","Simulation"],follow:["Следовать за объектом","Follow a subject"],stop:["Выйти из слежения","Stop following"],speed:["Скорость","Speed"],close:["Закрыть","Close"],reset:["Вернуться к объекту","Centre on subject"],more:["Сменить маршрут","Change route"]},Wt=i=>ar(...ev[i]),tv={boats:"M12 3v3M6 11V6h12v5M3 13l9-4 9 4-3 5M3 13l3 5M12 9v8M2 20q2 2 5 0t5 0 5 0 5 0",trains:"M5 15V6q0-3 3-3h8q3 0 3 3v9q0 3-3 3H8q-3 0-3-3Zm0-5h14m-7-7v7m-4 4h.3m7.4 0h.3m-8 4-3 3m11-3 3 3M8 20h8",cars:"M4 17v3m16-3v3M5 10l2-5h10l2 5M3 10h18v7H3zm3 3h2m8 0h2",walkers:"M15 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M5 13l2-4 5-1 3 4 4 1m-7-5-2 6 5 2 1 5m-6-7-1 4-4 3",bikes:"M8.8 16a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0Zm13.5 0a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0ZM5 16l5-8h6l-4 8H5m7 0L8 5H6m13 11L15 4h-3",pause:"M9 5v14m6-14v14",resume:"M7 4l12 8-12 8Z",close:"M6 6l12 12M6 18 18 6",arrow:"m9 6 6 6-6 6",down:"m6 9 6 6 6-6",reset:"M8 4H4v4m12-4h4v4M8 20H4v-4m12 4h4v-4M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"},ci=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(i==="pause"?3:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+tv[i]+'"/></svg>';function Es(i,e){i.setAttribute("aria-label",e),i.title=e}function Nd(i,e,t,n,s,r,a){let o=Bt("#move"),l=Bt("#moveopen"),c=Bt("#ridebar");o.innerHTML='<div class="row"><strong id="movetitle"></strong><button id="movex">'+ci("close")+'</button></div><div id="playback"><button id="freeze"></button>'+[1,2,4].map(p=>'<button data-pace="'+p+'">'+p+"×</button>").join("")+'</div><div id="layerlist"></div><h3 id="choices"></h3><div id="rides"></div><p id="movecopy"></p>',c.innerHTML='<button id="ridepause"></button><button id="ridemenu"><strong></strong><span></span></button><button id="refocus">'+ci("reset")+'</button><button id="exitride">'+ci("close")+"</button>";for(let p of ca){let v=document.createElement("button");v.dataset.layer=p,v.innerHTML=ci(p)+"<span></span>",v.onclick=()=>u.toggle(p),Bt("#layerlist").append(v)}for(let[p,[v]]of Object.entries(jn)){let _=document.createElement("button");_.dataset.ride=p,_.innerHTML=ci(v)+"<span></span>"+ci("arrow"),_.onclick=()=>d(p),Bt("#rides").append(_)}let u=Ld(i,e,t,n,A);function f(){o.hidden=!0,l.setAttribute("aria-expanded","false"),document.body.classList.remove("moving-menu")}function h(){e.hide(),o.hidden=!1,o.scrollTop=0,l.setAttribute("aria-expanded","true"),document.body.classList.add("moving-menu")}function d(p,v=!1){f(),e.hide();let _=u.view(p);s(_,v)}function m(){if(!u.active)return;let p=Bt("#ridemenu span"),v=u.trip,_=u.waiting?ar("Переход…","Moving…"):u.paused?Wt("pause"):v.halt?ar("Стоянка","Stopped")+" · "+Math.ceil(v.dwell)+ar(" с"," s"):Math.round(3.6*v.speed)+ar(" км/ч"," km/h");u.pace>1&&(_+=" · "+u.pace+"×");let y=Wt("sim")+" · "+_;p.textContent!==y&&(p.textContent=y)}function g(){let p=u.active,v=u.paused?"resume":"pause";l.hidden=!1,l.innerHTML=ci("walkers")+"<span>"+Wt("motion")+"</span>"+ci("down"),Es(l,Wt("motion")+" · "+Wt("sim")),Bt("#movetitle").innerHTML=Wt("motion")+" <small>"+Wt("sim")+"</small>",Bt("#choices").textContent=Wt("follow"),Bt("#movecopy").textContent=ar("Движение по линиям карты смоделировано. Расписание не учитывается. Перетащи карту, чтобы выйти.","Simulated traffic on mapped routes. No live timetable. Drag the map to stop following.");for(let _ of _l("[data-layer]"))_.querySelector("span").textContent=Wt(_.dataset.layer),_.setAttribute("aria-pressed",String(u.state[_.dataset.layer]));for(let _ of _l("[data-ride]"))_.querySelector("span").textContent=Wt(_.dataset.ride),_.setAttribute("aria-pressed",String(p===_.dataset.ride));for(let _ of _l("[data-pace]"))_.setAttribute("aria-pressed",String(u.pace===+_.dataset.pace)),Es(_,Wt("speed")+" "+_.textContent);Bt("#freeze").innerHTML=ci(v)+Wt(v),Bt("#ridepause").innerHTML=ci(v),Es(Bt("#ridepause"),Wt(v)),Es(Bt("#movex"),Wt("close")),Es(Bt("#exitride"),Wt("stop")),Es(Bt("#refocus"),Wt("reset")),Es(Bt("#ridemenu"),Wt("more")),o.setAttribute("aria-label",Wt("motion")),c.hidden=!p,document.body.classList.toggle("riding",!!p),p&&(Bt("#ridemenu strong").textContent=Wt(p),m())}function A(){u.active?n.set("ride",u.active):n.delete("ride"),u.active||u.paused!==t.matches?n.set("paused",u.paused?"1":"0"):n.delete("paused"),u.pace!==1?n.set("pace",u.pace):n.delete("pace"),g(),a()}for(let p of _l("[data-pace]"))p.onclick=()=>u.speed(+p.dataset.pace);return Bt("#freeze").onclick=Bt("#ridepause").onclick=()=>u.pause(),Bt("#movex").onclick=()=>{f(),l.focus({preventScroll:!0})},Bt("#exitride").onclick=()=>{u.stop(),r()},Bt("#refocus").onclick=()=>{let p=u.framing();i.rig.snap(p),i.rig.focusY=u.aim.y,i.rig.update(0)},Bt("#ridemenu").onclick=l.onclick=()=>{o.hidden?h():f()},document.addEventListener("pointerdown",p=>{!o.hidden&&!p.target.closest("#move,#moveopen,#ridemenu,#lang")&&f()}),document.addEventListener("keydown",p=>{p.key==="Escape"&&(o.hidden?u.active&&!e.open()&&!document.querySelector("#drawer").open&&(u.stop(),r()):f())}),i.onFrame.push(m),g(),{sim:u,start:d,hide:f,paint:g,get open(){return!o.hidden}}}var Od=document.baseURI;function nv(){if(typeof Ce<"u")return Ce;let i=globalThis.process,e=i?.getBuiltinModule?.("node:fs"),t=i?.getBuiltinModule?.("node:url");if(!e||!t)throw new Error("The city file could not be read: this needs Node 20.19 or newer, or a Vite build.");let n=iv(),s=t.fileURLToPath(new URL(`../cities/${n}/city.json`,Od));if(!e.existsSync(s))throw new Error(`No city "${n}": ${s} is missing. Set CITY to a folder under cities/.`);return sv(JSON.parse(e.readFileSync(s,"utf8")),n)}function iv(){if(typeof Ce<"u")return Ce.id;let i=globalThis.process,e=i?.env?.CITY;if(!e)try{let t=i?.getBuiltinModule?.("node:fs"),n=i?.getBuiltinModule?.("node:url");e=/^\s*CITY\s*=\s*['"]?([a-z0-9-]+)/m.exec(t.readFileSync(n.fileURLToPath(new URL("../.env",Od)),"utf8"))?.[1]}catch{}if(e||="timashevsk",!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e))throw new Error(`CITY must be lowercase letters, digits and hyphens, not "${e}"`);return e}function sv(i,e){let t=o=>{throw new Error(`cities/${e}/city.json: ${o}`)};(!i||typeof i!="object")&&t("must hold one JSON object"),i.v!==1&&t(`"v" is ${JSON.stringify(i.v)}; this engine reads version 1`),i.id!==e&&t(`"id" is ${JSON.stringify(i.id)} but the folder is "${e}"`);for(let o of["name","title","region","description","tz"])(typeof i[o]!="string"||!i[o])&&t(`"${o}" is required`);let n=(o,l,c)=>typeof o=="number"&&o>=l&&o<=c;(!n(i.center?.lat,-90,90)||!n(i.center?.lon,-180,180))&&t('"center" needs lat and lon');let s=i.bounds??{};(!n(s.south,-90,90)||!n(s.north,-90,90)||!n(s.west,-180,180)||!n(s.east,-180,180)||s.south>=s.north||s.west>=s.east)&&t('"bounds" needs south < north and west < east'),(i.center.lat<s.south||i.center.lat>s.north||i.center.lon<s.west||i.center.lon>s.east)&&t('"center" must lie inside "bounds"');try{new Intl.DateTimeFormat("en",{timeZone:i.tz})}catch{t(`"tz" is not a time zone name: ${i.tz}`)}(!i.view?.open||!["x","z","dist","az","tilt"].every(o=>typeof i.view.open[o]=="number"))&&t('"view.open" needs x, z, dist, az and tilt');let r=o=>{try{return typeof o=="string"&&new URL(o).protocol==="https:"}catch{return!1}};i.units!==void 0&&i.units!=="us"&&i.units!=="metric"&&t('"units" is "us" or "metric"'),i.by!==void 0&&(typeof i.by?.name!="string"||!i.by.name||i.by.url!==void 0&&!r(i.by.url))&&t('"by" needs a name, and its "url" must be an https address'),i.home!==void 0&&!r(i.home)&&t('"home" must be an https address'),i.repo!==void 0&&!r(i.repo)&&t('"repo" must be an https address');let a=i.newsletter;return a!==void 0&&(!r(a?.action)||typeof a.label!="string"||!a.label||a.tag!==void 0&&!/^[a-z0-9-]+$/.test(a.tag)||a.credit!==void 0&&!(Array.isArray(a.credit)&&typeof a.credit[0]=="string"&&r(a.credit[1])))&&t('"newsletter" needs an https "action" and a "label"; "tag" is lowercase letters, digits and hyphens; "credit" is [text, https address]'),i.credit!==void 0&&typeof i.credit!="boolean"&&t('"credit" is true or false'),i.seasons!==void 0&&!["north","south","evergreen"].includes(i.seasons)&&t('"seasons" is "north", "south" or "evergreen"'),i}var Tn=nv();var zd=Tn.center,nn=Math.PI/180;function or(i,e=zd.lat,t=zd.lon){let n=i/864e5-10957.5,s=(357.529+.98560028*n)*nn,r=280.459+.98564736*n,a=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*nn,o=(23.439-36e-8*n)*nn,l=((18.697374558+24.06570982441908*n)*15+t)*nn,c=(p,v)=>{let _=l-p,y=e*nn,E=Math.asin(Math.sin(y)*Math.sin(v)+Math.cos(y)*Math.cos(v)*Math.cos(_)),M=Math.atan2(-Math.sin(_),Math.tan(v)*Math.cos(y)-Math.sin(y)*Math.cos(_));return{alt:E/nn,az:(M/nn%360+360)%360}},u=(p,v)=>[Math.atan2(Math.sin(p)*Math.cos(o)-Math.tan(v)*Math.sin(o),Math.cos(p)),Math.asin(Math.sin(v)*Math.cos(o)+Math.cos(v)*Math.sin(o)*Math.sin(p))],f=218.316+13.176396*n,h=(134.963+13.064993*n)*nn,d=(93.272+13.22935*n)*nn,m=(f+6.289*Math.sin(h))*nn,g=5.128*Math.sin(d)*nn,A=(m-a)/(2*Math.PI)%1;return A<0&&(A+=1),{sun:c(...u(a,0)),moon:c(...u(m,g)),phase:A,illum:(1-Math.cos(A*2*Math.PI))/2}}var kd=(i,e,t)=>t.set(Math.cos(i*nn)*Math.sin(e*nn),Math.sin(i*nn),-Math.cos(i*nn)*Math.cos(e*nn)),Ci=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},El=[{a:-20,sun:[0,0,0],sky:[.014,.021,.042],gnd:[.016,.014,.016],hor:[.02,.026,.046],zen:[.004,.008,.02]},{a:-11,sun:[0,0,0],sky:[.024,.035,.07],gnd:[.024,.023,.032],hor:[.06,.064,.115],zen:[.012,.022,.058]},{a:-5,sun:[.1,.055,.07],sky:[.085,.115,.215],gnd:[.05,.043,.055],hor:[.46,.27,.25],zen:[.05,.09,.22]},{a:-.5,sun:[2.1,.86,.36],sky:[.12,.165,.3],gnd:[.12,.085,.075],hor:[.95,.5,.3],zen:[.11,.2,.44]},{a:4,sun:[4.2,2.05,.92],sky:[.185,.235,.295],gnd:[.185,.135,.1],hor:[.98,.7,.49],zen:[.22,.36,.58]},{a:12,sun:[3.5,2.45,1.55],sky:[.31,.37,.46],gnd:[.22,.19,.17],hor:[.9,.8,.68],zen:[.28,.47,.7]},{a:28,sun:[2.95,2.48,1.92],sky:[.38,.46,.56],gnd:[.27,.245,.215],hor:[.8,.85,.88],zen:[.28,.51,.77]},{a:60,sun:[2.7,2.46,2.1],sky:[.45,.55,.66],gnd:[.3,.28,.25],hor:[.78,.86,.92],zen:[.26,.5,.78]}];function Qd(i,e,t){let{sun:n,moon:s,illum:r,phase:a}=or(i),o=n.alt,l=0;for(;l<El.length-2&&El[l+1].a<o;)l++;let c=El[l],u=El[l+1],f=Math.min(1,Math.max(0,(o-c.a)/(u.a-c.a))),h=z=>c[z].map((O,P)=>O+(u[z][P]-O)*f),d=Math.min(1,e.cloud??.25),m=Ci(.55,1,d),g=Math.max(m,Math.min(1,(e.precipMmH??0)*.35)),A=h("sun"),p=h("sky"),v=h("gnd"),_=h("hor"),y=h("zen"),E=Ci(-4,10,o),M=z=>z[0]*.3+z[1]*.59+z[2]*.11,x=(z,O,P=1)=>{let j=M(z);return z.map((G,K)=>(G+(j*[.96,1,1.05][K]-G)*O)*P)};kd(Math.max(o,3.2),n.az,J.uSunDir.value);let b=1-g*.86;J.uSunCol.value.fromArray(x(A,g*.8,b));let V=1+g*.5*E;J.uSkyCol.value.fromArray(x(p,g*.75,V)),J.uGndCol.value.fromArray(x(v,g*.6,1+g*.25)),J.uHorizon.value.fromArray(x(_,g*.85,1-g*.2)),J.uZenith.value.fromArray(x(y,g*.85,1+g*.2*E));let R=.34*Ci(9,1,o)*Ci(-12,-4,o),I=x(_,g*.8+.1,.92-g*.12).map((z,O)=>z*(.72-R)+y[O]*(.28+R));J.uFogCol.value.fromArray(I);let U=e.visibilityM??16e3;J.uHaze.value=Math.min(.9,Ci(9e3,400,U)*.85+(e.wx==="fog"?.15:0)),J.uFogDen.value=16e-6+Ci(12e3,500,U)*22e-5+g*8e-6,kd(s.alt,s.az,J.uMoonDir.value),J.uMoon.value=Ci(-2,12,s.alt)*r*(1-g*.9)*(1-E);let Q=Ci(3.5,-3.5,o+(g>.6?-2.5:0));J.uLamps.value=Q,J.uNight.value=Ci(0,-10,o),J.uCloud.value=d,J.uLeaf.value=t.leaf,J.uAutumn.value=t.autumn,J.uSpring.value=t.spring,J.uGrass.value=t.grass,J.uSnow.value=t.snow,J.uWet.value=t.wet,J.uWave.value=Math.min(1,(e.windMps??3)/13);let T=((e.windDir??230)+180)*nn;return J.uWind.value.set(Math.sin(T),-Math.cos(T)),{alt:o,night:J.uNight.value,sunAlt:o,phase:a}}var bl=Tn.id,bs=(i,e)=>document.documentElement.lang==="en"?e:i,Ch=[["Весна","Spring"],["Лето","Summer"],["Осень","Autumn"],["Зима","Winter"]],Hd=new URLSearchParams(location.search);function Gd(i){let e=Hd.get("date"),t=["spring","summer","autumn","winter"].indexOf(Hd.get("season"));return dl(e)?e:t<0?i:uh(bl,t,+i.slice(0,4))}function Wd(i,e=!1){let t=document.createElement("section");t.className="lc-calendar"+(e?" lc-paper":""),t.id="seasonCalendar",t.innerHTML='<div class="lc-site"><strong></strong><input type="date" min="2020-01-01" max="2099-12-31"></div><div class="lc-months"></div><small></small>';let n=document.createElement("style");n.textContent=`
 #seasonCalendar{display:block;color:inherit;margin:12px 0;padding:12px 0;border-block:1px solid #879e983d;font:inherit}
 #seasonCalendar .lc-site{display:flex;align-items:center;justify-content:space-between;gap:6px;line-height:1.28;font-size:13px}
 #seasonCalendar input{appearance:auto;box-sizing:border-box;font:600 13px system-ui;background:#eef5e9;color:#183b35;border:0;border-radius:8px;min-width:118px;width:135px;padding:5px;height:34px}
 #seasonCalendar.lc-paper input{display:none}
 #seasonCalendar .lc-months{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:9px 0 7px}
 #seasonCalendar .lc-months button{box-sizing:border-box;display:flex;flex-flow:column;justify-content:center;align-items:center;gap:3px;border:1px solid #96aba754;background:#8ba19d16;color:inherit;height:54px;padding:0;min-width:0;width:100%;font-size:12px;line-height:1.18;font-weight:650;border-radius:10px;cursor:pointer}
 #seasonCalendar button:before{content:'';width:23px;height:6px;border-radius:5px;background:var(--swatch)}
 #seasonCalendar .lc-months button[aria-pressed=true]{color:#102f28;background:#e6f4ce;border-color:#62946c}
 #seasonCalendar button:focus-visible,#seasonCalendar input:focus-visible{outline:2px solid #42b49e;outline-offset:1px}
 #seasonCalendar small{display:block;font:500 11px/1.45 system-ui;opacity:.87}
 #conditionsButton:after{content:"▾";margin-left:3px}
 #conditionsButton:has(svg):after{display:none}
 `,document.head.append(n),(e?document.querySelector("#presets,#modes"):document.querySelector("#weatherInfo")).after(t);let s,r=t.querySelector("input"),a=Ch.map((o,l)=>{let c=document.createElement("button");return c.type="button",c.dataset.season=["spring","summer","autumn","winter"][l],c.style.setProperty("--swatch",["#97c759","#418956","#db8a34","#99b9d1"][l]),c.onclick=()=>i(uh(bl,l,+s.slice(0,4))),t.querySelector(".lc-months").append(c),c});return r.onchange=()=>{dl(r.value)?i(r.value):r.value=s},(o,l,c)=>{s=o,r.value=o,r.setAttribute("aria-label",bs("Дата сцены","Scene date")),t.querySelector("strong").textContent=bs(...sr[bl].name),a.forEach((f,h)=>{f.textContent=bs(...Ch[h]),f.setAttribute("aria-pressed",String(h===l.quarter))});let u=bs(...Ch[l.quarter]);return t.querySelector("small").textContent=bs("Сезонная модель · ","Season model · ")+bs("Сезон меняет дату, свет и листву.","Choosing a season changes date, light and foliage.")+(c?bs(" Выбор отключит «Сейчас»."," Selecting a date leaves Now mode."):""),Object.assign(t.dataset,{date:o,region:bl,quarter:l.quarter,leaf:l.leaf,grass:l.grass,flower:l.flower,autumn:l.autumn,snow:l.snow}),u+" · "+o.slice(8)+"."+o.slice(5,7)}}var Xd=[[-151.54,-266.67,2],[-104.53,-256.96,2],[637.83,361.42,2],[683.46,348.7,2],[727.7,330.44,2],[-48.41,-243.14,2],[-13.45,-210.32,2],[20.69,-176.58,2],[91.61,-112.07,2],[128.52,-81.4,2],[152.85,-41.51,2],[155.25,6.2,2],[176.33,48.88,2],[204.19,87.96,2],[599.52,347.62,2],[1879.78,1146.37,2],[1970.88,1116.09,2],[2017.46,1105.5,2],[2064.46,1111.83,2],[2108.66,1130.53,2],[2152.73,1149.51,2],[2198.28,1164.65,2],[2243.84,1179.76,2],[2335.02,1209.78,2],[2380.62,1224.79,2],[2425.14,1242.58,2],[2466.08,1267.41,2],[2503.02,1298.06,2],[2539.96,1328.71,2],[2576.89,1359.37,2],[2617.21,1385.04,2],[2708.8,1411.49,2],[2756.72,1412.73,2],[2804.72,1413.14,2],[2852.64,1415.4,2],[2900.51,1418.98,2],[2948.38,1422.55,2],[2996.24,1426.12,2],[3044.11,1429.7,2],[-523.63,-1233.71,2],[-490.57,-1198.94,2],[-462.74,-1159.86,2],[-437.54,-1119.01,2],[-420.01,-1074.75,2],[-408.77,-1028.08,2],[-397.93,-981.32,2],[-376.2,-887.81,2],[-365.29,-841.07,2],[-353.98,-794.42,2],[-342.47,-747.82,2],[-330.95,-701.22,2],[-319.48,-654.62,2],[-308.15,-607.97,2],[-296.79,-561.34,2],[-273.82,-468.12,2],[-262.33,-421.52,2],[-250.44,-375.02,2],[-1856.03,-1324.72,2],[-1808.48,-1318.17,2],[-1761.68,-1307.67,2],[-1716.17,-1292.42,2],[-1625.2,-1261.77,2],[-1580.03,-1245.54,2],[-1534.94,-1229.09,2],[-1489.66,-1213.15,2],[-1444.38,-1197.22,2],[-1398.86,-1182.03,2],[-1352.02,-1172.33,2],[-1305.68,-1181.69,2],[-1233.49,-1244.6,2],[-1193.36,-1270.72,2],[-1148.31,-1287.29,2],[-1103.72,-1305.04,2],[-1063.89,-1331.73,2],[-1028.2,-1363.74,2],[-994.25,-1397.66,2],[-957.7,-1428.66,2],[-864.91,-1444.42,2],[-818.86,-1430.88,2],[-776.6,-1408.35,2],[-250.16,-300.99,2],[250.94,150.12,2],[297.54,151.56,2],[341.29,167.61,2],[419.37,223.45,2],[458.26,251.59,2],[497.14,279.73,2],[536.03,307.87,2],[783.34,316.33,2],[830.73,308.93,2],[873.88,326,2],[888.36,371.14,2],[934.71,449.84,2],[968.12,483.72,2],[992.67,524.91,2],[1006.48,570.83,2],[1019.28,617.09,2],[1030.73,663.68,2],[1035.31,711.33,2],[1050.92,753.97,2],[1125.78,813.77,2],[1151.97,853.55,2],[1160.75,900.46,2],[1163.24,948.39,2],[1174.9,994.66,2],[1197.92,1036.22,2],[1238.6,1060.98,2],[-3043.59,-2064.27,2],[-3014.68,-2026.09,2],[-2988.52,-1985.98,2],[-2967.97,-1942.6,2],[-2953.12,-1897.03,2],[-2939.38,-1851.04,2],[-2925.64,-1805.05,2],[-2912.47,-1758.89,2],[-2886.41,-1666.5,2],[-2873.39,-1620.3,2],[-2860.36,-1574.1,2],[-2843.5,-1529.2,2],[-2817.41,-1489.2,2],[-2782.99,-1455.97,2],[-2747.23,-1423.95,2],[-2673.5,-1362.48,2],[-2632.67,-1338.2,2],[-2588.5,-1319.43,2],[-2543.9,-1302.13,2],[-2496.47,-1294.76,2],[-2448.93,-1288.4,2],[-2401,-1285.95,2],[-2353.06,-1283.51,2],[-2257.08,-1283.02,2],[-2209.08,-1283.15,2],[-2161.09,-1283.85,2],[-2113.61,-1290.27,2],[-2066.29,-1298.32,2],[-2018.96,-1306.33,2],[-1971.7,-1314.68,2],[-1924.34,-1322.41,2],[-240.47,-332.78,2],[1281.38,1067.48,2],[1326.5,1082.82,2],[1367.17,1108.3,2],[1407.51,1134.31,2],[1448.27,1159.58,2],[1493.26,1175.73,2],[1588.74,1181.12,2],[1636.44,1175.83,2],[1684.15,1170.51,2],[1731.85,1165.18,2],[1779.56,1159.86,2],[1827.26,1154.54,2],[-615.59,-1311.26,2],[-736.74,-1385.62,2],[-654.14,-1336.71,2],[-578.08,-1352.04,2],[-575.4,-1399.97,2],[-572.68,-1447.89,2],[-575.88,-1495.61,2],[-587.82,-1542.08,2],[-601.81,-1588,2],[-616.12,-1633.82,2],[-645.01,-1725.37,2],[-660.15,-1770.91,2],[-674.98,-1816.56,2],[-689.54,-1862.3,2],[-704.1,-1908.04,2],[-717.17,-1954.13,2],[-722.03,-2001.78,2],[-716.18,-2097.44,2],[-719.36,-2144.88,2],[-732,-2191.18,2],[-744.89,-2237.42,2],[-754.44,-2284.46,2],[-753.88,-2331.73,2],[-737.75,-2376.85,2],[-712.65,-2417.04,2],[-619.46,-2434.69,2],[-571.63,-2438.7,2],[-523.78,-2442.54,2],[-475.93,-2446.35,2],[-432.18,-2463.14,2],[-412.37,-2505.88,2],[-419.41,-2553.29,2],[-440.84,-2646.86,2],[-451.56,-2693.65,2],[-462.05,-2740.49,2],[-472.53,-2787.33,2],[-483.01,-2834.17,2],[-493.38,-2881.04,2],[-503.72,-2927.91,2],[-514.07,-2974.79,2],[-552.23,1127.99,2],[-584.29,1163.72,2],[-616.14,1199.6,2],[-640.56,1240.92,2],[-672.03,1277.12,2],[-703.81,1313.09,2],[-735.6,1349.06,2],[-766.66,1385.64,2],[-827.64,1459.78,2],[-858.14,1496.85,2],[-887.97,1534.45,2],[-917.73,1572.11,2],[-947.49,1609.77,2],[-977.25,1647.43,2],[-1007.4,1684.78,2],[68.09,1500.97,2],[104.66,1532.07,2],[141.22,1563.16,2],[177.79,1594.26,2],[214.36,1625.35,2],[-641.92,1603.31,2],[-613.55,1564.58,2],[-585.19,1525.86,2],[-528.93,1448.08,2],[-500.89,1409.12,2],[-472.85,1370.16,2],[-444.8,1331.2,2],[-416.76,1292.25,2],[-1253.03,-2941.83,2],[-1209.15,-2961.28,2],[-1165.27,-2980.73,2],[-1077.5,-3019.63,2],[-1033.62,-3039.08,2],[37.49,1316.59,2],[70.19,1351.73,2],[102.88,1386.87,2],[135.73,1421.87,2],[168.95,1456.52,2],[235.4,1525.81,2],[268.62,1560.45,2],[303.08,1593.55,2],[-1049.21,1633.3,2],[-974.16,1693.16,2],[-936.9,1723.42,2],[-898.96,1752.81,2],[-860.59,1781.65,2],[-782.32,1837.2,2],[-742.74,1864.36,2],[-704.37,1893.19,2],[-666,1922.03,2],[-627.62,1950.87,2],[-589.25,1979.71,2],[-1453.19,-2577.98,2],[-1357.45,-2572.53,2],[-1309.56,-2575.48,2],[-1261.93,-2581.49,2],[-1214.26,-2587.05,2],[-1166.85,-2594.22,2],[-1119.89,-2604.18,2],[-1072.94,-2614.14,2],[184.1,1357.74,2],[257.57,1419.53,2],[294.3,1450.42,2],[331.04,1481.32,2],[-758.71,1579.96,2],[-721.73,1610.55,2],[-684.44,1640.78,2],[-648.44,1672.52,2],[242.51,1682.21,2],[307.28,1752.16,2],[316.54,1787.97,2],[2.12,136.61,2],[33.01,173.17,2],[71.98,199.67,2],[137.74,1193.44,2],[162.07,1152.06,2],[210.72,1069.31,2],[-449.23,1202.32,2],[-485.58,1170.97,2],[-521.92,1139.61,2],[-557.52,1055.6,2],[-581.13,1013.83,2],[-619.42,992.32,2],[129.96,235.74,2],[71.54,311.8,2],[49.77,354.58,2],[28,397.36,2],[8.07,441.01,2],[-11.55,484.75,2],[-42.92,521.08,2],[-73.58,558,2],[-103.95,595.17,2],[-164.69,669.52,2],[-195.06,706.69,2],[-228.08,741.29,2],[-260.02,777.11,2],[-291.97,812.94,2],[-323.91,848.77,2],[-353.45,886.31,2],[-415.59,959.35,2],[-447.08,995.57,2],[-478.58,1031.79,2],[-510.08,1068.02,2],[131.2,-857.93,2],[83.46,-853.04,2],[43.48,-877.63,2],[.34,-891.21,2],[-337.31,1327.27,2],[-300,1357.45,2],[-900.84,-207.96,2],[-852.85,-208.79,2],[-804.86,-209.56,2],[-756.86,-210.35,2],[-708.87,-211.22,2],[-612.9,-213.51,2],[-564.92,-214.76,2],[-516.93,-216.02,2],[-468.95,-217.27,2],[-420.97,-218.53,2],[-372.98,-219.78,2],[638.79,902.94,2],[673.36,936.24,2],[744.96,1000.15,2],[781.27,1031.54,2],[-557.19,44.65,2],[-600.38,23.71,2],[-645.91,8.55,2],[-691.74,-5.39,2],[-739.5,-9.93,2],[-787.49,-10.96,2],[-883.47,-12.18,2],[-931.44,-10.52,2],[-979.41,-8.85,2],[-1027.14,-4.3,2],[-1068.15,19.76,2],[-1105.68,49.69,2],[-1134.48,86.18,2],[-1195.54,144.43,2],[-1243.46,142.53,2],[-1291.33,145.45,2],[-1337.41,158.85,2],[-1383.54,172.11,2],[-1429.2,186.89,2],[-1474.88,201.63,2],[-1521.85,210.66,2],[-1615.13,229.39,2],[-1661.11,242.75,2],[-143.69,485.2,2],[-179.13,516.99,2],[-218.13,544.49,2],[-254.81,573.74,2],[-291.26,604.97,2],[-328.51,634.54,2],[-411.01,682.27,2],[-450.22,709.9,2],[-481.82,743.47,2],[-454.55,-87.41,2],[-502.52,-85.81,2],[-550.5,-84.21,2],[-598.47,-82.61,2],[-694.42,-79.69,2],[-742.42,-79.24,2],[-790.42,-78.78,2],[-838.41,-78.33,2],[-885.81,-83.34,2],[-931.76,-97.23,2],[-977.19,-112.56,2],[-1022.67,-127.69,2],[-1116.42,-146,2],[-1163.67,-137.52,2],[-1210.81,-128.49,2],[-1257.79,-118.67,2],[-1304.78,-108.86,2],[-1351.77,-99.06,2],[-1398.74,-89.17,2],[-1492.77,-69.82,2],[-1539.84,-60.46,2],[-1586.96,-51.27,2],[-1632.46,-36.48,2],[81.5,1179.38,2],[162.74,1228.06,2],[199.82,1258.54,2],[236.44,1289.54,2],[306.13,1355.57,2],[342.91,1386.28,2],[381.33,1415.06,2],[420.11,1442.97,2],[457.61,1472.94,2],[492.86,1505.25,2],[524.46,1541.38,2],[566.42,1564.27,2],[642.46,1615.61,2],[641.08,1661.28,2],[-1597.52,10.21,2],[-1590.55,57.7,2],[-1583.58,105.19,2],[-1575.85,152.57,2],[591.09,-40.12,2],[583.12,52.47,2],[558.92,93.84,2],[530.71,132.57,2],[501.42,170.6,2],[472.13,208.63,2],[-1426.95,-23.14,2],[-1420.94,24.49,2],[-1414.94,72.11,2],[459.69,-132.62,2],[484.39,-173.78,2],[509.08,-214.94,2],[533.78,-256.09,2],[556.5,-298.37,2],[579.12,-340.71,2],[601.74,-383.05,2],[640.86,-396.7,2],[-1251.34,83.38,2],[-1254.6,35.49,2],[-1257.87,-12.4,2],[-1263.37,-60.08,2],[-1273.4,-155.54,2],[-1277.56,-203.36,2],[207.91,161.97,2],[193.7,256.91,2],[194.34,304.44,2],[208.33,350.12,2],[202.32,396.77,2],[178.34,438.28,2],[152.22,478.55,2],[126.11,518.83,2],[97.64,557.45,2],[38.78,633.27,2],[8.11,670.19,2],[-22.56,707.12,2],[-53.22,744.04,2],[-83.89,780.97,2],[-114.39,818.03,2],[-144.73,855.23,2],[-206.67,928.56,2],[-238.03,964.9,2],[-268.85,1001.7,2],[-299.34,1038.77,2],[-329.82,1075.85,2],[-360.31,1112.92,2],[-390.8,1150,2],[-421.59,1186.81,2],[430.74,1257.64,2],[429.53,1305.63,2],[419.23,1352.23,2],[-847.18,-150.53,2],[-860.96,-55.55,2],[768.82,379.25,2],[769.97,427.23,2],[769.93,475.23,2],[768.94,571.22,2],[768.98,619.11,2],[784.89,663.85,2],[784.89,711.85,2],[-783.95,-385.38,2],[-781.83,-337.42,2],[-779.72,-289.47,2],[709.46,618.63,2],[661.46,619.24,2],[613.47,619.85,2],[569.4,608.71,2],[540.56,572.05,2],[521.04,528.29,2],[-978.36,-63.76,2],[-940.25,-151.67,2],[-882.42,-328.88,2],[-908.42,-369.04,2],[-668.35,-263.83,2],[-621.59,-274.68,2],[-574.58,-284.28,2],[-527.33,-292.7,2],[-480.15,-301.57,2],[-386.01,-320.36,2],[-339.01,-330.08,2],[-291.6,-337.57,2],[1120.5,735.91,2],[1160.77,710.09,2],[1202.3,686.08,2],[1242.55,659.93,2],[1282.8,633.79,2],[-701.11,-363.35,2],[-711.24,-410.27,2],[-721.38,-457.19,2],[-731.51,-504.11,2],[-739.21,-550.74,2],[-589.83,-595.37,2],[-578.59,-548.7,2],[-567.36,-502.03,2],[-544.89,-408.7,2],[-533.66,-362.03,2],[104.84,968.67,2],[142.38,998.58,2],[179.88,1028.55,2],[258.54,1083.53,2],[298.28,1110.47,2],[380.53,1159.9,2],[505.91,1229.67,2],[-379.51,-651.84,2],[-426.38,-641.51,2],[-473.34,-631.57,2],[-520.29,-621.58,2],[-660.67,-589.55,2],[134.69,917.12,2],[197.29,844.34,2],[228.59,807.95,2],[-405.54,-585.65,2],[-394.09,-539.03,2],[-382.64,-492.42,2],[-371.2,-445.8,2],[-359.75,-399.19,2],[245.7,305.16,2],[304.89,378.69,2],[329.25,420.05,2],[349.8,463.24,2],[356.13,510.1,2],[352.03,557.45,2],[336.8,601.03,2],[-491.31,-567.49,2],[-468.19,-474.32,2],[-456.62,-427.73,2],[-445.06,-381.14,2],[285.33,539.2,2],[380.7,543.3,2],[-251.38,1389.2,2],[-203.84,1395.11,2],[-156.66,1403.78,2],[-63.7,1427.75,2],[-426.99,-846.7,2],[-474.41,-839.25,2],[-521.83,-831.8,2],[-569.25,-824.35,2],[-616.73,-817.3,2],[-664.3,-810.92,2],[-734.63,-826.5,2],[-170.2,1118.86,2],[-130.95,1146.48,2],[-85.75,1161.47,2],[-39.33,1173.68,2],[7.2,1185.45,2],[53.74,1197.22,2],[-1252.64,-1789.93,2],[-1158.65,-1784.55,2],[-1110.81,-1780.69,2],[-84.75,1222.15,2],[-104.29,1266,2],[-123.83,1309.84,2],[-143.38,1353.68,2],[-1441.36,-2373.4,2],[-1425.74,-2328.01,2],[-1394.49,-2237.24,2],[-1379.15,-2191.77,2],[-1366.96,-2145.34,2],[-1354.87,-2098.89,2],[-1344.37,-2052.07,2],[-1333.34,-2005.45,2],[-1318.63,-1959.76,2],[-1289.3,-1868.35,2],[-1274.66,-1822.64,2],[-1289.06,-2368.53,2],[-1276.99,-2322.08,2],[-820.02,1308.04,2],[-845.98,1340.11,2],[-869.28,1373.51,2],[-889.65,1416.77,2],[-1218.67,-1894.47,2],[-1230.95,-1940.85,2],[-1245.45,-1986.61,2],[-1259.94,-2032.37,2],[-1274.44,-2078.13,2],[-1533.44,-2376.9,2],[-1520.55,-2330.66,2],[-1507.66,-2284.42,2],[-1481.88,-2191.95,2],[-1474.45,-2144.54,2],[-1467.3,-2097.08,2],[-1463.9,-2049.2,2],[-1009.36,1552.26,2],[-1057.31,1554.37,2],[-1105.27,1556.48,2],[-1164.14,1500.88,2],[-1180.27,1455.71,2],[-1018.42,-1649.61,2],[-1029.59,-1696.3,2],[-1040.51,-1743.04,2],[-1040.09,-1788.65,2],[-1054.59,-1834.41,2],[-1069.08,-1880.17,2],[-150.46,1053.35,2],[-188.82,1024.49,2],[-227.18,995.64,2],[-300.31,933.56,2],[-852.75,626.73,2],[-823.74,588.49,2],[-796.71,548.85,2],[-743.93,468.66,2],[-717.54,428.57,2],[578.5,939.44,2],[-621.99,442.56,2],[-582.26,469.46,2],[-555.46,509.11,2],[-577.03,547.42,2],[-597.29,590.59,2],[312.5,743.65,2],[333.9,700.69,2],[354.11,657.16,2],[389.48,625.99,2],[435.45,613.28,2],[938.3,1333.61,2],[975.97,1363.35,2],[1013.48,1393.31,2],[1079.76,1462.25,2],[1110.28,1499.3,2],[1140.66,1536.46,2],[1170.24,1574.26,2],[1199.82,1612.06,2],[1229.4,1649.87,2],[1258.57,1687.98,2],[1297.63,1775.08,2],[1324.12,1815.11,2],[1350.69,1855.08,2],[1378.65,1894.09,2],[1132.43,1043.34,2],[1097.45,1076.19,2],[1067.5,1113.7,2],[1037.46,1151.14,2],[976.23,1225.04,2],[947.94,1262.99,2],[-389.79,-2446.29,2],[-342.29,-2451.89,2],[-295.17,-2461.04,2],[-248.05,-2470.2,2],[393.25,875.57,2],[374.7,919.8,2],[345.23,1011.17,2],[330.49,1056.85,2],[301.58,1148.39,2],[285.77,1193.67,2],[262.54,1235.63,2],[205.54,1312.83,2],[145.56,1387.79,2],[24.89,1537.13,2],[-5.19,1574.53,2],[-440.87,-2393.34,2],[-435.06,-2345.7,2],[-429.24,-2298.05,2],[-420.64,-2250.88,2],[222.27,986.91,2],[251.68,948.98,2],[306.92,870.5,2],[-544.48,-1489.09,2],[-498.54,-1502.99,2],[-452.59,-1516.89,2],[491.11,879.61,2],[471.07,923.23,2],[451.02,966.84,2],[410.93,1054.07,2],[390.88,1097.68,2],[-271.81,-1231.78,2],[-296.37,-1273.02,2],[-317.08,-1316.18,2],[-335.39,-1360.56,2],[-353.69,-1404.93,2],[-372.17,-1449.23,2],[532.67,994.45,2],[511.98,1037.76,2],[491.29,1081.07,2],[470.59,1124.38,2],[449.9,1167.69,2],[686.71,-87.55,2],[733.82,-96.77,2],[780.92,-105.99,2],[862.88,-62.23,2],[895.26,-26.8,2],[929.08,7.22,2],[963.99,40.16,2],[977.37,85.65,2],[976.79,132.7,2],[-466.98,-1375.97,2],[651.33,-30.4,2],[725.8,-149.75,2],[767.23,-169.94,2],[795.35,-136.77,2],[840.77,-149.32,2],[882.02,-172.74,2],[-309.6,-1195.55,2],[-297.73,-1149.04,2],[-274,-1056.03,2],[-262.14,-1009.51,2],[-250.25,-963.01,2],[-238.53,-916.46,2],[-226.82,-869.91,2],[-215.6,-823.24,2],[-204.46,-776.55,2],[-193.32,-729.86,2],[-172.83,-636.14,2],[-187.55,-592.42,2],[-234.43,-582.12,2],[848.92,250.85,2],[851.41,202.91,2],[853.9,154.98,2],[833.11,122.2,2],[741.55,93.52,2],[695.53,79.89,2],[-305.32,-843.41,2],[-258.75,-855.05,2],[-165.26,-876.82,2],[-408.96,-1182.14,2],[-362.67,-1194.83,2],[804.96,737.52,2],[831.7,829.72,2],[850.12,873.6,2],[874.99,914.65,2],[904.42,951.93,2],[949.31,968.66,2],[995.11,983.05,2],[1038.13,1002.2,2],[-532.46,-1452.78,2],[-505.45,-1413.1,2],[-451.12,-1333.95,2],[-423.79,-1294.49,2],[-396.45,-1255.04,2],[924.71,297.41,2],[958.61,263.42,2],[992.5,229.43,2],[-675.17,-1521.77,2],[-695.22,-1563.06,2],[-711.45,-1608.23,2],[-727.68,-1653.4,2],[-740.6,-1699.09,2],[-700.23,-1721.15,2],[682.18,47.65,2],[729.68,40.74,2],[-1098.68,-2190.28,2],[-1119.67,-2233.45,2],[798.02,-40.48,2],[795.45,7.45,2],[742.87,134.38,2],[-1422.57,-2193.44,2],[-1326.68,-2197.89,2],[-1231.7,-2205.75,2],[-1188.8,-2227.28,2],[385.26,126.92,2],[409.18,85.92,2],[431.85,44.05,2],[463.81,8.27,2],[496.04,-27.22,2],[503.62,-74.27,2],[551.33,-157.07,2],[-713.18,2178.42,2],[-751.97,2150.51,2],[510.57,-501.73,2],[556.6,-489.34,2],[593.34,-458.46,2],[629.89,-427.35,2],[-800.72,1923.47,2],[-879.28,1868.3,2],[-918.11,1840.07,2],[245.7,-831.62,2],[244.65,-879.61,2],[243.59,-927.6,2],[242.53,-975.59,2],[-557.04,1936.58,2],[339.69,-813.73,2],[333.78,-861.36,2],[327.88,-909,2],[320.73,-956.46,2],[-895.16,2465.5,2],[-855.63,2438.27,2],[-816.1,2411.03,2],[-780.96,2379.6,2],[-729.9,2298.3,2],[-704.37,2257.66,2],[-678.84,2217.01,2],[-762.5,-2060.65,2],[-787.62,-2019.75,2],[-820.14,-1984.87,2],[-859.73,-1957.95,2],[-953.15,-1941.7,2],[-1000.63,-1948.65,2],[-1048.56,-1947.46,2],[-1144.23,-1939.69,2],[-1192.02,-1935.22,2],[-1068.96,2560.12,2],[-1029.48,2532.81,2],[-990.01,2505.5,2],[323.78,-202.78,2],[350.36,-242.74,2],[376.94,-282.71,2],[403.42,-322.75,2],[428.04,-363.93,2],[451.91,-405.57,2],[475.79,-447.21,2],[467.37,-514.46,2],[385.45,-538.78,2],[366.1,-582.7,2],[353.22,-628.35,2],[355.39,-676.16,2],[350.99,-723.6,2],[344.14,-771.07,2],[-986.82,-2976.22,2],[-929.43,-2899.26,2],[-914.37,-2854.1,2],[-907.62,-2806.58,2],[-900.87,-2759.05,2],[132.26,-1542.27,2],[177.08,-1550.26,2],[221.32,-1568.88,2],[232.98,47.2,2],[242.28,-47.75,2],[241.83,-95.75,2],[241.38,-143.74,2],[241.11,-191.74,2],[-938.2,2423.56,2],[-970.29,2392.56,2],[-1009.59,2419.83,2],[-1048.59,2447.81,2],[-402.44,1960.1,2],[-359.89,1982.12,2],[-316.08,2001.69,2],[-271.79,2020.17,2],[-232.4,2046.74,2],[-189.69,2068.37,2],[-788.58,-2171.83,2],[-825.7,-2256.95,2],[-837.03,-2303.6,2],[-851.41,-2349.38,2],[-866.02,-2395.1,2],[-879.72,-2441.1,2],[-893.13,-2487.19,2],[-923.15,-2522.61,2],[-942.36,-2565.65,2],[-947.92,-2660.32,2],[-928.58,-2703.64,2],[329.71,-1163.65,2],[371.11,-1187.93,2],[413.6,-1209.94,2],[450.14,-1239.1,2],[456.42,-1278.98,2],[404.83,-1359.64,2],[383.42,-1402.6,2],[362.02,-1445.57,2],[340.62,-1488.53,2],[-345.18,2052.96,2],[-369.36,2094.43,2],[-1477.44,-2385.11,2],[-1381.5,-2381.89,2],[-1237.56,-2377.62,2],[-1189.58,-2376.25,2],[-1141.59,-2375.57,2],[-1093.59,-2375.24,2],[-1045.93,-2380.49,2],[-998.34,-2386.7,2],[-950.74,-2392.9,2],[-903.34,-2400.4,2],[358.31,-1529.67,2],[92.41,1031.94,2],[81.94,1078.2,2],[76.86,1125.93,2],[43.56,1265.33,2],[-.01,1349.37,2],[-26.24,1389.58,2],[-108.8,1507.51,2],[-145.71,1537.99,2],[-183.36,1567.77,2],[-211.09,1605.41,2],[-746.06,-1449.66,2],[-781.66,-1481.22,2],[-820.25,-1509.77,2],[-858.83,-1538.33,2],[-904.3,-1621.92,2],[-926.71,-1664.37,2],[-946.33,-1708.13,2],[-960.76,-1753.89,2],[-974.55,-1799.87,2],[-988.22,-1845.88,2],[-1001.88,-1891.9,2],[-1028.8,-1984.05,2],[-1058.21,-2075.4,2],[-1073.65,-2120.85,2],[135.49,-1734.26,2],[-183.49,1668.46,2],[-158.65,1709.51,2],[-156.25,1751.88,2],[-180.17,1793.49,2],[-228.49,1876.42,2],[-255.01,1916.43,2],[-281.53,1956.44,2],[-1249.64,-2102.91,2],[-1207.71,-2126.1,2],[-1164.07,-2146.09,2],[-1120.66,-2166.56,2],[-1035.35,-2210.58,2],[-950.03,-2254.59,2],[-907.38,-2276.6,2],[181.26,-1683.47,2],[200.81,-1639.63,2],[256.79,-1506.99,2],[286.52,-1416.18,2],[302.5,-1371.01,2],[311.95,-1276.02,2],[312.37,-1228.03,2],[-62.6,1544.3,2],[9.73,1604.82,2],[37.49,1643.98,2],[65.25,1683.14,2],[110.33,1688.07,2],[154.35,1703.35,2],[-583.93,340.42,2],[-557.42,300.41,2],[-531,260.33,2],[-504.58,220.26,2],[-478.16,180.19,2],[-451.73,140.11,2],[-425.31,100.04,2],[-582.62,-3011.68,2],[-675.56,-2987.69,2],[-719.95,-2969.76,2],[-128.6,1647,2],[-90.1,1618.34,2],[-51.59,1589.68,2],[114.13,-445.69,2],[120.7,-493.24,2],[132.88,-588.46,2],[138.4,-636.14,2],[143.21,-683.9,2],[147.31,-731.69,2],[146.64,-779.68,2],[145.96,-827.68,2],[123.98,-920.72,2],[115.58,-967.66,2],[108.13,-1063.36,2],[102.74,-1111.03,2],[93.16,-1158,2],[80.45,-1204.28,2],[66.86,-1250.32,2],[53.12,-1296.31,2],[39.38,-1342.3,2],[17.54,-1434.59,2],[-281.55,2079.95,2],[-301.61,2123.56,2],[-321.66,2167.17,2],[-630.6,287.96,2],[-603.09,248.63,2],[-575.57,209.3,2],[-548.05,169.97,2],[-493.02,91.31,2],[-883.94,-3041.67,2],[-858.42,-3001.19,2],[-834.57,-2959.62,2],[-805.08,-2921.89,2],[-205.79,2126,2],[-227.67,2168.73,2],[-686.66,263.61,2],[-988.77,-2566.73,2],[-1029.59,-2591.99,2],[-1096.64,-2657.83,2],[-1125.54,-2696.12,2],[-1155.78,-2733.39,2],[-1182.01,-2773.55,2],[-1207.79,-2814.04,2],[-1250.38,-2898.56,2],[-1287.63,-2985.85,2],[-1309.31,-3028.67,2],[-1102.23,2773.48,2],[-1102.7,2821.48,2],[-1104.73,2869.43,2],[-1107.79,2917.29,2],[-1119.45,2963.68,2],[-1164.34,3048.19,2],[270.99,208.9,2],[307.47,239.9,2],[346.51,267.66,2],[388.18,291.48,2],[433.23,308.04,2],[477.78,325.46,2],[-236.99,1440.79,2],[-222.18,1535.64,2],[-883.81,1048.36,2],[-907.55,1089.95,2],[-916.82,1136.37,2],[-904.14,1181.41,2],[-874.9,1219.27,2],[-847.53,1258.68,2],[-712.1,1392.21,2],[-673.53,1420.78,2],[-679.87,999.75,2],[-727.09,995.8,2],[-774.24,1004.81,2],[-821.38,1013.82,2],[-655.05,-530.22,2],[-644.54,-483.39,2],[-623.54,-389.71,2],[-613.04,-342.87,2],[161.11,705.58,2],[199.66,734.19,2],[238.2,762.8,2],[316.93,817.7,2],[356.83,844.39,2],[533.76,893.01,2],[589.93,969.33,2],[627.26,999.5,2],[664.59,1029.68,2],[701.91,1059.86,2],[738.31,1091.15,2],[770.31,1125.86,2],[-1084.22,238.82,2],[-1438.87,719.43,2],[-1401.48,689.34,2],[-1366.92,656.08,2],[-1332.99,622.14,2],[-1299.05,588.2,2],[-1265.11,554.25,2],[-1230.4,521.09,2],[-1195.67,487.96,2],[-1126.21,421.69,2],[-1091.94,388.09,2],[-1057.93,354.22,2],[-1023.93,320.34,2],[-989.92,286.46,2],[-1054.92,447.91,2],[-1020.24,414.73,2],[-950.87,348.36,2],[-914.85,316.86,2],[-1294.15,688.04,2],[-1329.11,720.92,2],[-1364.08,753.81,2],[-1399.04,786.69,2],[-1380.59,579.14,2],[-1417.53,609.79,2],[-1362.78,851.87,2],[-1327.46,819.37,2],[-1292.14,786.87,2],[-1257.63,753.51,2],[-644.84,497.5,2],[-674.26,535.43,2],[-703.69,573.35,2],[-733.12,611.27,2],[-788.03,689.96,2],[-817.94,727.22,2],[-859.15,751.83,2],[-901.71,773.94,2],[-944.91,794.87,2],[-991.02,807.17,2],[-1033.41,829.7,2],[-1120.46,870,2],[-1162.97,892.28,2],[-1204.99,915.49,2],[-1246.54,939.47,2],[-1290.31,959.17,2],[-1334.08,978.88,2],[-1070.66,735.02,2],[-1034.5,766.58,2],[-1089.96,-243.91,2],[-1100.22,-197.02,2],[-1121.11,-103.32,2],[-1145.56,-64.72,2],[-1186.02,-39.98,2],[-1362.63,-178.51,2],[-1355.82,-130.99,2],[-1194.71,-170.77,2],[-447.79,-986.93,2],[-487.99,-961.65,2],[-532.42,-943.48,2],[-576.83,-925.28,2],[-622.76,-913.82,2],[-669.24,-925.46,2],[-715.32,-938.87,2],[-807.5,-965.69,2],[-853.59,-979.1,2],[-892.33,-940.06,2],[-847.65,-922.51,2],[-802.97,-904.97,2],[-758.06,-888.04,2],[-712.7,-872.48,2],[-666.03,-861.27,2],[-765.71,-1043.98,2],[-719.53,-1030.9,2],[-673.35,-1017.81,2],[-627.17,-1004.72,2],[-1323.21,-1122.02,2],[-1343.9,-1079,2],[-1365.5,-1036.2,2],[-1406.83,-949.63,2],[-1430.43,-907.84,2],[-1213,-1075.7,2],[-1232.35,-1031.78,2],[-1253.72,-988.82,2],[-1275.86,-946.22,2],[-1255.01,-1113.54,2],[-1453.54,-1045.49,2],[-1407.01,-1128.85,2],[-1273.6,-833.25,2],[-1317.52,-852.61,2],[-1361.44,-871.97,2],[-1488.53,-937.43,2],[-1518.46,-974.71,2],[-1545.81,-1014.15,2],[-1569.72,-1055.77,2],[-1013.96,-1076.63,2],[-991.5,-1119.05,2],[-970.21,-1162.05,2],[-950.28,-1205.72,2],[-930.35,-1249.38,2],[-1135.88,-973.25,2],[-1179.55,-993.16,2],[-1255.36,-1145.93,2],[-1208.47,-1148.42,2],[-1164.79,-1167.95,2],[-1121.34,-1157.82,2],[-1080.63,-1132.38,2],[-998.05,-1277.89,2],[-1020.68,-1235.55,2],[-1043.3,-1193.22,2],[39.61,-924.08,2],[28.34,-970.73,2],[21.93,-1017.9,2],[5.61,-1062.39,2],[80.87,-1023.62,2],[301.47,-607.69,2],[287.57,-653.63,2],[269.43,-747.78,2],[266.02,-795.56,2],[196.02,-820.48,2],[50.81,-353.69,2],[53.65,-401.51,2],[54.47,-449.46,2],[-439.26,223.72,2],[-464.47,264.57,2],[-517.07,344.84,2],[-544.73,962.48,2],[-506.77,934.05,2],[-463,915.2,2],[-422.33,889.7,2],[-773.1,1268.8,2],[-742.12,1232.13,2],[-710.22,1196.3,2],[-673.45,1117.18,2],[-682.41,1070.02,2],[-1251.33,1547.87,2],[-1214.86,1516.66,2],[-1667.66,1526.42,2],[-1619.73,1523.84,2],[-1573.69,1516.18,2],[-1541.77,1476.57,2],[-1508.08,1442.38,2],[-1522.92,1401.14,2],[-1528.46,1354.8,2],[-1493.68,1322.15,2],[-1456.62,1291.65,2],[-1419.56,1261.15,2],[-1381.08,1232.54,2],[-1300.85,1180.32,2],[-1255.07,1165.89,2],[-1209.14,1151.99,2],[-1163.89,1136.13,2],[-1119.04,1119.03,2],[-1073.74,1103.16,2],[-1028.27,1087.79,2],[-982.8,1072.42,2],[-880.47,535.03,2],[-841.03,562.38,2],[-1058.11,1397.25,2],[-1036.46,1434.13,2],[-1037.56,1473.05,2],[-1065.89,1511.79,2],[-1243.42,1434.84,2],[-1293.13,1403.12,2],[-1331.72,1431.66,2],[-1370.32,1460.2,2],[-1408.91,1488.74,2],[-1445.88,1519.12,2],[-865.55,1648.83,2],[-832.37,1614.16,2],[-800.37,1578.38,2],[408.44,1532.34,2],[402.91,1497.9,2],[365.77,1467.49,2],[306.73,1254.66,2],[331.73,1213.69,2],[370.03,1227.92,2],[391.01,1258.45,2],[330.32,1283.01,2],[485.69,1295.13,2],[487.34,1332.98,2],[472.86,1378.75,2],[493.75,1432.89,2],[451.53,1410.04,2],[582.82,1177.97,2],[622.1,1150.38,2],[598.51,845.46,2],[576.15,802.99,2],[-694.97,2679,2],[-729.16,2645.3,2],[-763.35,2611.61,2],[-416.75,2253.64,2],[-455.99,2225.99,2],[-495.22,2198.34,2],[-508.47,2396.35,2],[-549.06,2370.72,2],[-589.64,2345.1,2],[-630.23,2319.47,2],[-647.8,2616.64,2],[-681.23,2582.19,2],[-714.66,2547.75,2],[-610.52,2435.15,2],[-648.99,2406.69,2],[-611.89,2504.31,2],[-652.46,2478.65,2],[-690.01,2450.72,2],[-430.9,2348.55,2],[-469.45,2320.03,2],[-509.76,2293.98,2],[-590.39,2241.87,2],[-766.97,2713.11,2],[-800.16,2678.43,2],[-833.35,2643.75,2],[-1012.06,2900.56,2],[-1028.31,2945.73,2],[-1055.05,2972.09,2],[-1204.82,2947.84,2],[-991.15,3049.06,2],[-889.13,2687.75,2],[-785.55,2587.72,2],[-752.71,2552.86,2],[-733.89,2508.89,2],[-721.24,2464.05,2],[259.44,1634.49,2],[117.28,1296.93,2],[75.94,1272.65,2],[-524.31,768.56,2],[-548.74,808.88,2],[-573.94,849.51,2],[-603.63,886.96,2],[-637.63,920.85,2],[-645,957.68,2],[-1376.95,1549.62,2],[-1339.33,1519.81,2],[-1301.93,1489.72,2],[-1263.29,1461.31,2],[-1006.92,997.94,2],[-1020.98,1028.89,2],[-341.18,976.08,2],[-401.77,1050.54,2],[-432.07,1087.77,2],[-461.09,1124.86,2],[-423.61,1154.85,2],[1373.43,685.17,2],[1343.71,647.48,2],[1313.96,609.8,2],[1283.9,572.38,2],[1221.29,499.67,2],[1202.17,455.72,2],[1177.54,414.63,2],[1151.72,374.17,2],[1125.9,333.7,2],[1103.41,291.32,2],[1075.98,252.32,2],[1035.59,226.82,2],[922.93,76.33,2],[886.14,45.51,2],[103.6,199.78,2],[118.3,154.09,2],[120.5,107.25,2],[89.63,73.27,2],[47.97,49.45,2],[-37.14,-336.49,2],[-30.9,-384.08,2],[-10.2,-414.07,2],[-67.21,-1580.51,2],[-49.26,-1535.99,2],[-31.31,-1491.48,2],[19.66,-1208.01,2],[-28.33,-1208.59,2],[-72.8,-1430.06,2],[-112.77,-1403.49,2],[-66.05,-2041.6,2],[-63.58,-1993.66,2],[-61.37,-1945.72,2],[-60.16,-1897.73,2],[-58.94,-1849.75,2],[32.19,-1834.57,2],[27.38,-1930.45,2],[25.06,-1978.4,2],[22.85,-2026.35,2],[-361.37,-2255.7,2],[-316.08,-2271.59,2],[-278.51,-2220.43,2],[-307.8,-2311.75,2],[-339.04,-2402.52,2],[-5.07,-2457.72,2],[-43.74,-2429.29,2],[-79.38,-2397.14,2],[-114.99,-2364.96,2],[-147.7,-2329.83,2],[-180.42,-2294.7,2],[-216.23,-2262.91,2],[-986.49,-2510.02,2],[-967.04,-2466.13,2],[-1431.49,-2879.72,2],[-1413.49,-2835.22,2],[-1390.82,-2793.11,2],[-1404.57,-2764.84,2],[-1400.07,-2717.83,2],[-1382.24,-2623.51,2],[-1352.03,-2533.43,2],[-851.15,-2881.92,2],[-1406.25,-2070.68,2],[-1164.07,-1741.9,2],[-34.03,-1718.92,2],[-22.83,-1672.43,2],[-3.6,-1628.46,2],[44.22,-1545.43,2],[72.39,-1506.56,2],[315.66,-1565.02,2],[298.37,-1609.74,2],[281.56,-1654.49,2],[267.49,-1699.95,2],[258.42,-1747.09,2],[250.16,-1794.37,2],[238.16,-1889.45,2],[246.28,-1936.75,2],[255.61,-1983.84,2],[268.75,-2029.78,2],[1213.41,-154.35,2],[1182.3,-117.79,2],[1151.2,-81.23,2],[-1088.81,2174.68,2],[-1060.48,2135.94,2],[-1032.78,2096.74,2],[-1003.67,2058.6,2],[-973.84,2020.99,2],[-944.05,1983.36,2],[-1023.65,1872.13,2],[-992.19,1908.39,2],[-886.4,2004.75,2],[-756.34,2052.57,2],[-718.57,2082.19,2],[-680.8,2111.81,2],[991.24,1478.29,2],[1288.23,1890.01,2],[1261.68,1850.01,2],[1235.1,1810.05,2],[1180.82,1730.89,2],[1151.49,1692.89,2],[1122.17,1654.89,2],[1092.22,1617.38,2],[1061.95,1580.13,2],[1031.6,1542.95,2],[1048.41,1289.56,2],[538.95,464.17,2],[585.05,453.72,2],[632.96,450.68,2],[680.86,447.65,2],[728.77,444.88,2],[817.62,471.34,2],[859.33,495.1,2],[890.82,530.32,2],[907.51,622.53,2],[899.57,669.84,2],[886.06,715.9,2],[89.55,-203.73,2],[136.43,-193.46,2],[183.04,-181.98,2],[-1043.29,680.51,2],[-253.6,675.42,2],[-287.94,642.07,2],[-723.57,-2563.29,2],[-723.11,-2515.31,2],[-722.22,-2467.32,2],[-512.09,-2264.4,2],[-464.77,-2272.47,2],[-1139.07,337.75,2],[-1068.65,274.18,2],[-1034.69,240.28,2],[238.75,436.26,2],[254.77,481.5,2],[262.02,569.79,2],[230.95,606.38,2],[199.88,642.97,2],[107.54,753.45,2],[46.58,827.61,2],[16.1,864.69,2],[-14.27,901.86,2],[-44.52,939.13,2],[-74.76,976.41,2],[-104.76,1013.88,2],[-221.21,1166.43,2],[-282.11,1240.64,2],[-312.56,1277.74,2],[-370.88,1353.91,2],[-398.41,1393.23,2],[-425.93,1432.56,2],[-453.45,1471.88,2],[-481.33,1510.96,2],[-509.37,1549.91,2],[-564.85,1628.26,2],[-592.58,1667.44,2],[-1420.94,993.35,2],[-1463.91,1014.32,2],[-1505.18,1038.42,2],[-1548.96,1057.63,2],[-1589.1,1083.95,2],[-1661.77,1146.38,2],[-1691.96,1183.7,2],[-1722.14,1221.02,2],[-1752.33,1258.34,2],[-1782.52,1295.66,2],[-1813.13,1332.62,2],[-1845.1,1368.42,2],[-1877.07,1404.22,2],[-1968.49,1432.08,2],[-2016.02,1438.83,2],[-2063.54,1445.57,2],[-2108.93,1458.6,2],[-2151.51,1480.72,2],[-2191.72,1506.71,2],[-2237.92,1519.67,2],[-2285.08,1528.57,2],[-2378.87,1516.86,2],[-2426.2,1509.75,2],[-949.6,-1633.09,2],[-1152.49,-2826.64,2],[-1104.89,-2832.77,2],[-1057.28,-2838.91,2],[-1010.13,-2847.91,2],[-1114.65,-2104.6,2],[-1098.87,-2059.26,2],[-1083.1,-2013.93,2],[-729.32,-3012.3,2],[-149.18,-976.77,2],[-196.36,-967.97,2],[-291.14,-953,2],[-338.79,-947.17,2],[-190.84,-1903.71,2],[-195.82,-1857.34,2],[-175.21,-1814.44,2],[-127.24,-1816.17,2],[-79.27,-1817.9,2],[-31.33,-1820.12,2],[64.54,-1825.23,2],[112.47,-1827.71,2],[382.44,-160.16,2],[425.09,-138.14,2],[554.11,-74.21,2],[-42.8,-1306.23,2],[-60.77,-1350.74,2],[-79.91,-1394.71,2],[-124.43,-1479.76,2],[-124.69,-1556.05,2],[-1491.12,581.85,2],[-1532.91,605.46,2],[-1498.18,652.78,2],[-1470.09,691.64,2],[-1434.22,779.28,2],[-1405.97,817.44,2],[-1344.55,891.22,2],[-951,260.32,2],[-874.38,317.93,2],[-833.38,342.86,2],[-790.15,363.71,2],[-470.71,61.82,2],[-510.61,35.13,2],[-304.35,-278.9,2],[-389.45,-162.74,2],[-417.54,-123.82,2],[-475.26,-47.13,2],[-504,-8.69,2],[-590.31,106.58,2],[-618.3,145.56,2],[-645.63,185.02,2],[-672.95,224.49,2],[-755.13,342.73,2],[-811.32,420.56,2],[-839.44,459.47,2],[-867.55,498.37,2],[-924.98,575.29,2],[-957.4,610.55,2],[-991.43,644.41,2],[-1133.82,772.98,2],[-1206.74,835.42,2],[-1245.11,864.19,2],[-1285.88,889.46,2],[-1368.8,937.82,2],[657.44,13.43,2],[706.67,148.74,2],[723.8,193.58,2],[758.73,282.99,2],[47.25,-1470.04,2],[130.57,-1580.31,2],[129.36,-1628.29,2],[127.18,-1676.24,2],[122.95,-1772.15,2],[119.1,-1868.07,2],[117.31,-1916.04,2],[113.72,-2011.97,2],[111.92,-2059.94,2],[108.37,-2107.79,2],[103.75,-2155.56,2],[104.34,-2203.33,2],[113,-2250.42,2],[124.62,-2296.99,2],[142.66,-2341.32,2],[186.63,-2426.45,2],[210.89,-2467.84,2],[233.32,-2510.27,2],[260.26,-2549.91,2],[290.69,-2586.33,2],[328.59,-2615.47,2],[359.71,-2652.01,2],[436.03,-2709.59,2],[-1074.96,1953.24,2],[-1047.31,1992.21,2],[-1014.88,2027.33,2],[7.9,1925.29,2],[37.28,1887.33,2],[67.89,1850.37,2],[84.14,1807.29,2],[149.74,1794.69,2],[133.67,1861.14,2],[-1016.38,2613.35,2],[-977.82,2641.94,2],[-938.27,2669.1,2],[-1341.29,-946.33,2],[-1253.6,-907.25,2],[-1173.7,-2009.99,2],[-1132.45,-1872.03,2],[-1118.85,-1826,2],[-1091.75,-1733.9,2],[-1078.25,-1687.84,2],[-596.73,-1016.41,2],[-558.02,-988.26,2],[-1195.25,-2430.83,2],[-1229.86,-2520.38,2],[-1283.63,-2653.95,2],[-1302.08,-2698.26,2],[-1326.29,-2739.16,2],[-1363.7,-2768.5,2],[167.72,-420.57,2],[186.81,-376.53,2],[205.7,-332.4,2],[-391.95,856.41,2],[-428.76,825.6,2],[-465.57,794.79,2],[-1333.33,64.91,2],[-1325.65,112.29,2],[-1001.26,502.17,2],[-965.17,470.53,2],[-896.7,403.34,2],[-863.32,368.85,2],[692.24,710.56,2],[738.62,720.16,2],[924.58,739,2],[971.05,751.03,2],[1017.51,763.06,2],[673.27,844.1,2],[491.67,648.05,2],[530.12,676.65,2],[565.8,708.72,2],[594.62,746.04,2],[912.13,-185.27,2],[953.41,-161.08,2],[991.2,-131.79,2],[1023.32,-96.19,2],[1108.1,-57,2],[1153.02,-40.19,2],[1197.41,-21.95,2],[1240.3,-.39,2],[550.01,778.78,2],[507.67,801.24,2],[465.94,824.96,2],[-1482.01,1492.63,2],[-638.05,-3031.85,2],[-648.89,-2191.44,2],[-607.78,-2216.05,2],[-566.49,-2240.28,2],[-536.51,-2309.65,2],[-541.63,-2357.36,2],[-545.87,-2405.17,2],[-449.08,-1577.63,2],[-474.05,-1618.63,2],[-541.67,-1620.34,2],[-1090.16,615.17,2],[-1214.4,726.66,2],[-1178.61,694.68,2],[-1142.81,662.7,2],[-1578.93,-1139.65,2],[-1563.99,-1185.17,2],[304.85,-1105.66,2],[-6.23,-1406.19,2],[83.03,1720.2,2],[-836.63,2342.38,2],[427.9,511.7,2],[595.12,106.59,2],[598.21,202.43,2],[598.43,250.43,2],[598.64,298.43,2],[-248.39,1668.16,2],[-264.53,1713.36,2],[-286.53,1755.99,2],[-310.03,1797.79,2],[-336.19,1838.04,2],[-388.52,1918.53,2],[-440.62,1999.15,2],[-466.59,2039.53,2],[-492.55,2079.9,2],[-518.52,2120.26,2],[-570.09,2201.24,2],[-622.54,2281.63,2],[-699.49,2403.32,2],[-759.71,2476.42,2],[-801.39,2500.21,2],[-843.38,2523.46,2],[-884.88,2547.57,2],[-925.95,2572.41,2],[-967.02,2597.25,2],[-1035.92,2662.25,2],[-1091.51,2740.17,2],[-341.35,822.2,2],[-1097.08,2086.5,2],[15.17,1832.53,2],[-34.87,1885.48,2],[-70.4,1853.2,2],[-425.76,2081.96,2],[-1532.77,-2127.14,2],[-1742.87,-2299.01,2],[-1708.69,-2332.71,2],[-1674.51,-2366.41,2],[-1638.44,-2375.42,2],[-1629.5,-2328.27,2],[-1620.96,-2281.03,2],[-1612.43,-2233.8,2],[-1981.03,-2336.42,2],[-1936.49,-2318.52,2],[-1891.95,-2300.62,2],[-1847.41,-2282.72,2],[-1714.88,-2226.47,2],[-1671.02,-2206.97,2],[-2876.04,1580.91,2],[-2922.26,1593.84,2],[-3014.71,1619.71,2],[-3060.99,1632.43,2],[97.12,655.33,2],[134.75,685.14,2],[-112.21,481.9,2],[-75.25,512.53,2],[-1.73,574.26,2],[-1160.24,1388.52,2],[-1124.34,1356.66,2],[-1088.44,1324.79,2],[-1052.54,1292.93,2],[-1017.03,1260.65,2],[-1035.12,1597.94,2],[-921.45,1461.57,2],[-951.82,1498.74,2],[-607.73,1707.86,2],[-882.32,2047.86,2],[-909.05,2087.73,2],[-936.18,2127.32,2],[-965.41,2165.38,2],[-994.7,2203.41,2],[-1021.96,2242.86,2],[-1047.58,2283.45,2],[-193.25,1145.3,2],[-224.57,1234.83,2],[-234.35,1281.82,2],[-243.17,1329,2],[-2309.8,-1082.46,2],[-2362.33,-1208.82,2],[-2342.73,-1168,2],[-2385.87,-1105.93,2],[-2379.08,-1153.44,2],[-2365.51,-1248.48,2],[-2327.5,-1254.19,2],[-2541.56,-1242.42,2],[-2551.88,-1195.6,2],[-2541.84,-1158.21,2],[-2497.41,-1140.04,2],[-2271.86,-1058.66,2],[-2227.24,-1040.99,2],[-478.11,1255.29,2],[-508.62,1292.35,2],[-539.12,1329.41,2],[-569.78,1366.34,2],[-600.56,1403.17,2],[-631.35,1440,2],[-705.61,1530.48,2],[-467.35,1591.9,2],[-548.14,1521.72,2],[-95.79,400.84,2],[-117.18,443.59,2],[-16.04,166.27,2],[-23.75,213.65,2],[-52.04,304.94,2],[-74.98,347.11,2],[11.94,62.01,2],[48.46,-79.5,2],[38.89,-32.46,2],[29.32,14.57,2],[85.4,-241.2,2],[94.25,-288.38,2],[106.74,-383.53,2],[-826.76,1977.25,2],[-652.49,1747.65,2],[-681.89,1785.59,2],[-711.29,1823.53,2],[-769.36,1899.98,2],[-629.74,2042.72,2],[-708.49,1987.81,2],[-747.87,1960.36,2],[-648.15,2101.24,2],[-672.18,2142.72,2],[-744.59,2225.08,2],[-776.68,2260.78,2],[-808.89,2296.37,2],[-884.69,2351.69,2],[-118.77,782.39,2],[-82.26,813.55,2],[-45.78,844.75,2],[27.79,906.41,2],[65.08,936.63,2],[-712.3,384.38,2],[-672.17,410.71,2],[-2687.23,1524.62,2],[-2779.2,1552.14,2],[-2825.19,1565.9,2],[-2470.59,1509.07,2],[-2518.55,1511.12,2],[-2566.5,1513.16,2],[-2614.46,1515.21,2],[997.61,1081.83,2],[-279.44,-173.43,2],[-246.63,-130.17,2],[-289.94,-72.65,2],[-333.61,-15.72,2],[-395.83,-15.93,2],[855.98,1017.89,2],[431.96,718.43,2],[486.19,682.15,2],[-104.54,935.36,2],[-90.1,851.64,2],[985.98,897.14,2],[1084.97,651.14,2],[661.44,518.33,2],[711.77,485.82,2],[973.36,389.74,2],[469.05,386.11,2],[287.49,-287.24,2],[317.96,-352.07,2],[341.28,-419.3,2],[377.38,-481.59,2],[506.3,-359.98,2],[460.85,-316.42,2],[348.12,-335.61,2],[-721.11,261.92,2],[-662.58,102.06,2],[-161.45,-1085.13,2],[-230.72,-1065.47,2],[-59.78,-823.46,2],[-74.46,-752.97,2],[-89.14,-682.48,2],[-103.62,-611.95,2],[-57.8,-516.18,2],[13.8,-519.19,2],[-674.28,-1069.27,2],[-702.7,-1126.08,2],[1025.63,-175.3,2],[-675.97,192.77,2],[-350.76,-1021.08,2],[774.28,-333.84,2],[777.17,-271.94,2],[720.61,-230.99,2],[634.57,-122.31,2],[658.39,-187.77,2],[664.84,-259.29,2],[670.38,-331.07,2],[-76.79,-347.34,2],[686.23,-389.2,2],[196.93,-111.58,2],[124.41,23.11,2],[210.06,-539.11,2],[252.46,-566.69,2],[555.32,-396.88,2],[459.75,-816.88,2],[460.81,-888.21,2],[360.27,-971.82,2],[404.66,-197.77,2],[-91.54,891.78,2],[642.05,678.7,2],[-100.87,-887.68,2],[259.16,-1014.94,2],[310.29,-1069.66,2],[437.39,-1007.96,2],[492.19,-961.99,2],[554.99,-935.07,2],[624.07,-950.61,2],[695.79,-948.69,2],[763.23,-959.84,2],[832.12,-968.01,2],[902.34,-954.26,2],[1007.5,-1008.79,2],[1054.74,-1059.59,2],[1110.37,-1103.97,2],[-1096.03,-696.46,2],[-1037.92,-738.89,2],[-974.13,-746.92,2],[-902.13,-747.03,2],[-776.77,-745.89,2],[118.06792,776.10805,2,145.72122],[-274.76923,1354.34673,2,151.12709],[302.73918,78.43201,2,138.58746]];function Yd(i){let e=[],t=[],s=new Uint8Array(2097152);for(let[l,c,u,f]of Xd){let h=f||i.city.height(l,c);e.push(l,h+[5.3,7.8,4.2,3.8][u],c),t.push(u);let d=(l+3072)/6-.5,m=(c+3072)/6-.5;for(let g=Math.floor(m)-4;g<=m+4;g++)for(let A=Math.floor(d)-4;A<=d+4;A++){if(A<0||g<0||A>=1024||g>=1024)continue;let p=2*(g*1024+A)+(u===1?1:0),v=Math.exp(-((A-d)**2+(g-m)**2)*(u===1?.37:.64));s[p]=Math.max(s[p],Math.round(v*(u===3?170:255)))}}let r=new vn(s,1024,1024,Nn);r.minFilter=r.magFilter=wt,r.needsUpdate=!0,J.uAccents.value=r;let a=new Et;a.setAttribute("position",new ut(e,3)),a.setAttribute("kind",new ut(t,1));let o=new Ei(a,new ft({uniforms:{...J},transparent:!0,depthWrite:!1,blending:us,vertexShader:`attribute float kind;uniform float uPx,uHaze;varying float type,fade;
 void main(){
   vec4 p=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
   type=kind;float size=(kind>2.5?6.:kind==1.?13.:10.)/(uPx*max(1.,-p.z));gl_PointSize=clamp(size,5.3,44.);
   fade=clamp(size*.37,.5,1.)*(kind>2.5?.71:1.)*(1.-uHaze*.48);
 }`,fragmentShader:`uniform float uLamps;varying float type,fade;
 void main(){
   vec2 v=gl_PointCoord*2.-1.;float d=dot(v,v);if(d>1.) discard;
   vec3 tint=type==1.?vec3(.55,.79,1.):type==2.?vec3(1.,.72,.35):vec3(1.,.45,.115);
   float g=.44*exp(-5.*d)+4.8*exp(-40.*d);
   gl_FragColor=vec4((tint*g+.5*exp(-80.*d))*fade*uLamps,1.);
 }`}));o.renderOrder=33,i.scene.add(o),i.onFrame.push(()=>{o.visible=J.uLamps.value>.012,o.visible&&i.post.reflOn&&i.city.waterInView&&i.city.lights.push(o)})}var Ml=["mini","low","medium","high"],lr={high:{dpr:2,maxPx:42e5,minScale:.72,ao:!0,refl:!0,samples:4,shadow:4096,city:1,budget:64e7,drops:9e3,dof:1},medium:{dpr:2,maxPx:3e6,minScale:.7,ao:!0,refl:!0,samples:4,shadow:2048,city:.72,budget:32e7,drops:6e3,dof:1},low:{dpr:1.5,maxPx:21e5,minScale:.65,ao:!1,refl:!1,samples:2,shadow:2048,city:.5,budget:16e7,drops:3500,dof:.8},mini:{dpr:1.5,maxPx:15e5,minScale:.55,ao:!1,refl:!1,samples:0,shadow:1536,city:.36,budget:8e7,drops:1800,dof:0}},av=()=>matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820;function Rh(i){let e=i.toLowerCase(),t=navigator.deviceMemory??8,n=navigator.hardwareConcurrency??4;return/swiftshader|llvmpipe|softpipe|basic render|software/.test(e)?"software":av()?/adreno \(tm\) (7[3-9]|8)|apple gpu|immortalis|xclipse/.test(e)&&t>=6?"low":"mini":/rtx|gtx|radeon (rx|pro)|geforce|quadro|\barc\b.*[ab]\d{3}|apple m\d/.test(e)?/mx\d{3}|gt \d{3}|gtx (7|9)\d0m/.test(e)?"medium":"high":/intel.*(hd graphics|uhd)|mali|adreno|videocore/.test(e)||n<=4||t<=4?"low":"medium"}var wl=class{constructor(e){this.en=e;let n=new qn,s=new Vn(1,1);n.index=s.index,n.setAttribute("position",s.getAttribute("position"));let r=327,a=Float32Array.from({length:4*2800},()=>(r=16807*r%2147483647)/2147483647);n.setAttribute("seed",new tn(a,4)),this.fm=new ft({transparent:!0,depthWrite:!1,uniforms:{...J,uRain:{value:0},uSnowF:{value:0},uC:{value:new k},uR:{value:1e3},uRt:{value:new k},uUp:{value:new k}},vertexShader:yn+"attribute vec4 seed; uniform float uRain,uSnowF,uR; uniform vec2 uWind; uniform vec3 uC,uRt,uUp; varying vec2 vU; varying float vA; varying float vS; void main(){ float isS=step(seed.w,uSnowF/max(uSnowF+uRain,.001)); float amt=max(uRain,uSnowF); vS=isS; float sp=mix(.55,.11,isS); float t=fract(seed.y-uTime*sp*(.85+.3*seed.w)); vec3 p=vec3(seed.x-.5,t,seed.z-.5); p.xz+=uWind*(1.-t)*mix(.10,.16,isS); p.x+=isS*sin(uTime*.9+seed.w*40.)*.012; vec3 base=floor(uC/(2.*uR))*0.; p.xz=fract(p.xz+.5-uC.xz/(2.*uR))-.5; p*=vec3(2.*uR,uR*.9,2.*uR); vec3 w=p+vec3(uC.x,uC.y-12.,uC.z); vec3 dir=normalize(mix(vec3(uWind.x*.18,-1.,uWind.y*.18),uUp*-1.,isS)); vec3 side=normalize(cross(dir,normalize(cameraPosition-w))); float L=mix(uR*.030,uR*.0034,isS),W=mix(uR*.0007,uR*.0034,isS); vec3 v=w+dir*position.y*L+side*position.x*W; vU=position.xy*2.; vA=step(seed.x*.999+.0005,amt)*smoothstep(0.,.08,t)*(1.-smoothstep(.85,1.,t)); gl_Position=projectionMatrix*viewMatrix*vec4(v,1.); }",fragmentShader:xn+"varying vec2 vU; varying float vA,vS; void main(){ float a=mix(1.-abs(vU.x),(1.-smoothstep(.1,1.,length(vU))),vS)*vA; vec3 c=mix(vec3(.72,.78,.86),vec3(.96,.97,1.),vS)*(uSkyCol*1.5+uSunCol*.12+vec3(1.,.8,.6)*uLamps*.10); gl_FragColor=vec4(c,a*mix(.34,.85,vS)); }"}),this.fall=new at(n,this.fm),this.fall.frustumCulled=!1,this.fall.renderOrder=70,e.scene.add(this.fall),this.fall.visible=!1}en;fall;fm;update(e,t){let n=this.en.rig,s=this.fm.uniforms;this.fall.visible=e+t>.01,s.uRain.value=e,s.uSnowF.value=t,s.uC.value.copy(n.focus),s.uR.value=Math.max(n.pose.dist*.31,100),s.uUp.value.setFromMatrixColumn(n.cam.matrixWorld,1),this.fall.geometry.instanceCount=Math.min(2800,lr[this.en.tier].drops)}};var qd="https://api.open-meteo.com/v1/forecast?latitude=44.4231032&longitude=39.5369484&elevation=124&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m,cloud_cover,precipitation,visibility,snow_depth&wind_speed_unit=ms&timeformat=unixtime",ov=Number(new URL(qd).searchParams.get("elevation")),lv=["now","day","sunset","night","manual"],Zd=i=>lv.includes(i)?i:"now",cv=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Moscow",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),cr=i=>cv.format(i),Jd=(i,e)=>Number.isFinite(i)&&i<=e+3e4&&e-i<27e5,Ms=(i,e,t,n)=>Number.isFinite(i)?Math.max(e,Math.min(i,t)):n;function hv(i){return Number.isInteger(i)?i===0?"clear":i===1||i===2?"cloudy":i===3?"overcast":i===45||i===48?"fog":[95,96,99].includes(i)?"storm":[71,73,75,77,85,86].includes(i)?"snow":[51,53,55,56,57].includes(i)?"drizzle":[61,63,65,66,67,80,81,82].includes(i)?"rain":"unknown":"unknown"}function uv(i,e){let t=i?.current,n=t?.time*1e3;if(i.utc_offset_seconds!==0||!Number.isInteger(t?.time)||!Jd(n,e)||!Number.isFinite(t.temperature_2m)||Math.abs(t.temperature_2m)>80||!Number.isFinite(i.latitude)||!Number.isFinite(i.longitude)||Math.abs(i.latitude-44.4231032)>.1||Math.abs(i.longitude-39.5369484)>.14)throw Error("weather response");if(!Number.isFinite(t.cloud_cover)||!Number.isFinite(t.wind_speed_10m)||!Number.isFinite(t.weather_code)||i.current_units?.wind_speed_10m&&i.current_units.wind_speed_10m!=="m/s")throw Error("incomplete model");let s=i.current_units,r={weather_code:"wmo code",time:"unixtime",interval:"seconds",temperature_2m:"°C",cloud_cover:"%",precipitation:"mm",wind_speed_10m:"m/s",wind_direction_10m:"°",visibility:"m",snow_depth:"m"};if(![t.wind_direction_10m,t.precipitation,t.snow_depth,t.visibility].every(Number.isFinite)||t.visibility<0||t.snow_depth<0||t.precipitation<0||t.wind_direction_10m<0||t.wind_direction_10m>360||!s||Object.entries(r).some(([l,c])=>s[l]!==c)||!Number.isFinite(i.elevation)||Math.abs(i.elevation-ov)>2||t.cloud_cover<0||t.cloud_cover>100||t.wind_speed_10m<0||t.wind_speed_10m>100||!Number.isInteger(t.weather_code)||t.interval<60||t.interval>3600||!Number.isFinite(t.interval))throw Error("invalid model");let a=hv(t.weather_code);if(a==="unknown")throw Error("invalid weather code");let o=Ms(t.precipitation,0,180,0)*3600/Ms(t.interval,60,3600,900);return{t:n,grid:[i.latitude,i.longitude,i.elevation],tempC:t.temperature_2m,wx:a,cloud:Ms(t.cloud_cover,0,100,30)/100,visibilityM:Ms(t.visibility,10,12e4,a==="fog"?900:18e3),windMps:Ms(t.wind_speed_10m,0,80,3),windDir:Ms(t.wind_direction_10m,0,360,230),snowDepthM:Ms(t.snow_depth,0,6,0),precipMm:t.precipitation,interval:t.interval,precipMmH:o,snowMmH:a==="snow"?o:0}}function Kd(i,{load:e=fetch,now:t=Date.now}={}){let n=null,s=null,r=0,a=!1,o=!1;function l(){return Jd(n?.t,t())?n:null}function c(){o=!1,s&&(s.abort(),s=null,r=0)}async function u(){if(!o||s||t()<r)return;let f=new AbortController;s=f,r=t()+6e5,a=!1;let h=setTimeout(()=>{s===f&&(s=null,f.abort(),n=null,a=!0,i())},8e3);try{let d=await e(qd,{signal:f.signal,credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store"});if(!d.ok)throw Error("HTTP");let m=uv(await d.json(),t());s===f&&!f.signal.aborted&&(n=m,a=!1)}catch{s===f&&(a=!0,n=null)}finally{clearTimeout(h),s===f&&(s=null,i())}}return{clear(){c(),n=null,a=!1,r=0},start(){return o=!0,u()},poll:u,stop:c,value:l,failed:()=>a||!!(n&&!l()),retry(){if(!s)return r=0,u()}}}var ws=6e4,jd=180*ws,Th=i=>new Date(i+jd).toISOString().slice(0,10),fv=i=>Math.floor((i+jd)/ws)%1440,Vl=i=>Date.parse(i+"T00:00:00+03:00"),dv="2026-06-18";function Ih(i){return/^20[2-9][0-9]-\d\d-\d\d$/.test(i)&&Number.isFinite(Vl(i))&&Th(Vl(i))===i}var Sl;function Bh(i){if(Sl?.day===i)return Sl;let e=Vl(i);function t(n,s,r){let a=n*3600,o=s*3600;for(;o-a>1;){let l=Math.floor((a+o)/2);or(e+l*1e3).sun.alt>=-.833===r?o=l:a=l}return Math.round(o/60)}return Sl={day:i,start:e,rise:t(0,12,!0),set:t(12,24,!1)},Sl}function $d(i,e){let t=Zd(i.get("light")||"day"),n=i.get("date"),s=i.get("time"),r=Ih(n)?n:["day","sunset","night"].includes(t)?dv:Th(e),a=/^([01]\d|2[0-3]):[0-5]\d$/.test(s)?Number(s.slice(0,2))*60+Number(s.slice(3)):720;return{mode:t,day:r,minutes:a,weather:Object.hasOwn(eA,i.get("weather"))?i.get("weather"):"auto"}}var eA={auto:null,clear:{cloud:.025,visibilityM:42e3,windMps:1.6},cloudy:{cloud:.84,visibilityM:18e3,windMps:6},fog:{cloud:.91,visibilityM:450,windMps:1},rain:{cloud:.99,visibilityM:3800,windMps:9,precipMmH:5.5},snow:{cloud:.94,visibilityM:2500,windMps:4,precipMmH:2,snowMmH:2,snowDepthM:.095}};function tA(i,e,t){let n=i.mode==="now",s=n?Th(e):i.day,{start:r,rise:a,set:o}=Bh(s),l=n?fv(e):i.mode==="sunset"?o-16:i.mode==="night"?1350:i.mode==="day"?805:i.minutes,c=n?e:r+ws*l,u=n&&i.weather==="auto"&&!!t,f=i.weather!=="auto",h=u?t:f?{...eA[i.weather],wx:i.weather,windDir:288}:{cloud:n?.27:i.mode==="day"?.065:.23,windDir:275,visibilityM:n?21e3:4e4,windMps:n?3:2.6},d=Math.max(0,(h.precipMmH||0)-(h.snowMmH||0));return{ms:c,day:s,m:l,real:n,live:u,sample:f,w:h,rise:a,set:o,wet:Math.min(.94,Math.sqrt(d)*.51+(h.wx==="fog"?.32:0)),snow:Math.min(.95,Math.sqrt((h.snowDepthM||0)*6)),rain:d}}function nA(i,e){i.set("light",e.mode),e.mode!=="now"?i.set("date",e.day):i.delete("date"),e.mode==="manual"?i.set("time",cr(Vl(e.day)+e.minutes*ws)):i.delete("time"),e.weather==="auto"?i.delete("weather"):i.set("weather",e.weather)}var xt=i=>document.querySelector(i),Cl=i=>[...document.querySelectorAll(i)],Ut=(i,e)=>document.documentElement.lang==="ru"?i:e,Av={now:["Сейчас","Now"],day:["День","Day"],sunset:["Закат","Sunset"],night:["Ночь","Night"],manual:["Вручную","Custom"],auto:["Авто","Auto"],clear:["Ясно","Clear"],cloudy:["Облачно","Cloudy"],overcast:["Пасмурно","Overcast"],fog:["Туман","Fog"],rain:["Дождь","Rain"],drizzle:["Морось","Drizzle"],snow:["Снег","Snow"],storm:["Гроза","Storm"],no:["Без данных","No data"],loading:["Обновление…","Updating…"],title:["Время и погода","Time & weather"],close:["Закрыть","Close"],play:["Смотреть закат","Play sunset"],pause:["Пауза","Pause"],date:["Дата в Хадыженске","Date in Khadyzhensk"],time:["Местное время в Хадыженске","Local time in Khadyzhensk"]},sn=i=>Ut(...Av[i]),iA={sun:"M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",moon:"M20 15a9 9 0 0 1-11-11A9 9 0 1 0 20 15Z",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 11.6.1A4 4 0 1 1 18 17Z",rain:"M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11.6.1A4 4 0 1 1 18 14ZM8 17l-2 4m7-4-2 4m7-4-2 4",close:"M6 6l12 12M6 18 18 6",snow:"M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3"},Rl=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Tl=(i,e)=>{i.title=e,i.setAttribute("aria-label",e)},sA=(i,e)=>i.setAttribute("aria-pressed",String(e)),rA=(i,e)=>cr(Bh(i).start+ws*e),Fh=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+i+'"/></svg>';function aA(i,e,t,n){let s=t.searchParams,r=$d(s,Date.now());r.day=Gd(r.day),s.has("season")&&!s.has("light")&&(r.mode="day");let a=Wd(O=>{r.day=O,r.weather="auto",(r.mode==="now"||r.mode==="manual")&&(r.mode="day"),Q(),T()},!0),o=xt("#atmos"),l=xt("#air"),c=xt("#hours"),u=xt("#date"),f=xt("#play"),h=Kd(I),d=()=>!l.hidden,m=!1,g=!1,A=null,p="",v="",_=0,y,E=0,M=0,x=0,b="living-city.khadyzhensk.weather";try{m=localStorage.getItem(b)==="on"}catch{}let V=()=>r.mode==="now"&&r.weather==="auto"&&m&&navigator.onLine&&!document.hidden;Yd(i),J.uTrafficOn.value=0,J.uTide.value=0;function R(){let{w:O,ms:P,m:j,wet:G,snow:K,rain:ee}=y,de=or(P).sun,Se=[Math.floor(P/ws),O.t,O.wx,O.cloud,O.windMps,O.windDir,O.visibilityM,ee,K,O.snowMmH,y.live,r.weather,r.mode,e.matches].join();if(v===Se)return de;v=Se;let L=Al(y.day,Tn.id);J.uFlower.value=L.flower;let B=y.real||y.sample?K:L.snow,{alt:H,night:te}=Qd(P,O,{...L,snow:B,wet:G}),Z=Rl(-8,-2,H)*(1-Rl(2,12,H))*(1-Rl(.4,.92,O.cloud));return J.uHour.value=j/60,J.uLamps.value=Math.max(J.uLamps.value,.38*Z),J.uSunCol.value.multiplyScalar(1-.09*Z),J.uHorizon.value.x+=.09*Z,J.uFogCol.value.x+=.18*Z,J.uHaze.value+=.085*Z,J.uGndCol.value.x+=.105*Z,J.uHaze.value+=.018+.056*Z,J.uFogDen.value+=79e-6+37e-6*Z,J.uSkyCol.value.z+=.033*te,J.uSkyCol.value.y+=.037*te,J.uSkyCol.value.x+=.013*te,J.uSkyCol.value.z*=1+.04*Z+.36*te,J.uHorizon.value.y+=.085*Z,J.uSkyCol.value.y+=.092*Z,J.uFogCol.value.y+=.083*Z,J.uFogCol.value.x+=.1*Z,J.uGndCol.value.y+=.042*Z,J.uSkyCol.value.x+=.165*Z,J.uSkyCol.value.x+=.006*te,J.uSkyCol.value.y+=.012*te,J.uSkyCol.value.z+=.021*te,J.uFogDen.value=Math.min(41e-5,J.uFogDen.value*(.66+.2*Z+.34*J.uHaze.value)),J.uHaze.value=Math.min(.64,J.uHaze.value),J.uHorizon.value.x+=.16*Z,J.uFogCol.value.z+=.047*te,J.uSkyCol.value.x+=.012*te,J.uSkyCol.value.z+=.022*te,i.night=te,i.soft=.62*Rl(12,1,H),i.exposure=1+.57*Z+.7*te,i.lightRevision++,i.sDirty=!0,E=e.matches?0:Math.min(.83,Math.sqrt(ee)*.56),M=e.matches?0:Math.min(.86,Math.sqrt(O.snowMmH||0)*.62),!A&&E+M>.01&&(A=new wl(i)),A?.update(E,M),s.has("inspect")&&Object.assign(o.dataset,{alt:H,az:de.az,lamps:J.uLamps.value,wet:G,snow:B,wind:O.windMps,cloud:O.cloud,night:te,ms:P,model:y.live?O.t:"",drops:E+M}),de}function I(){let O=Date.now();y=tA(r,O,V()?h.value():null);let{w:P,real:j,ms:G,m:K,live:ee,sample:de,rise:Se,set:L,day:B}=y,H=R(),te=cr(G),Z=document.documentElement.lang,le=[Z,B,te,r.mode,r.weather,ee,P.t,m,navigator.onLine,h.failed(),g].join();if(p===le)return;p=le,a(B,{...Al(B,Tn.id),snow:J.uSnow.value},j),o.hidden=!1,o.dataset.mode=r.mode,o.dataset.weather=ee?"model":de||!j?"preset":"fallback",document.body.dataset.night=String(H.alt<-4);let Ge=new Intl.NumberFormat(Z,{maximumFractionDigits:1}).format,ye=P.wx==="snow"?"snow":["rain","drizzle","storm"].includes(P.wx)?"rain":P.cloud>.58?"cloud":H.alt<0?"moon":"sun";xt("#symbol").innerHTML=Fh(iA[ye]),xt("#clock").textContent=xt("#local").textContent=te,xt("#clock").dateTime=te;let je=Ut("МСК","MSK");xt("#msk").textContent=je;let Qe=g?Ut("Закат ▸","Sunset ▸"):ee?Ge(P.tempC)+" °C · "+sn(P.wx):de?sn(P.wx)+" · "+Ut("сцена","scene"):j?m?h.failed()||!navigator.onLine?sn("no"):sn("loading"):Ut("Сейчас · МСК","Now · MSK"):sn(r.mode)+" · "+Ut("сцена","scene");xt("#skytext").textContent=Qe,xt("#smallmode").textContent=g?"▶ "+sn("sunset"):ee?Ge(Math.round(P.tempC))+" °C":sn(de?P.wx:r.mode),xt("#prettydate").textContent=new Intl.DateTimeFormat(Z==="ru"?"ru-RU":"en-GB",{timeZone:"Europe/Moscow",day:"numeric",month:"short",year:"numeric"}).format(G).replace(/ г\.$/,""),xt("#west").textContent=Ut("Вид на запад","Look west"),o.dataset.playing=String(g),Tl(o,sn("title")+" · "+te+" "+je+" · "+Qe),xt("#airtitle").textContent=sn("title"),Tl(xt("#airclose"),sn("close")),xt("#airclose").innerHTML=Fh(iA.close);for(let $e of Cl("[data-light]"))$e.textContent=sn($e.dataset.light),sA($e,$e.dataset.light===r.mode);for(let $e of Cl("[data-wx]"))$e.textContent=sn($e.dataset.wx),sA($e,$e.dataset.wx===r.weather);xt("#conditions").textContent=Ut("Погода","Weather"),c.value=K,c.setAttribute("aria-valuetext",te),Tl(c,sn("time")),Tl(u,sn("date")),u.lang=Z,u.value!==B&&(u.value=B),xt("#rise").textContent=Ut("Восход ","Sunrise ")+rA(B,Se),xt("#set").textContent=Ut("Заход ","Sunset ")+rA(B,L),c.style.setProperty("--rise",Se/14.4+"%"),c.style.setProperty("--set",L/14.4+"%"),f.innerHTML=Fh(g?"M8 5v14m8-14v14":"M8 5l11 7-11 7Z")+sn(g?"pause":"play");let Le=ee?Ut("Модель для района Хадыженска","Khadyzhensk area model")+" · "+cr(P.t)+" "+je+" · "+Ge(P.tempC)+" °C · "+sn(P.wx)+" · "+Ge(P.windMps)+Ut(" м/с"," m/s"):de?Ut("Погода задана вручную. Для данных модели выбери «Сейчас» и «Авто».","Weather is simulated. Choose Now and Auto for model data."):j?m?!navigator.onLine||h.failed()?Ut("Нет свежих данных. Свет следует местному времени. Погода условная.","No fresh data. Lighting uses local time. Weather is simulated."):Ut("Запрашиваем модель для центра Хадыженска…","Requesting Khadyzhensk model…"):Ut("Свет по местному времени. Погода условная. Можно подключить модель для центра Хадыженска.","Light follows local time. Weather is simulated. You can connect the Khadyzhensk model."):Ut("Свет по выбранной дате. Погода условная. Для данных модели выбери «Сейчас».","Simulated weather for the selected date. Choose Now to use model data.");xt("#wstatus").textContent=Le,xt("#source").textContent=ee?"Open-Meteo · "+Ut("модель","model"):"Open-Meteo ↗",xt("#watch").classList.toggle("live",ee),xt("#play").setAttribute("aria-pressed",String(g)),xt("#connect").textContent=m?Ut("Отключить модель","Disable model"):Ut("Включить погоду","Enable weather"),xt("#wxRetry").textContent=Ut("Повторить","Retry"),xt("#connect").hidden=!(j&&!de),xt("#wxRetry").hidden=!(j&&!de&&m&&h.failed()&&navigator.onLine)}function U(){s.delete("season"),nA(s,r);try{history.replaceState(null,"",t.href)}catch{}}function Q(){g=!1,V()?h.start():h.stop(),U(),I()}document.addEventListener("keydown",O=>{O.key==="Escape"&&d()&&(O.preventDefault(),T(),o.focus({preventScroll:!0}))}),document.addEventListener("pointerdown",O=>{d()&&!l.contains(O.target)&&!o.contains(O.target)&&!O.target.closest("#lang")&&T()});function T(){l.hidden=!0,o.setAttribute("aria-expanded","false"),document.body.classList.remove("showair")}o.onclick=()=>{if(d()){T();return}n(),l.hidden=!1,o.setAttribute("aria-expanded","true"),document.body.classList.add("showair"),l.scrollTop=0,I()},xt("#airclose").onclick=()=>{T(),o.focus({preventScroll:!0})};for(let O of Cl("[data-light]"))O.onclick=()=>{r.day=y.day,r.mode=O.dataset.light,r.mode==="now"&&(r.weather="auto"),Q()};for(let O of Cl("[data-wx]"))O.onclick=()=>{r.weather=O.dataset.wx,Q()};c.oninput=()=>{Object.assign(r,{mode:"manual",minutes:Number(c.value),day:y.day}),Q()},u.onchange=()=>{if(!Ih(u.value)){u.value=y.day;return}r.mode==="now"&&(r.mode="manual",r.minutes=y.m),r.day=u.value,Q()},f.onclick=()=>{if(g){Q();return}Object.assign(r,{mode:"manual",day:y.day,minutes:y.set-35}),h.stop(),g=!0,_=performance.now(),U(),I(),T()},xt("#connect").onclick=()=>{m=!m;try{localStorage.setItem(b,m?"on":"off")}catch{}m||h.clear(),Q()},xt("#wxRetry").onclick=()=>{V()&&(h.retry(),I())};function z(){document.hidden&&g&&(g=!1,U()),V()?h.start():h.stop(),I()}return document.addEventListener("visibilitychange",z),addEventListener("offline",()=>{h.clear(),I()}),addEventListener("online",z),addEventListener("pagehide",()=>h.stop()),addEventListener("pageshow",z),e.addEventListener("change",I),setInterval(()=>{document.hidden||(V()&&h.poll(),I())},1e3),i.onFrame.push(()=>{let O=performance.now();if(i.animateSky=g||E+M>.01,!!i.skyReady()){if(g){let P=Math.min(75,Math.floor((O-_)/270)),j=y.set-35+P;j!==r.minutes&&(r.minutes=j,P===75&&(g=!1),I(),U())}A&&E+M>.01&&!document.hidden&&(A.update(E,M),O-x>=(i.tier==="mini"?95:45)&&(x=O,i.lightRevision++))}}),z(),{hide:T,open:d,refresh:I,state:r,get snapshot(){return y}}}var Il=class{anchor;age=0;update(e,t,n,s,r){if(!e){this.anchor=void 0,this.age=0;return}let a=this.anchor;return(!a||r||++this.age>=12||Math.abs(t-a.az)>=12||Math.abs(s-a.count)>3||n-a.built>6||n<a.built)&&(this.age=0,this.anchor={az:t,built:n,count:s}),this.anchor}};function oA(i,e,t,n,s){let r=Math.min(Math.max(420,i*.44),14e3)*Math.max(1,n*.62),a=e*Math.PI/180,o=Math.cos(a),l=Math.sin(a),c={radius:r,shift:o*r*.3};if(!s||i>=900)return c;let u=Math.tan(t*Math.PI/360),f=i*u/(l+u*o),h=i*u/Math.max(.001,l-u*o),d=(h-f)*.5,m=h*l*n,g=Math.hypot((h+f)*.5,m)*1.13+16,A=Math.min(1,Math.max(0,(i-620)/280)),p=Math.min(r,Math.max(52,g)),v=p+(r-p)*A*A*(3-2*A),_=Math.min(1,Math.max(0,(v/r-.65)/.35)),y=_*_*(3-2*_);return{radius:v,shift:Math.min(d,v*.58)*(1-y)+y*c.shift}}function lA(i,e){return Math.min(55e-6,2*i/e*.36/(6*i+3990))}function cA(i,e){let t=i.packs.map(()=>({size:0,ranges:[],full:!1}));for(let[u,f,h]of Object.values(i.index))t[u].size=Math.max(t[u].size,f+h);let n=(u,f,h)=>u.find(d=>d.start<=f&&h<=d.end),s=new Map,r=!0;function a(u){let f=new Map;for(let{kind:h,tx:d,ty:m}of u){let g=i.index[h+"/"+d+"_"+m+".bin"];if(!g)continue;let[A,p,v]=g;n(t[A].ranges,p,p+v)||(f.has(A)||f.set(A,[]),f.get(A).push({start:p,end:p+v}))}for(let[h,d]of f){let m=[],{ranges:g}=t[h];d.sort((A,p)=>A.start-p.start);for(let A of d){let p=m.at(-1);p&&A.start-p.end<=10*1024&&!g.some(v=>v.start>=p.end&&v.end<=A.start)?p.end=A.end:m.push(A)}f.set(h,m)}if(s=f,r&&f.size&&(r=!1,f.size<=5))for(let[h,d]of f){if(d.length!==1)continue;let{start:m,end:g}=d[0];o(h,m,g).pending.catch(()=>{})}}function o(u,f,h){let d=t[u],m=d.size,g=n(d.ranges,f,h);if(g)return g;let A={start:f,end:h};return d.ranges.push(A),A.pending=(async()=>{let p=f>0||h<m;if(p&&d.probe&&!d.ranged){let _=d.probe;try{let y=await _.pending;if(y.byteLength===m)return A.start=0,A.end=m,y}catch{}if(d.full)return o(u,0,m).pending.then(y=>y.slice(f,h))}p&&!d.probe&&(d.probe=A);let v=await e(i.packs[u],p?{headers:{Range:"bytes="+f+"-"+(h-1)}}:{});if(v.status===200){let _=await v.arrayBuffer();if(_.byteLength!==m)throw Error("Truncated pack");return A.start=0,A.end=m,d.ranges=[A],_}if(p&&v.status===206&&v.headers.get("Content-Range")==="bytes "+f+"-"+(h-1)+"/"+m){let _=await v.arrayBuffer();if(_.byteLength===h-f)return d.ranged=!0,_}throw Error("Invalid pack response "+v.status)})().catch(p=>{if(d.ranges=d.ranges.filter(v=>v!==A),f===0&&h===m)throw p;return d.full=!0,o(u,0,m).pending.then(v=>v.slice(f,h))}),A}async function l(u,f=!1){let h=u.split("?")[0].split("/city/").pop(),d=i.index[h];if(!d)throw Error("Unknown tile "+h);let[m,g,A]=d,p=t[m],v=n(p.ranges,g,g+A);if(!v){if(f){!p.full&&!p.ranges.some(E=>E.start<g+A&&g<E.end)&&await o(m,g,g+A).pending;return}let y=n(s.get(m)||[],g,g+A);v=!p.full&&y?o(m,y.start,y.end):o(m,0,p.size)}return(await v.pending).slice(g-v.start,g-v.start+A)}function c(u){t[u]&&o(u,0,t[u].size).pending.catch(()=>{})}return{bytes:l,plan:a,join:c}}var{bytes:Uh,plan:pv,join:mv}=cA(MAP_FILES,async(i,e)=>{let t=window.__lcStart;if(t?.path===i&&!e.headers){delete window.__lcStart;let n=await t.response;if(n?.status===200)return n}return fetch(new URL(i,document.baseURI),e)});window.__lcStart?.path===MAP_FILES.packs[1]&&mv(1);function hA(i){return new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")))}async function kn(i){return hA(await Uh(i))}kn.plan=pv;kn.warm=async(i,e,t)=>{let n=Math.floor(i/1e3),s=Math.floor(-e/1e3);for(let r of["g","b"]){let a=r+"/"+n+"_"+s+".bin",o=MAP_FILES.index[a];if(!(!t()||!o||o[2]>245760))try{await Uh("/city/"+a,!0)}catch{}}};var gv="const fetch = async b => ("+hA.toString()+`)(b);
var m=(o,s,e,r)=>{let n=new Int16Array(e*r);for(let t=0;t<r;t++){let a=s+t*2*e,c=a+e,i=0;for(let u=0,y=t;u<e;u++,y+=r){let f=o[a+u]|o[c+u]<<8;i=i+(f>>>1^-(f&1))|0,n[y]=i}}return n},A=(o,s,e,r)=>{let n=new Uint8Array(e*r);for(let t=0;t<r;t++){let a=0,c=s+t*e;for(let i=0,u=t;i<e;i++,u+=r)a=a+o[c++]&255,n[u]=a}return n},U=(o,s,e)=>{let r=new Uint16Array(e),n=0;for(let t=0;t<e;t++){let a=o[s+t]|o[s+e+t]<<8;n=n+(a>>>1^-(a&1))&65535,r[t]=n}return r},b=(o,s,e)=>{let r=new Uint32Array(e),n=0;for(let t=0;t<e;t++){let a=(o[s+t]|o[s+e+t]<<8|o[s+2*e+t]<<16|o[s+3*e+t]<<24)>>>0;n=n+(a>>>1^-(a&1))|0,r[t]=n}return r};function l(o){let s=new DataView(o);if(s.getUint32(0)!==1279415346)throw new Error("unknown tile format");let e=s.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(o,8,e))),n=new Uint8Array(o),t=8+e,a={};for(let[c,[i,u,y,f]]of Object.entries(r.s))a[c]=y==="i2"?m(n,t+i,u/f,f):y==="u1"?A(n,t+i,u/f,f):y==="u2"?U(n,t+i,u):b(n,t+i,u);return delete r.s,{head:r,s:a}}var d=postMessage;onmessage=async o=>{let{id:s,url:e}=o.data;try{let r=await fetch(e);if(!r.ok)throw new Error(String(r.status));let{head:n,s:t}=l(await r.arrayBuffer()),a=0,c=Object.values(t).map(i=>(a+=i.byteLength,i.buffer));d({id:s,head:n,s:t,bytes:a},c)}catch(r){d({id:s,error:String(r)})}};
`,vv=URL.createObjectURL(new Blob([gv],{type:"text/javascript"})),Bl=class extends Worker{constructor(){super(vv,{type:"module"})}async postMessage({id:e,url:t}){try{let n=await Uh(t);super.postMessage({id:e,url:n},[n])}catch(n){this.dispatchEvent(new MessageEvent("message",{data:{id:e,error:String(n)}}))}}};var Fl=class{kernel;xy=new Float32Array(0);vp=new qe;matrix=new qe;width=0;height=0;start(e,t,n){this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.width=t,this.height=n}get bytes(){return this.xy.byteLength}compact(e,t,n,s=4){let r=t.index,a=r.array,o=Math.min(a.length,t.drawRange.count);if(o<1800||t.drawRange.start!==0)return!1;let l=this.matrix.multiplyMatrices(this.vp,n).elements,c=this.width,u=this.height,f=2*(e.length/s);this.xy.length<f&&(this.xy=new Float32Array(2**Math.ceil(Math.log2(f))));let h=this.xy;for(let g=0,A=0;g<e.length;g+=s,A+=2){let p=Math.max(-32767,e[g]),v=Math.max(-32767,e[g+1]),_=Math.max(-32767,e[g+2]),y=l[3]*p+l[7]*v+l[11]*_+32767*l[15];if(y<32767){h[A]=h[A+1]=NaN;continue}let E=.5/y;h[A]=c*(.5+E*(l[0]*p+l[4]*v+l[8]*_+32767*l[12]))-.5,h[A+1]=u*(.5+E*(l[1]*p+l[5]*v+l[9]*_+32767*l[13]))-.5}let d=this.kernel?.(h,f,a,o,c,u),m=d??0;if(d===void 0)for(let g=0;g<o;g+=3){let A=a[g]*2,p=a[g+1]*2,v=a[g+2]*2,_=h[A],y=h[A+1],E=h[p],M=h[v],x=h[p+1],b=h[v+1],V=Math.max(0,Math.ceil(Math.min(_,E,M)-.125)),R=Math.min(c-1,Math.floor(Math.max(_,E,M)+.125));if(V>R)continue;let I=Math.max(0,Math.ceil(Math.min(y,x,b)-.125)),U=Math.min(u-1,Math.floor(Math.max(y,x,b)+.125));if(!(I>U)){if(V===R&&U===I){let Q=(E-_)*(U-y)-(x-y)*(V-_),T=(M-E)*(U-x)-(b-x)*(V-E),z=(_-M)*(U-b)-(y-b)*(V-M),O=.125*(Math.max(_,E,M)-Math.min(_,E,M)+Math.max(y,b,x)-Math.min(y,b,x))+.04;if(Math.min(Q,T,z)<-O&&Math.max(Q,T,z)>O)continue}a[m++]=a[g],a[m++]=a[g+1],a[m++]=a[g+2]}}return m===o?!1:(t.setDrawRange(0,m),m&&(r.clearUpdateRanges(),r.addUpdateRange(0,m),r.needsUpdate=!0),!0)}};function xv(i,e){let t=i+32e3,n=32e3-e;if(t<0||n<0||t>=64e3||n>=64e3)return 0;let s=t%16e3,r=n%16e3;return s<32||r<32||s>15968||r>15968?0:1<<(t/16e3|0)+4*(n/16e3|0)}function yv(i,e,t){i.userData.sampleBytes=e.byteLength,i.userData.sample=(n,s)=>{n.compact(e,i,s)&&t()}}function Dh(i,e){return xv(i[e*4],i[e*4+2])}function uA(i,e,t,n=0){let s=i.index.array;if(s.length<2400)return;let r=i.getAttribute("pos4").array,a=new Uint8Array(s.length/3),o=new Uint8Array(a.length),l=new Uint8Array(64);l.fill(1);let c=Array.from({length:64},()=>new Ot),u=new k,f=A=>Math.max(0,Math.min(7,(A+32e3)/8e3|0)),h=0;for(let A=0;A<s.length;A+=3){let p=Dh(r,s[A])&Dh(r,s[A+1])&Dh(r,s[A+2]);if(a[A/3]=p?31-Math.clz32(p):16,h|=p,t===void 0)continue;let v=s[A]*4,_=f(r[v])+f(r[v+2])*8;o[A/3]=_;for(let y=A;y<A+3;y++){let E=s[y]*4;c[_].expandByPoint(u.set(t+r[E]/16,r[E+1]/16,n+r[E+2]/16))}}if(!h&&t===void 0)return;for(let A of c)A.isEmpty()||A.expandByVector(u.set(4,160,4));let d=s.slice(),m=new Mt(d,1).setUsage(mn);i.setIndex(m),i.userData.extra=d.byteLength+a.byteLength+o.byteLength+l.byteLength,e&&(i.userData.fullCaster=s.length);let g=0;t===void 0&&yv(i,r,()=>{g=-1}),i.userData.maskRange=(A,p)=>{A&=h;let v=A!==g;for(let E=0;E<64;E++){let M=+(!p||c[E].isEmpty()||p.intersectsBox(c[E]));M!==l[E]&&(l[E]=M,v=!0)}if(!v)return;g=A;let _=0,y=s.length;for(let E=0;E<a.length;E++){let M=!l[o[E]]||A&1<<a[E],x=M?y-=3:_,b=E*3;d[x]=s[b],d[x+1]=s[b+1],d[x+2]=s[b+2],M||(_+=3)}i.setDrawRange(0,_),m.clearUpdateRanges(),!e&&_&&m.addUpdateRange(0,_),m.needsUpdate=!0}}function fA(i,e){let t=0,{min:n,max:s}=i;for(let r of e.planes){let{x:a,y:o,z:l}=r.normal;t=Math.max(t,-(r.constant+a*(a<0?n.x:s.x)+o*(o<0?n.y:s.y)+l*(l<0?n.z:s.z)))}return t}function dA(i,e,t){let n=fA(i,e);if(n<=0||n>120)return 1/0;let s=fA(i,t)-n;return s>.08&&s<80&&n<=2.5*s?n/s:1/0}var _v=new Float64Array(24),Ev=new Float64Array(24);function AA(i,e){if(!e)return!0;let[t,n,s,r,a,o]=e,l=_v,c=Ev,u=8;l[0]=t,l[1]=s,l[2]=r,l[3]=s,l[4]=r,l[5]=o,l[6]=t,l[7]=o;for(let f of i.planes){let{x:h,y:d,z:m}=f.normal,g=f.constant+d*(d<0?n:a)+.01,A=l[u-2],p=l[u-1],v=h*A+m*p+g,_=0;for(let E=0;E<u;E+=2){let M=l[E],x=l[E+1],b=h*M+m*x+g;if(v<0!=b<0){let V=v/(v-b);c[_++]=A+V*(M-A),c[_++]=p+V*(x-p)}b>=0&&(c[_++]=M,c[_++]=x),A=M,p=x,v=b}if(!_)return!1;u=_;let y=l;l=c,c=y}return!0}var Ul=class{batch=new Ei(new Et,ll);last=[];next=[];buffer=new Mt(new Float32Array(3*256),3).setUsage(mn);constructor(e){this.batch.renderOrder=30,this.batch.visible=!1,this.batch.frustumCulled=!1,this.batch.name="street lights",this.batch.geometry.setAttribute("position",this.buffer),e.add(this.batch)}add(e){this.next.push(e)}finish(){let e=this.next;if(this.batch.visible=e.length>0,e.length!==this.last.length||e.some((t,n)=>t!==this.last[n])){let t=e.reduce((s,r)=>s+r.geometry.attributes.position.count,0);t>this.buffer.count&&(this.batch.geometry.dispose(),this.buffer=new Mt(new Float32Array(3*Zr.ceilPowerOfTwo(t)),3).setUsage(mn),this.batch.geometry.setAttribute("position",this.buffer));let n=0;for(let s of e){let r=s.geometry.attributes.position.array,a=s.position.x,o=s.position.z;for(let l=0;l<r.length;l+=4)this.buffer.setXYZ(n++,a+r[l]/16,r[l+1]/16,o+r[l+2]/16)}this.batch.geometry.setDrawRange(0,n),n&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,n*3),this.buffer.needsUpdate=!0),this.next=this.last,this.last=e}this.next.length=0}get bytes(){return this.buffer.array.byteLength}};function Ph(i){let e=[];for(let s of i)for(let r=0;r<s.length;r+=4)e.push({v:s,i:r,at:(r+2)/s.length});e.sort((s,r)=>s.at-r.at);let t=new Int16Array(e.length*4),n=new Float64Array(e.length);for(let s=0;s<e.length;s++){let r=e[s];n[s]=r.at;for(let a=0;a<4;a++)t[4*s+a]=r.v[r.i+a]}return{data:t,count:s=>{let r=0,a=n.length;for(;r<a;){let o=r+a>>>1;n[o]<=s?r=o+1:a=o}return r}}}function pA(i,e,t){let{data:n,count:s}=Ph(i),r=()=>new tn(new Int16Array(n.length),4,!0).setUsage(mn),a=r(),o=r(),l=new Ot,c=new k,u=new Ft;for(let v=0;v<n.length;v+=4)l.expandByPoint(c.set(n[v]/16,n[v+1]/16,n[v+2]/16));let f=l.getBoundingSphere(new Ft);f.radius+=46;function h(v){let _=new qn;_.setAttribute("inst",v),_.instanceCount=0,_.boundingSphere=f;let y=new at(_,ms);return y.position.set(e,0,t),y.matrixAutoUpdate=!1,y.updateMatrix(),y.updateMatrixWorld(!0),y.visible=!1,y.renderOrder=8,y.userData.n=n.length/4,y.userData.depth=ol,y}let d=h(a),m=h(o);d.geometry.userData.extra=n.byteLength*3,m.userData.shadowOnly=!0;let g=0;m.userData.clipShadow=v=>{m.geometry.instanceCount=p(o,v)};function A(v,_,y,E){g=s(_);let M=d.geometry;M.getAttribute("position")!==v&&(M.setAttribute("position",v),m.geometry.setAttribute("position",v)),M.instanceCount=E?p(a,y):0,d.visible=M.instanceCount>0}function p(v,_){let y=v.array,E=0,M=!1;for(let x=0;x<g*4;x+=4){let b=n[x+3]*.1;if(u.center.set(e+n[x]/16,n[x+1]/16+.52*b,t+n[x+2]/16),u.radius=1.15*b+1,!!_.intersectsSphere(u))for(let V=x;V<x+4;V++,E++)y[E]!==n[V]&&(y[E]=n[V],M=!0)}return M&&(v.clearUpdateRanges(),v.addUpdateRange(0,E),v.needsUpdate=!0),E/4}return{main:d,shadow:m,select:A}}function Dl(i,e,t,n,s,r,a,o=!0){if(t.length<2700)return;let l=new Uint8Array(t.length/3),c=Array.from({length:64},()=>new Ot),u=a?.(e,t,l);if(u)for(let v=0;v<64;v++){let _=v*6;u[_]>u[_+3]||(c[v].min.set(u[_]/16+n,u[_+1]/16,u[_+2]/16+s),c[v].max.set(u[_+3]/16+n,u[_+4]/16,u[_+5]/16+s))}else{let v=new k;for(let _=0;_<t.length;_+=3){let y=t[_]*4,E=Math.max(0,Math.min(7,(e[y]+8e3)/2e3|0))+Math.max(0,Math.min(7,(e[y+2]+8e3)/2e3|0))*8;l[_/3]=E;for(let M=_;M<_+3;M++){let x=t[M]*4;c[E].expandByPoint(v.set(e[x]/16+n,e[x+1]/16,e[x+2]/16+s))}}}let f=r?62:2;for(let v of c)v.isEmpty()||v.expandByScalar(f);let h=t.slice(),d=new Mt(h,1).setUsage(mn);i.setIndex(d);let m=new Uint8Array(64);m.fill(1),i.userData.extra=l.byteLength+h.byteLength+m.byteLength;let g=!0,A=!1,p=!1;if(o){let v=new Int16Array(e.length/4*3);for(let _=0,y=0;_<e.length;_+=4)v[y++]=e[_],v[y++]=e[_+1],v[y++]=e[_+2];i.userData.sampleBytes=v.byteLength,i.userData.sample=(_,y)=>{_.compact(v,i,y,3)&&(p=!0)}}i.userData.nearIndex=(v,_,y=!1)=>{if(!_&&g&&!p&&!A)return;let E=Number(p||A!==y),M=!0;A=y;for(let V=0;V<64;V++){let R=c[V],I=!_||R.isEmpty()||v.intersectsBox(R);I||(M=!1),m[V]!==Number(I)&&(E++,m[V]=Number(I))}if(!E)return;p=!1,g=M;let x=0;if(M)h.set(t),x=t.length;else for(let V=0;V<l.length;V++)if(m[l[V]]){let R=V*3;h[x++]=t[R],h[x++]=t[R+1],h[x++]=t[R+2]}i.setDrawRange(0,x);let b=A&&!M;if(i.userData.fullCaster=b?t.length:0,b){for(let V=0;V<l.length;V++)if(!m[l[V]]){let R=V*3;h[x++]=t[R],h[x++]=t[R+1],h[x++]=t[R+2]}}x>0&&(d.clearUpdateRanges(),d.addUpdateRange(0,x),d.needsUpdate=!0)}}var mA=[["land","#99b278"],["park","#77a964"],["wood","#396e53"],["grass","#b4b96e"],["pitch","#93b070"],["cemetery","#a9b68c"],["golf","#a6ba7d"],["beach","#e6d8b4"],["wetland","#a5ad84"],["rock","#b3ada2"],["residential","#a2b48a"],["commercial","#d4cabb"],["industrial","#b1aa9c"],["campus","#d2cfb4"],["railyard","#ae9f90"],["construction","#cdb997"],["parking","#b9b4aa"],["plaza","#d9cbb3"],["aerodrome","#b9bd96"],["apron","#bdb9b0"],["pier","#b39f84"],["seawall","#d3ac75"],["track","#bd996c"],["playground","#cdb58b"],["scrub","#8eac68"],["reserve","#9fb07c"],["pool","#6fb7c4"],["sidewalk","#c3bbac"],["footpath","#d6cbb4"],["service","#a19b90"],["street","#86837f"],["avenue","#7a7774"],["highway","#6f6d6b"],["runway","#6e6f72"],["taxiway","#8a8987"],["rail","#776c61"],["breakwater","#9c948a"],["water","#4f7f8e"],["deckside","#b2aca2"],["busway","#a0685a"],["concourse","#c8c0b0"],["vine","#d9ac68"],["yard","#749957"],["path","#cbb898"],["beds","#745835"]],bv=mA.map(([,i])=>{let e=new ze(i);return new k(e.r,e.g,e.b)}),IV=Object.fromEntries(mA.map(([i],e)=>[i,e])),Mv=yn+`
attribute vec4 pos4; attribute vec4 attr; varying vec3 vW; varying float vAlong; varying float vMat; varying float vW8; varying float vInfo; varying float vAcross; varying vec2 vL;
void main(){ vec4 A=floor(attr*255.+.5); vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vL=pos4.xz*2047.9375; vMat=A.x; vAcross=A.y/127.5-1.; vW8=A.z*.25; vInfo=A.w; vAlong=pos4.w*8191.75; gl_Position=projectionMatrix*viewMatrix*w; }`,wv=xn+`
#ifdef LC_GRADIENT
uniform sampler2D uGradient;
vec3 surfaceNormal(vec2 p){
 vec2 v=texture2D(uGradient,(p-uHeightBox.xy)/uHeightBox.zw).rg;
 return normalize(vec3(v.x,31.25,v.y));
}
#else
vec3 surfaceNormal(vec2 p){return terrainN(p,1.);}
#endif
varying vec3 vW; varying float vAlong; varying float vMat; varying float vW8; varying float vInfo; varying float vAcross; varying vec2 vL;
uniform vec3 uPal[45]; uniform float uMode; uniform vec2 uFarO; uniform float uMaskLo;
float band(float x,float c,float w,float aa){return 1.-smoothstep(w,w+aa,abs(x-c));}
#ifdef CITY_PAVING
vec3 paving(vec3 c,vec3 p,int m,float px,float road,float along,float across);
#endif
void main(){
  int m=int(vMat+.5);
  
  #if !LC_EARLY
  REFLCLIP
  if(uMode>1.5&&farMasked(vL,uMaskLo)) discard;
  #endif
  float px=max(length(dFdx(vW)),length(dFdy(vW)));
  vec3 alb=uPal[m]; vec3 N=surfaceNormal(vW.xz); float rough=noise(vW.xz*.011)*.6+noise(vW.xz*.0017)*.4; vec3 emit=vec3(0.); float road=0.;
  if(m==42){
    float seed=fract(vInfo*.618034);
    vec3 sod=mix(vec3(.096,.191,.064),vec3(.39,.405,.116),seed);
    alb=mix(sod,vec3(.344,.235,.127),.24*step(.56,fract(vInfo*.37)));
    alb*=.75+.43*noise(vW.xz*.19)+.13*rough;
  }
  if(m==43){
    alb*=.86+.23*noise(vW.xz*1.6);
    alb=mix(alb,vec3(.38,.345,.31),.31*step(.68,fract(vInfo*.26)));
  }
  if(m==44){
    float rows=.5+.5*cos(dot(vW.xz,vec2(4.3,1.9)));
    alb=mix(vec3(.222,.119,.054),vec3(.045,.148,.037),mix(.43,rows,1.-smoothstep(.15,.80,px)));
  }
  if(m==41){
    float phi=vInfo*.82;
    float band=dot(vW.xz,vec2(cos(phi),sin(phi)))*1.12;
    float rows=.5+.5*cos(band)*(1.-smoothstep(.85,5.,px));
    alb=mix(vec3(.146,.239,.045),vec3(.55,.45,.17),smoothstep(.32,.75,rows))*(.80+.35*rough);
  }
  #ifdef LC_MEADOW
  if((m==42||m==1||m==3||m==44||m==8||m==0)&&px<.68){
    vec2 g=vW.xz;
    float sward=noise(g*.42)*.62+noise(g*.094)*.38;
    float blade=noise(vec2(g.x*3.4+g.y*.7,g.y*7.9));
    float straw=smoothstep(.57,.84,sward+.14*blade);
    float fade=1.-smoothstep(.15,.68,px);
    alb=mix(alb,vec3(.43,.335,.106),straw*.29*fade);
    alb*=1.+fade*(.49*(blade-.5)+.46*(sward-.5));
    alb=mix(alb,vec3(.77,.65,.25),fade*uSpring*.46*smoothstep(.86,.95,blade));
  }
  #endif
  bool veg=m==42||m==44||(m>=1&&m<=6)||m==8||m==18||m==24||m==25;
  if(m==21||m==38||m==20&&abs(normalize(cross(dFdx(vW),dFdy(vW))).y)<.4){ N=normalize(cross(dFdx(vW),dFdy(vW))); }
  if(m==21||m==9){
    // Ochre coastal exposures. Strata are a material, not measured relief.
    float layers=noise(vec2(vW.x*.023+vW.z*.029,vW.y*.76+rough));
    alb=mix(vec3(.31,.185,.092),vec3(.78,.575,.315),.18+.53*rough+.29*layers);
  }
  if(veg||m==10||m==13){
    float g=veg?1.:.35; float s=noise(vW.xz*.05);
    vec3 dorm=mix(vec3(.47,.45,.29),vec3(.40,.41,.27),s); alb=mix(alb,dorm,(1.-uGrass)*.71*g);
    if(veg&&m!=8)alb=mix(alb,vec3(.54,.363,.115),(.17+.37*s)*(1.-uGrass)*(.6+.4*uLeaf));
    if(veg)alb*=1.+uSpring*vec3(.20,.17,.025);
    if(m==2||m==24||m==25) alb=mix(alb,mix(vec3(.44,.25,.09),vec3(.50,.36,.12),s),uAutumn*uLeaf*.4);
    alb*=.74+.41*rough; if(m==4&&px<2.) alb*=.97+.06*step(.5,fract(dot(vW.xz,vec2(.7,.7))*.1));
  } else if(m==0||m==11||m==12||m==15||m==16) alb*=.76+.35*rough;
  if(m==0||m==3||m==1){
    float slope=1.-abs(N.y);
    float warmth=smoothstep(.018,.064,slope)*(.63+.37*noise(vW.xz*.08));
    alb=mix(alb,mix(vec3(.43,.285,.15),vec3(.78,.565,.31),rough),warmth);
    if(m==3)alb*=.82+.31*fract(vInfo*.618);
  }
  if(m==17){
    vec2 grid=abs(fract(vW.xz*.75)-.5);
    float line=smoothstep(.441,.492,max(grid.x,grid.y))*(1.-smoothstep(.20,1.3,px));
    alb*=.86+.13*noise(vW.xz*.04)-.17*line-.09*step(.5,fract(vW.x*.055+vW.z*.023));
  }
  if(m==8){alb=mix(vec3(.28,.319,.14),vec3(.46,.456,.22),rough);}
  if(m==20){ alb*=.9+.14*step(.5,fract(vW.x*.35+vW.z*.2))*smoothstep(1.5,.2,px); }
  if(m==2) alb*=.70+.35*noise(vW.xz*.0005)+.22*noise(vW.xz*.014); if(m==7) alb*=.95+.1*rough;
  if(m>=28&&m<=34||m==39){
    road=1.; float ax=abs(vAcross), hw=vW8*.5, d=vAcross*hw, aa=px*.9; float n=floor(mod(vInfo,16.)+.5), one=step(15.5,mod(vInfo,32.));
    alb*=.81+.16*noise(vW.xz*.021); if(m==30){alb*=1.-.24*smoothstep(.76,1.,ax);alb+=vec3(.035)*band(ax,.92,.012,aa*.12);}
    if(m>=30&&m<=32){
      float vis=smoothstep(1.3,.25,px), dash=step(.6,fract(vAlong/12.)); vec3 wl=vec3(.93,.91,.86), yl=vec3(.86,.66,.2);
      float lw=(hw*2.-(m==32?2.4:m==31?1.6:2.))/max(n,1.);
      if(n>1.5&&m>=31){ for(float k=1.;k<n;k++){ float c=-lw*n*.5+lw*k; bool ctr=one<.5&&abs(k-floor(n*.5))<.1; if(ctr) alb=mix(alb,yl,(band(d,c-.16,.05,aa)+band(d,c+.16,.05,aa))*.8*vis*step(30.5,float(m)+.6)); else alb=mix(alb,wl,band(d,c,.07,aa)*dash*.75*vis); } }
      if(m>=31) alb=mix(alb,wl,band(abs(d),hw-.55,.07,aa)*.5*vis);
    } else if(m==33){ float c=band(d,0.,.45,aa)*step(.45,fract(vAlong/60.)); alb=mix(alb,vec3(.95),max(c,band(abs(d),hw-1.2,.4,aa))*.8*smoothstep(6.,1.,px)); float el=step(.93,fract(vAlong/60.))*step(.96,ax); emit+=vec3(1.,.95,.7)*el*uLamps*6.; }
    else if(m==34){ alb=mix(alb,vec3(.8,.62,.15),band(d,0.,.18,aa)*.8*smoothstep(2.5,.5,px)); float el=step(.9,fract(vAlong/30.))*step(.93,ax); emit+=vec3(.15,.35,1.)*el*uLamps*3.; }
    if(m==39) alb=mix(vec3(.52,.36,.31),vec3(.45),.35);
  }
  if(m==35){ road=.3; float vis=smoothstep(1.4,.3,px); float tie=step(.55,fract(vAlong/1.6)); float ra=band(abs(vAcross*1.5),.72,.06,px*.6); alb=mix(mix(alb,vec3(.14,.11,.08),.5),mix(vec3(.17,.14,.12)*(.65+.45*tie),vec3(.52,.47,.42),ra),vis); }
  
  float plow=road>.5?mix(.55,.12,smoothstep(28.5,31.5,float(m))):1.; float sn=uSnow*plow*smoothstep(.2,.75,N.y)*(.72+.28*smoothstep(.2,.7,rough)); if(m==26||m==37) sn*=.15;
  alb=mix(alb,vec3(.86,.88,.92),clamp(sn,0.,1.)); alb*=1.-.34*uWet*(1.-sn)*(road>.5||!veg?1.:.45);
  if(m==0||m==3||m==1||m==7||m==9||m==15){
    float grain=noise(vW.xz*.29)*.42+noise(vW.xz*.047)*.58;
    alb*=.87+.26*grain;
  }
  if(m==40)alb=vec3(.69,.64,.53); 
  #if LC_STUDIO
  float beam;
  float dry=(1.-sn)*(1.-uWet);
  if(veg||m==0)alb*=mix(vec3(1.),vec3(.73,.84,.83),dry);
  if(road>.5)alb*=mix(vec3(1.),vec3(.74,.80,.87),dry);
  vec3 c=studioLight(alb,N,vW,1.,beam);
  if(road>.5 && uWet>.02){
    vec3 refl=reflect(normalize(vW-cameraPosition),N);
    c+=beam*uSunCol*pow(max(dot(refl,uSunDir),0.),32.)*.28*uWet*(1.-sn);
  }
  #else
  vec3 c=lit(alb,N,vW,1.);
  #endif
  #ifdef CITY_PAVING
  c=paving(c,vW,m,px,road,vAlong,vAcross);
  #endif
  if(uWet>.02&&!veg&&sn<.5){ vec3 V=normalize(cameraPosition-vW); vec3 R=reflect(-V,normalize(N+vec3(noise(vW.xz*.09)-.5,0.,noise(vW.zx*.09+.4)-.5)*.05)); float fr=.03+.6*pow(1.-max(V.y,0.),5.); c+=sky(R)*fr*uWet*(road>.5?1.:.35); }
  
  if(road>.5&&m!=33&&m!=34&&uLamps>.01){
    float sp=m==32?46.:m==31?36.:44.; float a=fract(vAlong/sp)-.5; float sd=m==32?vAcross*.4:vAcross*vW8*.5; float q=exp(-(a*a*sp*sp+sd*sd)/(m==32?260.:120.));
    
    float far=smoothstep(1.,6.,px), lum=mix(q,.24,far), k=m==28?0.:m==29?.13:m==30?.56:m==31?.98:m==39?.6:1.;
    vec3 lc=m==32?vec3(1.,.70,.40):mix(vec3(1.,.62,.30),vec3(1.,.83,.60),smoothstep(.35,.65,noise(vW.xz*.0006+.37)));
    // Keep arterial roads legible at the scale of the wide river view.
    emit+=mix(lc,vec3(1.,.61,.24),.67*far)*lum*k*uLamps*mix(.85,2.1,far)*(alb+.14+.12*far);
  } else if(uLamps>.01&&(m==27||m==16||m==17||m==19||m==20||m==11)) emit+=vec3(1.,.75,.5)*alb*uLamps*(m==19?.22:m==27?.09:.045);
  
  if(uTrafficOn>.5&&m>=30&&m<=32&&vInfo<250.){
    float n=max(1.,floor(mod(vInfo,16.)+.5)), one=step(15.5,mod(vInfo,32.)), hw=vW8*.5, lw=(hw*2.-(m==32?2.4:m==31?1.6:2.))/n, d=vAcross*hw+lw*n*.5, ln=floor(d/lw);
    if(ln>=0.&&ln<n){
      float dir=one>.5?1.:(ln>=n*.5?1.:-1.); float spd=(m==32?24.:m==31?10.:7.5)*(.9+.2*h11(ln+3.)); float gap=m==32?42.:m==31?38.:74.;
      float s=dir*vAlong-uTime*spd; float cell=floor(s/gap); float r=h21(vec2(cell+ln*17.,floor(vInfo)+7.)); float den=uTraffic*(m==32?.95:m==31?.7:.42);
      if(r<den){
        float o=fract(s/gap)*gap-gap*.5+(h11(cell*3.7+ln)-.5)*gap*.4, x=d-(ln+.5)*lw, big=step(.93,h11(cell+9.)); float L=2.2+big*2.4, W=.92+big*.25;
        float vis=smoothstep(2.6,.9,px); float body=(1.-smoothstep(L-.1,L+px*.6,abs(o)))*(1.-smoothstep(W-.1,W+px*.6,abs(x)));
        float sh=(1.-smoothstep(L,L+.6+px,abs(o+.3)))*(1.-smoothstep(W,W+.6+px,abs(x-.3))); c*=1.-sh*.4*vis;
        vec3 cc=h11(cell*7.3)<.24?vec3(.82):h11(cell*5.1)<.35?vec3(.12,.13,.15):h11(cell*2.9)<.4?vec3(.42,.44,.47):mix(vec3(.36,.07,.06),vec3(.10,.17,.32),step(.5,h11(cell*1.7)));
        float cab=(1.-smoothstep(1.1,1.2,abs(o+.2)))*(1.-smoothstep(.7,.8,abs(x))); cc=mix(cc,vec3(.05,.06,.08),cab*.55); c=mix(c,lit(cc,vec3(0.,1.,0.),vW,1.),body*vis);
        
        float hl=exp(-pow(max(0.,o-L)/7.,2.)-x*x*.5)*step(L-.3,o); float tl=exp(-pow((o+L)/1.1,2.)-x*x*.9); float gl=max(uLamps,uWet*.35); float k=mix(1.,2.1,smoothstep(1.,5.,px));
        emit+=(vec3(1.,.92,.76)*hl*.8+vec3(1.,.06,.03)*tl*.9)*gl*k;
      }
    }
  }
  if(uLamps>.01){
    vec2 uv=(vW.xz+vec2(3072.,3072.))/6144.;
    if(min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))>0.){
      vec2 lamp=texture2D(uAccents,uv).rg;
      emit+=uLamps*(vec3(1.,.48,.13)*lamp.r+vec3(.46,.79,1.)*lamp.g)
                 *(.43+alb)*mix(.25,.12,road);
    }
    if(m==20)emit+=uLamps*vec3(.022,.048,.077);
    
  }
  c+=emit;
  if(uXray>.01){ float g=max(0.,1.-abs(fract(vW.x/200.)-.5)*200./max(px*1.2,.6))*0.; c=mix(c,c*.32+vec3(.012,.018,.026),uXray); }
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.);
}`;function hr(i){let e=i.startsWith("far"),t=i==="overlay"||i==="faroverlay",n=new ft({uniforms:{...J,uPal:{value:bv},uMode:{value:e?2:0},uMaskLo:{value:0},uFarO:{value:new We}},vertexShader:Mv,fragmentShader:wv,side:i==="structure"||i==="base"||i==="far"?zt:ni});return t?(n.depthWrite=!1,n.polygonOffset=!0,n.polygonOffsetFactor=-1.5,n.polygonOffsetUnits=-6):i==="structure"?(n.polygonOffset=!0,n.polygonOffsetFactor=-1,n.polygonOffsetUnits=-1600):(n.polygonOffset=!0,n.polygonOffsetFactor=1,n.polygonOffsetUnits=4),n}var gA=`
#ifdef LC_HOMES
float stripe(float d,float radius,float aa) {
  return 1.-smoothstep(max(0.,radius-aa),radius+aa,abs(d));
}
vec3 pitchedFinish(vec3 base,vec3 p,float height,vec3 n,float r,float px) {
  float nearWeight=1.-smoothstep(.085,.29,px);
  float aa=clamp(px*.65,.006,.12);
  float angle=floor(atan(n.x,-n.z)*31.8309886+.5)/31.8309886;
  float u=dot(p.xz,vec2(cos(angle),sin(angle)));
  float sheen=1.;
  if(r<.25||r>.75) {
    // Barrel tile bands, staggered half a tile on adjacent courses.
    float row=height*4.75;
    float seam=fract(u*2.35+.5*mod(floor(row),2.));
    float rib=abs(seam-.5);
    float course=fract(row);
    sheen=.85+.27*course+.18*cos(6.283185*seam);
    sheen-=.23*stripe(.5-rib,.051,aa*2.35);
  } else {
    // Standing seam sheet metal with a sunward lip.
    float strip=(fract(u/1.04)-.5)*1.04;
    sheen=.93+.08*strip+.36*stripe(strip-.063,.04,aa)-.37*stripe(strip+.036,.055,aa);
  }
  return base*mix(1.,sheen,nearWeight);
}
vec3 windowFinish(vec3 alb,vec2 fr,float width,float floorH,float wf,float wh,
                  float win,float r,float id,float px,vec3 roof) {
  float a=max(.012,px*.62);
  vec2 q=vec2(abs(fr.x)*width,(fr.y-.04)*floorH);
  vec2 size=vec2(width*wf,floorH*wh)*.5;
  float x=q.x-size.x, y=abs(q.y)-size.y;
  vec3 colour=alb;
  vec3 joinery=mix(vec3(.055,.185,.16),roof*.70,step(.47,r));
  if(r<.49){
    // Boarded shutters. Leave the actual glass and reveal clear.
    float slat=stripe(x-.269,.158,a)*stripe(q.y,size.y+.065,a);
    float batten=stripe(abs(q.y)-size.y*.68,.056,a);
    colour=mix(colour,joinery*(.8+.41*batten),slat);
  }
  float lintel=stripe(q.y-size.y-.145,.083,a)*stripe(q.x,size.x+.23,a);
  float sill=stripe(q.y+size.y+.132,.079,a)*stripe(q.x,size.x+.214,a);
  float recess=stripe(q.y-size.y+.065,.1,a)*stripe(q.x,size.x+.034,a);
  float drip=stripe(q.y+size.y+.267,.058,a)*stripe(q.x,size.x+.18,a);
  colour*=1.-.42*max(drip,recess);
  colour=mix(colour,vec3(.93,.815,.634),max(lintel,sill));
  float inner=stripe(q.x,size.x-.105,a)*stripe(q.y,size.y-.075,a);
  float bars=max(stripe(q.x,.031,a),stripe(q.y-.24*size.y,.031,a));
  float curtain=stripe(q.x-size.x+.194,.085,a)*step(.52,id);
  colour=mix(colour,vec3(.035,.076,.109)+curtain*vec3(.28,.22,.14),.84*inner*win*(1.-bars));
  return mix(alb,colour,1.-smoothstep(.09,.29,px));
}
#endif
`;var Sv=yn+`
attribute vec4 pos4; attribute vec4 attr; attribute vec4 yr4; uniform float uYear; varying vec3 vW; varying vec3 vP; varying float vH; varying vec4 vA; varying vec2 vL;
// yr4 holds the year a building was built, low byte then high; a tile without it reads as zero, which always shows
void main(){ vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vP=pos4.xyz*2047.9375; vL=vP.xz; vH=pos4.w*4095.875; vA=floor(attr*255.+.5); gl_Position=projectionMatrix*viewMatrix*w;
  if(floor(yr4.x*255.+.5)+floor(yr4.y*255.+.5)*256.>uYear) gl_Position=vec4(2.,2.,2.,1.); }`,Vv=xn+`
varying vec3 vW; varying vec3 vP; varying float vH; varying vec4 vA; varying vec2 vL; uniform float uMode,uMaskLo;
${gA}
vec3 pick(vec3 a,vec3 b,vec3 c,vec3 d,float r){return r<.25?a:r<.5?b:r<.75?c:d;}
#ifdef CITY_FACADE
vec3 facade(vec3 c,vec3 p,float h,float H,vec3 normal,float r,float px,float glazing);
#endif
void main(){
  #if !LC_EARLY
  REFLCLIP
  if(uMode>1.5&&farMasked(vL,uMaskLo)) discard;
  #endif
  vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); vec3 V=normalize(cameraPosition-vW); if(dot(N,V)<0.) N=-N;
  int st=int(vA.x+.5); float r=floor(vA.y+.5)/255., H=floor(vA.z+.5); int tint=int(vA.w+.5); float r2=fract(r*7.31+.13), r3=fract(r*17.7+.41); float px=max(length(dFdx(vP)),length(dFdy(vP)));
  vec3 wall,roof; float fh=3.3, ww=2.6, wf=.46, wfh=.5; float glass=0.;
  if(st==0){ wall=pick(vec3(.72,.69,.60),vec3(.62,.64,.60),vec3(.76,.72,.65),vec3(.50,.55,.57),r); wall=mix(wall,pick(vec3(.62,.47,.36),vec3(.66,.60,.42),vec3(.44,.50,.43),vec3(.80,.79,.75),r2),step(.55,r3)); roof=pick(vec3(.26,.31,.36),vec3(.49,.28,.20),vec3(.35,.38,.38),vec3(.54,.32,.23),r2); fh=2.9; ww=2.9; wf=.3; wfh=.42; }
  else if(st==1){ wall=pick(vec3(.43,.235,.18),vec3(.50,.295,.225),vec3(.39,.225,.18),vec3(.54,.37,.29),r); roof=pick(vec3(.34,.32,.31),vec3(.46,.44,.42),vec3(.28,.27,.27),vec3(.52,.50,.47),r2); fh=3.2; ww=2.3; wf=.38; wfh=.52; }
  else if(st==2){ wall=pick(vec3(.40,.25,.20),vec3(.46,.30,.23),vec3(.52,.36,.28),vec3(.42,.22,.17),r); roof=pick(vec3(.30,.29,.29),vec3(.36,.36,.38),vec3(.41,.38,.35),vec3(.27,.26,.27),r2); fh=3.4; ww=2.2; wf=.42; wfh=.56; }
  else if(st==3){ wall=pick(vec3(.72,.67,.58),vec3(.66,.61,.53),vec3(.76,.72,.65),vec3(.60,.56,.50),r); roof=vec3(.48,.47,.45); fh=3.6; ww=2.4; wf=.42; wfh=.55; }
  else if(st==4){ wall=pick(vec3(.60,.58,.54),vec3(.66,.63,.57),vec3(.54,.53,.51),vec3(.58,.52,.46),r); roof=vec3(.50,.49,.47); fh=3.5; ww=2.2; wf=.62; wfh=.5; }
  else if(st==5){ wall=pick(vec3(.22,.30,.36),vec3(.28,.36,.40),vec3(.18,.24,.30),vec3(.34,.38,.40),r); roof=vec3(.42,.43,.44); fh=3.9; ww=1.6; wf=.88; wfh=.84; glass=1.; }
  else if(st==6){ wall=pick(vec3(.60,.59,.56),vec3(.52,.42,.35),vec3(.66,.64,.60),vec3(.48,.50,.52),r); roof=pick(vec3(.60,.60,.59),vec3(.70,.70,.69),vec3(.50,.50,.50),vec3(.44,.43,.42),r2); fh=4.6; ww=5.5; wf=.4; wfh=.28; }
  else if(st==7){ wall=pick(vec3(.70,.66,.58),vec3(.55,.31,.24),vec3(.64,.62,.58),vec3(.73,.70,.64),r); roof=pick(vec3(.40,.39,.38),vec3(.38,.46,.42),vec3(.45,.43,.41),vec3(.32,.33,.35),r2); fh=3.9; ww=3.; wf=.4; wfh=.56; }
  else if(st==8){ wall=vec3(.62,.60,.57); roof=vec3(.60,.585,.56); wf=0.; }
  else { wall=pick(vec3(.56,.55,.53),vec3(.64,.60,.55),vec3(.40,.38,.37),vec3(.58,.40,.31),r); roof=vec3(.52,.51,.49); fh=3.4; ww=2.1; wf=.6; wfh=.62; glass=.35; }
  if(H<=10. && st!=6 && st!=8) roof=mix(roof,pick(vec3(.53,.163,.095),vec3(.31,.38,.45),vec3(.59,.48,.39),vec3(.15,.295,.29),r2),.72); if(tint==2){ wall=vec3(.13,.21,.30); fh=3.8; ww=1.5; wf=.97; wfh=.9; glass=1.; }
  if(tint==9){ wall=vec3(.84,.84,.82); roof=vec3(.80,.80,.78); }
  if(tint>=20){
    roof=pick(vec3(.37,.072,.036),vec3(.105,.156,.186),vec3(.073,.22,.175),vec3(.355,.18,.091),r2);
    if(r3<.26)roof=vec3(.359,.318,.266);
    wall=pick(vec3(.69,.46,.256),vec3(.77,.702,.524),vec3(.70,.666,.532),vec3(.55,.302,.173),r3);
    if(st==1)wall=mix(wall,vec3(.492,.164,.073),.72);
    if(r2<.15)wall=mix(wall,vec3(.455,.611,.608),.66);
    ww=2.85; wf=.394; wfh=.46;
    float wallHeight=float(tint-20)*.25;
    fh=wallHeight/(wallHeight>5.6?2.:1.);
  }
  wall=mix(vec3(dot(wall,vec3(.333))),wall,.92); wall*=.92+.18*r3;
  float up=N.y, spec=0.; vec3 alb; vec3 emit=vec3(0.); float ao=1.;
  if(up>.32){ alb=roof*(.9+.2*r3); float pitched=1.-smoothstep(.93,.985,up); alb*=.94+.1*noise(vP.xz*.07+r);
    #ifdef LC_HOMES
    if(tint>=20&&up<.996&&px<.29) alb=pitchedFinish(alb,vP,vH,N,r2,px);
    else
    #endif
    if(pitched>.5&&px<.5) alb*=.93+.09*step(.5,fract(vP.y*3.2));
    if(pitched<.5&&st!=0&&st!=8){ float g=h21(floor(vP.xz/5.)+r*91.); alb=mix(alb,alb*.72,step(.94,g)*smoothstep(3.,.8,px)); } ao=1.;
  } else {
    
    float snap=tint>=20?31.8309886:162.97466; float th=floor(atan(N.x,-N.z)*snap+.5)/snap; vec2 tq=vec2(cos(th),sin(th)); float u=dot(vP.xz,tq); float v=vH; alb=wall;
    float win=0., lum=0., id=0.; float top=step(v,H-.5);
    if(wf>.01&&v>0.&&(tint<20||v<float(tint-20)*.25-.17)){
      float fu=u/ww, fv=v/fh; vec2 ce=floor(vec2(fu,fv)); vec2 fr=fract(vec2(fu,fv))-.5; float ax=px/ww, ay=px/fh; float lod=smoothstep(.95,.34,max(ax,ay*.8)), lodF=smoothstep(1.25,.5,ay);
      float wx=smoothstep(wf*.5+ax*.5,wf*.5-ax*.5,abs(fr.x)), wy=smoothstep(wfh*.5+ay*.5,wfh*.5-ay*.5,abs(fr.y-.04)); if(st==5&&r2<.4) wx=1.; if(st==4&&r2>.6) wx=1.;
      
      win=mix(mix(wf*wfh*.92,wy*wf*.96,lodF),wx*wy,lod)*top; id=h21(ce+vec2(r*311.,floor(th*20.)));
      vec3 gl=mix(vec3(.13,.15,.17),vec3(.26,.31,.35),r3); alb=mix(alb,mix(gl,wall*.55,glass*.35),win*(.86));
      if(px<.47&&lod>.2&&st!=5){
        float frame=(1.-smoothstep(.016,.043+px*.14,abs(abs(fr.x)-wf*.5)))*step(abs(fr.y-.04),wfh*.5+.035);
        frame+= (1.-smoothstep(.018,.04+px*.14,abs(abs(fr.y-.04)-wfh*.5)))*step(abs(fr.x),wf*.5+.036);
        float mull=win*(1.-smoothstep(.003,.018+px*.13,min(abs(fr.x),abs(fr.y-.119))));
        alb=mix(alb,vec3(.84,.788,.645),clamp(frame*.84+mull*.82,0.,1.)*top*(1.-smoothstep(.15,.47,px)));
        if(st==1){float course=floor(v*8.);vec2 brick=fract(vec2(u*3.1+course*.5,v*8.));alb+=.064*step(min(brick.x,brick.y),.1)*(1.-win)*(1.-smoothstep(.03,.13,px));}
      }
      if(st!=5&&px<.45&&lod>.5) alb*=1.-.18*smoothstep(wf*.5+.06,wf*.5,abs(fr.x))*smoothstep(wfh*.5+.02,wfh*.5+.10,-(fr.y-.04)+.02)*(1.-win);
      
      #ifdef LC_HOMES
      if(tint>=20&&px<.29&&top>.5) {
        alb=windowFinish(alb,fr,ww,fh,wf,wfh,win,r,id,px,roof);
      }
      #endif
      float hr=uHour, home=smoothstep(16.,19.5,hr)*(1.-smoothstep(21.8,25.,hr))+(1.-smoothstep(0.,1.2,hr))*.28+smoothstep(5.2,7.,hr)*(1.-smoothstep(7.5,9.5,hr))*.6, off=smoothstep(6.,8.5,hr)*(1.-smoothstep(17.5,21.5,hr))+.11;
      bool office=H>42.||st==5||st==4||st==7||st==6; float occ=office?off*.56+.06:home*.42+.03; if(st==6) occ*=.35; if(st==3) occ*=.8;
      occ*=mix(.12,1.15,smoothstep(.12,.55,fract(r*29.3))); 
      float fl=h21(vec2(ce.y,r*97.)); float oc=office?occ*(.25+1.15*step(.45,fl)*fl)*(.45+.75*r3):occ*(.5+r3); float on=step(id,oc); float flick=h21(ce+r*13.);
      vec3 lc=office?mix(vec3(1.,.83,.60),vec3(.80,.89,1.),step(.62,h21(vec2(ce.y*.37,r*71.)))*.85):mix(vec3(1.,.58,.26),vec3(1.,.77,.50),flick); if(flick>.965&&!office) lc=vec3(.45,.6,1.);
      float blk=h21(floor(vec2(u/11.,v/(fh*3.)))+r*53.); float Lf=office?step(h21(vec2(ce.y,r*191.)),oc*1.15)*(.3+.6*blk):oc*(.3+1.2*blk*blk);
      float L=mix(mix(oc*(.25+1.3*blk*blk),Lf,lodF),on*(.35+1.1*flick*flick),lod); lum=win*L*uLamps*(tint==2?.4:1.); emit+=lc*lum*(office?.95:1.05);
      float floorLine=smoothstep(.06,.0,abs(fract(fv)-.02))*lod; if(st==4||st==3||st==9) alb*=1.-.1*floorLine;
      
      #ifdef LC_HOMES
      // An enhanced house has its own exterior. Never light it like a
      // shopfront. Keep the two window bars dark in an occupied room.
      if(tint>=20){
        if(lum>.001&&px<.21) {
          float bars=min(abs(fr.x)*ww,abs(fr.y-.119)*fh);
          emit*=1.-.91*stripe(bars,.038,max(.016,.54*px))*(1.-smoothstep(.085,.21,px));
        }
      } else
      #endif
      if((st==1||st==3||st==9||st==5)&&v<4.&&r3>.45) emit+=vec3(1.,.78,.5)*uLamps*.3*smoothstep(.2,1.,v)*(h21(vec2(floor(u/7.),r*31.))>.45?1.:.1)*(1.-smoothstep(1.5,6.,px)*.6);
      spec=win*(.35+glass*.5);
    }
    if(tint>=20){
      if(abs(v-float(tint-20)*.25)<.2)alb=vec3(.69,.64,.50);
      if(v<.52)alb=mix(vec3(.131,.103,.08),vec3(.324,.299,.243),r);
      if(v>.52&&v<.67)alb*=1.24;
      #ifdef LC_HOMES
      if(px<.39){
        float e=float(tint-20)*.25-v,fade=1.-smoothstep(.12,.39,px);
        float shade=smoothstep(.15,.26,e)*(1.-smoothstep(.26,.65,e));
        alb*=1.-fade*.43*shade;
        if(e<-.22)alb=mix(alb,wall*.58,fade*.7);
        if(v<.52){
          vec2 b=fract(vec2(u*1.23+.5*floor(v*3.1),v*3.1));
          alb*=1.-.32*(1.-smoothstep(.01,.12,min(b.x,b.y)))*(1.-smoothstep(.06,.19,px));
        }
      }
      #endif
    }
    if(st==0&&px<.25) alb*=.95+.07*step(.5,fract(v*4.));
    if(st==2&&v<1.4) alb*=.85; if(v>H-.7&&st!=0&&st!=8&&H>6.) alb*=1.1;
    ao=mix(.52,1.,smoothstep(-1.,9.,v)); if(glass>.5) ao=mix(ao,1.,.3);
  }
  if(tint==1&&H>40.&&up>.12&&up<.93&&vH>H*.72){ alb=vec3(.93,.66,.17); spec=.6; emit+=vec3(1.,.72,.28)*uLamps*.3; } 
  if(tint==3&&vH>H*.6){ alb=vec3(.88,.87,.83); emit*=0.; spec=0.; }
  if(tint==5&&up<=.32) alb=mix(alb,vec3(.09,.23,.16),.85);
  if(tint==6){ alb=vec3(.92,.92,.94); emit=mix(vec3(1.,.96,.92),vec3(1.,.12,.08),smoothstep(.22,.3,abs(vH/max(H,1.)-.55)))*uLamps*1.4; }
  if(st==8){ ao=.95; if(up>.93){ alb=mix(alb,vec3(.235,.235,.24),.72); emit+=vec3(1.,.72,.42)*uLamps*.12*(.6+.8*noise(vP.xz*.02)); } else emit+=vec3(1.,.8,.55)*uLamps*(tint==9?.09:.03); }
  if(uPlain>0.){ vec3 pc=up>.32?vec3(.80,.78,.73):vec3(.72,.70,.65); alb=mix(alb,pc,uPlain); spec*=1.-uPlain; }
  float sn=uSnow*smoothstep(.45,.8,up)*(st==8?.3:.94); alb=mix(alb,vec3(.88,.90,.94),sn); alb*=1.-.2*uWet*(1.-sn);
  #if LC_STUDIO
  // Mineral plaster at the foot of the wall, satin metal above the eave.
  float beam;
  float nearFacade=1.-smoothstep(.24,1.18,px);
  float foot=1.-smoothstep(.0,2.4,vH);
  float facing=clamp(dot(N,V),0.,1.);
  float satin=step(.32,up)*(1.-sn)*(1.-uPlain);
  float textureK=(r2>.25&&r2<.75&&tint>=20)?.76:.26;
  ao*=1.-foot*.28*nearFacade;
  vec3 c=studioLight(alb,N,vW,ao,beam);
  vec3 R=reflect(-V,N);
  float lobe=max(dot(R,uSunDir),0.);
  if(satin>.0){
    float gloss=mix(textureK,1.,uWet);
    float rim=(1.-facing)*(1.-facing);
    c+=satin*(uSkyCol*rim*(.065+.18*gloss)+
       uSunCol*beam*pow(lobe,12.+42.*gloss)*(.025+.14*gloss));
  }
  if(spec>.01){
    float edge=1.-facing; float fresnel=.14+.72*edge*edge*edge*edge;
    float horizon=smoothstep(-.19,.33,R.y);
    vec3 env=mix(uGndCol*.51,mix(uHorizon,uZenith,smoothstep(0.,.75,R.y)),horizon);
    float glassK=clamp(spec*2.35,0.,1.);
    c=mix(c,env*vec3(.69,.85,.98)*(.77+.21*r3),glassK*fresnel);
    c+=uSunCol*beam*pow(lobe,96.)*glassK*.57;
  }
  #else
  vec3 c=lit(alb,N,vW,ao);
  if(spec>.01){ vec3 R=reflect(-V,N); float fr=.06+.82*pow(1.-max(dot(N,V),0.),4.); vec3 s=sky(vec3(R.x,max(R.y,.02),R.z)); float skyK=mix(.55,1.,smoothstep(-.1,.4,R.y)); s=mix(uGndCol*1.2,s,skyK);
    c=mix(c,s*(.75+.25*r3),spec*fr*(st==5?.95:.6)); c+=uSunCol*pow(max(dot(R,uSunDir),0.),90.)*spec*.55*(1.-uCloud); }
  #endif
  #ifdef CITY_FACADE
  if(st!=8&&tint==0)c=facade(c,vP,vH,H,N,r,px,spec);
  #endif
  if(uLamps>.01){
    vec2 uv=(vW.xz+vec2(3072.,3072.))/6144.;
    vec2 field=texture2D(uAccents,clamp(uv,vec2(.001),vec2(.999))).rg;
    emit+=uLamps*(vec3(1.,.51,.19)*field.r+vec3(.32,.68,1.)*field.g)*(.34-.14*abs(up))*exp(-max(0.,vH)*.062);
  }
  c+=emit*1.15;
  
  if(H>120.&&vH>H-3.5&&up<.5) c+=vec3(1.,.05,.02)*uLamps*.22*(.35+.65*smoothstep(-.2,.8,sin(uTime*1.6+r*20.)));
  if(uXray>.01){ c=mix(c,c*.28+vec3(.012,.018,.026),uXray); }
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.);
}`;function Lh(i){return new ft({uniforms:{...J,uMode:{value:i?2:0},uMaskLo:{value:0}},vertexShader:Sv,fragmentShader:Vv,side:zt})}var ha=new ft({uniforms:{uYear:J.uYear},vertexShader:"attribute vec4 pos4; attribute vec4 yr4; uniform float uYear; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(pos4.xyz,1.); if(floor(yr4.x*255.+.5)+floor(yr4.y*255.+.5)*256.>uYear) gl_Position=vec4(2.,2.,2.,1.); }",fragmentShader:"void main(){}",side:zt,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:2});var Cv=(i,e,t,n)=>{let s=new Int16Array(t*n);for(let r=0;r<n;r++){let a=e+r*2*t,o=a+t,l=0;for(let c=0,u=r;c<t;c++,u+=n){let f=i[a+c]|i[o+c]<<8;l=l+(f>>>1^-(f&1))|0,s[u]=l}}return s};function vA(i,e,t){let n=new Uint8Array(i);if(new DataView(i).getUint32(0)!==1279412274)return new Int16Array(i);let s=Cv(n,4,e*t,1);for(let r=0;r<t;r++){let a=0;for(let o=r*e,l=o+e;o<l;o++)a=a+s[o]|0,s[o]=a}return s}var ur=32767/16;function fr(i){return i.onUpload(function(){this.array=null}),i}function Ri(i,e,t,n){let s=new Et;return s.setAttribute("pos4",fr(new Mt(i,4,!0))),s.setAttribute("attr",fr(new Mt(e,4,!0))),s.setIndex(fr(new Mt(t,1))),s.boundingSphere=new Ft(new k(0,185/ur,0),n/ur),s}var Pl=class{prepareGrid;groundBounds;onTilePlan;onGroundTile;onBuildingTile;group=new dn;heightData;meta;version="";have={};tiles=new Map;onBootQueue;wakeBoot;async waitForBatch(){await new Promise(e=>{let t,n=()=>{clearTimeout(t),this.wakeBoot=void 0,e()};!this.ready.length&&this.inflight&&(this.wakeBoot=n),t=setTimeout(n,this.wakeBoot?24:0)})}queue=[];inflight=0;ready=[];gradientMs=0;fastView=!1;lamps;canopy;breeze=!1;optimized=!1;streamAhead=!1;priorView=new Dn;priorFrame=-1;detailRange=0;regionScale=!1;habitats;evictions=0;coverage=new Fl;candidates=[];filterSamples(e,t,n,s=1/0){if(this.yearOn||s<=0)return;let r=performance.now()+s,a=this.coverage;a.start(e,t,n);let o=this.candidates;o.length=0;for(let l of this.tiles.values())l.state===2&&l.kind==="m"&&l.objs[0]?.visible&&o.push(l);o.sort((l,c)=>c.wantT-l.wantT);for(let l of o){if(performance.now()>=r)break;for(let c of l.objs)c.visible&&c.geometry.userData.sample?.(a,c.matrixWorld)}o.length=0}cacheStats(){let e=0,t=0,n=0,s=0,r=0;for(let o of this.tiles.values()){if(o.fails&&r++,o.state!==2)continue;let l=o.bytes+(o.extra??0);o.kind==="f"||o.kind==="l"?n+=l:this.frame-o.used<2?t+=l:s+=l,e++}let a=(this.coverage?.bytes??0)+(this.canopy?.bytes??0)+(this.lamps?.bytes??0);return{ready:e,active:t,far:n,other:s,pools:a,total:t+n+s+a,failed:r,evicted:this.evictions,farEvicted:this.farEvicted,farBudget:this.farBudget}}reflectInland=!1;mats={base:hr("base"),overlay:hr("overlay"),structure:hr("structure"),far:hr("far"),farov:hr("faroverlay"),bld:Lh(!1),bldFar:Lh(!0),water:ta("inland"),waterFar:ta("far")};treeGeo=[ch(1),ch(0)];exploring=!1;quality=1;showTrees=!0;frame=0;built=0;loadedOnce=!1;pending=0;casters=[];lights=[];budget=26e7;workers=[];jobs=new Map;jid=0;startPool(){if(!this.workers.length)for(let e=0;e<Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-1));e++){let t=new Bl(new URL("./tile.worker.ts",document.baseURI),{type:"module"});t.onmessage=n=>{let s=this.jobs.get(n.data.id);this.jobs.delete(n.data.id),n.data.error?s?.no(n.data.error):s?.ok(n.data)},this.workers.push(t)}}decode(e){return this.startPool(),new Promise((t,n)=>{let s=++this.jid;this.jobs.set(s,{ok:t,no:n}),this.workers[s%this.workers.length].postMessage({id:s,url:new URL(e,location.href).href})})}async init(e){let t=kn("/city/meta.json",{cache:"no-cache"});this.startPool(),this.meta=await(await t).json(),this.version=this.meta.v??this.meta.built;for(let[l,c]of Object.entries(this.meta.tiles))this.have[l]=new Set(c.map(([u,f])=>`${u}_${f}`));e("terrain");let n=this.meta,s=vA(await(await kn("/city/height.bin?v="+this.version)).arrayBuffer(),n.gw,n.gh);this.heightData=s;let r=new Uint16Array(n.gw*n.gh);for(let l=0;l<n.gh;l++)for(let c=0;c<n.gw;c++){let u=s[l*n.gw+c]/16;r[(n.gh-1-l)*n.gw+c]=os.toHalfFloat(u)}let a=new vn(r,n.gw,n.gh,ii,cn);if(a.minFilter=a.magFilter=wt,a.needsUpdate=!0,this.canopy&&n.gw*n.gh<=1048576){let l=new Uint16Array(r.length*2),c=n.gw,u=n.gh,f=performance.now(),h=this.heightData,d=os.toHalfFloat;if(this.fastView&&h.every(g=>g>=-2048&&g<=2048))for(let g=0;g<u;g++)for(let A=0;A<c;A++){let p=g*c+A,v=(u-1-g)*c+A;l[p*2]=d((h[A?v-1:v]-h[A+1<c?v+1:v])/16),l[p*2+1]=d((h[g?v+c:v]-h[g+1<u?v-c:v])/16)}else{let g=A=>os.fromHalfFloat(r[A]);for(let A=0;A<u;A++)for(let p=0;p<c;p++){let v=A*c+p;l[v*2]=d(g(p?v-1:v)-g(p+1<c?v+1:v)),l[v*2+1]=d(g(A?v-c:v)-g(A+1<u?v+c:v))}}this.gradientMs=performance.now()-f;let m=new vn(l,c,u,Nn,cn);m.minFilter=m.magFilter=wt,m.needsUpdate=!0;for(let g of[this.mats.base,this.mats.overlay,this.mats.structure,this.mats.far,this.mats.farov])g.uniforms.uGradient={value:m},g.defines.LC_GRADIENT=1}J.uHeight.value=a;let o=-(n.gn0+(n.gh-1)*n.cell);J.uHeightBox.value.set(n.gx0-n.cell/2,o-n.cell/2,n.gw*n.cell,n.gh*n.cell)}height(e,t){let n=this.meta,s=Math.min(Math.max((e-n.gx0)/n.cell,0),n.gw-1.001),r=Math.min(Math.max((-t-n.gn0)/n.cell,0),n.gh-1.001),a=s|0,o=r|0,l=s-a,c=r-o,u=this.heightData,f=o*n.gw+a;return((u[f]*(1-l)+u[f+1]*l)*(1-c)+(u[f+n.gw]*(1-l)+u[f+n.gw+1]*l)*c)/16}cells=new Map;cell(e,t){let n=e+"_"+t,s=this.cells.get(n);if(s)return s;let r=this.meta,a=Math.round(1e3/r.cell),o=e*a-Math.round(r.gx0/r.cell),l=t*a-Math.round(r.gn0/r.cell);if(o<0||l<0||o+a>=r.gw||l+a>=r.gh)return null;let c=1/0,u=-1/0;for(let d=0;d<=a;d++)for(let m=0;m<=a;m++){let g=this.heightData[(l+d)*r.gw+o+m]/16;c=Math.min(c,g),u=Math.max(u,g)}let f=e*1e3,h=-t*1e3;return s=new Ot(new k(f-135,c-65,h-1135),new k(f+1135,u+105,h+135)),this.cells.set(n,s),s}uncovered(e,t,n,s,r){for(let a=0;a<16;a++){if(s&1<<a)continue;let o=4*e+a%4,l=4*t+(a>>2);if(n&&!this.have.m.has(o+"_"+l))continue;let c=this.cell(o,l);if(c&&r.intersectsBox(c))return!0}return!1}waterInView=!0;build(e,t){let{head:n,s}=t;e.bytes=t.bytes,(e.kind==="b"||e.kind==="m"||e.kind==="l")&&this.onBuildingTile?.(e,s);let r=(l,c,u=!1)=>{l.position.set(e.cx,0,e.cz),l.scale.setScalar(ur),l.renderOrder=c,l.matrixAutoUpdate=!1,l.updateMatrix(),l.visible=!1,u&&(l.userData.cast=!0,l.userData.depth=ha),this.group.add(l),e.objs.push(l),l.updateMatrixWorld(!0)},a=(l,c)=>{this.fastView&&this.regionScale&&uA(l.geometry,c==="bmask",e.cx,e.cz),l.onBeforeRender=(u,f,h,d,m)=>{m.uniforms?.uMaskLo&&(m.uniforms.uMaskLo.value=e[c]??0,m.uniformsNeedUpdate=!0)}},o=e.kind==="f"||e.kind==="l"?2900:740;if(e.kind==="g"){if(this.onGroundTile?.(e,s),s.bp){let l=Ri(s.bp,s.ba,s.bi,o);this.optimized&&Dl(l,s.bp,s.bi,e.cx,e.cz,!1,this.prepareGrid,!1),r(new at(l,this.mats.base),0)}if(s.wp&&(r(new at(Ri(s.wp,s.wa,s.wi,o),this.mats.water),4),e.wet=Math.abs(this.height(e.cx,e.cz)-2)<6||this.reflectInland),s.op){let l=Ri(s.op,s.oa,s.oi,o);(this.optimized||this.meta.mats?.includes("yard"))&&Dl(l,s.op,s.oi,e.cx,e.cz,!1,this.prepareGrid,!1),r(new at(l,this.mats.overlay),1)}s.sp&&r(new at(Ri(s.sp,s.sa,s.si,o+500),this.mats.structure),6,!0)}else if(e.kind==="f"){if(s.bp){let l=new at(Ri(s.bp,s.ba,s.bi,o),this.mats.far);a(l,"gmask"),r(l,0)}if(s.wp){let l=new at(Ri(s.wp,s.wa,s.wi,o),this.mats.waterFar);a(l,"gmask"),r(l,4)}if(s.op){let l=new at(Ri(s.op,s.oa,s.oi,o),this.mats.farov);a(l,"gmask"),r(l,1)}}else if(e.kind==="b"||e.kind==="m"){let l=new at(Ri(s.p,s.a,s.i,o+200),this.mats.bld);r(l,this.optimized?-2:7,!0),(this.optimized||s.houses||s.blocks)&&Dl(l.geometry,s.p,s.i,e.cx,e.cz,!0,this.prepareGrid,e.kind==="m"&&this.fastView&&this.quality<.4),e.kind==="b"&&(e.info=s.info.slice(),e.names=n.names),e.bmesh=l,e.dated=!1,this.yearOn&&this.dated(e)}else if(e.kind==="l"){let l=new at(Ri(s.p,s.a,s.i,o),this.mats.bldFar);a(l,"bmask"),r(l,7,!0),e.bmesh=l,e.dated=!1,this.yearOn&&this.dated(e)}else if(e.kind==="t"){if(s.t){let l=s.t.length>16e3?8:s.t.length>2e3?4:1,c=Array.from({length:l*l},()=>new Array),u=d=>Math.max(0,Math.min(l-1,Math.floor((d/16e3+.5)*l))),f=this.habitats?.[e.tx+"_"+e.ty],h=f?atob(f):"";for(let d=0;d<s.t.length;d+=4){let m=s.hab?.[d/4]??h.charCodeAt(d>>4)>>(d>>1&6)&3,g=s.t[d],A=s.t[d+2],p=this.canopy?nd(g+e.cx*16,A+e.cz*16,m,this.canopy.palette):0;c[u(g)+u(A)*l].push(g,s.t[d+1],A,s.t[d+3]+512*p+(this.canopy&&m===2?4096:0))}if(this.canopy&&s.t.length)e.grove=this.fastView?Kf(c):Ph(c);else if(this.optimized&&s.t.length){let d=pA(c,e.cx,e.cz);d.main.userData.select=d.select,this.group.add(d.main,d.shadow),e.objs.push(d.main,d.shadow)}else for(let d of c){if(!d.length)continue;let m=new Ot,g=new k;for(let v=0;v<d.length;v+=4)m.expandByPoint(g.set(d[v]/16,d[v+1]/16,d[v+2]/16));let A=new qn;A.setAttribute("position",this.treeGeo[0].getAttribute("position")),A.setAttribute("inst",fr(new tn(new Int16Array(d),4,!0))),A.instanceCount=d.length/4,A.boundingSphere=m.getBoundingSphere(new Ft),A.boundingSphere.radius+=23;let p=new at(A,ms);p.position.set(e.cx,0,e.cz),p.renderOrder=8,p.visible=!1,p.matrixAutoUpdate=!1,p.updateMatrix(),p.userData.cast=!0,p.userData.depth=ol,p.userData.n=d.length/4,this.group.add(p),e.objs.push(p),p.updateMatrixWorld(!0)}}if(s.l){let l=new Et;l.setAttribute("position",this.fastView?new Mt(s.l,4,!0):fr(new Mt(s.l,4,!0))),l.boundingSphere=new Ft(new k(0,20/ur,0),o/ur);let c=new Ei(l,ll);c.position.set(e.cx,0,e.cz),c.scale.setScalar(ur),c.renderOrder=30,c.visible=!1,c.matrixAutoUpdate=!1,c.updateMatrix(),c.userData.lamp=!0,this.group.add(c),e.objs.push(c),c.updateMatrixWorld(!0)}}this.optimized&&(e.extra=(e.grove?.bytes??e.grove?.data.byteLength??0)+e.objs.reduce((l,c)=>l+(c.geometry.userData.extra??0)+(c.geometry.userData.sampleBytes??0),0))}get(e,t,n){let s=`${t}_${n}`;if(!this.have[e]?.has(s))return null;let r=e+s,a=this.tiles.get(r);if(!a){let o=e==="f"||e==="l"?4e3:1e3;a={key:r,kind:e,tx:t,ty:n,cx:t*o+o/2,cz:-(n*o+o/2),state:0,objs:[],used:0,bytes:0,wantT:0,fails:0},this.tiles.set(r,a)}return a}want(e,t){e&&(e.used=this.frame,e.wantT=t,e.state===0&&(e.state=1,this.queue.push(e)))}pump(){if(this.queue.length>1&&this.queue.sort((e,t)=>e.wantT-t.wantT),this.queue.length>10&&(this.queue=this.queue.filter(e=>this.frame-e.used<8?!0:(e.state=0,!1))),this.inflight<10&&this.queue.length&&this.onTilePlan?.(this.queue),this.onBootQueue&&this.queue.length){let e=this.onBootQueue;this.onBootQueue=void 0,e(new Set(this.queue.map(t=>t.kind)))}for(;this.inflight<10&&this.queue.length;){let e=this.queue.shift();if(this.frame-e.used>90){e.state=0;continue}this.inflight++,this.decode(`/city/${e.kind}/${e.tx}_${e.ty}.bin?v=${this.version}`).then(t=>this.ready.push(()=>{this.build(e,t),e.state=2,this.built++})).catch(()=>{e.fails++,setTimeout(()=>{e.state=0},Math.min(3e4,1e3*2**e.fails))}).finally(()=>{this.inflight--,(!this.inflight||this.ready.length>=4)&&this.wakeBoot?.()})}}show(e,t){if(e&&e.state===2)for(let n of e.objs)n.visible=t}update(e,t,n,s=5){this.frame++,this.loadedOnce&&this.optimized&&(s=Math.min(s,2.4));let r=performance.now()+s;for(;this.ready.length&&performance.now()<r;)this.ready.shift()();let a=Math.tan(e.fov*Math.PI/360)*2,o=this.quality,l=new Ft,c=this.meta.mats?.includes("yard"),u=e.position.distanceTo(n),f=(this.optimized||c&&u<1450)&&!this.yearOn,h=this.fastView&&o<.4&&!this.yearOn,d=f&&(!this.optimized||(J.uSunDir.value.y>.36||J.uSunDir.value.y<0)&&o<.7),m=this.regionScale&&o<.7,g=Math.max(m?3e3:8300,3300*o/a),A=(c||m)&&o<.7?1250+o*1400:Math.max(3350,2100*o/a),p=Math.max(m?5400:10800,6400*o/a),v=Math.min(p,Math.max(this.detailRange,Math.min(10100,e.position.distanceTo(n)*1.16),2700*o/a)),_=1e3*o/a,y=!1;for(let B of this.tiles.values())if(B.state===2)for(let H of B.objs)H.visible=!1;let E=new Map,M=new Map,x=new Map,b=new Map;this.casters.length=0,this.lights.length=0;let V=e.position,R=0;this.canopy?.begin(o,this.breeze);let I=this.meta.gx0/1e3,U=I+(this.meta.gw-1)*this.meta.cell/1e3,Q=this.meta.gn0/1e3,T=Q+(this.meta.gh-1)*this.meta.cell/1e3,z=this.streamAhead&&this.loadedOnce&&u<1450&&!this.exploring&&!this.yearOn,O=z&&this.priorFrame===this.frame-1&&!this.inflight&&!this.queue.length&&!this.ready.length,P=1/0,j=0,G=0,K=0,ee=Math.ceil(Math.min(p,V.distanceTo(n)*2.2)/1e3)+1,de=Math.floor(n.x/1e3),Se=Math.floor(-n.z/1e3),L=Math.min(ee,20);for(let B=Math.max(Q,Se-L);B<=Math.min(T-1,Se+L);B++)for(let H=Math.max(I,de-L);H<=Math.min(U-1,de+L);H++){let te=H*1e3+500,Z=-(B*1e3+500),le=Math.max(1,Math.hypot(V.x-te,V.y,V.z-Z)-500);if(le>p)continue;l.center.set(te,185,Z),l.radius=800;let Ge=this.cell(H,B),ye=Ge?t.intersectsBox(Ge):t.intersectsSphere(l);if(l.radius=940,!(ye||this.exploring&&t.intersectsSphere(l))){if(O&&Ge){let Ae=dA(Ge,t,this.priorView);if(Ae<P){let F=H+"_"+B;(le<g&&this.have.g.has(F)&&!this.tiles.get("g"+F)?.state||this.have.m.has(F)&&!this.tiles.get((le<A&&this.have.b.has(F)?"b":"m")+F)?.state||le<v&&this.showTrees&&this.have.t.has(F)&&!this.tiles.get("t"+F)?.state)&&(P=Ae,j=H,G=B,K=le)}}continue}let Qe=`${Math.floor(H/4)}_${Math.floor(B/4)}`,Le=2**((B%4+4)%4*4+(H%4+4)%4),$e=le+(ye?0:1e5),yt=this.optimized&&!this.exploring&&o<.7&&u>1750?this.groundBounds?.[H+"_"+B]:void 0,Pt=yt?.[6]&&J.uSunDir.value.y<.36;if(yt&&!Pt&&!AA(t,yt))x.set(Qe,(x.get(Qe)??0)|Le),E.set(Qe,(E.get(Qe)??0)|Le);else if(le<g){let Ae=this.get("g",H,B);if(Ae)if(x.set(Qe,(x.get(Qe)??0)|Le),this.want(Ae,$e),Ae.state===2){if(ye){if(this.show(Ae,!0),c||this.optimized)for(let F of Ae.objs)F.geometry.userData.nearIndex?.(t,f);Ae.wet&&(y=!0)}E.set(Qe,(E.get(Qe)??0)+Le)}else ye&&R++}let mt=le<A,Rt=mt?this.get("b",H,B):null,dt=this.get("m",H,B);(Rt||dt)&&b.set(Qe,(b.get(Qe)??0)|Le),this.want(Rt,$e+50);let ae=null;if(Rt&&Rt.state===2)ae=Rt;else{if((!Rt||Rt.fails||dt?.state===2)&&this.want(dt,$e+20),dt&&dt.state===2)ae=dt;else if(mt===!1){let Ae=this.tiles.get(`b${H}_${B}`);Ae?.state===2&&(ae=Ae)}ye&&(mt?Rt:dt&&!ae)&&R++}if(ae){ae.used=this.frame,M.set(Qe,(M.get(Qe)??0)+Le);for(let Ae of ae.objs)Ae.visible=ye,Ae.geometry.userData.nearIndex?.(t,d||h,h&&!d),this.casters.push(Ae)}let he=this.tiles.get(`g${H}_${B}`);if(he?.state===2&&le<g)for(let Ae of he.objs)Ae.userData.cast&&this.casters.push(Ae);if(le<v&&this.showTrees){let Ae=this.get("t",H,B);if(this.want(Ae,$e+400),ye&&Ae&&Ae.state!==2&&R++,Ae?.state===2){let F=this.treeGeo[le<Math.min(_,1050)&&u<1900?0:1].getAttribute("position"),ke=Math.min(1,Math.max(.14,1.68-1.23*le/v)),Ye=this.optimized?Zr.smoothstep(u,1450,2150):+(u>1800),et=ke*(.58+.42*Math.min(1,o))*(c&&o<.7?1-.22*Ye:1);Ae.used=this.frame;let ce=Ae.grove;ce?.cells&&this.canopy?this.canopy.collectGrove(ce,te,Z,et,le<v*.6,ye,t,V,J.uRes.value.y/a*(.56+.6*o)):ce&&this.canopy&&this.canopy.collect(ce.data,te,Z,ce.count(et),le<v*.6,ye,t,V,J.uRes.value.y/a*(.56+.6*o));for(let tt of Ae.objs)if(tt.userData.lamp)tt.visible=ye&&J.uLamps.value>.02,this.fastView&&o<.4&&tt.visible&&(tt.visible=!1,t.intersectsObject(tt)&&(this.lamps??=new Ul(this.group),this.lamps.add(tt))),J.uLamps.value>.02&&this.lights.push(tt);else if(tt.userData.shadowOnly)le<v*.6&&this.casters.push(tt);else if(tt.userData.select)tt.userData.select(F,et,t,ye);else{tt.visible=ye;let oe=tt.geometry;oe.getAttribute("position")!==F&&oe.setAttribute("position",F),oe.instanceCount=Math.round(tt.userData.n*et),le<v*.6&&this.casters.push(tt)}}}}for(let B of["f","l"])for(let H of this.have[B]??[]){let[te,Z]=H.split("_").map(Number),le=te*4e3+2e3,Ge=-(Z*4e3+2e3);l.center.set(le,185,Ge),l.radius=3e3;let ye=(B==="f"?E:M).get(H)??0;if(!t.intersectsSphere(l))continue;let je=this.loadedOnce?ye:(B==="f"?x:b).get(H)??0;if(!this.uncovered(te,Z,B==="l",je,t))continue;let Qe=Math.hypot(V.x-le,V.y,V.z-Ge),Le=this.get(B,te,Z);if(this.want(Le,Qe*.5+(B==="l"?3e3:0)),Le.gmask=Le.bmask=ye,Le.state===2&&ye<65535)for(let $e of Le.objs)$e.geometry.userData.maskRange?.(this.yearOn?0:ye,h?t:void 0),$e.visible=!0,B==="l"&&Qe<p*1.6&&this.casters.push($e),this.reflectInland&&$e.material===this.mats.waterFar&&(y=!0);else Le.state!==2&&R++}if(!this.regionScale&&this.loadedOnce&&this.exploring&&o>=.7&&this.queue.length===0&&this.inflight<3)for(let B of["f","l"]){let H=0;for(let te of this.have[B]){let[Z,le]=te.split("_").map(Number),Ge=this.get(B,Z,le);Ge.state===0&&H++<2?this.want(Ge,9e5):Ge.state!==0&&(Ge.used=this.frame)}}z&&(this.priorView.copy(t),this.priorFrame=this.frame),P<1/0&&!R&&!this.queue.length&&(K<g&&this.want(this.get("g",j,G),1e6),this.want(K<A&&this.get("b",j,G)||this.get("m",j,G),1000001),K<v&&this.showTrees&&this.want(this.get("t",j,G),1000002)),this.canopy?.end(),this.lamps?.finish(),this.waterInView=y,this.pending=R+this.ready.length,!this.loadedOnce&&R===0&&this.frame>5&&(this.loadedOnce=!0),this.pump(),this.frame%8===0&&this.evict(),ir.uKeep.value=1}evict(){let e=[...this.tiles.values()].filter(h=>h.state===2&&h.kind!=="f"&&h.kind!=="l").sort((h,d)=>h.used-d.used),t=e.reduce((h,d)=>h+d.bytes+(d.extra??0),0),n=this.budget*Math.min(1,this.quality)-(this.canopy?.bytes??0)-(this.lamps?.bytes??0),s=Math.max(0,n*.85),r=Math.min(s*.32,18e6),a=e.reduce((h,d)=>h+(this.frame-d.used>48?d.bytes+(d.extra??0):0),0),o=t>n,l=6;for(let h of e){if(this.frame-h.used<(o?12:49)||!o&&a<=r||o&&t<=s||!l)break;h.objs.some(m=>m.visible||this.casters.includes(m))||(l--,a-=h.bytes+(h.extra??0),t-=h.bytes+(h.extra??0),this.release(h))}if(!this.optimized)return;let c=[...this.tiles.values()].filter(h=>h.state===2&&(h.kind==="f"||h.kind==="l")),u=c.reduce((h,d)=>h+d.bytes+(d.extra??0),0);if(u<=this.farBudget)return;let f=4;for(let h of c.sort((d,m)=>d.used-m.used)){if(u<=this.farBudget*.88||!f||this.frame-h.used<24)break;h.objs.some(d=>d.visible||this.casters.includes(d))||(u-=h.bytes+(h.extra??0),f--,this.farEvicted++,this.release(h))}}farEvicted=0;get farBudget(){return Math.max(4*1024*1024,Math.round(this.budget*this.quality*.14))}release(e){this.evictions++;for(let t of e.objs)this.group.remove(t),t.geometry.dispose();e.objs=[],e.grove=void 0,e.state=0,e.info=void 0,e.names=void 0,e.bmesh=void 0,e.plots=void 0,e.blocks=void 0,e.extra=e.bytes=0}yearOn=!1;yearMeta;yearHas=new Set;async yearSpan(){if(this.yearMeta===void 0){try{let e=await kn("/city/years/meta.json",{priority:"low"});this.yearMeta=e.ok?await e.json():null}catch{this.yearMeta=null}for(let[e,t]of Object.entries(this.yearMeta?.tiles??{}))for(let n of t)this.yearHas.add(e+n)}return this.yearMeta?{from:this.yearMeta.from,to:this.yearMeta.to}:null}async showYear(e){if(!(e!=null&&!await this.yearSpan())&&(J.uYear.value=e??9999,!(e==null||this.yearOn))){this.yearOn=!0;for(let t of this.tiles.values())t.bmesh&&this.dated(t)}}async dated(e){let t=e.bmesh,n=`${e.tx}_${e.ty}`;if(!(!t||e.dated||!this.yearHas.has(e.kind+n))){e.dated=!0;try{let s=await kn(`/city/years/${e.kind}/${n}.bin?v=${this.yearMeta.v}`);if(!s.ok)return;let r=new Uint16Array(await s.arrayBuffer()),a=t.geometry.getAttribute("pos4")?.count??0,o=new Uint8Array(a*4),l=0;for(let c=0;c+1<r.length&&l<a;c+=2){let u=r[c+1],f=Math.min(a,l+r[c]);if(u)for(;l<f;l++)o[l*4]=u&255,o[l*4+1]=u>>8;else l=f}e.bmesh===t&&t.geometry.setAttribute("yr4",fr(new Mt(o,4,!0)))}catch{e.dated=!1}}}pick(e){let t=null,n=1/0,s=null,r=1/0,a=e.origin,o=e.direction;for(let l of this.tiles.values()){if(!l.info||l.state!==2||this.frame-l.used>5)continue;let c=new Ft(new k(l.cx,60,l.cz),820);if(!e.intersectsSphere(c))continue;let u=l.info;for(let f=0;f<u.length;f+=7){let h=l.cx+u[f]/4,d=l.cz-u[f+1]/4,m=l.cx+u[f+2]/4,g=l.cz-u[f+3]/4,A=u[f+4]/4,p=u[f+5]/4,v=m-h>250||g-d>250||d-g>250,_=0,y=v?r:n,E=(h-a.x)/o.x,M=(m-a.x)/o.x;if(_=Math.max(_,Math.min(E,M)),y=Math.min(y,Math.max(E,M)),E=(g-a.z)/o.z,M=(d-a.z)/o.z,_=Math.max(_,Math.min(E,M)),y=Math.min(y,Math.max(E,M)),E=(A-a.y)/o.y,M=(p-a.y)/o.y,_=Math.max(_,Math.min(E,M)),y=Math.min(y,Math.max(E,M)),v){_<=y&&_<r&&(r=_,s={id:`${l.key}:${f/7}`,name:l.names?.[u[f+6]]??"",x:(h+m)/2,z:(g+d)/2,base:A,top:p,box:[h,g,m,d],point:a.clone().addScaledVector(o,_)});continue}_<=y&&_<n&&(n=_,t={id:`${l.key}:${f/7}`,name:l.names?.[u[f+6]]??"",x:(h+m)/2,z:(g+d)/2,base:A,top:p,box:[h,g,m,d],point:a.clone().addScaledVector(o,_)})}}return t??s}ground(e,t=new k){if(e.direction.y>-.01)return null;let n=0,s=0;for(let r=0;r<130;r++){t.copy(e.origin).addScaledVector(e.direction,s);let a=t.y-this.height(t.x,t.z);if(a<=0)break;n=s,s+=Math.max(3,a/(1.1-e.direction.y))}for(let r=0;r<15;r++){let a=(n+s)/2;t.copy(e.origin).addScaledVector(e.direction,a),t.y>this.height(t.x,t.z)?n=a:s=a}return t}stats(){let e=0,t=0;for(let n of this.tiles.values())n.state===2&&(e++,t+=n.bytes);return{tiles:e,mb:Math.round(t/1e6),queue:this.queue.length,pending:this.pending}}};var In=(i,e,t)=>Math.min(t,Math.max(e,i)),Rv=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,Ll=class{constructor(e,t,n){this.el=e;this.groundAt=t;this.h=n;e.addEventListener("pointerdown",r=>{if(e.setPointerCapture(r.pointerId),this.ptr.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.moved=0,this.vel.x=this.vel.z=0,this.ptr.size===1)this.mode=r.button===2||r.ctrlKey||r.metaKey||r.altKey||r.shiftKey||r.button===1?"rot":"pan",this.grab=this.rayGround(r.clientX,r.clientY);else{this.mode=null;let[a,o]=[...this.ptr.values()];this.pinch=Math.hypot(a.x-o.x,a.y-o.y),this.pinchAng=Math.atan2(o.y-a.y,o.x-a.x)}}),e.addEventListener("pointermove",r=>{let a=this.ptr.get(r.pointerId);if(!a)return;let o=r.clientX-a.x,l=r.clientY-a.y;if(this.moved+=Math.abs(o)+Math.abs(l),this.ptr.size===2){a.x=r.clientX,a.y=r.clientY;let[c,u]=[...this.ptr.values()],f=Math.hypot(c.x-u.x,c.y-u.y),h=Math.atan2(u.y-c.y,u.x-c.x);this.user(),this.pinch>0&&(this.goal.dist=In(this.goal.dist*(this.pinch/Math.max(f,1)),this.minDist,6400));let d=h-this.pinchAng;d>Math.PI&&(d-=2*Math.PI),d<-Math.PI&&(d+=2*Math.PI),this.goal.az-=d*180/Math.PI,this.goal.tilt=In(this.goal.tilt+l*.06,12,89),this.pinch=f,this.pinchAng=h;return}if(!(this.moved<4)){if(a.x=r.clientX,a.y=r.clientY,this.mode==="rot")this.user(!0),this.goal.az-=o*.28,this.goal.tilt=In(this.goal.tilt+l*.2,12,89);else if(this.mode==="pan"){this.user();let c=this.rayGround(r.clientX,r.clientY);if(c&&this.grab){let u=this.grab.x-c.x,f=this.grab.z-c.z;this.goal.x+=u,this.goal.z+=f,this.pose.x+=u,this.pose.z+=f,this.vel.x=this.vel.x*.6+u*.4,this.vel.z=this.vel.z*.6+f*.4,this.place()}else this.grab=c}}});let s=r=>{if(this.ptr.delete(r.pointerId)&&this.mode==="pan"&&this.moved>4&&(this.goal.x+=this.vel.x*7,this.goal.z+=this.vel.z*7),this.mode=null,this.ptr.size===1){let[a]=this.ptr.values();this.mode="pan",this.grab=this.rayGround(a.x,a.y)}};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault(),this.user(!0);let a=Math.exp(In(r.deltaY*(r.deltaMode?18:1),-240,240)*(r.ctrlKey?.006:.0016)),o=In(this.goal.dist*a,this.minDist,6400),l=o/this.goal.dist;if(!this.follow){let c=this.rayGround(r.clientX,r.clientY);c&&c.distanceTo(this.focus)<this.goal.dist*1.5&&(this.goal.x+=(c.x-this.goal.x)*(1-l),this.goal.z+=(c.z-this.goal.z)*(1-l))}this.goal.dist=o},{passive:!1}),addEventListener("keydown",r=>{r.target.closest?.("input,textarea")||!r.metaKey&&!r.ctrlKey&&this.keys.add(r.key.toLowerCase())}),addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),addEventListener("blur",()=>this.keys.clear())}el;groundAt;h;cam=new en(20,1,10,2e5);hold=!1;minDist=220;pose={x:900,z:-300,dist:6400,az:318,tilt:42};goal={...this.pose};focus=new k;focusY=10;fixedFocusY=null;focusHeight;follow=null;onUser=null;onFollowLost=null;fly=null;ptr=new Map;mode=null;grab=null;pinch=0;pinchAng=0;vel={x:0,z:0};moved=0;keys=new Set;drift=0;followBlend=0;get wasDrag(){return this.moved>6}user(e=!1){this.fly=null,this.drift=0,!e&&this.follow&&(this.follow=null,this.onFollowLost?.()),this.onUser?.()}ray(e,t){let n=this.el.getBoundingClientRect(),s=new We((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),r=new Or;return r.setFromCamera(s,this.cam),r.ray}rayGround(e,t){return this.groundAt(this.ray(e,t),new k)}flyTo(e,t){let n={...this.pose},s={...this.goal,...e};s.az=n.az+((s.az-n.az)%360+540)%360-180;let r=Math.hypot(s.x-n.x,s.z-n.z),a=Math.max(0,r*1.1-Math.max(n.dist,s.dist))*.8;this.follow=null,this.fly={a:n,b:s,t:0,T:t??In(.9+Math.log10(1+r/400)*.9,.9,4),hop:a},this.goal={...s}}startFollow(e){this.follow=e,this.fly=null,this.followBlend=0}snap(e){Object.assign(this.pose,e),Object.assign(this.goal,e),this.fly=null,this.vel.x=this.vel.z=0}place(){let e=this.pose,t=e.tilt*Math.PI/180,n=e.az*Math.PI/180;e.x=In(e.x,-3610,3610),e.z=In(e.z,-3610,3610),this.focus.set(e.x,this.focusY,e.z),this.cam.position.set(e.x-Math.sin(n)*Math.cos(t)*e.dist,Math.max(this.focusY+Math.sin(t)*e.dist,this.h(e.x-Math.sin(n)*Math.cos(t)*e.dist,e.z+Math.cos(n)*Math.cos(t)*e.dist)+In(e.dist*.16,8,26)),e.z+Math.cos(n)*Math.cos(t)*e.dist),this.cam.up.set(0,1,0),this.cam.lookAt(this.focus),this.cam.near=Math.max(8,e.dist*.12),this.cam.far=Math.max(16e3,e.dist*(e.tilt<25?9:5)+12e3),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(!0)}update(e){let t=this.goal,n=this.pose;if(this.keys.size){let r=d=>this.keys.has(d),a=t.dist*.42*e,o=t.az*Math.PI/180,l=(r("arrowup")||r("w")?1:0)-(r("arrowdown")||r("s")?1:0),c=(r("arrowright")||r("d")?1:0)-(r("arrowleft")||r("a")?1:0);(l||c)&&(this.user(),t.x+=(Math.sin(o)*l+Math.cos(o)*c)*a,t.z+=(-Math.cos(o)*l+Math.sin(o)*c)*a);let u=(r("q")?1:0)-(r("e")?1:0);u&&(this.user(!0),t.az+=u*55*e);let f=(r("r")?1:0)-(r("f")?1:0);f&&(this.user(!0),t.tilt=In(t.tilt+f*34*e,12,89));let h=(r("-")||r("_")?1:0)-(r("=")||r("+")?1:0);h&&(this.user(!0),t.dist=In(t.dist*Math.exp(h*e*1.4),this.minDist,6400))}if(this.drift&&(t.az+=this.drift*e),this.fly&&this.hold){this.place();return}if(this.fly){let r=this.fly;r.t=Math.min(1,r.t+e/r.T);let a=Rv(r.t),o=(l,c)=>l+(c-l)*a;n.x=o(r.a.x,r.b.x),n.z=o(r.a.z,r.b.z),n.az=o(r.a.az,r.b.az),n.tilt=o(r.a.tilt,r.b.tilt),n.dist=Math.exp(o(Math.log(r.a.dist),Math.log(r.b.dist)))+Math.sin(r.t*Math.PI)**2*r.hop,r.t>=1?this.fly=null:Object.assign(t,r.b)}else{if(this.follow){let o=this.follow();o?(t.x=o.x,t.z=o.z,this.followBlend=Math.min(1,this.followBlend+e*.7)):(this.follow=null,this.onFollowLost?.())}t.x=In(t.x,-3610,3610),t.z=In(t.z,-3610,3610);let r=1-Math.exp(-e*9),a=this.follow||this.mode==="pan"?1:1-Math.exp(-e*6);n.x+=(t.x-n.x)*a,n.z+=(t.z-n.z)*a,n.dist*=Math.exp((Math.log(t.dist)-Math.log(n.dist))*r),n.az+=(t.az-n.az)*r,n.tilt+=(t.tilt-n.tilt)*r}let s=this.fixedFocusY??this.follow?.()?.y??this.focusHeight?.(n)??Math.max(0,this.h(n.x,n.z));this.focusY+=(s-this.focusY)*(1-Math.exp(-e*4)),this.place()}resize(e,t){this.cam.aspect=e/t,this.place()}};var Nl=class{last=0;cpu=0;slack=0;strikes=0;hold=0;limit=0;start(e){let t=e-this.last;if(this.last=e,t<=0||t>500||!this.cpu)return this.slack=0,this.strikes=this.hold=0,this.limit=0;let n=Math.max(0,t-this.cpu);return this.slack=this.slack?.75*this.slack+.25*n:n,this.cpu>=t*.52||this.cpu>12||t<19?++this.strikes>=2&&(this.hold=8):this.strikes=0,this.hold?(this.hold--,this.limit=0):this.limit=this.cpu>=t*.52||t<19||this.cpu>12?0:Math.max(0,Math.min(3.2,(this.slack-12)*.064,8-this.cpu*.5))}finish(e){this.cpu=e}};var Ol=class{last;stamp=0;moving=!1;debt=0;severe=0;active=!1;reset(){this.last=void 0,this.severe=this.debt=0,this.active=this.moving=!1}update(e,t,n,s){if(!s||n<=.72)return this.reset(),1;let r=this.last,a=t-this.stamp,o=Math.max(1,e.dist),l=this.active?5e-4:.04,c=!!r&&(Math.abs(e.az-r.az)>l||Math.abs(e.tilt-r.tilt)>l||Math.abs(e.dist-r.dist)>o*.001||Math.abs(e.x-r.x)+Math.abs(e.z-r.z)>o*5e-4);return this.last={...e},this.stamp=t,!c||a<=0||a>900?(this.severe=this.debt=0,this.moving=this.active=!1,1):(this.moving&&(this.severe=Math.min(10,Math.max(0,this.severe+(a>55?2:a<33?-1:0))),a>27?this.debt=Math.min(8,this.debt+2):a<19&&(this.debt=Math.max(0,this.debt-1)),this.debt>=4?this.active=!0:this.debt||(this.active=!1)),this.moving=!0,this.active?(this.severe>=6?.62:.72)/n:1)}};var Tv="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",zl=class{constructor(e){this.r=e;this.quad.frustumCulled=!1,this.scene.add(this.quad)}r;quad=new at(new Vn(2,2));scene=new _i;cam=new Wi(-1,1,1,-1,0,1);rt;refl;ao;ao2;ldr;mips=[];ups=[];edges=null;edgeK=0;edgeFailed=!1;mEdge=null;ldr2=null;efficientBloom=!1;compact=!1;sceneWidth=1;sceneHeight=1;crop=new At(1,1,1,1);aoOn=!0;bloomOn=!0;reflOn=!0;dof=1;dofMax=1;samples=4;sharp=.5;w=1;h=1;ow=1;oh=1;mDown=this.mat(`uniform sampler2D t; uniform vec2 px; uniform float first; uniform vec4 crop; varying vec2 vUv;
    void main(){ vec3 c=vec3(0.); float w=0.;
      for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ vec2 uv=vUv+vec2(x,y)*px;
        if(first>.5&&crop.x<1.)uv=min(vUv*crop.xy+vec2(x,y)*px,crop.zw);
        vec3 s=texture2D(t,uv).rgb; float k=(x==0?2.:1.)*(y==0?2.:1.);
        if(first>.5){ s=min(s,vec3(16.)); k/=1.+dot(s,vec3(.3)); } c+=s*k; w+=k; }
      gl_FragColor=vec4(c/w,1.); }`,{t:null,px:new We,first:0,crop:this.crop});gradeAtSceneSize=!1;usePairedBloom(){this.gradeAtSceneSize=!0,this.mUp.defines.LC_PAIRED=1,this.mUp.needsUpdate=!0}mUp=this.mat(`uniform sampler2D t,b; uniform vec2 px; varying vec2 vUv;
    void main(){
    #ifdef LC_PAIRED
      // Fold the separable 1:2:1 tent into four bilinear reads. Include
      // fractional texel phase for odd and non-power-of-two frame sizes.
      vec2 p=vUv/px-.5,f=fract(p),w=1.+2.*f;
      vec2 left=(floor(p)+.5-(1.-f)/(4.-w))*px;
      vec2 right=(floor(p)+1.5+f/w)*px;
      vec3 a=mix(texture2D(t,left).rgb,texture2D(t,vec2(right.x,left.y)).rgb,w.x*.25);
      vec3 b0=mix(texture2D(t,vec2(left.x,right.y)).rgb,texture2D(t,right).rgb,w.x*.25);
      gl_FragColor=vec4(texture2D(b,vUv).rgb+mix(a,b0,w.y*.25),1.);
    #else
      vec3 c=vec3(0.); float w=0.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ float k=(x==0?2.:1.)*(y==0?2.:1.); c+=texture2D(t,vUv+vec2(x,y)*px).rgb*k; w+=k; }
      gl_FragColor=vec4(texture2D(b,vUv).rgb+c/w,1.);
    #endif
    }`,{t:null,b:null,px:new We});mAo=this.mat(`precision highp float; uniform highp sampler2D d; uniform vec2 px; uniform mat4 ip; uniform float rad; varying vec2 vUv;
    vec3 vp(vec2 u){ u=(floor(u/px+.25)+.5)*px; float z=texture2D(d,u).r; vec4 p=ip*vec4(vec3(u,z)*2.-1.,1.); return p.xyz/p.w; }
    void main(){ float z=texture2D(d,vUv).r; if(z>=.99999){ gl_FragColor=vec4(1.); return; }
      vec3 P=vp(vUv), r=vp(vUv+vec2(px.x,0.))-P, l=P-vp(vUv-vec2(px.x,0.)), u=vp(vUv+vec2(0.,px.y))-P, b=P-vp(vUv-vec2(0.,px.y));
      vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(b.z)?u:b));
      float a=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283, occ=0., sr=clamp(rad/(-P.z)*.9/px.y,3.,64.);
      for(int i=0;i<10;i++){ float t=(float(i)+.5)/10., an=a+float(i)*2.39996; vec3 v=vp(vUv+vec2(cos(an),sin(an))*sr*sqrt(t)*px)-P; float L=length(v);
        occ+=max(0.,dot(N,v/max(L,1e-3))-.07)*smoothstep(1.,0.,L/(rad*2.4)); }
      gl_FragColor=vec4(vec3(clamp(1.-occ/10.*2.6,0.,1.)),1.); }`,{d:null,px:new We,ip:new qe,rad:20});mBlur=this.mat(`uniform sampler2D t; uniform highp sampler2D d; uniform vec2 px; uniform float near,far; varying vec2 vUv;
    float lz(float z){ return near*far/(far-z*(far-near)); }
    void main(){ float c=0.,w=0.,z0=lz(texture2D(d,vUv+px*.12).r);
      for(int x=-2;x<=1;x++) for(int y=-2;y<=1;y++){ vec2 u=vUv+(vec2(x,y)+.5)*px; float k=exp(-abs(lz(texture2D(d,u+px*.12).r)-z0)/(z0*.006)); c+=texture2D(t,u).r*k; w+=k; }
      gl_FragColor=vec4(vec3(c/max(w,1e-4)),1.); }`,{t:null,d:null,px:new We,near:1,far:2});setStudio(e){this.mGrade.defines.LC_STUDIO=Number(e),this.mGrade.needsUpdate=!0}mGrade=this.mat(`precision highp float; uniform sampler2D t,a,b,m1,m2; uniform vec4 crop; uniform highp sampler2D d; uniform float bloom,aoK,night,soft,dof,time,expo,near,far,foc,flash; varying vec2 vUv;
    float lz(float z){ return near*far/(far-z*(far-near)); }
    #if LC_STUDIO
    // A close pair on each axis cancels planar slopes. Fade depth jumps to
    // avoid a dark outline behind silhouettes. Stay in the active viewport.
    float fold(vec2 uv,vec2 du,float z,float range){
      float a=z-lz(texture2D(d,min(uv+du,crop.zw)).r);
      float b0=z-lz(texture2D(d,max(uv-du,vec2(0.))).r);
      vec2 rise=vec2(a,b0)/range;
      vec2 local=clamp(rise,-1.,1.)*(1.-smoothstep(vec2(1.),vec2(4.),abs(rise)));
      return clamp(local.x+local.y-.055,0.,1.);
    }
    #endif
    vec3 agx(vec3 v){
      const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
      const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
      v=M*v; v=clamp((log2(max(v,1e-10))+12.47393)/16.5,0.,1.); vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
      // look: a firmer toe by day for clarity, a gentler one at night so the dark keeps its colour
      float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(mix(1.44,1.27,soft))); v=l+(v-l)*mix(1.34,1.42,night); return I*clamp(v,0.,1.); }
    void main(){ vec2 p=vUv-.5; vec2 uv=crop.x<1.?min(vUv*crop.xy,crop.zw):vUv;
      float z=lz(texture2D(d,uv).r); vec3 c=texture2D(t,uv).rgb;
      float ao=mix(1.,texture2D(a,vUv).r,aoK); c*=vec3(ao,ao*.985+.015,ao*.96+.04);
      #if LC_STUDIO
      if(aoK==0. && foc<680. && z<2.8*foc){
        vec2 texel=1./vec2(textureSize(d,0));
        float range=clamp(z*texel.y*2.35,.105,1.65);
        float contact=fold(uv,vec2(texel.x*2.,0.),z,range)+fold(uv,vec2(0.,texel.y*2.),z,range);
        c*=1.-min(.42,contact*.245)*(1.-smoothstep(300.,680.,foc))*(1.-smoothstep(1.7,2.8,z/foc));
      }
      #endif
      float df=dof*.8*smoothstep(.22,.74,abs(z-foc)/foc*1.6+abs(p.y)*.3-.10);
      if(df>.01){ vec3 bl=mix(c,texture2D(m1,vUv).rgb,smoothstep(0.,.55,df)); c=mix(bl,texture2D(m2,vUv).rgb,smoothstep(.55,1.2,df)); }
      c+=texture2D(b,vUv).rgb*bloom; c*=expo; c+=flash*vec3(.05,.055,.07);
      c*=1.-dot(p*vec2(.9,1.),p*vec2(.9,1.))*.36; c=agx(c); c=mix(c,c*vec3(1.025,1.,.965)+vec3(0.,.002,.005),1.-night*.6);
      #if LC_STUDIO
      // Slight film toe with neutral midtones. Keep luminous signage readable.
      float Y=dot(c,vec3(.2126,.7152,.0722));
      float toe=(.5-Y)*Y*(1.-Y);
      c-=toe*mix(.36,.14,night);
      c+=vec3(-.017,.002,.025)*(1.-smoothstep(.19,.62,Y))*(1.-night*.7);
      c+=vec3(.012,.002,-.009)*smoothstep(.55,.88,Y);
      #endif
      float n=fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(clamp(c,0.,1.)+(n-.5)*.009,1.); }`,{t:null,a:null,b:null,m1:null,m2:null,d:null,crop:this.crop,bloom:.05,aoK:1,night:0,soft:0,dof:1,time:0,expo:1,near:1,far:2,foc:1,flash:0});mFinal=this.mat(`precision highp float; uniform sampler2D t; uniform vec2 px; uniform float sharp; uniform vec4 windowUV; varying vec2 vUv;
    void main(){
      vec2 uv=vUv*windowUV.xy;
      vec2 hi=windowUV.zw;
      vec3 c=texture2D(t,min(hi,uv)).rgb,
           n=texture2D(t,min(hi,uv+vec2(0.,px.y))).rgb,
           s=texture2D(t,min(hi,uv-vec2(0.,px.y))).rgb,
           e=texture2D(t,min(hi,uv+vec2(px.x,0.))).rgb,
           w=texture2D(t,min(hi,uv-vec2(px.x,0.))).rgb;
      vec3 mn=min(c,min(min(n,s),min(e,w))), mx=max(c,max(max(n,s),max(e,w)));
      vec3 k=sqrt(clamp(min(mn,1.-mx)/max(mx,vec3(1e-4)),0.,1.))*(-1./mix(8.,5.,sharp));
      gl_FragColor=vec4((c+(n+s+e+w)*k)/(1.+4.*k),1.); }`,{t:null,px:new We,sharp:.5,windowUV:new At(1,1,1,1)});bootMaterials(){return[this.mGrade,this.mFinal,this.mDown,this.mUp,...this.aoOn?[this.mAo,this.mBlur]:[]]}mat(e,t){return new ft({vertexShader:Tv,fragmentShader:e,uniforms:Object.fromEntries(Object.entries(t).map(([n,s])=>[n,{value:s}])),depthTest:!1,depthWrite:!1,toneMapped:!1})}size(e,t,n,s){this.w=e,this.h=t,this.ow=n,this.oh=s;for(let l of[this.rt,this.refl,this.ao,this.ao2,this.ldr,this.ldr2,...this.mips,...this.ups])l?.dispose();this.ldr2=null;let r=(l,c,u={})=>new Jt(Math.max(1,l|0),Math.max(1,c|0),{type:cn,depthBuffer:!1,...u});this.rt=r(e,t,{depthBuffer:!0,samples:this.samples}),this.rt.depthTexture=new Sn(e,t,pn),this.refl=r(e/2,t/2,{depthBuffer:!0}),this.refl.texture.minFilter=this.refl.texture.magFilter=wt,this.ao=r(e/2,t/2,{type:Kt}),this.ao2=r(e/2,t/2,{type:Kt}),this.ldr=r(e,t,{type:Kt}),this.mips=[],this.ups=[];let a=e/2,o=t/2;for(let l=0;l<6&&a>8&&o>8;l++,a/=2,o/=2)this.mips.push(r(a,o)),this.ups.push(r(a,o))}dropEdges(){this.ldr2?.dispose(),this.ldr2=null}drawEdges(e,t,n,s){let r=!this.mEdge;this.mEdge??=this.mat(`precision highp float; uniform sampler2D t; uniform highp sampler2D d; uniform vec2 px,tf; uniform vec3 line,back; uniform float near,far,foc,k,keep,time; varying vec2 vUv;
      float lz(float z){ return near*far/(far-z*(far-near)); }
      vec3 vp(vec2 u){ float z=lz(texture2D(d,u).r); return vec3((u*2.-1.)*tf*z,-z); }
      float bend(vec3 a,vec3 b){ return 1.-abs(dot(normalize(a),normalize(b))); }
      
      float edge(vec2 u,vec2 o){ vec3 P=vp(u); float m=-P.z*tf.y*2.*o.y; vec3 r=vp(u+vec2(o.x,0.))-P, l=P-vp(u-vec2(o.x,0.)), a=vp(u+vec2(0.,o.y))-P, b=P-vp(u-vec2(0.,o.y));
        float weak=mix(.7,.07,smoothstep(.4,2.4,m)); return smoothstep(.012,.09,max(bend(r,l),bend(a,b)))*mix(weak,1.,smoothstep(1.5,9.,max(length(r-l),length(a-b))/m)); }
      void main(){ vec3 c=texture2D(t,vUv).rgb; float z=lz(texture2D(d,vUv).r);
        float e=edge(vUv,px), halo=edge(vUv,px*2.6);
        
        float reach=1.-.93*smoothstep(foc*1.05,foc*2.6,z), close=1.-smoothstep(foc*.7,foc*1.5,z), lum=dot(c,vec3(.2126,.7152,.0722));
        vec3 w=back+line*((e+halo*.3*close)*reach+pow(lum,2.)*keep); w+=vec3(.5,.18,.45)*e*reach*close*.5;
        
        float n=fract(sin(dot(vec2(floor(vUv.y*140.),floor(time*26.)),vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor=vec4(mix(c,min(w,vec3(1.)),clamp(k*1.7-n*.7,0.,1.)),1.); }`,{t:null,d:null,px:new We,tf:new We,line:new k,back:new k,near:1,far:2,foc:1,k:0,keep:0,time:0}),this.ldr2??=new Jt(this.w,this.h,{type:Kt,depthBuffer:!1});let a=this.mEdge.uniforms,o=Math.tan(e.fov*Math.PI/360);if(a.t.value=this.ldr.texture,a.d.value=this.rt.depthTexture,a.px.value.set(1/this.w,1/this.h),a.tf.value.set(o*e.aspect,o),a.line.value.fromArray(t.line),a.back.value.fromArray(t.back),a.keep.value=t.keep,a.near.value=e.near,a.far.value=e.far,a.foc.value=s,a.k.value=this.edgeK,a.time.value=n%1e3,this.pass(this.mEdge,this.ldr2),r){let l=this.r.properties.get(this.mEdge)?.currentProgram?.diagnostics;if(l&&!l.runnable)throw new Error("shader did not compile")}return this.ldr2}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}render(e,t,n,s=this.w,r=this.h){this.sceneWidth=s,this.sceneHeight=r,this.rt.viewport.set(0,0,s,r),this.crop.set(s/this.w,r/this.h,(s-.5)/this.w,(r-.5)/this.h);let a=this.r;a.setRenderTarget(this.rt),a.clear(),a.render(e,t);let o=this.rt.depthTexture;if(this.aoOn){let p=this.mAo.uniforms;p.d.value=o,p.px.value.set(1/this.w,1/this.h),p.ip.value.copy(t.projectionMatrixInverse),p.rad.value=Math.min(90,10+n.dist*.0035),this.pass(this.mAo,this.ao),p=this.mBlur.uniforms,p.t.value=this.ao.texture,p.d.value=o,p.px.value.set(2/this.w,2/this.h),p.near.value=t.near,p.far.value=t.far,this.pass(this.mBlur,this.ao2)}let l=this.rt,c=this.compact&&n.night<.01?Math.min(3,this.mips.length):this.mips.length,u=this.efficientBloom&&this.compact&&c>1&&!this.dofMax?1:0;this.mips.forEach((p,v)=>{if(v<u||v>=c)return;let _=this.mDown.uniforms;_.t.value=l.texture,_.px.value.set(1/l.width,1/l.height),_.first.value=v===u?1:0,this.pass(this.mDown,p),l=p});let f=this.mips[c-1];for(let p=c-2;p>=u;p--){let v=this.mUp.uniforms;v.t.value=f.texture,v.b.value=this.mips[p].texture,v.px.value.set(1/f.width,1/f.height),this.pass(this.mUp,this.ups[p]),f=this.ups[p]}let h=this.mGrade.uniforms;h.t.value=this.rt.texture,h.d.value=o,h.a.value=this.ao2.texture,h.b.value=f.texture,h.m1.value=this.mips[u].texture,h.m2.value=(this.mips[1]??this.mips[0]).texture,h.bloom.value=this.bloomOn?(.012+.03*n.night)*this.mips.length/(c-u):0,h.aoK.value=this.aoOn?1-.4*n.night:0,h.night.value=n.night,h.soft.value=Math.max(n.night,n.soft),h.dof.value=this.dof*this.dofMax,h.time.value=n.time,h.expo.value=n.expo,h.near.value=t.near,h.far.value=t.far,h.foc.value=n.dist,h.flash.value=n.flash;let d=this.gradeAtSceneSize&&this.compact&&s<this.w&&!this.edgeK;this.ldr.viewport.set(0,0,d?s:this.w,d?r:this.h);let m=this.mFinal.uniforms.windowUV.value;d?m.copy(this.crop):m.set(1,1,1,1),this.pass(this.mGrade,this.ldr);let g=this.ldr;if(this.edgeK>0&&this.edges)try{g=this.drawEdges(t,this.edges,n.time,n.dist)}catch(p){console.warn("edge stage off:",p),this.edges=null,this.edgeK=0,this.edgeFailed=!0}let A=this.mFinal.uniforms;A.t.value=g.texture,A.px.value.set(1/this.w,1/this.h),A.sharp.value=s<this.w?.75:this.sharp,this.pass(this.mFinal,null)}};var kl={default:{id:"default",edges:null,overlay:!1,mono:!1},wireframe:{id:"wireframe",edges:{line:[.2,1,.42],back:[0,.016,.006],keep:.22},overlay:!0,mono:!0}},Nh={in:.7,out:.45};var Oh=class extends Error{},Ql=class{constructor(e,t=!1,n=!1,s=!1){this.canvas=e;this.studio=s;this.city.optimized=n,this.r=new sl({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),this.r.autoClear=!1,this.r.outputColorSpace=as,this.r.toneMapping=Pn,this.r.info.autoReset=!1,this.r.sortObjects=!0;let r=this.r.getContext(),a=r.getExtension("WEBGL_debug_renderer_info");if(this.gpu=String(r.getParameter(a?a.UNMASKED_RENDERER_WEBGL:r.RENDERER)??""),Rh(this.gpu)==="software"&&!t)throw this.r.dispose(),new Oh(this.gpu);this.post=new zl(this.r),this.post.setStudio(s),n&&(this.city.onBootQueue=l=>{let c=this.city.mats,u=[];(l.has("m")||l.has("b"))&&u.push(c.bld,ha),l.has("g")&&u.push(c.base,c.overlay),l.has("f")&&u.push(c.far,c.farov),l.has("l")&&u.push(c.bldFar);let f=this.city.sea,h=[o.material,...this.post.bootMaterials()];f?.visible&&h.push(f.material);let d=new _i;d.add(new at(new Et,u),new at(o.geometry,h)),this.r.compile(d,this.rig.cam,this.scene),this.r.getContext().flush()});for(let l of[...Object.values(this.city.mats),ms,pl])s?l.defines.LC_STUDIO=1:delete l.defines.LC_STUDIO,l.needsUpdate=!0;J.uNoise.value=Jf(),this.rig=new Ll(e,(l,c)=>this.city.ground(l,c),(l,c)=>this.city.heightData?this.city.height(l,c):5),this.scene.add(this.city.group),this.scene.matrixAutoUpdate=!1;let o=new at(new Vn(2,2),new ft({uniforms:{...J,ip:{value:new qe}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; uniform mat4 ip; void main(){ vec4 a=ip*vec4(position.xy,1.,1.); vD=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:"precision highp float; varying vec3 vD; uniform vec3 uHorizon,uZenith,uFogCol,uSunDir,uSunCol,uMoonDir; uniform float uNight,uMoon,uCloud; float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);} void main(){ vec3 d=normalize(vD); vec3 c=mix(uFogCol,mix(uHorizon,uZenith,1.-exp(-max(d.y,0.)*4.)),smoothstep(-.02,.10,d.y)); float s=max(dot(d,uSunDir),0.); c+=uSunCol*(pow(s,1800.)*8.+pow(s,24.)*.12)*(1.-uCloud*.8); vec3 q=floor(d*420.); float st=step(.9975,h(q)); c+=st*uNight*(1.-uCloud)*.5*smoothstep(0.,.2,d.y); c+=vec3(.8,.85,1.)*smoothstep(.99985,.9999,dot(d,uMoonDir))*uNight*2.*uMoon; gl_FragColor=vec4(c,1.); }"}));o.frustumCulled=!1,o.renderOrder=n?99:-100,o.material.depthTest=n,o.onBeforeRender=(l,c,u)=>{o.material.uniforms.ip.value.multiplyMatrices(u.matrixWorld,u.projectionMatrixInverse)},this.scene.add(o),addEventListener("resize",()=>this.resize()),new ResizeObserver(()=>this.resize()).observe(e.parentElement)}canvas;studio;r;scene=new _i;city=new Pl;rig;post;motionBudget=!1;panorama=!1;orbitShadow=new Il;submit=new Nl;shadowAz=NaN;coarseShadow=!1;travelBudget=new Ol;shadowFrustum=new Dn;sCam=new Wi(-1,1,1,-1,1,2);sRT;sScene=new _i;onFrame=[];casters=[];fps=60;frameMs=16;night=0;soft=0;exposure=1;time=0;tier="high";gpu="";scale=1;auto=!0;slow=0;fast=0;ceiling=3;settle=0;rCam=new en;get quality(){return this.tier}flash=0;paused=!1;frustum=new Dn;mode="default";onMode=[];modeK=0;modeTick=this.onFrame.push(e=>this.fadeMode(e));setMode(e){try{let n=kl[e];if(!n)throw new Error("unknown mode "+e);n.edges&&(this.post.edges=n.edges,this.post.edgeFailed=!1),this.mode=e}catch(n){console.warn("display mode:",n),this.mode="default"}let t=kl[this.mode];for(let n of this.onMode)try{n(t)}catch{}return t}fadeMode(e){if(this.post.edgeFailed){this.post.edgeFailed=!1,this.modeK=0,this.mode!=="default"&&this.setMode("default");return}let t=kl[this.mode].edges?1:0;this.modeK!==t&&(this.modeK=t?Math.min(1,this.modeK+e/Nh.in):Math.max(0,this.modeK-e/Nh.out),this.post.edgeK=this.modeK,this.modeK===0&&this.post.dropEdges())}setShadow(e){this.sRT?.dispose(),this.sRT=new Jt(e,e,{depthBuffer:!0});let t=new Sn(e,e,pn);t.compareFunction=qr,t.minFilter=t.magFilter=wt,this.sRT.depthTexture=t,J.uShadowMap.value=t,J.uShadowTexel.value=1/e,this.r.setRenderTarget(this.sRT),this.r.clear(),this.r.setRenderTarget(null)}setQuality(e){this.auto=e==="auto";let t=e==="auto"?Rh(this.gpu):e;this.ceiling=3,this.apply(t==="software"?"mini":t)}apply(e){let t=lr[e];if(this.tier=e,this.city.optimized){let n=e==="mini",s=J.uNoise.value;this.post.compact=n;for(let h of[ms,pl]){let d=Number(this.studio&&n);h.defines.LC_MINI!==d&&(h.defines.LC_MINI=d,h.needsUpdate=!0)}let r=n?1:e==="low"?2:8;s.anisotropy!==r&&(s.anisotropy=r,s.needsUpdate=!0);let{base:a,overlay:o,bld:l,far:c,farov:u,bldFar:f}=this.city.mats;for(let h of[a,o,l,c,u,f]){let d={LC_MINI:Number(n),LC_EARLY:Number(!t.refl&&[a,o,l].includes(h))};(h.defines.LC_MINI!==d.LC_MINI||h.defines.LC_EARLY!==d.LC_EARLY)&&(Object.assign(h.defines,d),h.needsUpdate=!0)}}this.post.aoOn=t.ao,this.post.reflOn=t.refl,this.post.dofMax=t.dof,this.city.quality=t.city,this.city.budget=t.budget,ir.uA2C.value=t.samples?1:0,this.sRT?.width!==t.shadow&&this.setShadow(t.shadow),this.scale=1,this.slow=this.fast=0,this.settle=performance.now()+2500,this.sDirty=!0,this.resize()}pxBudget=null;resize(){this.travelBudget.reset(),this.lastDraw="";let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),s=lr[this.tier],r=Math.min(devicePixelRatio,s.dpr),a=Math.round(t*r),o=Math.round(n*r),l=Math.min(1,Math.sqrt((this.pxBudget??s.maxPx)/(a*o)))*this.scale,c=Math.max(2,Math.round(a*l)),u=Math.max(2,Math.round(o*l));this.post.samples=s.samples>2&&c*u>33e5?2:s.samples,this.r.setPixelRatio(r),this.r.setSize(t,n,!1),this.post.sharp=l<.99?.75:.4,this.post.size(c,u,a,o),this.rig.resize(t,n),J.uPx.value=2*Math.tan(this.rig.cam.fov*Math.PI/360)/u,J.uRes.value.set(c,u),J.uReflTex.value=this.post.refl.texture}diag(){return`${this.gpu.replace(/^ANGLE \((.*)\)$/,"$1").replace(/ \(0x[0-9A-Fa-f]+\)/g,"").replace(/Direct3D11 vs_\S+ ps_\S+,?\s*/,"D3D11 ").slice(0,90)} · ${this.tier}${this.auto?" (auto)":""} · ${this.post.w}×${this.post.h} → ${this.post.ow}×${this.post.oh} · ${Math.round(this.fps)} fps`}get mpp(){return this.rig.pose.dist*2*Math.tan(this.rig.cam.fov*Math.PI/360)/this.canvas.clientHeight}sDirty=!0;sKey="";sAge=0;rTick=0;shadow(){let e=(J.uSunCol.value.x+J.uSunCol.value.y)*.5>.06;if(J.uShadowOn.value=e?1:0,!e){this.sDirty=!1;return}let t=this.rig.pose,n=J.uSunDir.value,s=this.orbitShadow.update(this.panorama&&this.coarseShadow&&this.tier==="mini"&&this.city.fastView&&t.dist>1200,t.az,this.city.built,this.city.casters.length,this.sDirty),r=s?.az??(this.coarseShadow&&Math.abs(t.az-this.shadowAz)<6?this.shadowAz:t.az),a=`${Math.round(t.x/(t.dist*.02))},${Math.round(t.z/(t.dist*.02))},${Math.round(Math.log(t.dist)*30)},${this.coarseShadow?r:Math.round(t.az/3)},${Math.round(t.tilt/3)},${n.x.toFixed(3)},${n.y.toFixed(3)},${s?.count??this.city.casters.length},${s?.built??this.city.built}`+(this.studio?[n.z.toFixed(3),this.rig.focus.y.toFixed(1),this.rig.cam.aspect,this.rig.cam.fov].join("/"):"");if(a+this.coarseShadow===this.sKey&&!this.sDirty&&++this.sAge<24)return;this.sKey=a+this.coarseShadow,this.shadowAz=r,this.sDirty=!1,this.sAge=0;let{radius:o,shift:l}=oA(t.dist,t.tilt,this.rig.cam.fov,this.rig.cam.aspect,this.studio),c=this.sCam,u=this.rig.focus,f=this.studio?u.y:0;J.uShadowOffset.value=lA(o,this.sRT.width);let h=t.az*Math.PI/180,d=l,m=u.x+Math.sin(h)*d,g=u.z-Math.cos(h)*d;c.left=c.bottom=-o,c.right=c.top=o,c.near=10,c.far=o*6+4e3,c.position.set(m+n.x*(o*3+1e3),f+n.y*(o*3+1e3),g+n.z*(o*3+1e3)),c.up.set(0,1,0),c.lookAt(m,f,g),c.updateMatrixWorld(!0),c.updateProjectionMatrix();let A=2*o/this.sRT.width,p=new k(0,0,0).applyMatrix4(c.matrixWorldInverse),v=p.x-Math.round(p.x/A)*A,_=p.y-Math.round(p.y/A)*A,y=new k().setFromMatrixColumn(c.matrixWorld,0),E=new k().setFromMatrixColumn(c.matrixWorld,1);if(c.position.addScaledVector(y,v).addScaledVector(E,_),c.updateMatrixWorld(!0),J.uShadowMat.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),J.uShadowWorld.value=A,this.city.optimized){let b=this.shadowFrustum.setFromProjectionMatrix(J.uShadowMat.value);for(let V of this.city.casters)V.userData.clipShadow?.(b)}let M=[...this.city.casters,...this.casters.filter(b=>b.visible)];this.city.canopy?.shadows(this.shadowFrustum,M,this.coarseShadow);let x=[];if(this.city.fastView)for(let b of M){let V=b.geometry;V?.userData.fullCaster&&(x.push([V,V.drawRange.count]),V.setDrawRange(0,V.userData.fullCaster))}try{this.drawList(M,c,this.sRT,!0)}finally{for(let[b,V]of x)b.setDrawRange(0,V)}}drawList(e,t,n,s){let r=[];for(let a of e)r.push([a,a.material,a.visible]),s&&(a.material=a.userData.depth??ha),a.visible=!0;this.sScene.children=e,this.sScene.matrixWorldAutoUpdate=!1,this.r.setRenderTarget(n),this.r.clear(),this.r.render(this.sScene,t),this.sScene.children=[];for(let[a,o,l]of r)a.material=o,a.visible=l}reflect(){let e=this.post.reflOn&&this.rig.pose.dist<3e4&&this.city.waterInView;if(J.uReflOn.value=e?1:0,!e)return;let t=this.rig.cam,n=this.rCam,s=J.uTide.value;n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld.set(1,0,0,0,0,-1,0,2*s,0,0,1,0,0,0,0,1).multiply(t.matrixWorld),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.set(1,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,1).multiply(t.projectionMatrix),n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let r=new Set,a=[...this.city.casters,...this.city.lights,...this.casters.filter(c=>c.visible)].filter(c=>!c.userData.n&&!r.has(c)&&r.add(c)),o=this.r.getClearColor(new ze),l=this.r.getClearAlpha();this.r.setClearColor(0,0),J.uRefl.value=1,this.drawList(a,n,this.post.refl,!1),J.uRefl.value=0,this.r.setClearColor(o,l)}lightRevision=0;animateSky=!1;animateMotion=!1;skyFence=null;skyReady(){if(!this.skyFence)return!0;let e=this.r.getContext();return e.clientWaitSync(this.skyFence,0,0)===e.TIMEOUT_EXPIRED?!1:(e.deleteSync(this.skyFence),this.skyFence=null,!0)}windTick=-1;waitUntil=0;priorAz=NaN;sampleFilter=!0;lastDraw="";beforeCamera;frame(e,t){let n=performance.now();this.time+=e,J.uTime.value=this.time%3600,this.r.info.reset(),this.beforeCamera?.(e,t),this.rig.update(e);let s=this.rig.cam;this.frustum.setFromProjectionMatrix(new qe().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),J.uFocusDist.value=this.rig.pose.dist,this.city.update(s,this.frustum,this.rig.focus);for(let A of this.onFrame)A(e,t);if(this.city.fastView&&!this.manual&&!this.city.loadedOnce&&(this.waitUntil||(this.waitUntil=t+800),t<this.waitUntil))return;let r=this.rig.pose,a=this.post,o=this.motionBudget&&this.city.optimized&&!this.manual&&this.tier==="mini"&&!a.aoOn&&!a.reflOn&&!a.dofMax&&!a.edgeK&&!this.pxBudget&&Math.min(a.w,a.h)>=240,l=this.travelBudget.update(r,t,this.scale,o);this.coarseShadow=l<1;let c=this.submit.start(n),u=l+"|"+[r.x,r.z,r.dist,r.az,r.tilt,this.rig.focus.y].map(A=>A.toFixed(3)).join(",")+[this.lightRevision,this.city.built,this.city.pending,s.aspect,this.canvas.width,this.canvas.height,this.scale,this.tier].join("/"),f=this.city.breeze&&r.dist<420&&!this.manual&&this.city.canopy?.main.some(A=>A.level<2&&A.mesh.visible);if(this.lastDraw===u&&!this.sDirty&&!(f&&Math.floor(this.time*15)!==this.windTick&&this.skyReady()))return;this.windTick=Math.floor(this.time*15),this.lastDraw=u,this.shadow(),this.reflect();let h=Math.round(a.w*l),d=Math.round(a.h*l),m=Number.isFinite(this.priorAz)&&Math.abs(this.priorAz-r.az)>1e-5;this.priorAz=r.az,this.sampleFilter&&this.city.fastView&&this.tier==="mini"&&!a.samples&&!a.reflOn&&!this.manual&&r.dist>1200&&m&&(l<1||h*d<36e4||this.frameMs>45)&&this.city.filterSamples(s,h,d,c);let g=J.uPx.value;l<1&&(J.uPx.value=g*a.h/d,J.uRes.value.set(h,d));try{a.render(this.scene,s,{night:this.night,soft:this.soft,dist:this.rig.pose.dist,time:t/1e3,expo:this.exposure,flash:this.flash},h,d)}finally{l<1&&(J.uPx.value=g,J.uRes.value.set(a.w,a.h))}if(this.submit.finish(performance.now()-n),this.onPresented?.(),(f||this.animateSky||this.animateMotion)&&!this.skyFence){let A=this.r.getContext();this.skyFence=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0)}}onPresented;waitingForBootGPU=!1;manual=!1;start(){let e=performance.now(),t=0,n=0,s=()=>{if(requestAnimationFrame(s),document.hidden||this.manual||this.waitingForBootGPU){e=performance.now(),t=n=0;return}let r=performance.now(),a=r-e;e=r;let o=Math.min(.34,a/1e3);t+=a,n++,t>500&&(this.fps=n*1e3/t,this.frameMs=t/n,t=0,n=0,(this.rig.drift||this.rig.pose.dist!==this.rig.goal.dist)&&this.adapt(r)),this.frame(o,r)};s()}cap=1;capUntil=0;raisedAt=0;dire=0;adapt(e){if(!this.auto||e<this.settle||this.city.pending>6)return;let t=lr[this.tier],n=Ml.indexOf(this.tier);this.frameMs>20?(this.slow+=this.frameMs>45?2:1,this.fast=0):this.frameMs<17.6?(this.fast++,this.slow=Math.max(0,this.slow-1)):(this.slow=Math.max(0,this.slow-1),this.fast=0),e>this.capUntil&&(this.cap=1),this.slow>=5?(this.slow=0,e-this.raisedAt<9e3&&(this.cap=this.scale-.1,this.capUntil=e+18e4),this.scale>t.minScale+.01?(this.scale=Math.max(t.minScale,this.scale-.1),this.settle=e+1500,this.resize()):n>0&&this.frameMs>36&&++this.dire>=3&&(this.dire=0,this.ceiling=n-1,this.apply(Ml[n-1]))):this.fast>=24&&(this.fast=0,this.dire=0,this.scale<Math.min(1,this.cap)-.01?(this.scale=Math.min(1,this.scale+.1),this.raisedAt=e,this.settle=e+1500,this.resize()):this.scale>=.99&&n<this.ceiling&&this.apply(Ml[n+1]))}};var zh=[{id:"panorama",n:"Хадыженск",name:"Khadyzhensk",x:-435,z:320,dist:3470,az:146,tilt:46,icon:"city",alias:"khadyzhensk",t:"Проследи излучины Пшиша с юго-запада на север. Улицы Хадыженска занимают участки, где между склонами и рекой остаётся ровная земля.",en:"Trace the bends of the Pshish from southwest to north. The streets of Khadyzhensk occupy strips of level ground between river and slopes.",group:["Город","City"],anchor:null,phone:{x:-435,z:320,az:146,tilt:50,dist:5170}},{id:"hill",n:"Смотровая площадка",name:"Lookout",x:-3048,z:-1347,dist:1370,az:285,tilt:30,icon:"mountain",alias:"",t:"С западной стороны удобнее рассмотреть перепад высот. Поверни камеру к востоку и найди среди деревьев первые крыши Хадыженска.",en:"The change in elevation is easy to see from the west. Turn east and pick out the first roofs of Khadyzhensk among the trees.",group:["Ландшафт","Landscape"],anchor:[-3048,-1347],phone:{x:-3048,z:-1347,az:285,tilt:34,dist:2041}},{id:"park",n:"Первомайский парк",name:"Pervomaysky Park",x:-577,z:-721,dist:708,az:84,tilt:44,icon:"tree",alias:"",t:"У Первомайского парка заметна небольшая гладь воды. С высоты сравни форму пруда с петлями Пшиша к югу от него.",en:"Look for the small patch of water by Pervomaysky Park. From above compare the shape of the pond with the bends of the Pshish to the south.",group:["Ландшафт","Landscape"],anchor:[-577,-721],phone:{x:-577,z:-721,az:84,tilt:48,dist:1055}},{id:"bridge",n:"Мост через Пшиш",name:"Pshish bridge",x:-107,z:-257,dist:921,az:161,tilt:40,icon:"bridge",alias:"",t:"У моста Пшиш проходит близко к городскому центру. Взгляни на юго-восток, где за береговой линией стоит Дом культуры.",en:"At the bridge the Pshish runs close to the centre. Look southeast beyond the river bank for the House of Culture.",group:["Ландшафт","Landscape"],anchor:[-107,-257],phone:{x:-107,z:-257,az:161,tilt:44,dist:1372}},{id:"palace",n:"Дом культуры «Нефтяник»",name:"Neftyanik House of Culture",x:303,z:78,dist:250,az:347,tilt:36,icon:"museum",alias:"",t:"Название «Нефтяник» напоминает о нефтяной истории Хадыженска. Поверни камеру от входа к востоку, в сторону Хадажки.",en:"The name Neftyanik recalls the oil workers of Khadyzhensk. Turn east from the entrance towards the Khadazhka River.",group:["Ориентиры","Landmarks"],anchor:[303,78],phone:{x:303,z:78,az:347,tilt:40,dist:372}},{id:"hall",n:"Городская администрация",name:"Town administration",x:118,z:776,dist:250,az:60,tilt:36,icon:"museum",alias:"",t:"К югу от Дома культуры находится городская администрация. Отдали камеру, чтобы увидеть, как Пшиш и Хадажка огибают кварталы.",en:"The town offices lie south of the House of Culture. Pull back to see the Pshish and Khadazhka curving around the blocks.",group:["Ориентиры","Landmarks"],anchor:[118,776],phone:{x:118,z:776,az:60,tilt:40,dist:372}},{id:"church",n:"Православный храм",name:"Orthodox church",x:-275,z:1354,dist:250,az:133,tilt:36,icon:"church",alias:"церковь храм church",t:"Облети здание храма. Если посмотреть поверх крыш на запад, за ними видны холмы, отделяющие эту часть города от следующей излучины.",en:"Circle the church and look west across the roofs. The hills beyond separate this part of town from the next bend in the river.",group:["Ориентиры","Landmarks"],anchor:[-275,1354],phone:{x:-275,z:1354,az:133,tilt:40,dist:372}},{id:"river",n:"Излучина Пшиша",name:"Pshish bend",x:-2366,z:1614,dist:2030,az:245,tilt:48,icon:"river",alias:"",t:"Закончим над широкой петлёй Пшиша. Поверни камеру вдоль берега, чтобы разглядеть, как вода огибает выступ склона и уходит к городу.",en:"Finish above a sweeping bend of the Pshish. Turn along the bank to see how the river rounds the foot of the hill on its way towards town.",group:["Ландшафт","Landscape"],anchor:[-2366,1614],phone:{x:-2366,z:1614,az:245,tilt:52,dist:3025}}];var kh=Object.fromEntries(zh.map(i=>[i.n,i.name]));Object.assign(kh,{"Чёрное море":"Black Sea","Азовское море":"Sea of Azov",Курджипс:"Kurdzhips",Дооб:"Doob",Тешебс:"Teshebs",Вулан:"Vulan","Ахтанизовский лиман":"Akhtanizovsky Lagoon"});var xA=Object.fromEntries(zh.map(i=>[i.n,i.alias||""])),Bv=Object.fromEntries([..."абвгдеёжзийклмнопрстуфхцчшщъыьэюя"].map((i,e)=>[i,["a","b","v","g","d","e","yo","zh","z","i","y","k","l","m","n","o","p","r","s","t","u","f","kh","ts","ch","sh","shch","","y","","e","yu","ya"][e]]));function Hl(i){return i.replace(/[а-яёë]+/gi,e=>{let t=[...e.toLowerCase().replaceAll("ë","ё")],n=e.length>1&&e.toUpperCase()===e;return t.map((s,r)=>{let a=s==="е"&&(!r||"аеёиоуыэюяьъ".includes(t[r-1]))?"ye":Bv[s];return n?a.toUpperCase():e[r]!==e[r].toLowerCase()?a.charAt(0).toUpperCase()+a.slice(1):a}).join("")})}var yA={__proto__:null,улица:"Street",переулок:"Lane",шоссе:"Highway",бульвар:"Boulevard",площадь:"Square",проспект:"Avenue",проезд:"Drive",набережная:"Embankment",тупик:"Cul-de-sac",микрорайон:"District",остров:"Island",парк:"Park",сквер:"Park",район:"District",мост:"Bridge",озеро:"Lake",лиман:"Liman",протока:"Channel",бухта:"Bay",мыс:"Cape",залив:"Bay"};function Fv(i){if(Object.hasOwn(kh,i))return kh[i];let e=i.trim().split(/\s+/);if(e.length>1){let t=yA[e[0].toLowerCase()],n=yA[e.at(-1).toLowerCase()];if(t||n)return Hl((t?e.slice(1):e.slice(0,-1)).join(" "))+" "+(t||n)}return Hl(i)}var Gl=i=>i.toLowerCase().replace(/[ёë]/g,"е").replace(/['’ʼъь]/g,"").replace(/[^a-zа-я0-9]+/g," ").trim();function Qh(i){let e=Fv(i.n),t=[i.n,e,Hl(i.n),Hl(Gl(i.n)),Object.hasOwn(xA,i.n)?xA[i.n]:""].map(Gl);return{...i,en:e,key:t[0],search:t.join(" ")}}function _A(i,e,t=10){let n=Gl(e),s=n.split(" "),r=new Set,a=[];for(let o of i){if(r.has(o.key)||!s.every(f=>o.search.includes(f)))continue;let l=new Set(o.search.split(" ")),c=o.key===n||Gl(o.en)===n?0:s.every(f=>l.has(f))?1:s.every(f=>[...l].some(h=>h.startsWith(f)))?2:3;o.id&&(c-=5),{panorama:["хадыженск","khadyzhensk"],hill:["смотровая площадка","lookout"],park:["первомайский парк","pervomaysky park"],bridge:["мост через пшиш","pshish bridge"],palace:["дом культуры «нефтяник»","neftyanik house of culture"],hall:["городская администрация","town administration"],church:["православный храм","orthodox church"],river:["излучина пшиша","pshish bend"]}[o.id]?.includes(n)&&(c=-12),r.add(o.key),a.push({item:o,rank:c})}return a.sort((o,l)=>o.rank-l.rank).slice(0,t).map(o=>o.item)}var EA="living-city.khadyzhensk.language";var un=[{id:"panorama",n:"Хадыженск",name:"Khadyzhensk",x:-435,z:320,dist:3470,az:146,tilt:46,icon:"city",alias:"khadyzhensk",t:"Проследи излучины Пшиша с юго-запада на север. Улицы Хадыженска занимают участки, где между склонами и рекой остаётся ровная земля.",en:"Trace the bends of the Pshish from southwest to north. The streets of Khadyzhensk occupy strips of level ground between river and slopes.",group:["Город","City"],anchor:null,phone:{x:-435,z:320,az:146,tilt:50,dist:5170}},{id:"hill",n:"Смотровая площадка",name:"Lookout",x:-3048,z:-1347,dist:1370,az:285,tilt:30,icon:"mountain",alias:"",t:"С западной стороны удобнее рассмотреть перепад высот. Поверни камеру к востоку и найди среди деревьев первые крыши Хадыженска.",en:"The change in elevation is easy to see from the west. Turn east and pick out the first roofs of Khadyzhensk among the trees.",group:["Ландшафт","Landscape"],anchor:[-3048,-1347],phone:{x:-3048,z:-1347,az:285,tilt:34,dist:2041}},{id:"park",n:"Первомайский парк",name:"Pervomaysky Park",x:-577,z:-721,dist:708,az:84,tilt:44,icon:"tree",alias:"",t:"У Первомайского парка заметна небольшая гладь воды. С высоты сравни форму пруда с петлями Пшиша к югу от него.",en:"Look for the small patch of water by Pervomaysky Park. From above compare the shape of the pond with the bends of the Pshish to the south.",group:["Ландшафт","Landscape"],anchor:[-577,-721],phone:{x:-577,z:-721,az:84,tilt:48,dist:1055}},{id:"bridge",n:"Мост через Пшиш",name:"Pshish bridge",x:-107,z:-257,dist:921,az:161,tilt:40,icon:"bridge",alias:"",t:"У моста Пшиш проходит близко к городскому центру. Взгляни на юго-восток, где за береговой линией стоит Дом культуры.",en:"At the bridge the Pshish runs close to the centre. Look southeast beyond the river bank for the House of Culture.",group:["Ландшафт","Landscape"],anchor:[-107,-257],phone:{x:-107,z:-257,az:161,tilt:44,dist:1372}},{id:"palace",n:"Дом культуры «Нефтяник»",name:"Neftyanik House of Culture",x:303,z:78,dist:250,az:347,tilt:36,icon:"museum",alias:"",t:"Название «Нефтяник» напоминает о нефтяной истории Хадыженска. Поверни камеру от входа к востоку, в сторону Хадажки.",en:"The name Neftyanik recalls the oil workers of Khadyzhensk. Turn east from the entrance towards the Khadazhka River.",group:["Ориентиры","Landmarks"],anchor:[303,78],phone:{x:303,z:78,az:347,tilt:40,dist:372}},{id:"hall",n:"Городская администрация",name:"Town administration",x:118,z:776,dist:250,az:60,tilt:36,icon:"museum",alias:"",t:"К югу от Дома культуры находится городская администрация. Отдали камеру, чтобы увидеть, как Пшиш и Хадажка огибают кварталы.",en:"The town offices lie south of the House of Culture. Pull back to see the Pshish and Khadazhka curving around the blocks.",group:["Ориентиры","Landmarks"],anchor:[118,776],phone:{x:118,z:776,az:60,tilt:40,dist:372}},{id:"church",n:"Православный храм",name:"Orthodox church",x:-275,z:1354,dist:250,az:133,tilt:36,icon:"church",alias:"церковь храм church",t:"Облети здание храма. Если посмотреть поверх крыш на запад, за ними видны холмы, отделяющие эту часть города от следующей излучины.",en:"Circle the church and look west across the roofs. The hills beyond separate this part of town from the next bend in the river.",group:["Ориентиры","Landmarks"],anchor:[-275,1354],phone:{x:-275,z:1354,az:133,tilt:40,dist:372}},{id:"river",n:"Излучина Пшиша",name:"Pshish bend",x:-2366,z:1614,dist:2030,az:245,tilt:48,icon:"river",alias:"",t:"Закончим над широкой петлёй Пшиша. Поверни камеру вдоль берега, чтобы разглядеть, как вода огибает выступ склона и уходит к городу.",en:"Finish above a sweeping bend of the Pshish. Turn along the bank to see how the river rounds the foot of the hill on its way towards town.",group:["Ландшафт","Landscape"],anchor:[-2366,1614],phone:{x:-2366,z:1614,az:245,tilt:52,dist:3025}}];var Wl=Be;sr[Tn.id]=Wl.climate;document.body.dataset.engine="4.10";document.body.dataset.region=Wl.zone;var Oe=i=>document.querySelector(i),da=document.documentElement,bA=Oe("#map"),Dv=Oe("#boot"),Qn=Oe("#drawer"),ui=Oe("#query"),Ti=5;document.body.dataset.stage=Ti;var ua=new URL(location.href),Dt=ua.searchParams,ji=matchMedia("(prefers-reduced-motion: reduce)"),Pv=()=>da.lang==="ru",Ke=(i,e)=>Pv()?i:e,MA={dome:"M2 19h20M3 16a9 9 0 0 1 18 0ZM6 16v3m12-3v3",stadium:"M2 8q10-8 20 0v9q-10 7-20 0zM2 8q10 8 20 0M5 10v8m14-8v8M9 12v8m6-8v8",wheel:"M6 22l6-12 6 12M12 2a8 8 0 1 1-0.01 0M12 2v8m-8 0h16",torch:"M11 22 8 11h8l-3 11zM8 9Q5 6 11 2q-1 5 5 3l-1 4Z",house:"M3 11 12 3 21 11M5 10v11h14V10M10 21v-7h4v7",tour:"M5 5a2 2 0 1 1 4 0 2 2 0 1 1-4 0M9 5h6a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h10m-3-3 3 3-3 3",focus:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0",church:"M12 2v5M10 4h4M7 12l5-5 5 5v9H7zM10 21v-5h4v5M7 13l-4 3v5h18v-5l-4-3",dunes:"M2 17c6-1 7-10 12-10 3 0 5 5 8 6M2 20h20M12 12c3 0 4 3 9 4",sun:"M6 13a6 6 0 0 1 12 0M12 2v2M4 5l2 2M20 5l-2 2M2 16q3-2 6 0t6 0 7 0M4 20h16",promenade:"M4 21V10a8 8 0 1 1 16 0v11M8 21V10a4 4 0 1 1 8 0v11M2 21h7M15 21h7",anchor:"M12 9v12M8 11h8M3 15c2 8 16 8 18 0M3 15l4 2m14-2-4 2M15 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0",museum:"M2 9h20L12 3 2 9M4 20h16M6 11v7m6-7v7m6-7v7",compass:'<path d="M12 2 17 20 12 16 7 20Z" fill="#db7245" stroke="none"/><path d="M12 3 12 16 7 20Z" fill="#143630" stroke="none"/>',plus:"M5 12h14M12 5v14",minus:"M5 12h14",up:"M5 15l7-7 7 7",down:"M5 9l7 7 7-7",right:"M9 5l7 7-7 7",x:"M6 6l12 12M18 6 6 18",info:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6m0-10v.6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",list:"M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1",link:"M10 14l4-4M7 12l-2 2a4 4 0 0 0 6 6l2-2m4-6 2-2a4 4 0 0 0-6-6l-2 2",label:"M3 4h9l9 9-8 8-10-10ZM7 8h.1",mountain:"M2 19 10 5 18 19ZM13 10l3-3 6 12h-4M7 11l3 2 2-3",river:"M2 7q3-3 6 0t6 0 7 0M2 12q3-3 6 0t6 0 7 0M2 17q3-3 6 0t6 0 7 0",tree:"M12 2 5 12h3l-5 6h18l-5-6h3ZM12 18v4",gorge:"M2 3h6l2 6-4 5 2 7H2m20-18h-6l-2 8 4 4-2 6h6",bridge:"M2 15h20M6 19V5m12 14V5M2 12l4-5q6 9 12 0l4 5M10 12v3m4-3v3",city:"M2 20h20M4 20V9h6V4h10v16M7 13h.1M7 16h.1M13 8h.1M17 8h.1M13 12h.1M17 12h.1M13 16h.1M17 16h.1",train:"M6 21l3-4m9 4-3-4M5 6q0-3 3-3h8q3 0 3 3v9q0 2-2 2H7q-2 0-2-2ZM5 11h14M12 3v8M9 14h.1M15 14h.1",pin:"M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0"};function fa(i="pin"){return'<svg class="line" aria-hidden="true" viewBox="0 0 24 24">'+(i==="compass"?MA.compass:'<path d="'+MA[i]+'"/>')+"</svg>"}for(let i of document.querySelectorAll("[data-icon]"))i.insertAdjacentHTML("afterbegin",fa(i.dataset.icon));var wA={prev:["Предыдущий вид","Previous view"],next:["Следующий вид","Next view"],home:["К первому виду","Return to first view"],lang:["Переключить на английский","Switch to Russian"],places:["Поиск места","Search places"],info:["О карте","About the map"],close:["Закрыть","Close"],north:["Повернуть на север","Face north"],in:["Приблизить","Zoom in"],out:["Отдалить","Zoom out"],tiltUp:["Посмотреть сверху","Look down"],tiltDown:["Опустить камеру","Lower camera"],link:["Скопировать ссылку на вид","Copy view link"],labels:["Подписи на карте","Map labels"],map:["Трёхмерная карта. Стрелки для перемещения, Q и E для поворота, R и F для наклона.","3D map. Arrow keys to pan, Q and E to rotate, R and F to tilt."]},hi=(i,e)=>'<a target="_blank" rel="noopener noreferrer" href="'+i+'">'+e+"</a>";function SA(){for(let i of document.querySelectorAll("[data-ru]"))i.textContent=i.dataset[da.lang];for(let[i,e]of Object.entries(wA)){let t=Oe("#"+i);t.title=Ke(...e),t.setAttribute("aria-label",t.title)}ui.placeholder=Ke("Место или улица","Place or street"),ui.setAttribute("aria-label",ui.placeholder),Oe("#lang").textContent=Ke("EN","RU"),Oe("#osm").textContent=Ke("© Участники OpenStreetMap","© OpenStreetMap contributors"),Oe("#explain").innerHTML=[Ke("Карта Хадыженска. Автор — ","A map of Khadyzhensk by ")+hi(Tn.by.url,Ke("Алан Кодзаев","Alan Kodzaev"))+". "+Ke("Создана на основе ","Based on ")+hi("https://github.com/RealMithrandir/living-boston","Living Boston")+" · "+hi("https://world.pja.fyi/","Living World"),Ke("Перетаскивай карту мышью или пальцем. Колесо и щипок меняют масштаб. Правой кнопкой или двумя пальцами можно повернуть и наклонить вид. Компас возвращает север вверх.","Drag with the mouse or one finger to pan. Scroll or pinch to zoom. Right-drag or use two fingers to rotate and tilt. Tap the compass to face north."),Ke("Клавиши со стрелками перемещают карту. Q и E поворачивают камеру, R и F меняют наклон. Для поиска нажми /, для возврата к обзору — Home.","Pan with arrow keys. Use Q and E to turn, R and F to tilt, / to search and Home for the opening view."),Ke("Карта охватывает 8 × 8 км. Берега, дороги и застройка следуют карте OpenStreetMap.","The map covers 8 × 8 km. Banks, roads and buildings follow OpenStreetMap."),Ke("Шаг модели поверхности около 30 м. Крыши и кроны могут влиять на рельеф. Границы и глубина водоёмов условны.","Surface samples are about 30 m apart. Roofs and tree cover can affect the terrain. Water margins and levels are approximate."),Ke("Это художественная карта. Она не предназначена для навигации.","This illustrated map is for exploration only. Do not use it for navigation."),Ke("Вид «Ближе» показывает детали. Облик зданий, рисунок фасадов и световые эффекты стилизованы.","Closer reveals architectural details. Building shapes, façade patterns and lighting are stylised."),Ke("В экскурсии нажми на номер, чтобы открыть список остановок. Листай карточку влево и вправо или пользуйся стрелками. Нажатие на паузу останавливает перелёт. Перетаскивание карты даёт осмотреться.","In the tour, tap the stop number to open the list. Swipe the card or use the arrow keys. Pause holds the flight. Drag the map to look around."),Ke("Переключай 8 видов стрелками над заголовком или открой список «Все места».","Use the arrows above the title to switch between 8 views, or open All places."),Ke("Берега, улицы и здания","Shorelines, streets and buildings")+" · "+hi("https://www.openstreetmap.org/copyright",Ke("© Участники OpenStreetMap","© OpenStreetMap contributors"))+" · "+hi("https://opendatacommons.org/licenses/odbl/1-0/","ODbL 1.0")+" · "+hi("https://download.geofabrik.de/russia/south-fed-district.html","Geofabrik")+" · 29.12.2026.",Ke("Рельеф","Terrain")+" · "+hi("https://registry.opendata.aws/copernicus-dem/","Copernicus DEM GLO-30")+" · 30.12.2026. Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.",Ke("Часы показывают время Хадыженска (МСК). Восход и заход рассчитаны для открытого горизонта. Ночная подсветка улиц, мостов и зданий условная.","The clock uses Khadyzhensk time (MSK). Sunrise and sunset assume a clear horizon. Street, building and bridge lights are illustrative."),Ke("В режиме «Сейчас» можно подключить погоду для центра Хадыженска. Модель обновляется по запросу карты каждые 10 минут. Через 45 минут данные устаревают. Без связи сохраняется местное время, погода условная.","In Now mode you can enable modelled weather for Khadyzhensk. The map checks every 10 minutes and discards data after 45 minutes. Offline, the local clock continues with simulated weather."),hi("https://open-meteo.com/",Ke("Погода от Open-Meteo","Weather by Open-Meteo"))+" · "+hi("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")+" · "+Ke("Эффекты осадков и ветра смоделированы.","Wind and precipitation effects are simulated."),Ke("Движение смоделировано. Люди, поезд и машины следуют линиям OpenStreetMap.","Movement is simulated. People, the train and cars follow OpenStreetMap paths and roads."),hi("https://www.openstreetmap.org/#map=15/44.4231032/39.5369484",Ke("Место на OpenStreetMap","View on OpenStreetMap"))].filter((i,e)=>!(Ti<5&&e===7||Ti<4&&e===6||Ti<3&&e===14)).map(i=>"<p>"+i+"</p>").join("")}SA();async function Lv(){let i=new Ql(bA,!0,!0,!0),{city:e,rig:t}=i;i.setQuality(["mini","low","medium","high"].includes(Dt.get("quality"))?Dt.get("quality"):"auto"),i.panorama=new URLSearchParams(location.search).get("panorama")!=="0",e.detailRange=6550,e.onTilePlan=kn.plan,t.minDist=142,e.reflectInland=!0;let[,n]=await Promise.all([rd(i,ji,kn,{...Wl,ground:Te,habitats:Ie}),kn("/city/places.json").then(B=>B.json())]),s,r=Ti<5?-1:ld(Dt),a=Dt.get("auto")!=="0",o=aA(i,ji,ua,()=>Qn.close()),l=pd(i,o),c=[...n.poi,...n.places,...n.streets.map(([B,H,te])=>({n:B,x:H,y:te}))].filter(B=>Math.abs(B.x)<3610&&Math.abs(B.y)<3610),u=un.map(Qh).concat(c.map(B=>Qh({...B,z:-B.y}))),f=B=>un.find(H=>H.id===B),h=f(Dt.get("view"))||un[0],d=!1,m=!0,g=h.id==="panorama"&&Dt.get("facing")==="west",A=!1,p=B=>A&&Math.hypot(B.x-h.x,B.z-h.z)<500?ys[h.id][6]:0;t.focusHeight=B=>e.height(B.x,B.z)+p(B);let v=B=>{if(A&&B.id===h.id){let ye=md(B.id);if(s?.active&&innerWidth>=innerHeight){let[je,Qe]=ys[B.id],Le=innerHeight<=510?1.31:innerWidth/innerHeight<1.45?1.33:1.16;return{...ye,x:je,z:Qe,dist:ye.dist*Le}}return ye}if(g&&B.id==="panorama")return innerWidth<innerHeight?{...B.phone,az:270}:{...Tn.view.open,az:270};let{x:H,z:te,az:Z=340,tilt:le=41,dist:Ge=890}=B;return innerWidth<innerHeight&&B.phone?{...innerHeight<=690&&B.compact?B.compact:B.phone}:innerHeight<=510&&B.landscape?{...B.landscape}:{x:H,z:te,dist:Ge,az:Z,tilt:le}},_=B=>Ke(B.n,B.name||B.en);function y(){s?.write(),Dt.has("ride")&&A&&(A=!1,I()),A?Dt.set("detail","1"):Dt.delete("detail"),h.id?Dt.set("view",h.id):Dt.delete("view"),Dt.set("lang",da.lang),g?Dt.set("facing","west"):Dt.delete("facing");try{history.replaceState(null,"",ua.href)}catch{}}function E(B,H=!1){H||ji.matches?(t.snap(B),t.focusY=e.height(t.pose.x,t.pose.z)+p(B),t.update(0)):t.flyTo(B,s?.active?Math.min(3.9,1.65+Math.abs(Math.log(B.dist/t.pose.dist))*.36+Math.hypot(B.x-t.pose.x,B.z-t.pose.z)/2100):1.05)}let M=Nd(i,o,ji,Dt,(B,H)=>{s?.dismiss(),y(),d=!0,document.body.classList.add("free-explore"),E(B,H),(H||ji.matches)&&(t.focusY=x.aim.y,t.update(0))},()=>{d=!0,I()},()=>{d&&(Oe("#overview").hidden=!1),y()}),{sim:x}=M;function b(B,H=!1,te=!1,Z=!1,le=!1){le||s?.dismiss(),M.hide(),x.stop(),document.body.classList.remove("free-explore"),t.minDist=142,A=Ti>=4&&Z&&Object.hasOwn(ys,B.id),t.minDist=A?22:142,g=te&&B.id==="panorama",o.hide(),Qn.open&&Qn.close(),d=!1,h=B,y(),I(),E(v(B),H)}function V(){Oe("#tourentry").hidden=Ti<5||!!ui.value.trim();let B=Oe("#results");B.replaceChildren(),Qn.scrollTop=0;let H=ui.value.trim()?_A(u,ui.value,40):un;for(let te of H){let Z=document.createElement("button");Z.type="button",te.id&&(Z.dataset.view=te.id),Z.innerHTML=fa(te.icon),Z.append(_(te)),Z.insertAdjacentHTML("beforeend",fa("right")),te.id===h.id&&te.id&&(Z.className="selected"),Z.onclick=()=>b(f(te.id)||te),B.append(Z)}if(!H.length){let te=document.createElement("p");te.textContent=Ke("Место не найдено","No results"),B.append(te)}}function R(B){s?.pause(),M.hide(),o.hide();let H=B!=="about";Oe("#heading").textContent=H?Ke("Места","Places"):Ke(...wA.info),Oe("#menu").hidden=!H,Oe("#about").hidden=H,ui.value="",V(),Qn.showModal(),(B==="search"?ui:Oe("#close")).focus({preventScroll:!0}),Qn.scrollTop=0}function I(){Oe("#tourstart").hidden=Ti<5||h.id!=="panorama"||g;let B=un.indexOf(h);Oe("#steps").hidden=B<0,Oe("#position").textContent=String(B+1).padStart(2,"0")+" / "+un.length,document.title=h.id==="panorama"?Ke("Живой Хадыженск","Living Khadyzhensk"):_(h)+" · "+Ke(Tn.name,Tn.nameEn),Oe("#where").textContent=g?Ke("Вид на запад","Looking west"):_(h),Oe("#category").textContent=h.group?Ke(...h.group):"OpenStreetMap",Oe("#description").textContent=h.t?Ke(h.t,h.en):(e.meta.lat0-h.z/e.meta.mLat).toFixed(5)+"° "+Ke("с. ш.","N")+"   ·   "+(e.meta.lon0+h.x/e.meta.mLon).toFixed(5)+"° "+Ke("в. д.","E"),Oe("#overview").hidden=h.id==="panorama"&&!d&&!g,Oe("#link").hidden=!h.id,g&&(Oe("#description").textContent=Ke(h.t,h.en));let H=Oe("#detail");H.hidden=Ti<4||!Object.hasOwn(ys,h.id),document.body.classList.toggle("has-detail",!H.hidden),H.textContent=A?Ke("Дальше","Wider"):Ke("Ближе","Closer"),H.setAttribute("aria-pressed",String(A)),A&&(Oe("#category").textContent=Ke("Условная модель","Illustrative model"),Oe("#description").textContent=Ke(...ys[h.id].slice(7))),j(),G()}for(let[B,H]of[["prev",-1],["next",1]])Oe("#"+B).onclick=()=>b(un[(un.indexOf(h)+H+un.length)%un.length]);Oe("#detail").onclick=()=>b(h,!1,!1,!A),Oe("#close").onclick=()=>Qn.close(),Qn.onclick=B=>{let H=Qn.getBoundingClientRect();B.target===Qn&&(B.clientX<H.left||B.clientX>H.right||B.clientY<H.top||B.clientY>H.bottom)&&Qn.close()},ui.oninput=V,ui.onkeydown=B=>{B.key==="Enter"&&(B.preventDefault(),Oe("#results button")?.click())},Oe("#places").onclick=()=>R("search"),Oe("#all").onclick=()=>R("list"),Oe("#info").onclick=()=>R("about"),Oe("#lang").onclick=()=>{da.lang=Ke("en","ru");try{localStorage.setItem(EA,da.lang)}catch{}SA(),o.refresh(),M.paint(),y(),I(),s.paint()};let U=()=>b(un[0]);Oe("#overview").onclick=U,Oe("#home").onclick=U;let Q;Oe("#link").onclick=async()=>{let B=!1;try{await navigator.clipboard.writeText(ua.href),B=!0}catch{}let H=Oe("#toast");H.hidden=!1,H.textContent=B?Ke("Ссылка на вид скопирована","View link copied"):ua.href,clearTimeout(Q),Q=setTimeout(()=>H.hidden=!0,3200)},Oe("#labels").onclick=()=>{Oe("#labels").setAttribute("aria-pressed",String(m=!m)),G()};let T=()=>{s?.manual(),d=!0,Oe("#overview").hidden=!1};t.onUser=()=>{x.manual(),x.waiting&&!t.fly&&x.stop(),T()};let z=B=>{x.manual(),T(),x.active?Object.assign(t.goal,B):E({...t.goal,...B})};Oe("#north").onclick=()=>z({az:0}),Oe("#in").onclick=()=>z({dist:Math.max(t.minDist,t.goal.dist*.72)}),Oe("#out").onclick=()=>z({dist:Math.min(6400,t.goal.dist/.72)}),Oe("#tiltUp").onclick=()=>z({tilt:Math.min(89,t.goal.tilt+12)}),Oe("#tiltDown").onclick=()=>z({tilt:Math.max(14,t.goal.tilt-12)}),addEventListener("keydown",B=>{Qn.open||B.target.matches("input")||(B.key==="/"&&(B.preventDefault(),R("search")),B.key==="Home"&&U())}),addEventListener("resize",()=>{x.active?E(x.framing(),!0):d||E(v(h),!0),j(),G()});let O=un.filter(B=>B.anchor).map(B=>{let H=document.createElement("button");return H.className="pin",H.dataset.pin=B.id,H.onclick=()=>b(B),Oe("#pins").append(H),{v:B,el:H}}),P=new k;function j(){for(let B of O){let H=B.el;H.innerHTML=fa(B.v.icon),H.append(_(B.v)),H.hidden=!1,H.classList.toggle("active",B.v.id===h.id||h.id==="panorama"&&B.v.id==="waterfront"),B.w=H.offsetWidth,B.h=H.offsetHeight}}function G(){if(s?.active||A||!m||x.active){for(let le of O)le.el.hidden||(le.el.hidden=!0);return}let B=innerWidth,H=innerHeight,te=Oe("#tools").getBoundingClientRect(),Z=["#moveopen","#home","nav","#tools","#caption","footer","#atmos"].map(le=>Oe(le).getBoundingClientRect()).filter(le=>le.width);for(let le of[...O].sort((Ge,ye)=>+(ye.v.id===h.id)-+(Ge.v.id===h.id))){let{el:Ge,v:ye}=le,[je,Qe]=ye.anchor;P.set(je,e.height(je,Qe)+1,Qe).project(t.cam);let Le=B*(P.x+1)/2,$e=H*(1-P.y)/2,yt=h.id==="panorama"&&!d,Pt=t.pose.dist<1030&&h.id&&h.id!==ye.id&&!d,mt=te&&$e+4>=te.top-9&&$e-le.h-23<=te.bottom+9?te.left-12:B-10,Rt=Le-le.w/2,dt=Math.min(le.w/2-9,Math.max(-le.w/2+9,Rt-Math.max(10,Math.min(Rt,mt-le.w))));Ge.style.setProperty("--pin",Math.round(le.w/2+dt)+"px");let ae=Math.round(Le-le.w/2-dt),he=Math.round($e-le.h-23),Ae=ae+le.w,F=he+le.h+26;Ge.hidden=A||h.id===ye.id||Pt||!m||yt&&!un.slice(1).map(ke=>ke.id).includes(ye.id)||Math.abs(P.z)>1||ae<8||Ae>B-8||he<8||F>H-9||Z.some(ke=>ae<ke.right+9&&Ae>ke.left-9&&he<ke.bottom+9&&F>ke.top-9),Ge.hidden||(Ge.style.transform="translate("+ae+"px,"+he+"px)",Z.push({left:ae,top:he,right:Ae,bottom:F}))}}Oe("#west").onclick=()=>b(un[0],!1,!0),s=cd({engine:i,reduced:ji,q:Dt,visit:(B,H)=>b(f(B.id),H,B.shot==="west",B.shot==="close",!0),sync:y,share:Oe("#link").onclick,tr:Ke,svg:fa,warm:kn.warm}),Oe("#tourstart").onclick=Oe("#tourentry").onclick=()=>{s.go(0,!ji.matches),Oe("#tourplay").focus({preventScroll:!0})};let K=Dt.get("ride");r>=0&&!Object.hasOwn(jn,K)?(Dt.delete("ride"),s.go(r,a&&!ji.matches,!0)):b(h,!0,g,!K&&Dt.get("detail")==="1"),Object.hasOwn(jn,K)?M.start(K,!0):K&&(Dt.delete("ride"),y()),document.fonts.ready.then(()=>{j(),G()}),bA.addEventListener("webglcontextlost",()=>window.bootFailure(!0));let ee=new qe,de=performance.now();do{if(t.update(.1),i.frustum.setFromProjectionMatrix(ee.multiplyMatrices(t.cam.projectionMatrix,t.cam.matrixWorldInverse)),e.update(t.cam,i.frustum,t.focus,8),e.loadedOnce&&e.pending===0&&e.inflight===0&&e.queue.length===0)break;await e.waitForBatch()}while(performance.now()-de<3200);Dt.has("inspect")&&(window.__locality={tour:s,buildings:l,engine:i,sim:x,travel:M,air:o,U:J,city:e,rig:t,select:b,views:un,index:u,pose:v,get current(){return h}});let Se=Oe("#scale"),L="";i.onFrame.push(()=>{let B=t.pose.dist,H=[t.pose.x,t.pose.z,t.pose.az,t.pose.tilt,t.pose.dist,t.focus.y,innerWidth,innerHeight,document.body.className,d].join("/");L!==H&&(L=H,Oe("#north svg").style.transform="rotate("+-t.pose.az+"deg)",G());let te=[1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].filter(le=>le/i.mpp<115).at(-1)||1,Z=te>=1e3?te/1e3+Ke(" км"," km"):te+Ke(" м"," m");Se.textContent!==Z&&(Se.innerHTML="<span>"+Z+"</span>"),Se.style.width=te/i.mpp+"px"}),await new Promise(B=>requestAnimationFrame(B)),new URLSearchParams(location.search).has("inspect")&&(window.__locality={...window.__locality||{},engine:i,rig:t,city:e,U:J,profile:Wl}),ad(i,Dv,()=>document.body.dataset.ready!=="lost"),i.start(),setTimeout(()=>{document.body.dataset.ready||window.bootFailure()},45e3)}Lv().catch(i=>{console.error(i),window.bootFailure()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
