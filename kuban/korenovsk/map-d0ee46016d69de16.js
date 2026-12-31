const MAP_FILES={"packs":["data/ad9ef293893d90d0.bin","data/71d745603a9524d8.bin","data/591907a4eb13c1a4.bin","data/31275b264055bec7.bin","../../korenovsk/data/97371a912e9559d9.bin","../../korenovsk/data/a5f54c3e5d16b05f.bin","../../korenovsk/data/9ec928e5ce05a9cd.bin","../../korenovsk/data/2578f6745d628136.bin","../../korenovsk/data/137e4cec8189eaed.bin","../../korenovsk/data/736f0e79df05aa9a.bin","../../korenovsk/data/526d88db7eb8ee57.bin","../../korenovsk/data/d572ae6a413cd988.bin","../../korenovsk/data/67d2ca3dbcb39020.bin"],"index":{"meta.json":[0,0,673],"height.bin":[0,673,145231],"shore.bin":[0,145904,2530],"places.json":[0,148434,6642],"f/-1_-1.bin":[1,0,61541],"f/-1_0.bin":[1,61541,95603],"f/0_-1.bin":[1,157144,76197],"m/-1_-1.bin":[1,233341,23725],"m/-1_0.bin":[1,257066,24827],"m/-1_1.bin":[1,281893,16765],"m/-2_0.bin":[1,298658,21555],"m/0_-1.bin":[1,320213,23192],"m/0_0.bin":[1,343405,13586],"m/0_1.bin":[1,356991,25506],"m/1_0.bin":[1,382497,12233],"m/1_1.bin":[1,394730,10474],"t/-1_-1.bin":[1,405204,9992],"t/-1_0.bin":[1,415196,11970],"t/-1_1.bin":[1,427166,16480],"t/-2_0.bin":[1,443646,13390],"t/0_-1.bin":[1,457036,13207],"t/0_0.bin":[1,470243,10010],"t/0_1.bin":[1,480253,16439],"t/1_0.bin":[1,496692,8206],"t/1_1.bin":[1,504898,7159],"f/0_0.bin":[2,0,75205],"m/-1_-2.bin":[2,75205,8116],"m/-2_-1.bin":[2,83321,15465],"t/-1_-2.bin":[2,98786,2071],"t/-2_-1.bin":[2,100857,8239],"g/-1_0.bin":[3,0,74731],"g/-1_1.bin":[3,74731,66107],"g/0_-1.bin":[3,140838,56091],"g/0_0.bin":[3,196929,62499],"g/0_1.bin":[3,259428,57596],"g/1_-1.bin":[3,317024,59671],"g/1_0.bin":[3,376695,57109],"m/0_-2.bin":[3,433804,8808],"m/0_2.bin":[3,442612,6309],"m/1_-1.bin":[3,448921,18874],"t/0_-2.bin":[3,467795,3843],"t/0_2.bin":[3,471638,4585],"t/1_-1.bin":[3,476223,11116],"g/-1_-1.bin":[4,308546,66160],"g/-1_-2.bin":[4,374706,56939],"g/-2_-1.bin":[4,506376,55962],"l/-1_-1.bin":[5,177204,10351],"l/-1_0.bin":[5,187555,9525],"l/0_-1.bin":[5,197080,11592],"l/0_0.bin":[5,208672,3118],"g/1_1.bin":[5,259096,49050],"b/-1_0.bin":[5,417964,41267],"b/-1_1.bin":[5,459231,26574],"b/0_-1.bin":[5,485805,37255],"b/0_0.bin":[5,523060,21807],"b/0_1.bin":[5,544867,41512],"b/1_-1.bin":[5,586379,30147],"b/1_0.bin":[5,616526,19890],"g/-2_0.bin":[6,66107,61619],"g/-3_0.bin":[6,127726,58197],"g/0_-2.bin":[6,185923,52414],"m/-3_0.bin":[6,319563,13224],"g/0_-3.bin":[7,0,24411],"g/-3_-1.bin":[7,24411,33729],"g/-2_-2.bin":[7,58140,46761],"g/-1_-3.bin":[7,104901,37616],"g/-4_-1.bin":[7,142517,46528],"g/-3_-2.bin":[7,189045,38754],"g/-2_-3.bin":[7,227799,35581],"g/-1_-4.bin":[7,263380,34172],"g/-4_-2.bin":[7,297552,40211],"g/-3_-3.bin":[7,337763,31143],"g/-2_-4.bin":[7,368906,34669],"g/-4_-3.bin":[7,403575,35575],"g/-3_-4.bin":[7,439150,22355],"g/-4_-4.bin":[7,461505,28741],"g/1_-2.bin":[7,490246,42721],"g/2_-1.bin":[7,532967,66401],"g/0_-4.bin":[7,599368,26449],"g/1_-3.bin":[7,625817,26945],"g/2_-2.bin":[8,0,52966],"g/3_-1.bin":[8,52966,50489],"g/1_-4.bin":[8,103455,27944],"g/2_-3.bin":[8,131399,43238],"g/3_-2.bin":[8,174637,56377],"g/2_-4.bin":[8,231014,33816],"g/3_-3.bin":[8,264830,33331],"g/3_-4.bin":[8,298161,33508],"g/-2_1.bin":[8,331669,63067],"g/-1_2.bin":[8,394736,36953],"g/-4_0.bin":[8,431689,55546],"g/-3_1.bin":[8,487235,59029],"g/-2_2.bin":[8,546264,41054],"g/-1_3.bin":[8,587318,34771],"g/-4_1.bin":[9,0,56542],"g/-3_2.bin":[9,56542,42020],"g/-2_3.bin":[9,98562,35312],"g/-4_2.bin":[9,133874,46156],"g/-3_3.bin":[9,180030,35720],"g/-4_3.bin":[9,215750,33230],"g/0_2.bin":[9,248980,39959],"g/2_0.bin":[9,288939,56611],"g/0_3.bin":[9,345550,34723],"g/1_2.bin":[9,380273,36079],"g/2_1.bin":[9,416352,35006],"g/3_0.bin":[9,451358,38816],"g/1_3.bin":[9,490174,33323],"g/2_2.bin":[9,523497,33054],"g/3_1.bin":[9,556551,33758],"g/2_3.bin":[9,590309,32726],"g/3_2.bin":[9,623035,32250],"g/3_3.bin":[10,0,34335],"b/-1_-1.bin":[11,0,38438],"b/-2_-1.bin":[11,38438,24289],"b/-1_-2.bin":[11,62727,13672],"b/-2_0.bin":[11,76399,34764],"b/1_1.bin":[11,111163,16761],"m/0_-3.bin":[11,163563,302],"b/0_-2.bin":[11,163865,14204],"b/0_-3.bin":[11,178069,542],"b/-3_0.bin":[11,178611,22059],"m/-3_-1.bin":[11,200670,7726],"m/-2_-2.bin":[11,208396,1993],"m/-1_-3.bin":[11,210389,2703],"m/-4_-1.bin":[11,213092,4383],"m/-3_-2.bin":[11,217475,756],"m/-2_-3.bin":[11,218231,237],"m/-1_-4.bin":[11,218468,259],"m/-4_-2.bin":[11,218727,352],"m/-3_-3.bin":[11,219079,201],"m/-2_-4.bin":[11,219280,229],"m/1_-2.bin":[11,219509,8816],"m/2_-1.bin":[11,228325,12511],"m/1_-3.bin":[11,240836,391],"m/2_-2.bin":[11,241227,5322],"m/3_-1.bin":[11,246549,1569],"m/2_-3.bin":[11,248118,2473],"m/3_-2.bin":[11,250591,14575],"m/2_-4.bin":[11,265166,489],"m/3_-3.bin":[11,265655,4166],"m/-2_1.bin":[11,269821,16859],"m/-1_2.bin":[11,286680,4380],"m/-4_0.bin":[11,291060,14194],"m/-3_1.bin":[11,305254,11362],"m/-2_2.bin":[11,316616,800],"m/-4_1.bin":[11,317416,6118],"m/-3_2.bin":[11,323534,1200],"m/-4_2.bin":[11,324734,262],"m/-3_3.bin":[11,324996,355],"m/2_0.bin":[11,331660,5441],"m/1_2.bin":[11,337101,878],"m/2_1.bin":[11,337979,773],"m/3_0.bin":[11,338752,518],"m/1_3.bin":[11,339270,152],"m/3_1.bin":[11,339422,255],"b/-3_-1.bin":[11,339677,12757],"b/-2_-2.bin":[11,352434,3088],"b/-1_-3.bin":[11,355522,4676],"b/-4_-1.bin":[11,360198,7035],"b/-3_-2.bin":[11,367233,1238],"b/-2_-3.bin":[11,368471,330],"b/-1_-4.bin":[11,368801,359],"b/-4_-2.bin":[11,369160,572],"b/-3_-3.bin":[11,369732,278],"b/-2_-4.bin":[11,370010,330],"b/1_-2.bin":[11,370340,13988],"b/2_-1.bin":[11,384328,19617],"b/1_-3.bin":[11,403945,581],"b/2_-2.bin":[11,404526,8397],"b/3_-1.bin":[11,412923,2408],"b/2_-3.bin":[11,415331,3725],"b/3_-2.bin":[11,419056,22910],"b/2_-4.bin":[11,441966,712],"b/3_-3.bin":[11,442678,6352],"b/-2_1.bin":[11,449030,26329],"b/-1_2.bin":[11,475359,6803],"b/-4_0.bin":[11,482162,22935],"b/-3_1.bin":[11,505097,19768],"b/-2_2.bin":[11,524865,1218],"b/-4_1.bin":[11,526083,9517],"b/-3_2.bin":[11,535600,1743],"b/-4_2.bin":[11,537343,394],"b/-3_3.bin":[11,537737,510],"b/0_2.bin":[11,538247,9973],"b/2_0.bin":[11,548220,8463],"b/1_2.bin":[11,556683,1367],"b/2_1.bin":[11,558050,1248],"b/3_0.bin":[11,559298,720],"b/1_3.bin":[11,560018,191],"b/3_1.bin":[11,560209,319],"t/0_-3.bin":[12,44694,60],"t/-3_0.bin":[12,44754,8786],"t/-3_-1.bin":[12,53540,4778],"t/-2_-2.bin":[12,58318,1299],"t/-1_-3.bin":[12,59617,1431],"t/-4_-1.bin":[12,61048,3545],"t/-2_-3.bin":[12,64593,706],"t/-1_-4.bin":[12,65299,60],"t/-4_-2.bin":[12,65359,366],"t/1_-2.bin":[12,65725,4220],"t/2_-1.bin":[12,69945,9822],"t/2_-2.bin":[12,79767,1920],"t/3_-1.bin":[12,81687,1087],"t/1_-4.bin":[12,82774,80],"t/2_-3.bin":[12,82854,1679],"t/3_-2.bin":[12,84533,9981],"t/2_-4.bin":[12,94514,118],"t/3_-3.bin":[12,94632,3507],"t/3_-4.bin":[12,98139,117],"t/-2_1.bin":[12,98256,13775],"t/-1_2.bin":[12,112031,2506],"t/-4_0.bin":[12,114537,11098],"t/-3_1.bin":[12,125635,9105],"t/-2_2.bin":[12,134740,353],"t/-4_1.bin":[12,135093,4562],"t/-3_2.bin":[12,139655,595],"t/-2_3.bin":[12,140250,170],"t/-4_2.bin":[12,140420,260],"t/-3_3.bin":[12,140680,125],"t/2_0.bin":[12,145390,6879],"t/1_2.bin":[12,152269,577],"t/2_1.bin":[12,152846,96],"t/3_0.bin":[12,152942,277],"mirror/g/0_-1.bin":[4,562338,56091],"mirror/t/1_0.bin":[6,420817,8206]}};
var Ct={v:1,id:"korenovsk",name:"Кореновск",nameEn:"Korenovsk",title:"Живой Кореновск",tz:"Europe/Moscow",center:{lat:45.464,lon:39.455},bounds:{south:45.428133,north:45.499867,west:39.403989,east:39.506011},region:"Краснодарский край, Россия",description:"Кореновск. На двух берегах.",units:"metric",air:{lat:45.464,lon:39.455,nm:40},places:[["Кореновск",{id:"panorama",x:260,z:-460,az:225,dist:3260,tilt:48}],["Школьный парк",{id:"park",x:-104,z:-1644,az:176,dist:628,tilt:41}],["Бейсужёк Левый",{id:"river",x:194,z:-880,az:356,dist:1550,tilt:55}],["Восточная переправа",{id:"bridge",x:2113,z:-562,az:114,dist:889,tilt:37}],["Стадион сахарного завода",{id:"stadium",x:2427,z:406,az:169,dist:778,tilt:44}],["Районный центр культуры",{id:"palace",x:-440,z:50,az:60,dist:250,tilt:36}],["Храм князя Владимира",{id:"church",x:-527,z:342,az:133,dist:250,tilt:36}],["Станция Кореновск",{id:"station",x:1282,z:537,az:206,dist:250,tilt:36}]],by:{name:"Алан Кодзаев",url:"https://github.com/wolfiejustfine"},repo:"https://github.com/wolfiejustfine/living-city",credit:!0,view:{open:{x:260,z:-460,az:225,dist:3260,tilt:48},openPhone:{x:260,z:-460,az:225,tilt:52,dist:4857}},weather:{lat:45.4635863,lon:39.4487565,elevation:42}};var It={"0_0":[-24,-24,-1024,1024,56,24,0],"-1_0":[-1024,-24,-1024,24,56,24,0],"0_-1":[-24,28,-24,1024,65,1024,0],"0_1":[-24,-24,-2024,1024,66,-976,0],"1_0":[918,-23,-1082,2082,60,82,1],"-2_0":[-2024,-26,-1024,-976,53,24,0],"-1_-1":[-1024,34,-24,24,70,1024,0],"-1_1":[-1082,-25,-2082,82,66,-918,1],"0_-2":[-24,36,976,1024,72,2024,0],"0_2":[-24,41,-3018,1024,68,-1976,0],"1_-1":[918,-13,-82,2082,59,1082,1],"1_1":[976,34,-2024,2024,71,-976,0],"2_0":[1918,-24,-1078,3082,69,82,1],"-3_0":[-3026,24,-1024,-1976,53,26,0],"-2_-1":[-2082,-20,-82,-918,68,1082,1],"-2_1":[-2023,-26,-2024,-976,64,-976,0],"-1_-2":[-1024,41,976,24,75,2024,0],"-1_2":[-1023,35,-3021,24,67,-1976,0],"0_-3":[-24,46,1976,1018,73,3021,0],"0_3":[-21,41,-4018,1021,69,-2982,0],"1_-2":[976,-13,976,2024,71,2018,0],"1_2":[976,43,-3020,2020,70,-1976,0],"2_-1":[1918,-23,-82,3082,61,1082,1],"2_1":[1976,31,-2018,3021,71,-980,0],"3_0":[2976,32,-1018,4024,70,21,0],"-4_0":[-4026,24,-1024,-2974,59,24,0],"-3_-1":[-3024,27,-26,-1976,66,1018,0],"-3_1":[-3085,-27,-2082,-1919,56,-918,1],"-2_-2":[-2029,42,976,-976,71,2029,0],"-2_2":[-2024,-19,-3018,-977,65,-1976,0],"-1_-3":[-1076,47,1918,82,80,3082,1],"-1_3":[-1079,38,-4079,79,70,-2921,1],"0_-4":[-24,42,2982,1024,74,4018,0],"1_-3":[982,5,1982,2024,77,3024,0],"1_3":[921,45,-4078,2079,71,-2922,1],"2_-2":[1976,-13,976,3024,68,2024,0],"2_2":[1980,44,-3020,3018,72,-1982,0],"3_-1":[2976,-22,-21,4018,62,1018,0],"3_1":[2979,39,-2018,4019,74,-982,0],"-4_-1":[-4023,30,-24,-2976,66,1018,0],"-4_1":[-4082,-26,-2083,-2915,51,-918,1],"-3_-2":[-3029,40,982,-1971,66,2029,0],"-3_2":[-3018,-27,-3020,-1976,65,-1976,0],"-2_-3":[-2029,46,1971,-982,78,3024,0],"-2_3":[-2020,38,-4018,-979,68,-2982,0],"-1_-4":[-1020,41,2976,24,77,4018,0],"1_-4":[976,46,2976,2024,74,4024,0],"2_-3":[1976,2,1976,3024,74,3020,0],"2_3":[1979,48,-4020,3021,72,-2980,0],"3_-2":[2976,-22,982,4024,60,2024,0],"3_2":[2982,44,-3018,4018,71,-1982,0],"-4_-2":[-4020,39,982,-2971,66,2029,0],"-4_2":[-4082,20,-3081,-2924,61,-1917,1],"-3_-3":[-3028,43,1971,-1971,65,3018,0],"-3_3":[-3023,40,-4023,-1980,65,-2980,0],"-2_-4":[-2024,42,2976,-980,78,4019,0],"2_-4":[1976,46,2980,3024,73,4020,0],"3_-3":[2976,36,1976,4020,73,3024,0],"3_3":[2979,43,-4018,4021,71,-2982,0],"-4_-3":[-4021,40,1971,-2981,65,3021,0],"-4_3":[-4018,35,-4018,-2977,64,-2977,0],"-3_-4":[-3021,44,2982,-1976,67,4024,0],"3_-4":[2976,50,2976,4024,73,4018,0],"-4_-4":[-4020,44,2979,-2979,66,4020,0]};var Tt={"0_0":"VVFlVVVVWVZVVWVVVVVVVVVVVVVVVVWVVVVVWZVVQVVVFVVVVVVVVVVVVVVVVVVVVlVVVVRVVVVVWVVVVVVVVVVVVVlZVVVVVVVUFVVVVVVRVVVlVVVVVVVVWVVVVVVVVVVVUVVVVVFVWVVVRVVVVFVVVVVFVVVVVZVFlVVVVVVVVVFVZVVVVVWVVVVVWVVVVVVVVFVVVVVVVVVVVVVVVVVVVVVWVVUVVVVlVVVVFZVVRVWVVVVZVVVVVVZVVVVWVVVVZWVVFVVZlVUVVVVVFVVVVVlVVVVVVVVVUVVVZVVZVVVVVVVVVVVVVUVVVVVVVVVVVVVVVVVVVRVVFVVRUVVVVVWVlVWWVVVVUVVVVVWVVVZVVVVlVVVVVVVVVVUVVVZVVWVSZVVVVVVVWVVZVUlVVVVVVVVpVVZVVVRVVVEVVVVVVVVVVVVVVVVVVWVVVVVVVVVVVVVVVVUWWVVVlVVVVVVVVVVlRVVVWUVVFVVVVVVVVVZVlVVZVVVVVUVVVkVVVVVVVVVVVUVVVUVVVVVVVVVVFQ==","-1_0":"VFVRVVVVVVVVVVVVVVFVVURZVRVlVVVUFRVUFlVVVFVGUVFRVVFWlUlFVUYVVlVVVVRURRVVVVVJVVWVVUVEVRRUVEVFFVhVVVREURVVUVRVFVVBVVYZVFVlVFVVBQglUVVFVVVFUVRVFVBVVlZVVFVVVBVVBVVRVFVUUVVRVVVVURVUVVFVVFVhFVVVVUVVZVVVVSVVVVVFZVVVlVFVVVVVRVVhVZVUVVFVVVVBUVUVVFRRVGQWVFWVVVRVRVVAVaFEVFVVVFUVVVVFRVVVUkVVVVRVVVBVBRVUUVVVVVVRkVVVVVVUFUVUVVVVVVSUGVUVVVFVVZVRFVVVVVUVVVFVVVFVUVVRVVVVVVBVVVVVVVRVkVVVlWVVVVURVBVVVVVEVUVVFVVVVFVRVFRVVVVVVVVVVVVRVVVVVVWFFVVFVVVFUVVVRVVVVBVVVFVRVVUVVWVVBQVVVVQVEVFVVVFVVVVUVQlVRVQVVVVVVRRVVVVVVVVSVVVVFQVAFWVVVAVFVVFFVFVFVVVRVVFZUVUVWVRVVAZVVVUUVURVUERVVVUVVVUVRVVVUZUVUhEVVVVVVVFVWVBVVVRVVFVURVVVREREVVUVQVVVVVVVVVURZQVVRFVRBVVUUlVUUUVFBQ==","0_-1":"VVVVVRVVVVVVRVVVVVVVVVVVVVVVVVVVVVVVRVVVFFVVVVVVVUVVVVVVVVVVVVVVVVVVUVVVVFFFVVVRVVVFVVVVVVVFVVVVVVVVVVFUVVVVVVVUVVVVVVVVVUVQVVVVVVVVVVRVVVVVVVFUVFVVVVVVRVVVVVVVVVVVVVVVUVVVVVVVFUVVVVVFVVVVVVVVVVVVVFUVUVVVVVVVVRVVVVVUVVUVQVVVVVVFVVVVVVVFVVVVVRUVRVVVVVVVVRVVVVVVVVVVRVVVVVVVVVVVVVVVVVVRVVVVVVVVVUVVVVVVVVVVRVVVVVVVVVVVVVFVRVVVFVUVVVVUVVVVVVVQVVVVVRVVVUVVVVVVVBVVVFVVVVVVVVVVVVVFVVVVVVUVVVVVVVVVVVVVRVVVVVVVVUVVRVFVVVVVVVVVVVVVVVUVVVUVVVVVVVVFVVVVVFFVQVVVVVVVVVVVVVVVVVVVUVVVVVVVVVVVUVVVRVVVVVVVFFVVUFVVVVVVVVVVVVVUVVVVVRVVVVVVVVVVVVVVVUVVFVVVVVVVVVVVVUVUVVVUVVVVVVVVVVVVVVVVVVBVVVVVVVVVVVVVRUFVVVVVVVVRVRVFVVVVVVVVVVVRVVVVRVVVVFVVRVVVVVVVVVUVVVVVFVVVFVVVVVVVVVVRVVFVVVVVVVVVVUVRVVVFVVVVVWVVVVUF","0_1":"VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVVRVVVVVVVVVVVVVVSVVVVVVVVVVVVVVRVVVVVVVVVVVVVVVVFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVVVVVVRZVUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVUVVVVVVVVVVVVFVVVVVVVVVVVVVVVVRVVFVVVVVVVVVVVVVVVVVVVVVVVVVVRVVVVVVVVVVVZVVVVVlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUVVVVVVVVVVVVVFVVVVVVVVVVVVVVVVVVVVVlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFVVVVVVVVVFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUVVVVFVVVVVVVVFVVVVVVVVVVVVVVVFVVVVVVVVVVVVVVVVVVVVVVFWVVVVVVVVVVVVVUVVVVVVVVVVRVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVVVVVVVVVVVVVRVVFVVVVVVVVVVVVVVVRVVVVVVVVVVVVVVVVVVVVVVVVVVVZVVVVVVVVVVVVVFVVVVVVVVVVVVFVVVVVVVVVVVVVVVVVVVVVVUVVVVVRVVVVVVVVVBQ==","1_0":"VRRUVRlVUVVVVVFRRBVFVVVRRVVVVVVVFWRVVFUUVUVVVRVVFVVVVUVVVVVVUVUFVVUFVFVVFRFZVVVVVRVFVRUhVVVEVZVRVFURVUZVVVVVFVVFUFVVFVVVVRVRVhFZUVVUEVVVVFVUVZVVVVWQVVFVURREFVBVVUUVUVVVVVRVVVVVUVUFFVVVVVFVVVVEVVQVVVVVRVVFVVVVVVVRCVVVURVVFQVVVVVVFVVFEVVVUFVVVVEVFVVVZVRVUVVVVUVUVVVVVVVVVVUVVVVFVVVVlVVQVVVVVVBVUVVVVRFVEUVUVFVVUVQRUVVVRFVFVVVVVVVVElVVVVVFaUAVUVUVFVVVVJVRVVVFWaVVVWFlVVFVRBVVVVVFUVVVVVVVVVUVlVVVVVVFFVUVVVVVVUUVVVVVVVVVFVVFRVVVWRFkRFRVVVFFBQ==","-2_0":"VVVVVVlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFVRVVVUVVRVVVZVVVVRVVVVVJVVVFVVVVVVVFVVVVVVVVVVVVVVVVVFVVVVUVVVVVVVVVVEVVVRVVVVVVVVVVRVVVVVVVVVVVVVVZRFVVRVVFFVVVVVVVVVVVVVVVVVVVFVUVVVFVVVVVVVZVVFVRVVVVVVVUVVVVVVVVVVVVVVVVVRVVVVFVVVUVVVVVVVVlVVUVVVVVVFVUVVVlVVVVVVUVVVVVVVVVVVVVVVVVVFVVUVVVVUVVVVVVVVVVVVVVVVVVUVVVVVVVVVVFUVVVVRVVVVVVVVVVVVVVVVVVVVVFVVVVVVFVVVVVUVVVVVFVVVVVUVUVVVUVVVVVVVVVVVUUEVVVVVBFFVVVVQVVVVlVVVVVVVVVVVVRVVVVVVVVlVVVVVVVRUVVVVUVFVVVVVVVVlVVVVURVVVVVVVVVVVVVVVVVVVVVEVVVVVVVRVVVVVVVVVVVVVVlVVVUVVVVVVVVVVVVVWVVVVRVVVVVVVVVVVVVVVVVVVVVVVFVFVVVVVVVVVVVRVVVVVVVUVVVVVFVVVVVVZVVVRVRVVVVVVVRVVVVVVVVVRVVVVVVVVVlVVVVVVVVVUVFVVVVVVVUVRVVFVVVVVVVRVVVVVVVVVVVVFVVVVVVVVVVVVVRUVVVVVBVVVVVVRVVVVVVVlVVVVVVVVVVVVVVVVVVVVVVVlFVVVVFVVVVVUVVBQ==","-1_-1":"VVVVVUVRVVVVVVFVVVVVUVVVVVFVVVVVVVVVVVQUVVVRRVVVVVVVVVVVVVVVURVVRVUVVRVVVVVRRFVUVVFVRVVVVVVVVBVVVVVVVRVVVVVVVVVVVVVFVVVVUVVVVVVVVVFVVVVVVVVVFVVVVVVVVVUVVUVVUUVVVRVVVVVUVVUVRVVUVVVVVVVVVVVVVVRVBVVVVVVVVVRVVFVRRVVVVVVVVUVVVVVFVFVRVVVVVUVVVVFVVVFVVVVVVVVVVVVVVVFUVVVFVUVVVVVVVVVVVVVVVVVVVBVVRVVVVVVVVVFVFUVRVRVVVVVVVVVVVVVVUVVFVVRUVVVVVVVVVRVVVVVVVVVVVVVVVVVVVVVVVVVVVRVVVVVVFVVVFVVVFVVVVVVVVVUVVVVVVFVVVVFVVRVVVVVUVVVVVVVVVVRVVVURVVVVEVVVVUVVVVVVVVVVVFVVUVVVEVRVVVVUVVVUUVVVRVVVVVVVUVVVVVUVVUVFVFVVVVVVVVVV","-1_1":"VlUVVFURRUVWVVFVUVQFVFGVVRFBRCVURVERUQVERFVBRVUVVRFURUVEFVQRQRFRRRBVVFFREVVUBVFUVVUVFUVRVVUUUlQFFRRVFEVQEQFFUVUVURVRURAURFUVERVRVVVRVFFRVVFFUBVURFVVVURVUFVVVURRVRUFFFBVBVRVAQVFVVUVVQUVVVVFRAFVFUUVFUVURVVFFRUVFUEUVUUVBVVEFVVVVVFVBYRVUFFFUFUQBEFFRFVVRVVVRVFVVRVUVVVVVVYREVRVUUVVJVUFUVRUVUURVFVVVEFWRQAUUBVVQBRRFhVVFFVRFEVRBBVRRRZFFFQUVkVVVVVQFRUQVUUVVVUVFVUVVQRRVEFmVVVUUYUVVVVBUUQVVVVVVQARERVFVFVVFVVVVQVFQVFVQFUVBVRVVRFFRVVEFFEFYVVVVVmVEQFURUFEVRFVVFVFQVVVFRAVBVRWVVVBFBVUQVVVRBQFSUYVUEVQQERQUFVFUEVVZURQVFVGUEFVUVFFVFVBQYVUFRQVVFRhFVVBFVQFVBVVVUUVFVRURUhVUVVRUVRVEFVQkVUFFRFVFWRVVRVBUVFRUBVUVERBVVVEVVVBRYVRRUQEEFVQAVBFUVVVRVQVAFVVQVBQFVUEBFFhRVFVVVVRFVFVBUVFVVFEVFQUVUVVVVQUFFBIVEQVRVQVUFWFUFVUBRYQUVVVVRFFVRRVUVVUVVVVRVQVRVBUVUBVQREVVVVVQVVVBVRQQVVUVUVFVVQVFVFRQFlVVREVEVVUFFlBUBVURVRFVRVFWVFVFUVUUVVUFRVFVBVFVFFVVVVVQFRCBlFVFUFVVURRVURFRVRFVlFFBUlVVBFVURUVVFAUVQEB","0_-2":"VVVRQBRFRVUVFVFUVFVVRFVVRQFVVRVVUVRVVVVVVVVVVURFEVVBVVARBFVVFVRVUUUFVVFVFVUFVUFFURVURVBVFUVVVURVUFVVVVVRVVVVVVVUAFUVUQVVVFVVVEVVFFFEVFUFVVRUVVUVVQFVUFVVVRVRVVVVUVRFVVUURRVFFUFQVVVFVVVRQURVVRUVVQ==","0_2":"VVFVVVVVVFVVVVVVVVVVVVRVVVVVVVVVVVVVVVVVVVVVVVVVVUVVVVVVVVVVVVVRFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVVVRVVVVVUVUFVVVVVVVVVVRVVVVVVVVVVVVVVVVVVVVUVVVVFVVVFVVVVVVVVVVVVVVVVVVVUVVVVRUF","1_-1":"VURVUBFRUERVVUVRRVQVVVVVVRRVREUVVVVVRVVVVVUVVVFVVFVVQUVVVVRVFRRFVVVVVFREVFQRVVVFUBVVFVFVVVVVUAAVUUFVVVUVRRFBUFUVVUFRVVUVAVURVVVVFFVUVRVVVVUUVFVVREFFFVFVRFVEVBVVQVVVVFUVVVVFVUVFRVQQVVBVUUVVVVRVFVBURRVUUVVVUUVVVUVFVUUVFVRVFFVFVUFVVVUAVUUBVUAVVVVVVEVVVQFVRRUVVVVFVVVFVRVVVQUVVEVVVVVEFVVUFVVVEUFVRRFVRRVBVVVVEQVRVQVUQVRFVFUVRVRVUVEVUVVRRRUVVVEVFVVVUFVVVFQVVQUVVVBVURVUFVVRVVFFUERRVEFVEFFFFVVVVURREUVVEBEFVRVFVRRVFRFRUVUVRRVVVVVVVUUUBVFRVRUVVUVFFUQQFVVQFBVFRURRQRRBVVVRVVVVVVVUQVVFQVVBVQVVVRREFRVVVVVBVVVFRVUFRFVVEVRVRVVVQVVEVVVVVVVVEUVVVVBBUFRRUUVVUVFUVUVEVFVVEVRVVFVVAVUUVFVFRQVVVVVBRVERAA==","1_1":"VRBVVVVVVRVVVVVVFVRRRURFVVREFVRVVRVVUVFVFVVVVVVVVVFURVURVVVVFVVVVVVAVFVVRFUFVEVVVVVVVUBVFVVUVRVVURBVRVVVVVVBRVVRVVVVBFVVUVVVUVVQVQVVVVVFVRUUVEVUVVVRVVVVBUUFVRVFFVUVRQVVVFUBVVUFVVUFQUFVVVAVVVUVRVRVVURVRVVQVRQVVRFVUVVVERRRUFVFVVEVVVVVVURQFVUVVRVVRRFFVVVFUBFVVVVVVVRQVFQRVBVVVVUVVVVVUVRUVVVUVVVVVVUFVURRUFVVRRVRVVVVVVVRBVFVVUFVFUVVRVEVUERVVFFVVUFVVVRRVVVVFVFVVVVFVUVVVVFVFVVRVUVVVRU=","2_0":"VBUBlQVRRFRVVBAQBRRJFQBBVRVRQVVVVQAFUFRVFBVVZFBVVQFURAFVUUFBVEFBFVVRVVBWQQFBRUUFVVQBkEUUAVQFAAUBVFVFVVVREUFFFUEVVUUUVVEUQkBAEFEQVUFURRURRVUFRFFVARVUlAFEURVFVFVGVVUQVUVRQUVVVVRGVFURFEUQZRVBVBEQUhFFBAFUVVFVVRUVRVABBFUFVWVFUVVAVQEUBABZFRVUUQRFVRUVFVEFVQVRFRVRBFVFARVQVVVBFVEFRFVFQRRUUUFQVVRUVVVSVVRUQGVEFUEBRBBFEUQFARFRAQFQFVUEVQBURVRRRACFQVVRBRUFURVABURRRVRRUUUGVEEB","-3_0":"RUVRVRFVVVVFVVVVVFVVVFVVVVVVVVVRVBVUVVVFEEVVVVVVVVVRVUQVVVUVVVRFFUUVVVVRFUVVFRRVFVVVVRVFVVVVVVUVUVUVVVVRRVURVVRVFVVVRVRVFRQVVFFVVVVVVVVRVVVVVVVUUVVVVUVVVVRVRQVRUQFBVVUURVVVVVVRUVRVFUFVUVVVVVFFVUVFRVRVVQVVVVRUEFVVVFVVVVUVRVFVVVVVRVVVRFVUVVVVRUVRVVVEVVRVVRVVVRVVVVVVVVVRVVURVBVVVVVVVVVVVFUVRUVUFVVVVVVFVVVUVFFRFVEVVFVVRVRBEVVVVVVURUVVVURVVUFVRVVRVVBVVVUUVVVRFRVVVVVVVRVRFUVUVVUVEVRBUQEVVFVRFVVVVVUVVVVFVEFRVUUUEVVVVVVUVVVRRFFVUFQUQVVVRVVVVVVFVUVEVRVUUFVUQFVFVVVVUVVUQVVFVVQVFVVVVVRVVUVRFVFVVVUB","-2_-1":"VVVUVUVVVVRVFVRVVRURVVFVRVURVVRVVVVVFVVFVVVVRVFVRVVRVVRUVRVVVFVVVVUVRVVUVUVVVVVVRUVVVFRRVVVVRVVVRVUVVVVVVFVVRVFVVVVVVVVRFUVVVVUVVRVVVVUVFVVVVRVVVVRUVVVVVVVVVVVVVVVUBVFVVFVVRRVFVVVVVVVVVVFVVVVQVVVRFVVVUVVVFVFUVVVVVVVVVUVVFVRFRVFVUVRVEVFVVVVFVVVVVRFVVVVVVUVVVVAVUVVVVVFRVVVVVVFFVVVVRVVVFVVVVVUVVFVVVFVVVVVVVVVRUVFVVVVVVVVVVUVVVVRVVVUVQVVRVFVVVVVVUFVFVUVVRRFUVVVFRVVFVVVVRVVVFVVVVVVVVVVVRVVVEVFVVUVVQUVVVVVVVUVV","-2_1":"UZVVVVVVVQVVVVVVWVVVVVVVVVVFVVVVVVVVVVVVVVWZWVVVVVVWVVVVVRFVVVVVVVVVVVVVVVVWVVVVVVVVVVVVVVZVVVVVVVVVVVVVVVVVVVVRVVVVVVVVZVVVVVVVVVVZVVUUVVVVVVZVVVVVVVVVRVVVUVVVVVVVVVVVVVVVVVWVVFVlVVVVVVVVVVVVVVVVVWZVVVVVVVVVVVWVVVVVRVVVVVVVVVVVVVVVVVVVVVZVVUVVVVVVVVVVVRVVVVVVVVVVVVRVVVVVVWVVVVVVVVVVVVVVVVVVVVVVVVVlVVVVVVVVVVVVVVVVVVVVVVVVUVVVVVVVVVVVVVVVRVRVVVVVVZVVUlVVUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWVVVVVVVFUVVVVVVFVVVVVVFVVVlVVVVVVVVVVVVVVVVVVUVVVZVVVVVVVVVVVVVVVlVVVVRVVVVVVZVVVVVRVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVlVVVVVVVVUVFVVVVVVVVVVVVVUVVVVVVVVVVVVVZVVVVVVVVVVVVVVlVVURVVVRVVRVVVVVVVVRVRVVVVVVVVVVVVZVVVVVVVVVRVVVVFVWVFVVVhVVVVVVVVVVVVRVVVVVlVVVVlVVVVVVVUVUlBVVVVVVVVVVVVVVVVVVVVVlVVVVVVVVVVVVVQU=","-1_-2":"RARVFVBQAURQUFEEEQVUVVVVBVVUFVRQUERVFVVUVBRUVQUUAQFAVEVRVQVQRBRUFVAAVQVVFVRFFRUVVVEEVAUVEQ==","-1_2":"VVUVVVVVUVRVVVVVUVVUVVVVVVVVFQVVVVVVVVVUVVVVVVVVVVVVUVVVVVVVRVUUVVVVVVVVVRVVVVVVRURVVRVVVVRVRURFVVVVVVVRFVRVFVVRVVVRVVEVRVVVVVVVFA==","1_-2":"VUVVFBVFRVBVRRVVVERVUVVREVVVVRRQVVVVRVVVVVVVVVVVVRUUFUVVVVUUVVVVVVVVVVUUUVVVVVVEVVVVUVVRVVVVVVVRVVVVVVVVVUBVRFVUBFVUVFBBUFVRVQVVVEVVVVVUVURRVFRUVVFVVVVUVFVVVBVVUVVVVBVFRVFVUVVVUVUVVVVVUVVVVVRVVUVVVVVVUVFVRRVVUFFVVVVVBVVRFVUF","1_2":"BVRBERRARQQRRQABEQEUEAFRVAE=","2_-1":"VVVVlVVVVVVWVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUVRVVVVVVVVlVVUVVVVVVVVVVVVVVVVVVVVVVVVVZVVVVVVVVVVVVVVVVVVVVVWVVVlVVVRVVVVVVVVVVVVVVVVVVVVVVVFVVWVWVVVRVVVVFVVlVVVRVVFVVVVVVVVVRVVVVVVVVVVVVVVVVVVVVVVFVUVVVVVVVWVVVVVVVRVVUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFVVWVVVVWFVVVVVVRVVVVVVVVVVVVVVVVVVFRVVVUVVVVVVVVVVVVVVUVVVVVFVVVVVVVVVVVVVVVVVVVVVUVVVVVVVVSVVUVVVVVVVVVVVVVVVVVVVVVVVFVVVVVVUVRVVVlVVVVVVVVVVVVVVVVVVUVVWVVVFVVVVVVUVWVVVVZVVVUVVVVUVVVFVVUVVVVWVVEVVVVVVVVVVVVVVVVVVUVVVVVVVWVVVVVVVVVWVVRVVVFVVVVVVVVVFVVVVFVVVVVVVVVUVWVVVVVVVVVVVFQ==","3_0":"VVVVVVVVFVEV","-4_0":"VVVVVFVVVEVRERVVVVVVVVVVRFVUVVVVVVFVVVVVVUVVVURVVRVVVVVVVVVEUVVVUVVVUVVFVVVVFVVVVVVVVVUVVEVVVVVRVVFFVVUVVVVURFFVVVVVVVRFVVRVVVVVFUVVFRRVUFRVVVVVRVVVVVVVVVVEVFVVVVVVVVVVVVVVVVVRRVVVVUVVVVVVBFVVVVVVVVRVVUVVVVVVRVVVVVVRVVVVVFVVVVVVVRVVVVVVVVVVVRVVFVVVURVRVVVVVVVVVUVVVVFVVRVVVVEVVVVVUVVUVRUVVVVVUVUVVVVVVVVVVVVVFVFVVVUFUFVVVVRVVRVVVVVFUVVVVRVVVVVVVVVVVVVVVVVVVVRVVVVVVVFVVVBFVRVVVVVVVVVVVVVVVVVUVVVVVUVVVVVVVVVVRUVVFVVVFVVVVVVVVVUVVVVVVRVRVVVUVVVVVBVRVVVVFQVRVVVVUVVRVVVVVVVVVVVVVVVVVVURVVVVFVUFVVVVVFVVVVVVREUUVVVVVUFVUFVVVVVVVFVVVVVRFVVVVVVVVVVVQFFVVVVRRVVVVUVUVVVVVVVEVVFVVVVFRVVVVVVVUVVVVVVVVVQVVVVVVVVVVVVVVRVVVQA=","-3_-1":"QAQBAAQAAABAAAAAABEBEAAAAQAAAQAAQAAAAEBEBAAARQAAAARAQAABAABBUABAQAAEAAAAAAAEAAEQAAABRBAAQFEAAAAQBRAAQAAEAAABAAABEBAUAAAAAQAAAAAAAAAAAAAAAAQBAAAQQEBQAAUAQAAQEBBABAAAAEAAAQAAAAEBAAARAABAEARQAAQQQEABBAFEAAAVAABAAAAEAQAAQAAQQBAAQEEAAAABQFAEAAAQQAAEAEABAAAQAAQBEBAAQFAAAAA=","-3_1":"VUVVVFUVVVVFVRFRVGVVVVVVVVVVVRVVRVVBUVVVVUUFVVVVVVFVVVVVVVUVVVVVVVVVVVRVVVVVVVVVVVVVVVVEVVVVVVRVUVVVVUVUVUVVRVVVVVVVVQVVRVVVVVRVVVVVVVVFVVVVlVVVVVVVVVFRVVVVVVVUVVVVUVFVVVVVVRFRVFVVVVVVVRlVVVVVUVRVVVVVVRFFVVVFVVVFVVVVVRVVVVVVVVVQVUVVVVVVVRQVVVVVVVVVVVFVVVVVVVVVVFVVVFUFVlVVlVVUVVVVVVRUUVVVRVVVRVVRVVVFVVRVVVVVVVVVVRVVVVUBVUVVVRUVVVRVVVVUVUVRVUVVVVVVVFUUVVVVVUVVUVFVVVUVRFZVVVVVVVVVlRVVVVVVQVVVVRRFUVVVVVVVVVVVVFVVVVVVVVVFVVVVVUFVVVVRVVVkVVUVVVVVVVVVVVFRFVVVVVVVVVVVVVURVVWVVVRVVFVVVUVVVRVVVRVUVUVVUVVVVVAVVVVVRVVVVVVVVZVURVVVUVVRAQ==","-2_-2":"VVUQVVUVUUQFVVVRVVRRRUVVVVVUVUVRVVUVFFVVUUFVFRRBRVVVRUUVVRBEVVBRVUUB","2_-2":"UFFUFVUBVBVVVRFVVVUFRFUVVUVVVURVERFFVVUVURRVVVVVVFRRVURFVVUEQRVVQVVRBVVFVVUEVUVBFUVRFQUVEVVVVRVVUFQVAQ==","3_-1":"VVZURVVVVVlVZVRYVVlWFZWVWVliVVWVZSVVVZVVVVVVVVVVlVRVZVZVWQ==","-4_-1":"RVEBVEVVQRFFUVUVVURVVRVQVVVRUVVUVVBFUFEFVVVVVVUFVVUVQVUUVVVVVRUVVVVFFVUVFVVRFVVFVVVVVVFRVVFUVQRUVVRVUAVFVEUVFVFUUVVVVRUURRVRFVVVVVVVVVVUVVVVVQBFUUFFUVUUVVVRRVBVVUUVVRVFFVVRVVVVRUQVVQQRBRVVRFQUFVUB","-4_1":"VUBQVVVVVoVRBFVVUEVVRVVUQhFRZRRVVUVFVEVVVFBVRVVVEVVUQBVFmVVSRUVJEFUVVFVYVEVVRVUVUFVVQVRVVUFAVFVARVVVVVRVEQQFVVGRVUkFBVRAVFFUEQVZVVVlVVVFFBQRUVVVRlFVVUURUVmVFRUVVFRVFmVEVVUFFWURFQVYFVVVFFBVVVVVlVVFQRUURVVVEFVVVVRVVUVVRFUVRVFVVUVUVZRVRVFhVVWVVIVQERBVRVUVUVEV","-3_2":"UlVRVVEFVFVVEVWUVUUVYUVFFUVVJQ==","2_-3":"FFVUVFEUVVUFUVURVVVVVVFVVFUEVFVRVVFVVVVRVRUQUVFVVVRVUUVVVVURQVRVEVFVRUVEARRRVVVVFVVV","3_-2":"VFVVVVUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVVVVVVVVVFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFVVVVURVFVVVVRVVVVVVVVVlVVVVVVVVVVVVVVVVVVVVFVVVVVVFVVVVVVVVVVVVVVVRVVQVVVVVVVVVVVVVVVVVVUVVVRVVVVVVVVVVVVVVVVVVRVVVVVVVUVVVVVFVVVVVVVUVVVVVVVVQVVUVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFVVFVVVVVFVVVVVVRVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVRVVVRVVVVVVVVVVVRVVVVVVVRVVVVVVVVVVVVVVVVVUVVVVVVVVVVVVVVVVVWVVVVRVVVVVRVVVVUVVVVVVVVVVRVVVVRVVVVUVVVVVVVVVVFVVVVVVVVVVFVVRVVVVVVVVVVVVVVVVVVVVVVVVVVVQVVVVVVRVVVVVVVVVVVVVVVVVVVVVVUVUVFFVVUVVVVVVVVVVVVVVVVVVVVVVVVVVFVVVVVVVVVZVFVRVRVVVVVVVVVVVVVUQ==","3_-3":"VVVVVVVVRVVVVVRVVVVVVVVVUVVVVVVVVVVVVRVVVVVVVVVVVVFVVVVFVVVVVVVVVFVVVVVVVVUVVVVVVVVVVVVVVVUVFUVVVVFVVVVFVVVVVVVVVVVVVVVUVUFVVVVVRVUVVVVVVVRVVVVVVVVVVVVVVURVVUVVVVVVVVVVVVVVVRVVUVVVVVVVVVVVVVVUVQE="};var Bt={zone:"plain",climate:{name:["Кубанская равнина","Kuban plain"],offset:180,bud:83,full:128,bloom:105,gold:288,drop:326,grass:.32,dry:.28,snow:.27},mix:{street:[52,20,7,17,4],garden:[26,15,2,54,3],bank:[16,34,41,7,2]},coast:!1,distance:6400,x:3610,z:3610};var Cu=0,yc=1,Ru=2;var Qr=1,Iu=2,Zs=3,ni=0,An=1,Qe=2,hs=0,Xi=1,us=2,_c=3,Ec=4,Tu=5;var fs=100,Bu=101,Fu=102,Uu=103,Du=104,Lu=200,Pu=201,Nu=202,Ou=203,Mc=204,bc=205,Qu=206,zu=207,ku=208,Hu=209,Gu=210,Wu=211,Xu=212,Yu=213,qu=214,za=0,ka=1,Ha=2,zs=3,Ga=4,Wa=5,Xa=6,Ya=7,wc=0,Ju=1,Ku=2,Ln=0,Sc=1,Cc=2,Rc=3,Ic=4,Tc=5,Bc=6,Fc=7;var Uc=300,ds=301,js=302,mo=303,go=304,ks=1e3,Fn=1001,qa=1002,Je=1003,Zu=1004;var zr=1005;var be=1006,Vo=1007;var Jn=1008;var Ze=1009,Dc=1010,Lc=1011,$s=1012,vo=1013,pn=1014,Pn=1015,cn=1016,xo=1017,yo=1018,As=1020,Pc=35902,Nc=35899,Oc=1021,Qc=1022,Kn=1023,xi=1026,Ei=1027,ii=1028,_o=1029,Nn=1030,Eo=1031;var Mo=1033,kr=33776,Hr=33777,Gr=33778,Wr=33779,bo=35840,wo=35841,So=35842,Co=35843,Ro=36196,Io=37492,To=37496,Bo=37488,Fo=37489,Xr=37490,Uo=37491,Do=37808,Lo=37809,Po=37810,No=37811,Oo=37812,Qo=37813,zo=37814,ko=37815,Ho=37816,Go=37817,Wo=37818,Xo=37819,Yo=37820,qo=37821,Jo=36492,Ko=36494,Zo=36495,jo=36283,$o=36284,Yr=36285,tl=36286;var Er=2300,Ja=2301,Oa=2302,dc=2303,Ac=2400,pc=2401,mc=2402;var ju=3200;var zc=0,$u=1,Mi="",Mn="srgb",as="srgb-linear",Mr="linear",ye="srgb";var Qa=7680;var tf=519,ef=512,nf=513,sf=514,qr=515,rf=516,af=517,kc=518,Hc=519,of=35044,mn=35048;var Gc="300 es",Un=2e3,br=2001;function LA(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function PA(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=wr("canvas");return i.style.display="block",i}var tu={},Hs=null;function Wc(...i){let t="THREE."+i.shift();Hs?Hs("log",t,...i):console.log(t,...i)}function cf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=cf(i);let t="THREE."+i.shift();if(Hs)Hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=cf(i);let t="THREE."+i.shift();if(Hs)Hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xr(...i){let t=i.join(" ");t in tu||(tu[t]=!0,Xt(...i))}function hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var uf={[za]:za,[Ha]:Xa,[Ga]:Ga,[zs]:Wa,[ka]:ka,[Xa]:Ha,[Ya]:Ya,[Wa]:zs},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,yr=Math.PI/180,Gs=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Xc(i,t){return(i%t+t)%t}function NA(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function OA(i,t,e){return i!==t?(e-i)/(t-i):0}function _r(i,t,e){return(1-e)*i+e*t}function QA(i,t,e,n){return _r(i,t,1-Math.exp(-e*n))}function zA(i,t=1){return t-Math.abs(Xc(i,t*2)-t)}function kA(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function HA(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function GA(i,t){return i+Math.floor(Math.random()*(t-i+1))}function WA(i,t){return i+Math.random()*(t-i)}function XA(i){return i*(.5-Math.random())}function YA(i){i!==void 0&&(eu=i);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qA(i){return i*yr}function JA(i){return i*Gs}function KA(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ZA(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jA(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),h=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*u,o*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ff(i,t){if(t.constructor===Float32Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function df(i,t){if(t.constructor===Float32Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Jr={DEG2RAD:yr,RAD2DEG:Gs,generateUUID:tr,clamp:oe,euclideanModulo:Xc,mapLinear:NA,inverseLerp:OA,lerp:_r,damp:QA,pingpong:zA,smoothstep:kA,smootherstep:HA,randInt:GA,randFloat:WA,randFloatSpread:XA,seededRandom:YA,degToRad:qA,radToDeg:JA,isPowerOfTwo:KA,ceilPowerOfTwo:ZA,floorPowerOfTwo:Yc,setQuaternionFromProperEuler:jA,normalize:df,denormalize:ff},Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(f!==g||l!==h||c!==d||u!==m){let A=l*h+c*d+u*m+f*g;A<0&&(h=-h,d=-d,m=-m,g=-g,A=-A);let p=1-o;if(A<.9995){let V=Math.acos(A),y=Math.sin(V);p=Math.sin(p*V)/y,o=Math.sin(o*V)/y,l=l*p+h*o,c=c*p+d*o,u=u*p+m*o,f=f*p+g*o}else{l=l*p+h*o,c=c*p+d*o,u=u*p+m*o,f=f*p+g*o;let V=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=V,c*=V,u*=V,f*=V}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*d-c*h,t[e+1]=l*m+u*h+c*f-o*d,t[e+2]=c*m+u*d+o*h-l*f,t[e+3]=u*m-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new z,nu=new ei,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],g=s[0],A=s[3],p=s[6],V=s[1],y=s[4],x=s[7],_=s[2],M=s[5],v=s[8];return r[0]=a*g+o*V+l*_,r[3]=a*A+o*y+l*M,r[6]=a*p+o*x+l*v,r[1]=c*g+u*V+f*_,r[4]=c*A+u*y+f*M,r[7]=c*p+u*x+f*v,r[2]=h*g+d*V+m*_,r[5]=h*A+d*y+m*M,r[8]=h*p+d*x+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=f*g,t[1]=(s*c-u*n)*g,t[2]=(o*n-s*a)*g,t[3]=h*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jl.makeScale(t,e)),this}rotate(t){return xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jl.makeRotation(-t)),this}translate(t,e){return xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new Kt,iu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $A(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:n,transfer:Mr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var he=$A();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ws,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=wr("canvas")),ws.width=t.width,ws.height=t.height;let s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kl(s[a].image)):r.push(Kl(s[a]))}else r=Kl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var ep=0,Zl=new z,gn=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=be,a=Jn,o=Kn,l=Ze,c=i.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=tr(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Uc;gn.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],g=l[2],A=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(m-A)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(m+A)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(d+1)/2,_=(p+1)/2,M=(u+h)/4,v=(f+g)/4,E=(m+A)/4;return y>x&&y>_?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=v/n):x>_?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=E/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=v/r,s=E/r),this.set(n,s,r,e),this}let V=Math.sqrt((A-m)*(A-m)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(V)<.001&&(V=1),this.x=(A-m)/V,this.y=(f-g)/V,this.z=(h-u)/V,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,h,d,m,g,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,d,m,g,A)}set(t,e,n,s,r,a,o,l,c,u,f,h,d,m,g,A){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=g,p[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,m=o*u,g=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=h-g*c,e[9]=-o*l,e[2]=g-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,m=c*u,g=c*f;e[0]=h+g*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=g+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,m=c*u,g=c*f;e[0]=h-g*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=g-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,m=o*u,g=o*f;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+g,e[1]=l*f,e[5]=g*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*u,e[4]=g-h*f,e[8]=m*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+m,e[10]=h-g*f}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+g,e[5]=a*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=g*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Fi.crossVectors(n,_n),Fi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Fi.crossVectors(n,_n)),Fi.normalize(),ma.crossVectors(_n,Fi),s[0]=Fi.x,s[4]=ma.x,s[8]=_n.x,s[1]=Fi.y,s[5]=ma.y,s[9]=_n.y,s[2]=Fi.z,s[6]=ma.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],g=n[6],A=n[10],p=n[14],V=n[3],y=n[7],x=n[11],_=n[15],M=s[0],v=s[4],E=s[8],S=s[12],R=s[1],T=s[5],U=s[9],k=s[13],I=s[2],Q=s[6],O=s[10],L=s[14],j=s[3],G=s[7],Z=s[11],tt=s[15];return r[0]=a*M+o*R+l*I+c*j,r[4]=a*v+o*T+l*Q+c*G,r[8]=a*E+o*U+l*O+c*Z,r[12]=a*S+o*k+l*L+c*tt,r[1]=u*M+f*R+h*I+d*j,r[5]=u*v+f*T+h*Q+d*G,r[9]=u*E+f*U+h*O+d*Z,r[13]=u*S+f*k+h*L+d*tt,r[2]=m*M+g*R+A*I+p*j,r[6]=m*v+g*T+A*Q+p*G,r[10]=m*E+g*U+A*O+p*Z,r[14]=m*S+g*k+A*L+p*tt,r[3]=V*M+y*R+x*I+_*j,r[7]=V*v+y*T+x*Q+_*G,r[11]=V*E+y*U+x*O+_*Z,r[15]=V*S+y*k+x*L+_*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],g=t[7],A=t[11],p=t[15],V=l*d-c*h,y=o*d-c*f,x=o*h-l*f,_=a*d-c*u,M=a*h-l*u,v=a*f-o*u;return e*(g*V-A*y+p*x)-n*(m*V-A*_+p*M)+s*(m*y-g*_+p*v)-r*(m*x-g*M+A*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],g=t[13],A=t[14],p=t[15],V=e*o-n*a,y=e*l-s*a,x=e*c-r*a,_=n*l-s*o,M=n*c-r*o,v=s*c-r*l,E=u*g-f*m,S=u*A-h*m,R=u*p-d*m,T=f*A-h*g,U=f*p-d*g,k=h*p-d*A,I=V*k-y*U+x*T+_*R-M*S+v*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/I;return t[0]=(o*k-l*U+c*T)*Q,t[1]=(s*U-n*k-r*T)*Q,t[2]=(g*v-A*M+p*_)*Q,t[3]=(h*M-f*v-d*_)*Q,t[4]=(l*R-a*k-c*S)*Q,t[5]=(e*k-s*R+r*S)*Q,t[6]=(A*x-m*v-p*y)*Q,t[7]=(u*v-h*x+d*y)*Q,t[8]=(a*U-o*R+c*E)*Q,t[9]=(n*R-e*U-r*E)*Q,t[10]=(m*M-g*x+p*V)*Q,t[11]=(f*x-u*M-d*V)*Q,t[12]=(o*S-a*T-l*E)*Q,t[13]=(e*T-n*S+s*E)*Q,t[14]=(g*y-m*_-A*V)*Q,t[15]=(u*_-f*y+h*V)*Q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,g=a*u,A=a*f,p=o*f,V=l*c,y=l*u,x=l*f,_=n.x,M=n.y,v=n.z;return s[0]=(1-(g+p))*_,s[1]=(d+x)*_,s[2]=(m-y)*_,s[3]=0,s[4]=(d-x)*M,s[5]=(1-(h+p))*M,s[6]=(A+V)*M,s[7]=0,s[8]=(m+y)*v,s[9]=(A-V)*v,s[10]=(1-(h+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,u=1/o,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===Un)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===br)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===Un)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===br)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new z,Gn=new qt,np=new z(0,0,0),ip=new z(1,1,1),Fi=new z,ma=new z,_n=new z,ru=new qt,au=new ei,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sp=0,ou=new z,Cs=new ei,di=new qt,ga=new z,Ar=new z,rp=new z,ap=new ei,lu=new z(1,0,0),cu=new z(0,1,0),hu=new z(0,0,1),uu={type:"added"},op={type:"removed"},Rs={type:"childadded",child:null},jl={type:"childremoved",child:null},bn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Oi,n=new ei,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Kt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Ar,ga,this.up):di.lookAt(ga,Ar,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(di),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),jl.child=t,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bn.DEFAULT_UP=new z(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let A=e.getJointPose(g,n),p=this._getHandJoint(c,g);A!==null&&(p.matrix.fromArray(A.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=A.radius),p.visible=A!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Va={h:0,s:0,l:0};function $l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Xc(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$l(a,r,t+1/3),this.g=$l(a,r,t),this.b=$l(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return he.workingToColorSpace(ln.copy(this),t),Math.round(oe(ln.r*255,0,255))*65536+Math.round(oe(ln.g*255,0,255))*256+Math.round(oe(ln.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Mn){he.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Va);let n=_r(Ui.h,Va.h,e),s=_r(Ui.s,Va.s,e),r=_r(Ui.l,Va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Qt;Qt.NAMES=Af;var yi=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new z,Ai=new z,tc=new z,pi=new z,Is=new z,Ts=new z,fu=new z,ec=new z,nc=new z,ic=new z,sc=new Ae,rc=new Ae,ac=new Ae,Ni=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),Ai.subVectors(n,e),tc.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(Ai),l=Wn.dot(tc),c=Ai.dot(Ai),u=Ai.dot(tc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return sc.setScalar(0),rc.setScalar(0),ac.setScalar(0),sc.fromBufferAttribute(t,e),rc.fromBufferAttribute(t,n),ac.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sc,r.x),a.addScaledVector(rc,r.y),a.addScaledVector(ac,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),Ai.subVectors(t,e),Wn.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Wn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,n),Ts.subVectors(r,n),ec.subVectors(t,n);let l=Is.dot(ec),c=Ts.dot(ec);if(l<=0&&c<=0)return e.copy(n);nc.subVectors(t,s);let u=Is.dot(nc),f=Ts.dot(nc);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Is,a);ic.subVectors(t,r);let d=Is.dot(ic),m=Ts.dot(ic);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ts,o);let A=u*m-d*f;if(A<=0&&f-u>=0&&d-m>=0)return fu.subVectors(r,s),o=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(fu,o);let p=1/(A+g+h);return a=g*p,o=h*p,e.copy(n).addScaledVector(Is,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oe=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),xa.subVectors(this.max,pr),Bs.subVectors(t.a,pr),Fs.subVectors(t.b,pr),Us.subVectors(t.c,pr),Di.subVectors(Fs,Bs),Li.subVectors(Us,Fs),ns.subVectors(Bs,Us);let e=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-ns.z,ns.y,Di.z,0,-Di.x,Li.z,0,-Li.x,ns.z,0,-ns.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-ns.y,ns.x,0];return!oc(e,Bs,Fs,Us,xa)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,Bs,Fs,Us,xa))?!1:(ya.crossVectors(Di,Li),e=[ya.x,ya.y,ya.z],oc(e,Bs,Fs,Us,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new z,new z,new z,new z,new z,new z,new z,new z],Xn=new z,va=new Oe,Bs=new z,Fs=new z,Us=new z,Di=new z,Li=new z,ns=new z,pr=new z,xa=new z,ya=new z,is=new z;function oc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),u=n.dot(is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Vi=cp();function cp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function hp(i){Math.abs(i)>65504&&Xt("DataUtils.toHalfFloat(): Value out of range."),i=oe(i,-65504,65504),Vi.floatView[0]=i;let t=Vi.uint32View[0],e=t>>23&511;return Vi.baseTable[e]+((t&8388607)>>Vi.shiftTable[e])}function up(i){let t=i>>10;return Vi.uint32View[0]=Vi.mantissaTable[Vi.offsetTable[t]+(i&1023)]+Vi.exponentTable[t],Vi.floatView[0]}var os=class{static toHalfFloat(t){return hp(t)}static fromHalfFloat(t){return up(t)}},Ne=new z,_a=new Wt,fp=0,Me=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=of,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ff(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):df(t,this.array)}};var Cr=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rr=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},dp=new Oe,mr=new z,lc=new z,Fe=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(lc)),this.expandByPoint(mr.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ap=0,Bn=new qt,cc=new bn,Ds=new z,En=new Oe,gr=new Oe,qe=new z,_e=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(LA(t)?Rr:Cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return cc.lookAt(t),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(En.min,gr.min),En.expandByPoint(qe),qe.addVectors(En.max,gr.max),En.expandByPoint(qe)):(En.expandByPoint(gr.min),En.expandByPoint(gr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qe.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),qe.add(Ds)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Me(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let S=0;S<n.count;S++)o[S]=new z,l[S]=new z;let u=new z,f=new z,h=new z,d=new Wt,m=new Wt,g=new Wt,A=new z,p=new z;function V(S,R,T){c[S]=c[R]=c[T]=1,u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,T),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,T),f.sub(u),h.sub(u),m.sub(d),g.sub(d);let U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(A.copy(f).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(U),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(U),o[S].add(A),o[R].add(A),o[T].add(A),l[S].add(p),l[R].add(p),l[T].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let S=0,R=y.length;S<R;++S){let T=y[S],U=T.start,k=T.count;for(let I=U,Q=U+k;I<Q;I+=3)V(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let x=new z,_=new z,M=new z,v=new z;function E(S){M.fromBufferAttribute(s,S),v.copy(M);let R=o[S];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),_.crossVectors(v,R);let U=_.dot(l[S])<0?-1:1;a.setXYZW(S,x.x,x.y,x.z,U)}for(let S=0,R=n.count;S<R;++S)c[S]&&E(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,f=new z;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),g=t.getX(h+1),A=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,A),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let g=0,A=l.length;g<A;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*u;for(let p=0;p<u;p++)h[m++]=c[d++]}return new Me(h,u,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hc=new z,pp=new z,mp=new Kt,Yn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hc.subVectors(n,e).cross(pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mp.getNormalMatrix(t),s=this.coplanarPoint(hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gp=0,Qi=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Xi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=bc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new z,uc=new z,Ea=new z,Ma=new z,qs=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uc.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ea),o=Ma.dot(this.direction),l=-Ma.dot(Ea),c=Ma.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let g=1/u;f*=g,h*=g,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uc).addScaledVector(Ea,h),d}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,m=e.x-a.x,g=e.y-a.y,A=e.z-a.z,p=n.x-a.x,V=n.y-a.y,y=n.z-a.z,x=Math.abs(l),_=Math.abs(c),M=Math.abs(u),v,E,S,R,T,U,k,I,Q,O,L,j;if(x>=_&&x>=M?(S=l,U=f,Q=m,j=p,l>=0?(v=c,E=u,R=h,T=d,k=g,I=A,O=V,L=y):(v=u,E=c,R=d,T=h,k=A,I=g,O=y,L=V)):_>=M?(S=c,U=h,Q=g,j=V,c>=0?(v=u,E=l,R=d,T=f,k=A,I=m,O=y,L=p):(v=l,E=u,R=f,T=d,k=m,I=A,O=p,L=y)):(S=u,U=d,Q=A,j=y,u>=0?(v=l,E=c,R=f,T=h,k=m,I=g,O=p,L=V):(v=c,E=l,R=h,T=f,k=g,I=m,O=V,L=p)),S===0)return null;let G=v/S,Z=E/S,tt=1/S,dt=R-G*U,wt=T-Z*U,P=k-G*Q,B=I-Z*Q,H=O-G*j,et=L-Z*j,J=H*B-et*P,lt=dt*et-wt*H,Gt=P*wt-B*dt;if(s){if(J<0||lt<0||Gt<0)return null}else if((J<0||lt<0||Gt<0)&&(J>0||lt>0||Gt>0))return null;let xt=J+lt+Gt;if(xt===0)return null;let jt=tt*(J*U+lt*Q+Gt*j);return(xt>0?jt<0:jt>0)?null:this.at(jt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},du=new qt,ss=new qs,ba=new Fe,Au=new z,wa=new z,Sa=new z,Ca=new z,fc=new z,Ra=new z,pu=new z,Ia=new z,ae=class extends bn{constructor(t=new _e,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(fc.fromBufferAttribute(f,t),a?Ra.addScaledVector(fc,u):Ra.addScaledVector(fc.sub(e),u))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(ba.containsPoint(ss.origin)===!1&&(ss.intersectSphere(ba,Au)===null||ss.origin.distanceToSquared(Au)>(t.far-t.near)**2))&&(du.copy(r).invert(),ss.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){let A=h[m],p=a[A.materialIndex],V=Math.max(A.start,d.start),y=Math.min(o.count,Math.min(A.start+A.count,d.start+d.count));for(let x=V,_=y;x<_;x+=3){let M=o.getX(x),v=o.getX(x+1),E=o.getX(x+2);s=Ta(this,p,t,n,c,u,f,M,v,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=A.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let A=m,p=g;A<p;A+=3){let V=o.getX(A),y=o.getX(A+1),x=o.getX(A+2);s=Ta(this,a,t,n,c,u,f,V,y,x),s&&(s.faceIndex=Math.floor(A/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){let A=h[m],p=a[A.materialIndex],V=Math.max(A.start,d.start),y=Math.min(l.count,Math.min(A.start+A.count,d.start+d.count));for(let x=V,_=y;x<_;x+=3){let M=x,v=x+1,E=x+2;s=Ta(this,p,t,n,c,u,f,M,v,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=A.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let A=m,p=g;A<p;A+=3){let V=A,y=A+1,x=A+2;s=Ta(this,a,t,n,c,u,f,V,y,x),s&&(s.faceIndex=Math.floor(A/3),e.push(s))}}}};function Vp(i,t,e,n,s,r,a,o){let l;if(t.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ni,o),l===null)return null;Ia.copy(o),Ia.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ia);return c<e.near||c>e.far?null:{distance:c,point:Ia.clone(),object:i}}function Ta(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,wa),i.getVertexPosition(l,Sa),i.getVertexPosition(c,Ca);let u=Vp(i,t,e,n,wa,Sa,Ca,pu);if(u){let f=new z;Ni.getBarycoord(pu,wa,Sa,Ca,f),s&&(u.uv=Ni.getInterpolatedAttribute(s,o,l,c,f,new Wt)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,o,l,c,f,new Wt)),a&&(u.normal=Ni.getInterpolatedAttribute(a,o,l,c,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};Ni.getNormal(wa,Sa,Ca,h.normal),u.face=h,u.barycoord=f}return u}var Vn=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Je,u=Je,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new qt,mu=new qt,Ba=[],gu=new Oe,vp=new qt,Vr=new ae,vr=new Fe,ls=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new en(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),gu.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),vr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),mu.multiplyMatrices(n,Ls),Vr.matrixWorld=mu,Vr.raycast(t,Ba);for(let a=0,o=Ba.length;a<o;a++){let l=Ba[a];l.instanceId=r,l.object=this,e.push(l)}Ba.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new en(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(s*this.count),s,this.count,ii,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rs=new Fe,xp=new Wt(.5,.5),Fa=new z,Dn=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],g=r[9],A=r[10],p=r[11],V=r[12],y=r[13],x=r[14],_=r[15];if(s[0].setComponents(c-a,d-u,p-m,_-V).normalize(),s[1].setComponents(c+a,d+u,p+m,_+V).normalize(),s[2].setComponents(c+o,d+f,p+g,_+y).normalize(),s[3].setComponents(c-o,d-f,p-g,_-y).normalize(),n)s[4].setComponents(l,h,A,x).normalize(),s[5].setComponents(c-l,d-h,p-A,_-x).normalize();else if(s[4].setComponents(c-l,d-h,p-A,_-x).normalize(),e===Un)s[5].setComponents(c+l,d+h,p+A,_+x).normalize();else if(e===br)s[5].setComponents(l,h,A,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=xp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vu=new qt,$a=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Dn),n[s].setFromProjectionMatrix(Vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Dn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var to=class extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vu=new qt,gc=new qs,Ua=new Fe,Da=new z,_i=class extends bn{constructor(t=new _e,e=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;vu.copy(s).invert(),gc.copy(t.ray).applyMatrix4(vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,g=d;m<g;m++){let A=c.getX(m);Da.fromBufferAttribute(f,A),xu(Da,A,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,g=d;m<g;m++)Da.fromBufferAttribute(f,m),xu(Da,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xu(i,t,e,n,s,r,a){let o=gc.distanceSqToPoint(i);if(o<e){let l=new z;gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ir=class extends gn{constructor(t=[],e=ds,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var wn=class extends gn{constructor(t,e,n=pn,s,r,a,o=Je,l=Je,c,u=xi,f=1){if(u!==xi&&u!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends wn{constructor(t,e=pn,n=ds,s,r,a=Je,o=Je,l,c=xi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Br=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Js=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function m(g,A,p,V,y,x,_,M,v,E,S){let R=x/v,T=_/E,U=x/2,k=_/2,I=M/2,Q=v+1,O=E+1,L=0,j=0,G=new z;for(let Z=0;Z<O;Z++){let tt=Z*T-k;for(let dt=0;dt<Q;dt++){let wt=dt*R-U;G[g]=wt*V,G[A]=tt*y,G[p]=I,c.push(G.x,G.y,G.z),G[g]=0,G[A]=0,G[p]=M>0?1:-1,u.push(G.x,G.y,G.z),f.push(dt/v),f.push(1-Z/E),L+=1}}for(let Z=0;Z<E;Z++)for(let tt=0;tt<v;tt++){let dt=h+tt+Q*Z,wt=h+tt+Q*(Z+1),P=h+(tt+1)+Q*(Z+1),B=h+(tt+1)+Q*Z;l.push(dt,wt,B),l.push(wt,P,B),j+=6}o.addGroup(d,j,S),d+=j,h+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fr=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,u=new Wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ur=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,g=[],A=n/2,p=0;V(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function V(){let x=new z,_=new z,M=0,v=(e-t)/n;for(let E=0;E<=r;E++){let S=[],R=E/r,T=R*(e-t)+t;for(let U=0;U<=s;U++){let k=U/s,I=k*l+o,Q=Math.sin(I),O=Math.cos(I);_.x=T*Q,_.y=-R*n+A,_.z=T*O,f.push(_.x,_.y,_.z),x.set(Q,v,O).normalize(),h.push(x.x,x.y,x.z),d.push(k,1-R),S.push(m++)}g.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){let R=g[S][E],T=g[S+1][E],U=g[S+1][E+1],k=g[S][E+1];(t>0||S!==0)&&(u.push(R,T,k),M+=3),(e>0||S!==r-1)&&(u.push(T,U,k),M+=3)}c.addGroup(p,M,0),p+=M}function y(x){let _=m,M=new Wt,v=new z,E=0,S=x===!0?t:e,R=x===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,A*R,0),h.push(0,R,0),d.push(.5,.5),m++;let T=m;for(let U=0;U<=s;U++){let I=U/s*l+o,Q=Math.cos(I),O=Math.sin(I);v.x=S*O,v.y=A*R,v.z=S*Q,f.push(v.x,v.y,v.z),h.push(0,R,0),M.x=Q*.5+.5,M.y=O*.5*R+.5,d.push(M.x,M.y),m++}for(let U=0;U<s;U++){let k=_+U,I=T+U;x===!0?u.push(I,I+1,k):u.push(I+1,I,k),E+=3}c.addGroup(p,E,x===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Dr=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(V){let y=new z,x=new z,_=new z;for(let M=0;M<e.length;M+=3)d(e[M+0],y),d(e[M+1],x),d(e[M+2],_),l(y,x,_,V)}function l(V,y,x,_){let M=_+1,v=[];for(let E=0;E<=M;E++){v[E]=[];let S=V.clone().lerp(x,E/M),R=y.clone().lerp(x,E/M),T=M-E;for(let U=0;U<=T;U++)U===0&&E===M?v[E][U]=S:v[E][U]=S.clone().lerp(R,U/T)}for(let E=0;E<M;E++)for(let S=0;S<2*(M-E)-1;S++){let R=Math.floor(S/2);S%2===0?(h(v[E][R+1]),h(v[E+1][R]),h(v[E][R])):(h(v[E][R+1]),h(v[E+1][R+1]),h(v[E+1][R]))}}function c(V){let y=new z;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(V),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){let V=new z;for(let y=0;y<r.length;y+=3){V.x=r[y+0],V.y=r[y+1],V.z=r[y+2];let x=A(V)/2/Math.PI+.5,_=p(V)/Math.PI+.5;a.push(x,1-_)}m(),f()}function f(){for(let V=0;V<a.length;V+=6){let y=a[V+0],x=a[V+2],_=a[V+4],M=Math.max(y,x,_),v=Math.min(y,x,_);M>.9&&v<.1&&(y<.2&&(a[V+0]+=1),x<.2&&(a[V+2]+=1),_<.2&&(a[V+4]+=1))}}function h(V){r.push(V.x,V.y,V.z)}function d(V,y){let x=V*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){let V=new z,y=new z,x=new z,_=new z,M=new Wt,v=new Wt,E=new Wt;for(let S=0,R=0;S<r.length;S+=9,R+=6){V.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),M.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),_.copy(V).add(y).add(x).divideScalar(3);let T=A(_);g(M,R+0,V,T),g(v,R+2,y,T),g(E,R+4,x,T)}}function g(V,y,x,_){_<0&&V.x===1&&(a[y]=V.x-1),x.x===0&&x.z===0&&(a[y]=_/2/Math.PI+.5)}function A(V){return Math.atan2(V.z,-V.x)}function p(V){return Math.atan2(-V.y,Math.sqrt(V.x*V.x+V.z*V.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var cs=class i extends Dr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Lr=class i extends Dr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Sn=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],m=[],g=[],A=[];for(let p=0;p<u;p++){let V=p*h-a;for(let y=0;y<c;y++){let x=y*f-r;m.push(x,-V,0),g.push(0,0,1),A.push(y/o),A.push(1-p/l)}}for(let p=0;p<l;p++)for(let V=0;V<o;V++){let y=V+c*p,x=V+c*(p+1),_=V+1+c*(p+1),M=V+1+c*p;d.push(y,x,M),d.push(x,_,M)}this.setIndex(d),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(g,3)),this.setAttribute("uv",new ue(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=ps(i[e]);for(let s in n)t[s]=n[s]}return t}function yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var pf={clone:ps,merge:hn},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},eo=class extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var no=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},io=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function La(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},so=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=t,o=2*e-n;break;case mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:a=t,l=2*n-e;break;case mc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),g=m*m,A=g*m,p=-h*A+2*h*g-h*m,V=(1+h)*A+(-1.5-2*h)*g+(-.5+h)*m+1,y=(-1-d)*A+(1.5+d)*g+.5*m,x=d*A-d*g;for(let _=0;_!==o;++_)r[_]=p*a[u+_]+V*a[c+_]+y*a[l+_]+x*a[f+_];return r}},ro=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},ao=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oo=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-e)/(s-e),g=1-m;for(let A=0;A!==o;++A)r[A]=a[c+A]*g+a[l+A]*m;return r}let h=o*2,d=t-1;for(let m=0;m!==o;++m){let g=a[c+m],A=a[l+m],p=d*h+m*2,V=f[p],y=f[p+1],x=t*h+m*2,_=u[x],M=u[x+1],v=bp(n,e,V,_,s);r[m]=mf(v,g,y,M,A)}return r}};function mf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=mf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Mp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),La(t.settings)&&(n.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new so(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;La(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;La(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&PA(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let g=e[f+m];if(g!==e[h+m]||g!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,La(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Eu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ja;var Hi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Er;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};lo.prototype.ValueTypeName="color";var co=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};co.prototype.ValueTypeName="number";var ho=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pr=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Er;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="vector";var fo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gf=new fo,Ao=class{constructor(t){this.manager=t!==void 0?t:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=new z,Na=new ei,$n=new z,Nr=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,Na,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Na,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Pa,Na,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Na,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new z,Mu=new Wt,bu=new Wt,tn=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,bu),e.subVectors(bu,Mu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wi=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var qn=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ns=-90,Os=1,Ks=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Ns,Os,t,e);s.layers=this.layers,this.add(s);let r=new tn(Ns,Os,t,e);r.layers=this.layers,this.add(r);let a=new tn(Ns,Os,t,e);a.layers=this.layers,this.add(a);let o=new tn(Ns,Os,t,e);o.layers=this.layers,this.add(o);let l=new tn(Ns,Os,t,e);l.layers=this.layers,this.add(l);let c=new tn(Ns,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;t.isWebGLRenderer===!0?A=t.state.buffers.depth.getReversed():A=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},po=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kc="\\[\\]\\.:\\/",wp=new RegExp("["+Kc+"]","g"),Zc="[^"+Kc+"]",Sp="[^"+Kc.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Zc),Rp=/(WCOD+)?/.source.replace("WCOD",Sp),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),Bp=new RegExp("^"+Cp+Rp+Ip+Tp+"$"),Fp=["material","materials","bones","map"],Vc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wp,"")}static parseTrackName(t){let e=Bp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Vc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k2=new Float32Array(1);var wu=new qt,Or=class{constructor(t,e,n=0,s=1/0){this.ray=new qs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wu),this}intersectObject(t,e=!0,n=[]){return vc(t,this,n,e),n.sort(Su),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vc(t[s],this,n,e);return n.sort(Su),n}};function Su(i,t){return i.distance-t.distance}function vc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)vc(r[a],t,e,!0)}}var xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function jc(i,t,e,n){let s=Up(n);switch(e){case Oc:return i*t;case ii:return i*t/s.components*s.byteLength;case _o:return i*t/s.components*s.byteLength;case Nn:return i*t*2/s.components*s.byteLength;case Eo:return i*t*2/s.components*s.byteLength;case Qc:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Mo:return i*t*4/s.components*s.byteLength;case kr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:case Co:return Math.max(i,16)*Math.max(t,8)/4;case bo:case So:return Math.max(i,8)*Math.max(t,8)/2;case Ro:case Io:case Bo:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:case Xr:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Ko:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yr:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(i){switch(i){case Ze:case Dc:return{byteLength:1,components:1};case $s:case Lc:case cn:return{byteLength:2,components:1};case xo:case yo:return{byteLength:2,components:4};case pn:case vo:case Pn:return{byteLength:4,components:1};case Pc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Of(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lp(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],g=f[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++h,f[h]=g)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let g=f[d];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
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
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zm=`#ifdef USE_MORPHNORMALS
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
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,w0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,re={alphahash_fragment:Pp,alphahash_pars_fragment:Np,alphamap_fragment:Op,alphamap_pars_fragment:Qp,alphatest_fragment:zp,alphatest_pars_fragment:kp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:Yp,beginnormal_vertex:qp,bsdfs:Jp,iridescence_fragment:Kp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:fm,colorspace_pars_fragment:dm,envmap_fragment:Am,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Cm,envmap_vertex:Vm,fog_vertex:vm,fog_pars_vertex:xm,fog_fragment:ym,fog_pars_fragment:_m,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Mm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:wm,lights_pars_begin:Sm,lights_toon_fragment:Rm,lights_toon_pars_fragment:Im,lights_phong_fragment:Tm,lights_phong_pars_fragment:Bm,lights_physical_fragment:Fm,lights_physical_pars_fragment:Um,lights_fragment_begin:Dm,lights_fragment_maps:Lm,lights_fragment_end:Pm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:km,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:qm,morphinstance_vertex:Jm,morphcolor_vertex:Km,morphnormal_vertex:Zm,morphtarget_pars_vertex:jm,morphtarget_vertex:$m,normal_fragment_begin:t0,normal_fragment_maps:e0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:h0,packing:u0,premultiplied_alpha_fragment:f0,project_vertex:d0,dithering_fragment:A0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:v0,shadowmap_vertex:x0,shadowmask_pars_fragment:y0,skinbase_vertex:_0,skinning_pars_vertex:E0,skinning_vertex:M0,skinnormal_vertex:b0,specularmap_fragment:w0,specularmap_pars_fragment:S0,tonemapping_fragment:C0,tonemapping_pars_fragment:R0,transmission_fragment:I0,transmission_pars_fragment:T0,uv_pars_fragment:B0,uv_pars_vertex:F0,uv_vertex:U0,worldpos_vertex:D0,background_vert:L0,background_frag:P0,backgroundCube_vert:N0,backgroundCube_frag:O0,cube_vert:Q0,cube_frag:z0,depth_vert:k0,depth_frag:H0,distance_vert:G0,distance_frag:W0,equirect_vert:X0,equirect_frag:Y0,linedashed_vert:q0,linedashed_frag:J0,meshbasic_vert:K0,meshbasic_frag:Z0,meshlambert_vert:j0,meshlambert_frag:$0,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:Ag,sprite_frag:pg},bt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ri={basic:{uniforms:hn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:hn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:hn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:hn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:hn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:hn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:hn([bt.points,bt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:hn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:hn([bt.common,bt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:hn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:hn([bt.sprite,bt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:hn([bt.common,bt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:hn([bt.lights,bt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ri.physical={uniforms:hn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var el={r:0,b:0,g:0},mg=new qt,Qf=new Kt;Qf.set(-1,0,0,0,1,0,0,0,1);function gg(i,t,e,n,s,r){let a=new Qt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function d(V){let y=V.isScene===!0?V.background:null;if(y&&y.isTexture){let x=V.backgroundBlurriness>0;y=t.get(y,x)}return y}function m(V){let y=!1,x=d(V);x===null?A(a,o):x&&x.isColor&&(A(x,1),y=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(V,y){let x=d(y);x&&x.isCubeTexture?(c===void 0&&(c=new ae(new Js(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:ps(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qf),c.material.toneMapped=he.getTransfer(x.colorSpace)!==ye,(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),V.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ae(new Sn(2,2),new fe({name:"BackgroundMaterial",uniforms:ps(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),V.unshift(l,l.geometry,l.material,0,0,null))}function A(V,y){V.getRGB(el,Jc(i)),e.buffers.color.setClear(el.r,el.g,el.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(V,y=1){a.set(V),o=y,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(V){o=V,A(a,o)},render:m,addToRenderList:g,dispose:p}}function Vg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(T,U,k,I,Q){let O=!1,L=f(T,I,k,U);r!==L&&(r=L,c(r.object)),O=d(T,I,k,Q),O&&m(T,I,k,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,x(T,U,k,I),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function f(T,U,k,I){let Q=I.wireframe===!0,O=n[U.id];O===void 0&&(O={},n[U.id]=O);let L=T.isInstancedMesh===!0?T.id:0,j=O[L];j===void 0&&(j={},O[L]=j);let G=j[k.id];G===void 0&&(G={},j[k.id]=G);let Z=G[Q];return Z===void 0&&(Z=h(l()),G[Q]=Z),Z}function h(T){let U=[],k=[],I=[];for(let Q=0;Q<e;Q++)U[Q]=0,k[Q]=0,I[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:I,object:T,attributes:{},index:null}}function d(T,U,k,I){let Q=r.attributes,O=U.attributes,L=0,j=k.getAttributes();for(let G in j)if(j[G].location>=0){let tt=Q[G],dt=O[G];if(dt===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(dt=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(dt=T.instanceColor)),tt===void 0||tt.attribute!==dt||dt&&tt.data!==dt.data)return!0;L++}return r.attributesNum!==L||r.index!==I}function m(T,U,k,I){let Q={},O=U.attributes,L=0,j=k.getAttributes();for(let G in j)if(j[G].location>=0){let tt=O[G];tt===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(tt=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(tt=T.instanceColor));let dt={};dt.attribute=tt,tt&&tt.data&&(dt.data=tt.data),Q[G]=dt,L++}r.attributes=Q,r.attributesNum=L,r.index=I}function g(){let T=r.newAttributes;for(let U=0,k=T.length;U<k;U++)T[U]=0}function A(T){p(T,0)}function p(T,U){let k=r.newAttributes,I=r.enabledAttributes,Q=r.attributeDivisors;k[T]=1,I[T]===0&&(i.enableVertexAttribArray(T),I[T]=1),Q[T]!==U&&(i.vertexAttribDivisor(T,U),Q[T]=U)}function V(){let T=r.newAttributes,U=r.enabledAttributes;for(let k=0,I=U.length;k<I;k++)U[k]!==T[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function y(T,U,k,I,Q,O,L){L===!0?i.vertexAttribIPointer(T,U,k,Q,O):i.vertexAttribPointer(T,U,k,I,Q,O)}function x(T,U,k,I){g();let Q=I.attributes,O=k.getAttributes(),L=U.defaultAttributeValues;for(let j in O){let G=O[j];if(G.location>=0){let Z=Q[j];if(Z===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),Z!==void 0){let tt=Z.normalized,dt=Z.itemSize,wt=t.get(Z);if(wt===void 0)continue;let P=wt.buffer,B=wt.type,H=wt.bytesPerElement,et=B===i.INT||B===i.UNSIGNED_INT||Z.gpuType===vo;if(Z.isInterleavedBufferAttribute){let J=Z.data,lt=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Gt=Z.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let xt=0;xt<G.locationSize;xt++)p(G.location+xt,J.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<G.locationSize;xt++)A(G.location+xt);i.bindBuffer(i.ARRAY_BUFFER,P);for(let xt=0;xt<G.locationSize;xt++)y(G.location+xt,dt/G.locationSize,B,tt,lt*H,(Gt+dt/G.locationSize*xt)*H,et)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)p(G.location+J,Z.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<G.locationSize;J++)A(G.location+J);i.bindBuffer(i.ARRAY_BUFFER,P);for(let J=0;J<G.locationSize;J++)y(G.location+J,dt/G.locationSize,B,tt,dt*H,dt/G.locationSize*J*H,et)}}else if(L!==void 0){let tt=L[j];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(G.location,tt);break;case 3:i.vertexAttrib3fv(G.location,tt);break;case 4:i.vertexAttrib4fv(G.location,tt);break;default:i.vertexAttrib1fv(G.location,tt)}}}}V()}function _(){S();for(let T in n){let U=n[T];for(let k in U){let I=U[k];for(let Q in I){let O=I[Q];for(let L in O)u(O[L].object),delete O[L];delete I[Q]}}delete n[T]}}function M(T){if(n[T.id]===void 0)return;let U=n[T.id];for(let k in U){let I=U[k];for(let Q in I){let O=I[Q];for(let L in O)u(O[L].object),delete O[L];delete I[Q]}}delete n[T.id]}function v(T){for(let U in n){let k=n[U];for(let I in k){let Q=k[I];if(Q[T.id]===void 0)continue;let O=Q[T.id];for(let L in O)u(O[L].object),delete O[L];delete Q[T.id]}}}function E(T){for(let U in n){let k=n[U],I=T.isInstancedMesh===!0?T.id:0,Q=k[I];if(Q!==void 0){for(let O in Q){let L=Q[O];for(let j in L)u(L[j].object),delete L[j];delete Q[O]}delete k[I],Object.keys(k).length===0&&delete n[U]}}}function S(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:A,disableUnusedAttributes:V}}function vg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Kn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ze&&v!==Pn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Xt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),V=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:A,maxAttributes:p,maxVertexUniforms:V,maxVaryings:y,maxFragmentUniforms:x,maxSamples:_,samples:M}}function yg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Yn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,g=f.clipIntersection,A=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!A)r?u(null):c();else{let V=r?0:n,y=V*4,x=p.clippingState||null;l.value=x,x=u(m,h,y,d);for(let _=0;_!==y;++_)x[_]=e[_];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=V}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,m){let g=f!==null?f.length:0,A=null;if(g!==0){if(A=l.value,m!==!0||A===null){let p=d+g*4,V=h.matrixWorldInverse;o.getNormalMatrix(V),(A===null||A.length<p)&&(A=new Float32Array(p));for(let y=0,x=d;y!==g;++y,x+=4)a.copy(f[y]).applyMatrix4(V,o),a.normal.toArray(A,x),A[x+3]=a.constant}l.value=A,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,A}}var jr=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:hs});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=be),new Ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vf=256,_g=3,Eg=20,zf=256,kf=16,Mg=3,bg=new z,wg=new Qt,il=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new ae(new Js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=bg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(wg));let A=new Ks(n,s,u);return A.position.copy(o),A.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,t.background=g,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vf,Yc(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===js?this._setSize(t.image.length===0?Vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vf(t,!1,!1),n=Math.log2(t)-_g;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ds||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=Cg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Mg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function vf(i,t,e){return new jr(i,{minFilter:Jn,generateMipmaps:t,type:cn,colorSpace:as,depthBuffer:e})}function $r(i,t,e){return new fe({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:An,blending:hs,depthTest:!1,depthWrite:!1})}function Sg(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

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
	`)}function Cg(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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

		#define SAMPLES ${Eg}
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
	`)}function xf(){return $r("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yf(){return $r("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ig(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===mo||d===go)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let g=new jr(m.height);return g.fromEquirectangularTexture(i,h),t.set(h,g),h.addEventListener("dispose",c),o(g.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===mo||d===go,g=d===ds||d===js;if(m||g){let A=e.get(h),p=A!==void 0?A.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new il(i)),A=m?n.fromEquirectangular(h,A):n.fromCubemap(h,A),A.texture.pmremVersion=h.pmremVersion,e.set(h,A),A.texture;if(A!==void 0)return A.texture;{let V=h.image;return m&&V&&V.height>0||g&&V&&l(V)?(n===null&&(n=new il(i)),A=m?n.fromEquirectangular(h):n.fromCubemap(h),A.texture.pmremVersion=h.pmremVersion,e.set(h,A),h.addEventListener("dispose",u),A.texture):null}}}return h}function o(h,d){return d===mo?h.mapping=ds:d===go&&(h.mapping=js),h}function l(h){let d=0,m=6;for(let g=0;g<m;g++)h[g]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Tg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xr("WebGLRenderer: "+n+" extension not supported."),s}}}function Bg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let A in m.attributes)t.remove(m.attributes[A]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function u(m){let g=m.attributes;for(let A in g)t.update(g[A],i.ARRAY_BUFFER)}function f(m){let g=m.index,A=m.attributes.position,p=0;if(A===void 0)return;let V=g!==null?g.array.length:A.array.length/3-1,y=A.count>=65535?Rr:Cr,x=new y(Math.ceil(V/3)*6,1),_=x.array;if(g!==null){let v=g.array;p=g.version;for(let E=0,S=0;E<V;E+=3){let R=v[E+0],T=v[E+1],U=v[E+2];_[S++]=R,_[S++]=T,_[S++]=T,_[S++]=U,_[S++]=U,_[S++]=R}}else{p=A.version;for(let v=0,E=0;v<V;v+=3){let S=v+0,R=v+1,T=v+2;_[E++]=S,_[E++]=R,_[E++]=R,_[E++]=T,_[E++]=T,_[E++]=S}}x.version=p;let M=r.get(m);M&&t.remove(M),r.set(m,x)}function h(m){let g=r.get(m);if(g){let A=m.index;A!==null&&g.version<A.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Fg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let g=0;for(let A=0;A<d;A++)g+=h[A];e.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ug(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dg(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let S=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,A=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],V=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let x=o.attributes.position.count*y,_=1;x>t.maxTextureSize&&(_=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*_*4*f),v=new Sr(M,x,_,f);v.type=Pn,v.needsUpdate=!0;let E=y*4;for(let R=0;R<f;R++){let T=A[R],U=p[R],k=V[R],I=x*_*4*R;for(let Q=0;Q<T.count;Q++){let O=Q*E;d===!0&&(s.fromBufferAttribute(T,Q),M[I+O+0]=s.x,M[I+O+1]=s.y,M[I+O+2]=s.z,M[I+O+3]=0),m===!0&&(s.fromBufferAttribute(U,Q),M[I+O+4]=s.x,M[I+O+5]=s.y,M[I+O+6]=s.z,M[I+O+7]=0),g===!0&&(s.fromBufferAttribute(k,Q),M[I+O+8]=s.x,M[I+O+9]=s.y,M[I+O+10]=s.z,M[I+O+11]=k.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new Wt(x,_)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Lg(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Pg={[Sc]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Ic]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function Ng(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new _e;u.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ue([0,2,0,0,2,0],2));let f=new eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ae(u,f),d=new Wi(-1,1,1,-1,0,1),m=null,g=null,A=!1,p,V=null,y=[],x=!1;this.setSize=function(_,M){a.setSize(_,M),o!==null&&o.setSize(_,M),l!==null&&l.setSize(_,M);for(let v=0;v<y.length;v++){let E=y[v];E.setSize&&E.setSize(_,M)}},this.setEffects=function(_){y=_,x=y.length>0&&y[0].isRenderPass===!0;let M=a.width,v=a.height;y.length>0&&o===null&&(o=new Ke(M,v,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(M,v,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&y.some(S=>S.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new wn(M,v),r===!0&&(c.format=Ei,c.type=As)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let S=0;S<y.length;S++){let R=y[S];R.setSize&&R.setSize(M,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(_,M){if(A||_.toneMapping===Ln&&y.length===0)return!1;if(V=M,M!==null){let v=M.width,E=M.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return x===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=Ln,!0},this.hasRenderPass=function(){return x},this.end=function(_,M){_.toneMapping=p,A=!0;let v=a,E=o;for(let S=0;S<y.length;S++){let R=y[S];R.enabled!==!1&&(R.render(_,E,v,M),R.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(m!==_.outputColorSpace||g!==_.toneMapping){m=_.outputColorSpace,g=_.toneMapping,f.defines={},he.getTransfer(m)===ye&&(f.defines.SRGB_TRANSFER="");let S=Pg[g];S&&(f.defines[S]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,_.setRenderTarget(V),_.render(h,d),V=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Hf=new gn,Gf=new wn(1,1),Wf=new Tr(1),Xf=new Sr,Yf=new ja,qf=new Ir,_f=[],Ef=[],Mf=new Float32Array(16),bf=new Float32Array(9),wf=new Float32Array(4);function nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rl(i,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),ke(e,n)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),ke(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),ke(e,n)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function al(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function t1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(Gf):r=Hf,e.setTexture2D(t||r,s)}function e1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yf,s)}function n1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(Wf):r=qf,e.setTextureCube(t||r,s)}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xf,s)}function s1(i){switch(i){case 5126:return Og;case 35664:return Qg;case 35665:return zg;case 35666:return kg;case 35674:return Hg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return Yg;case 35668:case 35672:return qg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return Zg;case 36295:return jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function r1(i,t){i.uniform1fv(this.addr,t)}function a1(i,t){let e=nr(t,this.size,2);i.uniform2fv(this.addr,e)}function o1(i,t){let e=nr(t,this.size,3);i.uniform3fv(this.addr,e)}function l1(i,t){let e=nr(t,this.size,4);i.uniform4fv(this.addr,e)}function c1(i,t){let e=nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h1(i,t){let e=nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u1(i,t){let e=nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f1(i,t){i.uniform1iv(this.addr,t)}function d1(i,t){i.uniform2iv(this.addr,t)}function A1(i,t){i.uniform3iv(this.addr,t)}function p1(i,t){i.uniform4iv(this.addr,t)}function m1(i,t){i.uniform1uiv(this.addr,t)}function g1(i,t){i.uniform2uiv(this.addr,t)}function V1(i,t){i.uniform3uiv(this.addr,t)}function v1(i,t){i.uniform4uiv(this.addr,t)}function x1(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=al(Gf):a=Hf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function y1(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yf,r[a])}function _1(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=al(Wf):a=qf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function E1(i,t,e){let n=this.cache,s=t.length,r=rl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xf,r[a])}function M1(i){switch(i){case 5126:return r1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return A1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return V1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return E1}}var eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s1(e.type)}},nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M1(e.type)}},ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function Sf(i,t){i.seq.push(t),i.map[t.id]=t}function b1(i,t,e){let n=i.name,s=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),a=$c.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sf(e,c===void 0?new eh(o,i,t):new nh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ih(o),Sf(e,f)),e=f}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);b1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w1=37297,S1=0;function C1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rf=new Kt;function R1(i){he._getMatrix(Rf,he.workingColorSpace,i);let t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Mr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C1(i.getShaderSource(t),o)}else return r}function I1(i,t){let e=R1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var T1={[Sc]:"Linear",[Cc]:"Reinhard",[Rc]:"Cineon",[Ic]:"ACESFilmic",[Bc]:"AgX",[Fc]:"Neutral",[Tc]:"Custom"};function B1(i,t){let e=T1[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nl=new z;function F1(){he.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),t=nl.y.toFixed(4),e=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function D1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zr(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(P1,N1)}function N1(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sh(e)}var O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(O1,Q1)}function Q1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var z1={[Qr]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function k1(i){return z1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H1={[js]:"ENVMAP_MODE_REFRACTION"};function G1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W1={[wc]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function X1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W1[i.combine]||"ENVMAP_BLENDING_NONE"}function Y1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=k1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=G1(e),f=X1(e),h=U1(e),d=D1(r),m=s.createProgram(),g,A,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zr).join(`
`),g.length>0&&(g+=`
`),A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zr).join(`
`),A.length>0&&(A+=`
`)):(g=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),A=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?re.tonemapping_pars_fragment:"",e.toneMapping!==Ln?B1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,I1("linearToOutputTexel",e.outputColorSpace),F1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),a=sh(a),a=Tf(a,e),a=Bf(a,e),o=sh(o),o=Tf(o,e),o=Bf(o,e),a=Ff(a),o=Ff(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let V=p+g+a,y=p+A+o,x=Cf(s,s.VERTEX_SHADER,V),_=Cf(s,s.FRAGMENT_SHADER,y);s.attachShader(m,x),s.attachShader(m,_),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(x)||"",k=s.getShaderInfoLog(_)||"",I=T.trim(),Q=U.trim(),O=k.trim(),L=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,x,_);else{let G=If(s,x,"vertex"),Z=If(s,_,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+G+`
`+Z)}else I!==""?Xt("WebGLProgram: Program Info Log:",I):(Q===""||O==="")&&(j=!1);j&&(R.diagnostics={runnable:L,programLog:I,vertexShader:{log:Q,prefix:g},fragmentShader:{log:O,prefix:A}})}s.deleteShader(x),s.deleteShader(_),v=new er(s,m),E=L1(s,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,w1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=_,this}var q1=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ah(t),e.set(t,n)),n}},ah=class{constructor(t){this.id=q1++,this.code=t,this.usedTimes=0}};function J1(i){return i===Nn||i===Xr||i===Yr}function K1(i,t,e,n,s,r){let a=new Xs,o=new rh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,E,S,R,T,U){let k=R.fog,I=T.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,L=t.get(v.envMap||Q,O),j=h[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Xt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,tt=Z!==void 0?Z.length:0,dt=0;I.morphAttributes.position!==void 0&&(dt=1),I.morphAttributes.normal!==void 0&&(dt=2),I.morphAttributes.color!==void 0&&(dt=3);let wt,P,B,H;if(j){let Mt=ri[j];wt=Mt.vertexShader,P=Mt.fragmentShader}else{wt=v.vertexShader,P=v.fragmentShader;let Mt=o.getVertexShaderStage(v),Ee=o.getFragmentShaderStage(v);o.update(v,Mt,Ee),B=Mt.id,H=Ee.id}let et=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),lt=T.isInstancedMesh===!0,Gt=T.isBatchedMesh===!0,xt=!!v.map,jt=!!v.matcap,kt=!!L,Pt=kt&&L.isPMREMTexture===!0,$t=!!v.aoMap,xe=!!v.lightMap,Le=!!v.bumpMap&&v.wireframe===!1,me=!!v.normalMap,Re=!!v.displacementMap,de=!!v.emissiveMap,at=!!v.metalnessMap,ht=!!v.roughnessMap,At=v.anisotropy>0,F=v.clearcoat>0,zt=v.diffuseRoughness>0,Yt=v.dispersion>0,te=v.retroreflectivity>0,ct=v.iridescence>0,ee=v.sheen>0,ot=v.transmission>0,Rt=At&&!!v.anisotropyMap,C=F&&!!v.clearcoatMap,b=F&&!!v.clearcoatNormalMap,X=F&&!!v.clearcoatRoughnessMap,ut=zt&&!!v.diffuseRoughnessMap,rt=ct&&!!v.iridescenceMap,mt=ct&&!!v.iridescenceThicknessMap,_t=ee&&!!v.sheenColorMap,nt=ee&&!!v.sheenRoughnessMap,it=!!v.specularMap,Vt=!!v.specularColorMap,D=!!v.specularIntensityMap,st=ot&&!!v.transmissionMap,$=ot&&!!v.thicknessMap,vt=!!v.gradientMap,pt=!!v.alphaMap,gt=v.alphaTest>0,Nt=!!v.alphaHash,se=!!v.extensions,ft=Ln;v.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Ht=Pt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ie={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:wt,fragmentShader:P,defines:v.defines,customVertexShaderID:B,customFragmentShaderID:H,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Gt,batchingColor:Gt&&T._colorsTexture!==null,instancing:lt,instancingColor:lt&&T.instanceColor!==null,instancingMorph:lt&&T.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:xt,matcap:jt,envMap:kt,envMapMode:kt&&L.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Ht.length-1:null,envMapSize:Pt?Ht[0].width:null,aoMap:$t,lightMap:xe,bumpMap:Le,normalMap:me,displacementMap:Re,emissiveMap:de,normalMapObjectSpace:me&&v.normalMapType===$u,normalMapTangentSpace:me&&v.normalMapType===zc,packedNormalMap:me&&v.normalMapType===zc&&J1(v.normalMap.format),metalnessMap:at,roughnessMap:ht,anisotropy:At,anisotropyMap:Rt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:zt,diffuseRoughnessMap:ut,dispersion:Yt,retroreflection:te,iridescence:ct,iridescenceMap:rt,iridescenceThicknessMap:mt,sheen:ee,sheenColorMap:_t,sheenRoughnessMap:nt,specularMap:it,specularColorMap:Vt,specularIntensityMap:D,transmission:ot,transmissionMap:st,thicknessMap:$,gradientMap:vt,opaque:v.transparent===!1&&v.blending===Xi&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:gt,alphaHash:Nt,combine:v.combine,mapUv:xt&&d(v.map.channel),aoMapUv:$t&&d(v.aoMap.channel),lightMapUv:xe&&d(v.lightMap.channel),bumpMapUv:Le&&d(v.bumpMap.channel),normalMapUv:me&&d(v.normalMap.channel),displacementMapUv:Re&&d(v.displacementMap.channel),emissiveMapUv:de&&d(v.emissiveMap.channel),metalnessMapUv:at&&d(v.metalnessMap.channel),roughnessMapUv:ht&&d(v.roughnessMap.channel),anisotropyMapUv:Rt&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(v.sheenRoughnessMap.channel),specularMapUv:it&&d(v.specularMap.channel),specularColorMapUv:Vt&&d(v.specularColorMap.channel),specularIntensityMapUv:D&&d(v.specularIntensityMap.channel),transmissionMapUv:st&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:pt&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(me||At),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(xt||pt),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:dt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:U.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:xt&&v.map.isVideoTexture===!0&&he.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:de&&v.emissiveMap.isVideoTexture===!0&&he.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qe,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:se&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&v.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function g(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let S in v.defines)E.push(S),E.push(v.defines[S]);return v.isRawShaderMaterial===!1&&(A(E,v),p(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function A(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function p(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function V(v){let E=h[v.type],S;if(E){let R=ri[E];S=pf.clone(R.uniforms)}else S=v.uniforms;return S}function y(v,E){let S=u.get(E);return S!==void 0?++S.usedTimes:(S=new Y1(i,E,v,s),c.push(S),u.set(E,S)),S}function x(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function _(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:V,acquireProgram:y,releaseProgram:x,releaseShaderCache:_,programs:c,dispose:M}}function Z1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function j1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,g,A,p){let V=i[t];return V===void 0?(V={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:g,renderOrder:h.renderOrder,z:A,group:p},i[t]=V):(V.id=h.id,V.object=h,V.geometry=d,V.material=m,V.materialVariant=a(h),V.groupOrder=g,V.renderOrder=h.renderOrder,V.z=A,V.group=p),t++,V}function l(h,d,m,g,A,p,V){V.reversedDepth===!0&&(A=-A);let y=o(h,d,m,g,A,p);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(h,d,m,g,A,p){let V=o(h,d,m,g,A,p);m.transmission>0?n.unshift(V):m.transparent===!0?s.unshift(V):e.unshift(V)}function u(h,d){e.length>1&&e.sort(h||j1),n.length>1&&n.sort(d||Df),s.length>1&&s.sort(d||Df)}function f(){for(let h=t,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function $1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lf,i.set(n,[a])):s>=r.length?(a=new Lf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function tV(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Qt};break;case"SpotLight":e={position:new z,direction:new z,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function eV(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nV=0;function iV(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sV(i){let t=new tV,e=eV(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new qt,a=new qt;function o(c){let u=0,f=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,m=0,g=0,A=0,p=0,V=0,y=0,x=0,_=0,M=0,v=0,E=0,S=0,R=0;c.sort(iV);for(let U=0,k=c.length;U<k;U++){let I=c[U],Q=I.color,O=I.intensity,L=I.distance,j=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Nn?j=I.shadow.map.texture:j=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=Q.r*O,f+=Q.g*O,h+=Q.b*O;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],O);R++}else if(I.isSunLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,tt=e.get(I);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=j;let dt=Z.getViewportCount();for(let wt=0;wt<dt;wt++)n.sunShadowMatrix[g+wt]=Z.getMatrix(wt),n.sunShadowCascade[g+wt]=Z._cascadeData[wt];g+=dt,m++}n.sun[d]=G,d++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,tt=e.get(I);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,n.directionalShadow[A]=tt,n.directionalShadowMap[A]=j,n.directionalShadowMatrix[A]=I.shadow.matrix,_++}n.directional[A]=G,A++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(Q).multiplyScalar(O),G.distance=L,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[V]=G;let Z=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,Z.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[V]=Z.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,n.spotShadow[V]=tt,n.spotShadowMap[V]=j,v++}V++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(Q).multiplyScalar(O),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=G,y++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Z=I.shadow,tt=e.get(I);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,tt.shadowCameraNear=Z.camera.near,tt.shadowCameraFar=Z.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=I.shadow.matrix,M++}n.point[p]=G,p++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(O),G.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[x]=G,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let T=n.hash;(T.sunLength!==d||T.directionalLength!==A||T.pointLength!==p||T.spotLength!==V||T.rectAreaLength!==y||T.hemiLength!==x||T.numSunShadows!==m||T.numDirectionalShadows!==_||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==E||T.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=A,n.spot.length=V,n.rectArea.length=y,n.point.length=p,n.hemi.length=x,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,T.sunLength=d,T.directionalLength=A,T.pointLength=p,T.spotLength=V,T.rectAreaLength=y,T.hemiLength=x,T.numSunShadows=m,T.numDirectionalShadows=_,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=E,T.numLightProbes=R,n.version=nV++)}function l(c,u){let f=0,h=0,d=0,m=0,g=0,A=0,p=u.matrixWorldInverse;for(let V=0,y=c.length;V<y;V++){let x=c[V];if(x.isSunLight){let _=n.sun[f];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),f++}else if(x.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(x.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let _=n.hemi[A];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),A++}}}return{setup:o,setupView:l,state:n}}function Pf(i){let t=new sV(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function rV(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pf(i),t.set(s,[o])):r>=a.length?(o=new Pf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var aV=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oV=`uniform sampler2D shadow_pass;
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
}`,lV=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],cV=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Nf=new qt,Kr=new z,th=new z;function hV(i,t,e){let n=new Dn,s=new Wt,r=new Wt,a=new Ae,o=new no,l=new io,c={},u=e.maxTextureSize,f={[ni]:An,[An]:ni,[Qe]:Qe},h=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:aV,fragmentShader:oV}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new _e;m.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ae(m,h),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let p=this.type;this.render=function(M,v,E){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||M.length===0)return;this.type===Iu&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);let S=i.getRenderTarget(),R=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),U=i.state;U.setBlending(hs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=p!==this.type;k&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Q=>Q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Q=M.length;I<Q;I++){let O=M[I],L=O.shadow;if(L===void 0){Xt("WebGLShadowMap:",O,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let j=L.getFrameExtents();s.multiply(j),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,L.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||k===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Zs){if(O.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Ke(s.x,s.y,{format:Nn,type:cn,minFilter:be,magFilter:be,generateMipmaps:!1}),L.map.texture.name=O.name+".shadowMap",L.map.depthTexture=new wn(s.x,s.y,Pn),L.map.depthTexture.name=O.name+".shadowMapDepth",L.map.depthTexture.format=xi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Je,L.map.depthTexture.magFilter=Je}else O.isPointLight?(L.map=new jr(s.x),L.map.depthTexture=new Tr(s.x,pn)):(L.map=new Ke(s.x,s.y),L.map.depthTexture=new wn(s.x,s.y,pn)),L.map.depthTexture.name=O.name+".shadowMap",L.map.depthTexture.format=xi,this.type===Qr?(L.map.depthTexture.compareFunction=G?kc:qr,L.map.depthTexture.minFilter=be,L.map.depthTexture.magFilter=be):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Je,L.map.depthTexture.magFilter=Je);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let Z=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();O.isPointLight!==!0&&L.updateMatrices(O,E);let tt=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:E.layers;for(let dt=0;dt<Z;dt++){let wt=L.getCamera(dt);if(O.isPointLight){let P=L.camera,B=L.matrix,H=O.distance||P.far;H!==P.far&&(P.far=H,P.updateProjectionMatrix()),Kr.setFromMatrixPosition(O.matrixWorld),P.position.copy(Kr),th.copy(P.position),th.add(lV[dt]),P.up.copy(cV[dt]),P.lookAt(th),P.updateMatrixWorld(),B.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Nf.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Nf,P.coordinateSystem,P.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(L.map),i.clear());let P=L.getViewport(dt);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),U.viewport(a)}n=L.getFrustum(dt),x(v,E,wt,O,tt,this.type)}L.isPointLightShadow!==!0&&this.type===Zs&&V(L,E),L.needsUpdate=!1}p=this.type,A.needsUpdate=!1,i.setRenderTarget(S,R,T)};function V(M,v){let E=t.update(g);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ke(s.x,s.y,{format:Nn,type:cn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,E,h,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,E,d,g,null)}function y(M,v,E,S){let R=null,T=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)R=T;else if(R=E.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=R.uuid,k=v.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let Q=I[k];Q===void 0&&(Q=R.clone(),I[k]=Q,v.addEventListener("dispose",_)),R=Q}if(R.visible=v.visible,R.wireframe=v.wireframe,S===Zs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=E}return R}function x(M,v,E,S,R,T){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===Zs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let I=t.update(M),Q=M.material;if(Array.isArray(Q)){let O=I.groups;for(let L=0,j=O.length;L<j;L++){let G=O[L],Z=Q[G.materialIndex];if(Z&&Z.visible){let tt=y(M,Z,S,T);M.onBeforeShadow(i,M,v,E,I,tt,G),i.renderBufferDirect(E,null,I,tt,M,G),M.onAfterShadow(i,M,v,E,I,tt,G)}}}else if(Q.visible){let O=y(M,Q,S,T);M.onBeforeShadow(i,M,v,E,I,O,null),i.renderBufferDirect(E,null,I,O,M,null),M.onAfterShadow(i,M,v,E,I,O,null)}}let k=M.children;for(let I=0,Q=k.length;I<Q;I++)x(k[I],v,E,S,R,T)}function _(M){M.target.removeEventListener("dispose",_);for(let E in c){let S=c[E],R=M.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}function uV(i,t){function e(){let D=!1,st=new Ae,$=null,vt=new Ae(0,0,0,0);return{setMask:function(pt){$!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),$=pt)},setLocked:function(pt){D=pt},setClear:function(pt,gt,Nt,se,ft){ft===!0&&(pt*=se,gt*=se,Nt*=se),st.set(pt,gt,Nt,se),vt.equals(st)===!1&&(i.clearColor(pt,gt,Nt,se),vt.copy(st))},reset:function(){D=!1,$=null,vt.set(-1,0,0,0)}}}function n(){let D=!1,st=!1,$=null,vt=null,pt=null;return{setReversed:function(gt){if(st!==gt){let Nt=t.get("EXT_clip_control");gt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),st=gt;let se=pt;pt=null,this.setClear(se)}},getReversed:function(){return st},setTest:function(gt){gt?J(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(gt){$!==gt&&!D&&(i.depthMask(gt),$=gt)},setFunc:function(gt){if(st&&(gt=uf[gt]),vt!==gt){switch(gt){case za:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=gt}},setLocked:function(gt){D=gt},setClear:function(gt){pt!==gt&&(pt=gt,st&&(gt=1-gt),i.clearDepth(gt))},reset:function(){D=!1,$=null,vt=null,pt=null,st=!1}}}function s(){let D=!1,st=null,$=null,vt=null,pt=null,gt=null,Nt=null,se=null,ft=null;return{setTest:function(Ht){D||(Ht?J(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(Ht){st!==Ht&&!D&&(i.stencilMask(Ht),st=Ht)},setFunc:function(Ht,ie,Mt){($!==Ht||vt!==ie||pt!==Mt)&&(i.stencilFunc(Ht,ie,Mt),$=Ht,vt=ie,pt=Mt)},setOp:function(Ht,ie,Mt){(gt!==Ht||Nt!==ie||se!==Mt)&&(i.stencilOp(Ht,ie,Mt),gt=Ht,Nt=ie,se=Mt)},setLocked:function(Ht){D=Ht},setClear:function(Ht){ft!==Ht&&(i.clearStencil(Ht),ft=Ht)},reset:function(){D=!1,st=null,$=null,vt=null,pt=null,gt=null,Nt=null,se=null,ft=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],g=null,A=!1,p=null,V=null,y=null,x=null,_=null,M=null,v=null,E=new Qt(0,0,0),S=0,R=!1,T=null,U=null,k=null,I=null,Q=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,j=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=j>=2);let Z=null,tt={},dt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),P=new Ae().fromArray(dt),B=new Ae().fromArray(wt);function H(D,st,$,vt){let pt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(D,gt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<$;Nt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(st+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return gt}let et={};et[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(zs),Le(!1),me(yc),J(i.CULL_FACE),$t(hs);function J(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function lt(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Gt(D,st){return h[D]!==st?(i.bindFramebuffer(D,st),h[D]=st,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=st),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=st),!0):!1}function xt(D,st){let $=m,vt=!1;if(D){$=d.get(st),$===void 0&&($=[],d.set(st,$));let pt=D.textures;if($.length!==pt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Nt=pt.length;gt<Nt;gt++)$[gt]=i.COLOR_ATTACHMENT0+gt;$.length=pt.length,vt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,vt=!0);vt&&i.drawBuffers($)}function jt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let kt={[fs]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};kt[Uu]=i.MIN,kt[Du]=i.MAX;let Pt={[Lu]:i.ZERO,[Pu]:i.ONE,[Nu]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[Yu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(D,st,$,vt,pt,gt,Nt,se,ft,Ht){if(D===hs){A===!0&&(lt(i.BLEND),A=!1);return}if(A===!1&&(J(i.BLEND),A=!0),D!==Tu){if(D!==p||Ht!==R){if((V!==fs||_!==fs)&&(i.blendEquation(i.FUNC_ADD),V=fs,_=fs),Ht)switch(D){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",D);break}else switch(D){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _c:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",D);break}y=null,x=null,M=null,v=null,E.set(0,0,0),S=0,p=D,R=Ht}return}pt=pt||st,gt=gt||$,Nt=Nt||vt,(st!==V||pt!==_)&&(i.blendEquationSeparate(kt[st],kt[pt]),V=st,_=pt),($!==y||vt!==x||gt!==M||Nt!==v)&&(i.blendFuncSeparate(Pt[$],Pt[vt],Pt[gt],Pt[Nt]),y=$,x=vt,M=gt,v=Nt),(se.equals(E)===!1||ft!==S)&&(i.blendColor(se.r,se.g,se.b,ft),E.copy(se),S=ft),p=D,R=!1}function xe(D,st){D.side===Qe?lt(i.CULL_FACE):J(i.CULL_FACE);let $=D.side===An;st&&($=!$),Le($),D.blending===Xi&&D.transparent===!1?$t(hs):$t(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let vt=D.stencilWrite;o.setTest(vt),vt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),de(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(D){T!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),T=D)}function me(D){D!==Cu?(J(i.CULL_FACE),D!==U&&(D===yc?i.cullFace(i.BACK):D===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),U=D}function Re(D){D!==k&&(L&&i.lineWidth(D),k=D)}function de(D,st,$){D?(J(i.POLYGON_OFFSET_FILL),(I!==st||Q!==$)&&(I=st,Q=$,a.getReversed()&&(st=-st,$=-$),i.polygonOffset(st,$))):lt(i.POLYGON_OFFSET_FILL)}function at(D){D?J(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function ht(D){D===void 0&&(D=i.TEXTURE0+O-1),Z!==D&&(i.activeTexture(D),Z=D)}function At(D,st,$){$===void 0&&(Z===null?$=i.TEXTURE0+O-1:$=Z);let vt=tt[$];vt===void 0&&(vt={type:void 0,texture:void 0},tt[$]=vt),(vt.type!==D||vt.texture!==st)&&(Z!==$&&(i.activeTexture($),Z=$),i.bindTexture(D,st||et[D]),vt.type=D,vt.texture=st)}function F(){let D=tt[Z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function te(){try{i.texSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function ct(){try{i.texSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Rt(){try{i.texStorage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function C(){try{i.texStorage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function b(){try{i.texImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function X(){try{i.texImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function ut(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function rt(D,st){f[D]!==st&&(i.pixelStorei(D,st),f[D]=st)}function mt(D){P.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),P.copy(D))}function _t(D){B.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),B.copy(D))}function nt(D,st){let $=c.get(st);$===void 0&&($=new WeakMap,c.set(st,$));let vt=$.get(D);vt===void 0&&(vt=i.getUniformBlockIndex(st,D.name),i.uniformBlockBinding(st,vt,vt),$.set(D,vt))}function it(D,st,$){let pt=c.get(st).get(D);l[pt]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,$),l[pt]=$)}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,tt={},h={},l={},d=new WeakMap,m=[],g=null,A=!1,p=null,V=null,y=null,x=null,_=null,M=null,v=null,E=new Qt(0,0,0),S=0,R=!1,T=null,U=null,k=null,I=null,Q=null,P.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:lt,bindFramebuffer:Gt,drawBuffers:xt,useProgram:jt,setBlending:$t,setMaterial:xe,setFlipSided:Le,setCullFace:me,setLineWidth:Re,setPolygonOffset:de,setScissorTest:at,activeTexture:ht,bindTexture:At,unbindTexture:F,compressedTexImage2D:zt,compressedTexImage3D:Yt,texImage2D:b,texImage3D:X,pixelStorei:rt,getParameter:ut,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:Rt,texStorage3D:C,texSubImage2D:te,texSubImage3D:ct,compressedTexSubImage2D:ee,compressedTexSubImage3D:ot,scissor:mt,viewport:_t,reset:Vt}}function fV(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,g=new FinalizationRegistry(C=>m.delete(C)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return A?new OffscreenCanvas(C,b):wr("canvas")}function V(C,b,X){let ut=1,rt=Rt(C);if((rt.width>X||rt.height>X)&&(ut=X/Math.max(rt.width,rt.height)),ut<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let mt=Math.floor(ut*rt.width),_t=Math.floor(ut*rt.height);h===void 0&&(h=p(mt,_t));let nt=b?p(mt,_t):h;return nt.width=mt,nt.height=_t,nt.getContext("2d").drawImage(C,0,0,mt,_t),Xt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+mt+"x"+_t+")."),nt}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function y(C){return C.generateMipmaps}function x(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,b,X,ut,rt,mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _t;ut&&(_t=t.get("EXT_texture_norm16"),_t||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=b;if(b===i.RED&&(X===i.FLOAT&&(nt=i.R32F),X===i.HALF_FLOAT&&(nt=i.R16F),X===i.UNSIGNED_BYTE&&(nt=i.R8),X===i.UNSIGNED_SHORT&&_t&&(nt=_t.R16_EXT),X===i.SHORT&&_t&&(nt=_t.R16_SNORM_EXT)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.R8UI),X===i.UNSIGNED_SHORT&&(nt=i.R16UI),X===i.UNSIGNED_INT&&(nt=i.R32UI),X===i.BYTE&&(nt=i.R8I),X===i.SHORT&&(nt=i.R16I),X===i.INT&&(nt=i.R32I)),b===i.RG&&(X===i.FLOAT&&(nt=i.RG32F),X===i.HALF_FLOAT&&(nt=i.RG16F),X===i.UNSIGNED_BYTE&&(nt=i.RG8),X===i.UNSIGNED_SHORT&&_t&&(nt=_t.RG16_EXT),X===i.SHORT&&_t&&(nt=_t.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RG8UI),X===i.UNSIGNED_SHORT&&(nt=i.RG16UI),X===i.UNSIGNED_INT&&(nt=i.RG32UI),X===i.BYTE&&(nt=i.RG8I),X===i.SHORT&&(nt=i.RG16I),X===i.INT&&(nt=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),X===i.UNSIGNED_INT&&(nt=i.RGB32UI),X===i.BYTE&&(nt=i.RGB8I),X===i.SHORT&&(nt=i.RGB16I),X===i.INT&&(nt=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),X===i.UNSIGNED_INT&&(nt=i.RGBA32UI),X===i.BYTE&&(nt=i.RGBA8I),X===i.SHORT&&(nt=i.RGBA16I),X===i.INT&&(nt=i.RGBA32I)),b===i.RGB&&(X===i.UNSIGNED_SHORT&&_t&&(nt=_t.RGB16_EXT),X===i.SHORT&&_t&&(nt=_t.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),b===i.RGBA){let it=mt?Mr:he.getTransfer(rt);X===i.FLOAT&&(nt=i.RGBA32F),X===i.HALF_FLOAT&&(nt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(nt=it===ye?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&_t&&(nt=_t.RGBA16_EXT),X===i.SHORT&&_t&&(nt=_t.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(C,b){let X;return C?b===null||b===pn||b===As?X=i.DEPTH24_STENCIL8:b===Pn?X=i.DEPTH32F_STENCIL8:b===$s&&(X=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===pn||b===As?X=i.DEPTH_COMPONENT24:b===Pn?X=i.DEPTH_COMPONENT32F:b===$s&&(X=i.DEPTH_COMPONENT16),X}function E(C,b){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Je&&C.minFilter!==be?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function S(C){let b=new WeakRef(C);n.get(C).__ref=b,m.add(b),g.register(C,b,b)}function R(C){let b=n.get(C).__ref;b!==void 0&&(m.delete(b),g.unregister(b))}function T(C){k(C.target)}function U(C){I(C.target)}function k(C){C.removeEventListener("dispose",T),R(C),O(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function I(C){C.removeEventListener("dispose",U),R(C),j(C)}function Q(){for(let C of m){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):k(b))}m.clear(),f.clear()}function O(C){let b=n.get(C);if(b.__webglInit===void 0)return;let X=C.source,ut=d.get(X);if(ut){let rt=ut[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&L(C),Object.keys(ut).length===0&&d.delete(X)}n.remove(C)}function L(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let X=C.source,ut=d.get(X);delete ut[b.__cacheKey],a.memory.textures--}function j(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&k(X),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let mt=0;mt<b.__webglFramebuffer[rt].length;mt++)i.deleteFramebuffer(b.__webglFramebuffer[rt][mt]);else i.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[rt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ut=C.textures;for(let rt=0,mt=ut.length;rt<mt;rt++){let _t=n.get(ut[rt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(ut[rt])}n.remove(C)}let G=0;function Z(){G=0}function tt(){return G}function dt(C){G=C}function wt(){let C=G;return C>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function P(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){let X=n.get(C);if(C.isVideoTexture&&ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let ut=C.image;if(ut===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(X,C,b);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function H(C,b){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){xe(X,C,b);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function et(C,b){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){xe(X,C,b);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function J(C,b){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Le(X,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let lt={[ks]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Gt={[Je]:i.NEAREST,[Zu]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[be]:i.LINEAR,[Vo]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},xt={[ef]:i.NEVER,[Hc]:i.ALWAYS,[nf]:i.LESS,[qr]:i.LEQUAL,[sf]:i.EQUAL,[kc]:i.GEQUAL,[rf]:i.GREATER,[af]:i.NOTEQUAL};function jt(C,b){if(b.type===Pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===be||b.magFilter===Vo||b.magFilter===zr||b.magFilter===Jn||b.minFilter===be||b.minFilter===Vo||b.minFilter===zr||b.minFilter===Jn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,lt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,lt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,lt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Gt[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Gt[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,xt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Je||b.minFilter!==zr&&b.minFilter!==Jn||b.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function kt(C,b){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T),S(b));let ut=b.source,rt=d.get(ut);rt===void 0&&(rt={},d.set(ut,rt));let mt=P(b);if(mt!==C.__cacheKey){rt[mt]===void 0&&(rt[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[mt].usedTimes++;let _t=rt[C.__cacheKey];_t!==void 0&&(rt[C.__cacheKey].usedTimes--,_t.usedTimes===0&&L(b)),C.__cacheKey=mt,C.__webglTexture=rt[mt].texture}return X}function Pt(C,b,X){return Math.floor(Math.floor(C/X)/b)}function $t(C,b,X,ut){let mt=C.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,X,ut,b.data);else{mt.sort((D,st)=>D.start-st.start);let _t=0;for(let D=1;D<mt.length;D++){let st=mt[_t],$=mt[D],vt=st.start+st.count,pt=Pt($.start,b.width,4),gt=Pt(st.start,b.width,4);$.start<=vt+1&&pt===gt&&Pt($.start+$.count-1,b.width,4)===pt?st.count=Math.max(st.count,$.start+$.count-st.start):(++_t,mt[_t]=$)}mt.length=_t+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),Vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let D=0,st=mt.length;D<st;D++){let $=mt[D],vt=Math.floor($.start/4),pt=Math.ceil($.count/4),gt=vt%b.width,Nt=Math.floor(vt/b.width),se=pt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Nt,se,ft,X,ut,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}function xe(C,b,X){let ut=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ut=i.TEXTURE_3D);let rt=kt(C,b),mt=b.source;e.bindTexture(ut,C.__webglTexture,i.TEXTURE0+X);let _t=n.get(mt);if(mt.version!==_t.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ft=he.getPrimaries(he.workingColorSpace),Ht=b.colorSpace===Mi?null:he.getPrimaries(b.colorSpace),ie=b.colorSpace===Mi||ft===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let it=V(b.image,!1,s.maxTextureSize);it=ot(b,it);let Vt=r.convert(b.format,b.colorSpace),D=r.convert(b.type),st=M(b.internalFormat,Vt,D,b.normalized,b.colorSpace,b.isVideoTexture);jt(ut,b);let $,vt=b.mipmaps,pt=b.isVideoTexture!==!0,gt=_t.__version===void 0||rt===!0,Nt=mt.dataReady,se=E(b,it);if(b.isDepthTexture)st=v(b.format===Ei,b.type),gt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,Vt,D,null));else if(b.isDataTexture)if(vt.length>0){pt&&gt&&e.texStorage2D(i.TEXTURE_2D,se,st,vt[0].width,vt[0].height);for(let ft=0,Ht=vt.length;ft<Ht;ft++)$=vt[ft],pt?Nt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,$.width,$.height,Vt,D,$.data):e.texImage2D(i.TEXTURE_2D,ft,st,$.width,$.height,0,Vt,D,$.data);b.generateMipmaps=!1}else pt?(gt&&e.texStorage2D(i.TEXTURE_2D,se,st,it.width,it.height),Nt&&$t(b,it,Vt,D)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,Vt,D,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){pt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,st,vt[0].width,vt[0].height,it.depth);for(let ft=0,Ht=vt.length;ft<Ht;ft++)if($=vt[ft],b.format!==Kn)if(Vt!==null)if(pt){if(Nt)if(b.layerUpdates.size>0){let ie=jc($.width,$.height,b.format,b.type);for(let Mt of b.layerUpdates){let Ee=$.data.subarray(Mt*ie/$.data.BYTES_PER_ELEMENT,(Mt+1)*ie/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Mt,$.width,$.height,1,Vt,Ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,$.width,$.height,it.depth,Vt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,st,$.width,$.height,it.depth,0,$.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,$.width,$.height,it.depth,Vt,D,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,st,$.width,$.height,it.depth,0,Vt,D,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{pt&&gt&&e.texStorage2D(i.TEXTURE_2D,se,st,vt[0].width,vt[0].height);for(let ft=0,Ht=vt.length;ft<Ht;ft++)$=vt[ft],b.format!==Kn?Vt!==null?pt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,$.width,$.height,Vt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,st,$.width,$.height,0,$.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Nt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,$.width,$.height,Vt,D,$.data):e.texImage2D(i.TEXTURE_2D,ft,st,$.width,$.height,0,Vt,D,$.data)}else if(b.isDataArrayTexture)if(pt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,st,it.width,it.height,it.depth),Nt)if(b.layerUpdates.size>0){let ft=jc(it.width,it.height,b.format,b.type);for(let Ht of b.layerUpdates){let ie=it.data.subarray(Ht*ft/it.data.BYTES_PER_ELEMENT,(Ht+1)*ft/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,it.width,it.height,1,Vt,D,ie)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Vt,D,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,Vt,D,it.data);else if(b.isData3DTexture)pt?(gt&&e.texStorage3D(i.TEXTURE_3D,se,st,it.width,it.height,it.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Vt,D,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,Vt,D,it.data);else if(b.isFramebufferTexture){if(gt)if(pt)e.texStorage2D(i.TEXTURE_2D,se,st,it.width,it.height);else{let ft=it.width,Ht=it.height;for(let ie=0;ie<se;ie++)e.texImage2D(i.TEXTURE_2D,ie,st,ft,Ht,0,Vt,D,null),ft>>=1,Ht>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),it.parentNode!==ft){ft.appendChild(it),f.add(b),ft.onpaint=Ht=>{let ie=Ht.changedElements;for(let Mt of f)ie.includes(Mt.image)&&(Mt.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let ie=i.RGBA,Mt=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Mt,Ee,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(pt&&gt){let ft=Rt(vt[0]);e.texStorage2D(i.TEXTURE_2D,se,st,ft.width,ft.height)}for(let ft=0,Ht=vt.length;ft<Ht;ft++)$=vt[ft],pt?Nt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Vt,D,$):e.texImage2D(i.TEXTURE_2D,ft,st,Vt,D,$);b.generateMipmaps=!1}else if(pt){if(gt){let ft=Rt(it);e.texStorage2D(i.TEXTURE_2D,se,st,ft.width,ft.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,D,it)}else e.texImage2D(i.TEXTURE_2D,0,st,Vt,D,it);y(b)&&b.mipmapsAutoUpdate===!0&&x(ut),_t.__version=mt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Le(C,b,X){if(b.image.length!==6)return;let ut=kt(C,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let mt=n.get(rt);if(rt.version!==mt.__version||ut===!0){e.activeTexture(i.TEXTURE0+X);let _t=he.getPrimaries(he.workingColorSpace),nt=b.colorSpace===Mi?null:he.getPrimaries(b.colorSpace),it=b.colorSpace===Mi||_t===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Vt=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,st=[];for(let Mt=0;Mt<6;Mt++)!Vt&&!D?st[Mt]=V(b.image[Mt],!0,s.maxCubemapSize):st[Mt]=D?b.image[Mt].image:b.image[Mt],st[Mt]=ot(b,st[Mt]);let $=st[0],vt=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),gt=M(b.internalFormat,vt,pt,b.normalized,b.colorSpace),Nt=b.isVideoTexture!==!0,se=mt.__version===void 0||ut===!0,ft=rt.dataReady,Ht=E(b,$);jt(i.TEXTURE_CUBE_MAP,b);let ie;if(b.isDepthTexture){if(gt=v(b.format===Ei,b.type),se)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,$.width,$.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,$.width,$.height,0,vt,pt,null)}else if(Vt){Nt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,gt,$.width,$.height);for(let Mt=0;Mt<6;Mt++){ie=st[Mt].mipmaps;for(let Ee=0;Ee<ie.length;Ee++){let Xe=ie[Ee];b.format!==Kn?vt!==null?Nt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ee,0,0,Xe.width,Xe.height,vt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ee,gt,Xe.width,Xe.height,0,Xe.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ee,0,0,Xe.width,Xe.height,vt,pt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ee,gt,Xe.width,Xe.height,0,vt,pt,Xe.data)}}}else{if(ie=b.mipmaps,Nt&&se){ie.length>0&&Ht++;let Mt=Rt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,gt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(D){Nt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,st[Mt].width,st[Mt].height,vt,pt,st[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,st[Mt].width,st[Mt].height,0,vt,pt,st[Mt].data);for(let Ee=0;Ee<ie.length;Ee++){let Ti=ie[Ee].image[Mt].image;Nt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ee+1,0,0,Ti.width,Ti.height,vt,pt,Ti.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ee+1,gt,Ti.width,Ti.height,0,vt,pt,Ti.data)}}else{Nt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,vt,pt,st[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,vt,pt,st[Mt]);for(let Ee=0;Ee<ie.length;Ee++){let Xe=ie[Ee];Nt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ee+1,0,0,vt,pt,Xe.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ee+1,gt,vt,pt,Xe.image[Mt])}}}y(b)&&b.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),mt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function me(C,b,X,ut,rt,mt){let _t=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),it=M(X.internalFormat,_t,nt,X.normalized,X.colorSpace),Vt=n.get(b),D=n.get(X);if(D.__renderTarget=b,!Vt.__hasExternalTextures){let st=Math.max(1,b.width>>mt),$=Math.max(1,b.height>>mt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,mt,it,st,$,b.depth,0,_t,nt,null):e.texImage2D(rt,mt,it,st,$,0,_t,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,rt,D.__webglTexture,0,te(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,rt,D.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(C,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let ut=b.depthTexture,rt=ut&&ut.isDepthTexture?ut.type:null,mt=v(b.stencilBuffer,rt),_t=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(b),mt,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(b),mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,mt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,C)}else{let ut=b.textures;for(let rt=0;rt<ut.length;rt++){let mt=ut[rt],_t=r.convert(mt.format,mt.colorSpace),nt=r.convert(mt.type),it=M(mt.internalFormat,_t,nt,mt.normalized,mt.colorSpace);ct(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(b),it,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(b),it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(C,b,X){let ut=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(b.depthTexture);rt.__renderTarget=b;let mt=ut?b.depthTexture.image[0]:b.depthTexture.image;(!rt.__webglTexture||mt.width!==b.width||mt.height!==b.height)&&(mt.width=b.width,mt.height=b.height,b.depthTexture.needsUpdate=!0),ut?J(b.depthTexture,0):B(b.depthTexture,0);let _t=rt.__webglTexture,nt=te(b),it=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Vt=b.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===xi)ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,it,_t,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,it,_t,0);else if(b.depthTexture.format===Ei)ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,it,_t,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,it,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(C){let b=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ut=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ut){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ut.removeEventListener("dispose",rt)};ut.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=ut}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let ut=0;ut<6;ut++)de(b.__webglFramebuffer[ut],C,ut);else C.texture.mipmaps.length>0?de(b.__webglFramebuffer[0],C,0):de(b.__webglFramebuffer,C,0);else if(X){b.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ut]),b.__webglDepthbuffer[ut]===void 0)b.__webglDepthbuffer[ut]=i.createRenderbuffer(),Re(b.__webglDepthbuffer[ut],C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=b.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Re(b.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(C,b,X){let ut=n.get(C);b!==void 0&&me(ut.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&at(C)}function At(C){let b=C.texture,X=n.get(C),ut=n.get(b);C.addEventListener("dispose",U),S(C);let rt=C.textures,mt=C.isWebGLCubeRenderTarget===!0,_t=rt.length>1;if(_t||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=b.version,a.memory.textures++),mt){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(b.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let it=0;it<b.mipmaps.length;it++)X.__webglFramebuffer[nt][it]=i.createFramebuffer()}else X.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<b.mipmaps.length;nt++)X.__webglFramebuffer[nt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(_t)for(let nt=0,it=rt.length;nt<it;nt++){let Vt=n.get(rt[nt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ct(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){let it=rt[nt];X.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let Vt=r.convert(it.format,it.colorSpace),D=r.convert(it.type),st=M(it.internalFormat,Vt,D,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),$=te(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,st,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),jt(i.TEXTURE_CUBE_MAP,b);for(let nt=0;nt<6;nt++)if(b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)me(X.__webglFramebuffer[nt][it],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else me(X.__webglFramebuffer[nt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);y(b)?x(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let nt=0,it=rt.length;nt<it;nt++){let Vt=rt[nt],D=n.get(Vt),st=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(st=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,D.__webglTexture),jt(st,Vt),me(X.__webglFramebuffer,C,Vt,i.COLOR_ATTACHMENT0+nt,st,0),y(Vt)&&x(st)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,ut.__webglTexture),jt(nt,b),b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)me(X.__webglFramebuffer[it],C,b,i.COLOR_ATTACHMENT0,nt,it);else me(X.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,nt,0);y(b)?x(nt):b.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&at(C)}function F(C){let b=C.textures;for(let X=0,ut=b.length;X<ut;X++){let rt=b[X];if(y(rt)&&rt.mipmapsAutoUpdate===!0){let mt=_(C),_t=n.get(rt).__webglTexture;e.bindTexture(mt,_t),x(mt),e.unbindTexture()}}}let zt=[];function Yt(C){if(C.samples>0){if(ct(C)===!1){let b=C.textures,X=C.width,ut=C.height,rt=i.COLOR_BUFFER_BIT,mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(C),nt=b.length>1;if(nt)for(let Vt=0;Vt<b.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Vt=0;Vt<b.length;Vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Vt]);let D=n.get(b[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,X,ut,0,0,X,ut,rt,i.NEAREST),l===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+Vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&zt.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Vt=0;Vt<b.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Vt]);let D=n.get(b[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function te(C){return Math.min(s.maxSamples,C.samples)}function ct(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ee(C){let b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function ot(C,b){let X=C.colorSpace,ut=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==as&&X!==Mi&&(he.getTransfer(X)===ye?(ut!==Kn||rt!==Ze)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",X)),b}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=Z,this.getTextureUnits=tt,this.setTextureUnits=dt,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=et,this.setTextureCube=J,this.rebindTextures=ht,this.setupRenderTarget=At,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ct,this.dispose=Q}function dV(i,t){function e(n,s=Mi){let r,a=he.getTransfer(s);if(n===Ze)return i.UNSIGNED_BYTE;if(n===xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Lc)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Qc)return i.RGB;if(n===Kn)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===ii)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===Nn)return i.RG;if(n===Eo)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===kr||n===Hr||n===Gr||n===Wr)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===wo||n===So||n===Co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Io||n===To||n===Bo||n===Fo||n===Xr||n===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ro||n===Io)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bo)return r.COMPRESSED_R11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xr)return r.COMPRESSED_RG11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Do||n===Lo||n===Po||n===No||n===Oo||n===Qo||n===zo||n===ko||n===Ho||n===Go||n===Wo||n===Xo||n===Yo||n===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Ko||n===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jo||n===$o||n===Yr||n===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var AV=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pV=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fe({vertexShader:AV,fragmentShader:pV,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,g=typeof XRWebGLBinding<"u",A=new oh,p={},V=e.getContextAttributes(),y=null,x=null,_=[],M=[],v=new Wt,E=null,S=null,R=new tn;R.viewport=new Ae;let T=new tn;T.viewport=new Ae;let U=[R,T],k=new po,I=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let B=_[P];return B===void 0&&(B=new Ys,_[P]=B),B.getTargetRaySpace()},this.getControllerGrip=function(P){let B=_[P];return B===void 0&&(B=new Ys,_[P]=B),B.getGripSpace()},this.getHand=function(P){let B=_[P];return B===void 0&&(B=new Ys,_[P]=B),B.getHandSpace()};function O(P){let B=M.indexOf(P.inputSource);if(B===-1)return;let H=_[B];H!==void 0&&(H.update(P.inputSource,P.frame,c||a),H.dispatchEvent({type:P.type,data:P.inputSource}))}function L(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",j);for(let P=0;P<_.length;P++){let B=M[P];B!==null&&(M[P]=null,_[P].disconnect(B))}I=null,Q=null,A.reset();for(let P in p)delete p[P];if(t.setRenderTarget(y),d=null,h=null,f=null,s=null,x=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),S!==null){let P=S.camera;P.fov=S.fov,P.zoom=S.zoom,P.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",L),s.addEventListener("inputsourceschange",j),V.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,et=null,J=null;V.depth&&(J=V.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=V.stencil?Ei:xi,et=V.stencil?As:pn);let lt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(lt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new Ke(h.textureWidth,h.textureHeight,{format:Kn,type:Ze,depthTexture:new wn(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:V.stencil,colorSpace:t.outputColorSpace,samples:V.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let H={antialias:V.antialias,alpha:!0,depth:V.depth,stencil:V.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ke(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Ze,colorSpace:t.outputColorSpace,stencilBuffer:V.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function j(P){for(let B=0;B<P.removed.length;B++){let H=P.removed[B],et=M.indexOf(H);et>=0&&(M[et]=null,_[et].disconnect(H))}for(let B=0;B<P.added.length;B++){let H=P.added[B],et=M.indexOf(H);if(et===-1){for(let lt=0;lt<_.length;lt++)if(lt>=M.length){M.push(H),et=lt;break}else if(M[lt]===null){M[lt]=H,et=lt;break}if(et===-1)break}let J=_[et];J&&J.connect(H)}}function G(P,B){B===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(B.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let B=P.near,H=P.far;A.texture!==null&&(A.depthNear>0&&(B=A.depthNear),A.depthFar>0&&(H=A.depthFar)),k.near=T.near=R.near=B,k.far=T.far=R.far=H,(I!==k.near||Q!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,Q=k.far),k.layers.mask=P.layers.mask|6,R.layers.mask=k.layers.mask&-5,T.layers.mask=k.layers.mask&-3;let et=P.parent,J=k.cameras;G(k,et);for(let lt=0;lt<J.length;lt++)G(J[lt],et);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),S===null&&P.isPerspectiveCamera&&(S={camera:P,fov:P.fov,zoom:P.zoom}),Z(P,k,et)};function Z(P,B,H){H===null?P.matrix.copy(B.matrixWorld):(P.matrix.copy(H.matrixWorld),P.matrix.invert(),P.matrix.multiply(B.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(B.projectionMatrix),P.projectionMatrixInverse.copy(B.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Gs*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(P){l=P,h!==null&&(h.fixedFoveation=P),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=P)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(k)},this.getCameraTexture=function(P){return p[P]};let tt=null;function dt(P,B){if(u=B.getViewerPose(c||a),m=B,u!==null){let H=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let et=!1;H.length!==k.cameras.length&&(k.cameras.length=0,et=!0);for(let xt=0;xt<H.length;xt++){let jt=H[xt],kt=null;if(d!==null)kt=d.getViewport(jt);else{let $t=f.getViewSubImage(h,jt);kt=$t.viewport,xt===0&&(t.setRenderTargetTextures(x,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(x))}let Pt=U[xt];Pt===void 0&&(Pt=new tn,Pt.layers.enable(xt),Pt.viewport=new Ae,U[xt]=Pt),Pt.matrix.fromArray(jt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(jt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(kt.x,kt.y,kt.width,kt.height),xt===0&&(k.matrix.copy(Pt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),et===!0&&k.cameras.push(Pt)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let xt=f.getDepthInformation(H[0]);xt&&xt.isValid&&xt.texture&&A.init(xt,s.renderState)}if(J&&J.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let xt=0;xt<H.length;xt++){let jt=H[xt].camera;if(jt){let kt=p[jt];kt||(kt=new Br,p[jt]=kt);let Pt=f.getCameraImage(jt);kt.sourceTexture=Pt}}}}for(let H=0;H<_.length;H++){let et=M[H],J=_[H];et!==null&&J!==void 0&&J.update(et,B,c||a)}tt&&tt(P,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),m=null}let wt=new Of;wt.setAnimationLoop(dt),this.setAnimationLoop=function(P){tt=P},this.dispose=function(){}}},mV=new qt,Jf=new Kt;Jf.set(-1,0,0,0,1,0,0,0,1);function gV(i,t){function e(A,p){A.matrixAutoUpdate===!0&&A.updateMatrix(),p.value.copy(A.matrix)}function n(A,p){p.color.getRGB(A.fogColor.value,Jc(i)),p.isFog?(A.fogNear.value=p.near,A.fogFar.value=p.far):p.isFogExp2&&(A.fogDensity.value=p.density)}function s(A,p,V,y,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(A,p):p.isMeshLambertMaterial?(r(A,p),p.envMap&&(A.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(A,p),f(A,p)):p.isMeshPhongMaterial?(r(A,p),u(A,p),p.envMap&&(A.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(A,p),h(A,p),p.isMeshPhysicalMaterial&&d(A,p,x)):p.isMeshMatcapMaterial?(r(A,p),m(A,p)):p.isMeshDepthMaterial?r(A,p):p.isMeshDistanceMaterial?(r(A,p),g(A,p)):p.isMeshNormalMaterial?r(A,p):p.isLineBasicMaterial?(a(A,p),p.isLineDashedMaterial&&o(A,p)):p.isPointsMaterial?l(A,p,V,y):p.isSpriteMaterial?c(A,p):p.isShadowMaterial?(A.color.value.copy(p.color),A.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(A,p){A.opacity.value=p.opacity,p.color&&A.diffuse.value.copy(p.color),p.emissive&&A.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(A.map.value=p.map,e(p.map,A.mapTransform)),p.alphaMap&&(A.alphaMap.value=p.alphaMap,e(p.alphaMap,A.alphaMapTransform)),p.bumpMap&&(A.bumpMap.value=p.bumpMap,e(p.bumpMap,A.bumpMapTransform),A.bumpScale.value=p.bumpScale,p.side===An&&(A.bumpScale.value*=-1)),p.normalMap&&(A.normalMap.value=p.normalMap,e(p.normalMap,A.normalMapTransform),A.normalScale.value.copy(p.normalScale),p.side===An&&A.normalScale.value.negate()),p.displacementMap&&(A.displacementMap.value=p.displacementMap,e(p.displacementMap,A.displacementMapTransform),A.displacementScale.value=p.displacementScale,A.displacementBias.value=p.displacementBias),p.emissiveMap&&(A.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,A.emissiveMapTransform)),p.specularMap&&(A.specularMap.value=p.specularMap,e(p.specularMap,A.specularMapTransform)),p.alphaTest>0&&(A.alphaTest.value=p.alphaTest);let V=t.get(p),y=V.envMap,x=V.envMapRotation;y&&(A.envMap.value=y,A.envMapRotation.value.setFromMatrix4(mV.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(Jf),A.reflectivity.value=p.reflectivity,A.ior.value=p.ior,A.refractionRatio.value=p.refractionRatio),p.lightMap&&(A.lightMap.value=p.lightMap,A.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,A.lightMapTransform)),p.aoMap&&(A.aoMap.value=p.aoMap,A.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,A.aoMapTransform))}function a(A,p){A.diffuse.value.copy(p.color),A.opacity.value=p.opacity,p.map&&(A.map.value=p.map,e(p.map,A.mapTransform))}function o(A,p){A.dashSize.value=p.dashSize,A.totalSize.value=p.dashSize+p.gapSize,A.scale.value=p.scale}function l(A,p,V,y){A.diffuse.value.copy(p.color),A.opacity.value=p.opacity,A.size.value=p.size*V,A.scale.value=y*.5,p.map&&(A.map.value=p.map,e(p.map,A.uvTransform)),p.alphaMap&&(A.alphaMap.value=p.alphaMap,e(p.alphaMap,A.alphaMapTransform)),p.alphaTest>0&&(A.alphaTest.value=p.alphaTest)}function c(A,p){A.diffuse.value.copy(p.color),A.opacity.value=p.opacity,A.rotation.value=p.rotation,p.map&&(A.map.value=p.map,e(p.map,A.mapTransform)),p.alphaMap&&(A.alphaMap.value=p.alphaMap,e(p.alphaMap,A.alphaMapTransform)),p.alphaTest>0&&(A.alphaTest.value=p.alphaTest)}function u(A,p){A.specular.value.copy(p.specular),A.shininess.value=Math.max(p.shininess,1e-4)}function f(A,p){p.gradientMap&&(A.gradientMap.value=p.gradientMap)}function h(A,p){A.metalness.value=p.metalness,p.metalnessMap&&(A.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,A.metalnessMapTransform)),A.roughness.value=p.roughness,p.roughnessMap&&(A.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,A.roughnessMapTransform)),p.envMap&&(A.envMapIntensity.value=p.envMapIntensity)}function d(A,p,V){A.ior.value=p.ior,p.diffuseRoughness>0&&(A.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),p.sheen>0&&(A.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),A.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(A.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,A.sheenColorMapTransform)),p.sheenRoughnessMap&&(A.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,A.sheenRoughnessMapTransform))),p.clearcoat>0&&(A.clearcoat.value=p.clearcoat,A.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(A.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,A.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(A.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&A.clearcoatNormalScale.value.negate())),p.dispersion>0&&(A.dispersion.value=p.dispersion),p.retroreflectivity>0&&(A.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(A.iridescence.value=p.iridescence,A.iridescenceIOR.value=p.iridescenceIOR,A.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(A.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,A.iridescenceMapTransform)),p.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),p.transmission>0&&(A.transmission.value=p.transmission,A.transmissionSamplerMap.value=V.texture,A.transmissionSamplerSize.value.set(V.width,V.height),p.transmissionMap&&(A.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,A.transmissionMapTransform)),A.thickness.value=p.thickness,p.thicknessMap&&(A.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=p.attenuationDistance,A.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(A.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(A.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=p.specularIntensity,A.specularColor.value.copy(p.specularColor),p.specularColorMap&&(A.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,A.specularColorMapTransform)),p.specularIntensityMap&&(A.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,A.specularIntensityMapTransform))}function m(A,p){p.matcap&&(A.matcap.value=p.matcap)}function g(A,p){let V=t.get(p).light;A.referencePosition.value.setFromMatrixPosition(V.matrixWorld),A.nearDistance.value=V.shadow.camera.near,A.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function VV(i,t,e,n){let s={},r={};function a(V,y){let x=y.program;n.uniformBlockBinding(V,x,s[V.id])}function o(V,y){let x=s[V.id];x===void 0&&(m(V),x=l(V),s[V.id]=x,V.addEventListener("dispose",A));let _=y.program;n.updateUBOMapping(V,_);let M=t.render.frame;r[V.id]!==M&&(c(V),r[V.id]=M)}function l(V){let y=i.createBuffer(),x=V.__size,_=V.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,_),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(V){let y=s[V.id],x=V.uniforms,_=V.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,v=x.length;M<v;M++){let E=x[M];if(Array.isArray(E))for(let S=0,R=E.length;S<R;S++)u(E[S],M,S,_);else u(E,M,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(V,y,x,_){if(h(V,y,x,_)===!0){let M=V.__offset,v=V.value;if(Array.isArray(v)){let E=0;for(let S=0;S<v.length;S++){let R=v[S],T=g(R,!0);f(R,V.__data,E),E+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,V.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,V.__data)}}function f(V,y,x){typeof V=="number"||typeof V=="boolean"?y[x]=V:V.isMatrix3?(y[x]=V.elements[0],y[x+1]=V.elements[1],y[x+2]=V.elements[2],y[x+3]=0,y[x+4]=V.elements[3],y[x+5]=V.elements[4],y[x+6]=V.elements[5],y[x+7]=0,y[x+8]=V.elements[6],y[x+9]=V.elements[7],y[x+10]=V.elements[8],y[x+11]=0):ArrayBuffer.isView(V)?y.set(V.subarray(0,y.length-x),x):V.toArray(y,x)}function h(V,y,x,_){let M=V.value,v=y+"_"+x;if(Array.isArray(M)){_[v]===void 0&&(_[v]=[]);let E=_[v],S=!1;for(let R=0;R<M.length;R++)d(M[R],E,R)===!0&&(S=!0);return S}return d(M,_,v)}function d(V,y,x){if(y[x]===void 0)return typeof V=="number"||typeof V=="boolean"?y[x]=V:ArrayBuffer.isView(V)?y[x]=V.slice():y[x]=V.clone(),!0;{let _=y[x];if(typeof V=="number"||typeof V=="boolean"){if(_!==V)return y[x]=V,!0}else{if(ArrayBuffer.isView(V))return!0;if(_.equals(V)===!1)return _.copy(V),!0}}return!1}function m(V){let y=V.uniforms,x=0,_=16;for(let v=0,E=y.length;v<E;v++){let S=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,T=S.length;R<T;R++){let U=S[R],k=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(y[v])||Array.isArray(U.value),Q=x;for(let L=0,j=k.length;L<j;L++){let G=k[L],Z=g(G,I),tt=x%_,dt=tt%Z.boundary,wt=tt+dt;x+=dt,wt!==0&&_-wt<Z.storage&&(x+=_-wt),L===0&&(Q=x),x+=Z.storage}let O=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new O((x-Q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Q}}let M=x%_;return M>0&&(x+=_-M),V.__size=x,V.__cache={},this}function g(V,y){let x={boundary:0,storage:0};return typeof V=="number"||typeof V=="boolean"?(x.boundary=4,x.storage=4):V.isVector2?(x.boundary=8,x.storage=8):V.isVector3||V.isColor?(x.boundary=16,x.storage=12):V.isVector4?(x.boundary=16,x.storage=16):V.isMatrix3?(x.boundary=16,x.storage=48):V.isMatrix4?(x.boundary=16,x.storage=64):V.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(V)?(x.boundary=16,x.storage=V.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",V),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function A(V){let y=V.target;y.removeEventListener("dispose",A),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let V in s)i.deleteBuffer(s[V]);s={},r={}}return{bind:a,update:o,dispose:p}}var vV=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function xV(){return si===null&&(si=new Vn(vV,16,16,Nn,cn),si.name="DFG_LUT",si.minFilter=be,si.magFilter=be,si.wrapS=Fn,si.wrapT=Fn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var sl=class{constructor(t={}){let{canvas:e=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ze}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=d,A=new Set([Mo,Eo,_o]),p=new Set([Ze,pn,$s,As,xo,yo]),V=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},_=null,M=null,v=[],E=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,T=!1,U=null,k=null,I=null,Q=null;this._outputColorSpace=Mn;let O=0,L=0,j=null,G=-1,Z=null,tt=new Ae,dt=new Ae,wt=null,P=new Qt(0),B=0,H=e.width,et=e.height,J=1,lt=null,Gt=null,xt=new Ae(0,0,H,et),jt=new Ae(0,0,H,et),kt=!1,Pt=new Dn,$t=new $a,xe=!1,Le=!1,me=new qt,Re=new z,de=new Ae,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function At(){return j===null?J:1}let F=n;function zt(w,N){return e.getContext(w,N)}let Yt,te,ct,ee,ot,Rt,C,b,X,ut,rt,mt,_t,nt,it,Vt,D,st,$,vt,pt,gt,Nt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),F===null){let N="webgl2";if(F=zt(N,w),F===null)throw zt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(w){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Jt("WebGLRenderer: "+w.message),w}function se(){Yt=new Tg(F),Yt.init(),pt=new dV(F,Yt),te=new xg(F,Yt,t,pt),ct=new uV(F,Yt),te.reversedDepthBuffer&&h&&ct.buffers.depth.setReversed(!0),k=F.createFramebuffer(),I=F.createFramebuffer(),Q=F.createFramebuffer(),ee=new Ug(F),ot=new Z1,Rt=new fV(F,Yt,ct,ot,te,pt,ee),C=new Ig(R),b=new Lp(F),gt=new Vg(F,b),X=new Bg(F,b,ee,gt),ut=new Lg(F,X,b,gt,ee),st=new Dg(F,te,Rt),it=new yg(ot),rt=new K1(R,C,Yt,te,gt,it),mt=new gV(R,ot),_t=new $1,nt=new rV(Yt),D=new gg(R,C,ct,ut,m,l),Vt=new hV(R,ut,te),Nt=new VV(F,ee,te,ct),$=new vg(F,Yt,ee),vt=new Fg(F,Yt,ee),ee.programs=rt.programs,R.capabilities=te,R.extensions=Yt,R.properties=ot,R.renderLists=_t,R.shadowMap=Vt,R.state=ct,R.info=ee}g!==Ze&&(S=new Ng(g,e.width,e.height,o,s,r));let ft=new lh(R,F);this.xr=ft,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w!==void 0&&(J=w,this.setSize(H,et,!1))},this.getSize=function(w){return w.set(H,et)},this.setSize=function(w,N,q=!0){if(ft.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,et=N,e.width=Math.floor(w*J),e.height=Math.floor(N*J),q===!0&&(e.style.width=w+"px",e.style.height=N+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(H*J,et*J).floor()},this.setDrawingBufferSize=function(w,N,q){H=w,et=N,J=q,e.width=Math.floor(w*q),e.height=Math.floor(N*q),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(g===Ze){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(tt)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,N,q,W){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,N,q,W),ct.viewport(tt.copy(xt).multiplyScalar(At()).round())},this.getScissor=function(w){return w.copy(jt)},this.setScissor=function(w,N,q,W){w.isVector4?jt.set(w.x,w.y,w.z,w.w):jt.set(w,N,q,W),ct.scissor(dt.copy(jt).multiplyScalar(At()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(w){ct.setScissorTest(kt=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){Gt=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,q=!0){let W=0;if(w){let Y=!1;if(j!==null){let Et=j.texture.format;Y=A.has(Et)}if(Y){let Et=j.texture.type,Ft=p.has(Et),yt=D.getClearColor(),St=D.getClearAlpha(),Lt=yt.r,ne=yt.g,le=yt.b;Ft?(V[0]=Lt,V[1]=ne,V[2]=le,V[3]=St,F.clearBufferuiv(F.COLOR,0,V)):(y[0]=Lt,y[1]=ne,y[2]=le,y[3]=St,F.clearBufferiv(F.COLOR,0,y))}else W|=F.COLOR_BUFFER_BIT}N&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),D.dispose(),_t.dispose(),nt.dispose(),Rt.dispose(),ot.dispose(),C.dispose(),ut.dispose(),X.dispose(),gt.dispose(),Nt.dispose(),rt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Gh),ft.removeEventListener("sessionend",Wh),$i.stop()};function Ht(w){w.preventDefault(),Wc("WebGLRenderer: Context Lost."),T=!0}function ie(){Wc("WebGLRenderer: Context Restored."),T=!1;let w=ee.autoReset,N=Vt.enabled,q=Vt.autoUpdate,W=Vt.needsUpdate,Y=Vt.type;se(),ee.autoReset=w,Vt.enabled=N,Vt.autoUpdate=q,Vt.needsUpdate=W,Vt.type=Y}function Mt(w){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ee(w){let N=w.target;N.removeEventListener("dispose",Ee),Xe(N)}function Xe(w){Ti(w),ot.remove(w)}function Ti(w){let N=ot.get(w).programs;N!==void 0&&(N.forEach(function(q){rt.releaseProgram(q)}),w.isShaderMaterial&&rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,W,Y,Et){N===null&&(N=at);let Ft=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=RA(w,N,q,W,Y);ct.setMaterial(W,Ft);let St=q.index,Lt=1;if(W.wireframe===!0){if(St=X.getWireframeAttribute(q),St===void 0)return;Lt=2}let ne=q.drawRange,le=q.attributes.position,Ut=ne.start*Lt,ce=(ne.start+ne.count)*Lt;Et!==null&&(Ut=Math.max(Ut,Et.start*Lt),ce=Math.min(ce,(Et.start+Et.count)*Lt)),St!==null?(Ut=Math.max(Ut,0),ce=Math.min(ce,St.count)):le!=null&&(Ut=Math.max(Ut,0),ce=Math.min(ce,le.count));let Pe=ce-Ut;if(Pe<0||Pe===1/0)return;gt.setup(Y,W,yt,q,St);let Se,we=$;if(St!==null&&(Se=b.get(St),we=vt,we.setIndex(Se)),Y.isMesh)W.wireframe===!0?(ct.setLineWidth(W.wireframeLinewidth*At()),we.setMode(F.LINES)):we.setMode(F.TRIANGLES);else if(Y.isLine){let rn=W.linewidth;rn===void 0&&(rn=1),ct.setLineWidth(rn*At()),Y.isLineSegments?we.setMode(F.LINES):Y.isLineLoop?we.setMode(F.LINE_LOOP):we.setMode(F.LINE_STRIP)}else Y.isPoints?we.setMode(F.POINTS):Y.isSprite&&we.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))we.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let rn=Y._multiDrawStarts,Dt=Y._multiDrawCounts,fn=Y._multiDrawCount,ge=St?b.get(St).bytesPerElement:1,ts=ot.get(W).currentProgram.getUniforms();for(let an=0;an<fn;an++)ts.setValue(F,"_gl_DrawID",an),we.render(rn[an]/ge,Dt[an])}else if(Y.isInstancedMesh)we.renderInstances(Ut,Pe,Y.count);else if(q.isInstancedBufferGeometry){let rn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,rn);we.renderInstances(Ut,Pe,Dt)}else we.render(Ut,Pe)};function Hh(w,N,q,W){U!==null&&w.isNodeMaterial&&U.setObject(W,w),xe===!0&&it.setState(w,q,!1),w.transparent===!0&&w.side===Qe&&w.forceSinglePass===!1?(w.side=An,w.needsUpdate=!0,dr(w,N,W),w.side=ni,w.needsUpdate=!0,dr(w,N,W),w.side=Qe):dr(w,N,W)}this.compile=function(w,N,q=null){q===null&&(q=w),U!==null&&U.renderStart(w,N,q),M=nt.get(q),M.init(N),E.push(M),q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),w!==q&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Le=this.localClippingEnabled,xe=it.init(this.clippingPlanes,Le),xe===!0&&it.setGlobalState(this.clippingPlanes,N),U!==null&&Vt.render(M.state.shadowsArray,q,N);let W=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Et=Y.material;if(Et)if(Array.isArray(Et))for(let Ft=0;Ft<Et.length;Ft++){let yt=Et[Ft];Hh(yt,q,N,Y),W.add(yt)}else Hh(Et,q,N,Y),W.add(Et)}),M=E.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(w,N,q=null){let W=this.compile(w,N,q);return new Promise(Y=>{function Et(){if(W.forEach(function(Ft){let St=ot.get(Ft).currentProgram;(St===void 0||St.isReady())&&W.delete(Ft)}),W.size===0){Y(w);return}setTimeout(Et,10)}Yt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Xl=null;function SA(w){Xl&&Xl(w)}function Gh(){$i.stop()}function Wh(){$i.start()}let $i=new Of;$i.setAnimationLoop(SA),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(w){Xl=w,ft.setAnimationLoop(w),w===null?$i.stop():$i.start()},ft.addEventListener("sessionstart",Gh),ft.addEventListener("sessionend",Wh),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;U!==null&&U.renderStart(w,N);let q=ft.enabled===!0&&ft.isPresenting===!0,W=S!==null&&(j===null||q)&&S.begin(R,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(N),N=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,j),M=nt.get(w,E.length),M.init(N),M.state.textureUnits=Rt.getTextureUnits(),E.push(M),me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?$t.setFromArrayCamera(N):Pt.setFromProjectionMatrix(me,Un,N.reversedDepth),Le=this.localClippingEnabled,xe=it.init(this.clippingPlanes,Le),_=_t.get(w,v.length),_.init(),v.push(_),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ft=R.xr.getDepthSensingMesh();Ft!==null&&Yl(Ft,N,-1/0,R.sortObjects)}Yl(w,N,0,R.sortObjects),_.finish(),U!==null&&U.updateLights(M.state.lightsArray),R.sortObjects===!0&&_.sort(lt,Gt),ht=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ht&&D.addToRenderList(_,w),this.info.autoReset===!0&&this.info.reset(),xe===!0&&it.beginShadows();let Y=M.state.shadowsArray;if(Vt.render(Y,w,N),xe===!0&&it.endShadows(),(W&&S.hasRenderPass())===!1){let Ft=_.opaque,yt=_.transmissive;if(M.setupLights(),N.isArrayCamera){let St=N.cameras;if(yt.length>0)for(let Lt=0,ne=St.length;Lt<ne;Lt++){let le=St[Lt];Yh(Ft,yt,w,le)}ht&&D.render(w);for(let Lt=0,ne=St.length;Lt<ne;Lt++){let le=St[Lt];Xh(_,w,le,le.viewport)}}else yt.length>0&&Yh(Ft,yt,w,N),ht&&D.render(w),Xh(_,w,N)}j!==null&&L===0&&(Rt.updateMultisampleRenderTarget(j),Rt.updateRenderTargetMipmap(j)),W&&S.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),gt.resetDefaultState(),G=-1,Z=null,E.pop(),E.length>0?(M=E[E.length-1],Rt.setTextureUnits(M.state.textureUnits),xe===!0&&it.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?_=v[v.length-1]:_=null,U!==null&&U.renderEnd()};function Yl(w,N,q,W){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ft=N.isArrayCamera?$t:Pt;if(!w.frustumCulled||w.intersectsFrustum(Ft)){W&&de.setFromMatrixPosition(w.matrixWorld).applyMatrix4(me);let yt=ut.update(w),St=w.material;St.visible&&_.push(w,yt,St,q,de.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Ft=N.isArrayCamera?$t:Pt;if(!w.frustumCulled||w.intersectsFrustum(Ft)){let yt=ut.update(w),St=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),de.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),de.copy(yt.boundingSphere.center)),de.applyMatrix4(w.matrixWorld).applyMatrix4(me)),Array.isArray(St)){let Lt=yt.groups;for(let ne=0,le=Lt.length;ne<le;ne++){let Ut=Lt[ne],ce=St[Ut.materialIndex];ce&&ce.visible&&_.push(w,yt,ce,q,de.z,Ut,N)}}else St.visible&&_.push(w,yt,St,q,de.z,null,N)}}}let Et=w.children;for(let Ft=0,yt=Et.length;Ft<yt;Ft++)Yl(Et[Ft],N,q,W)}function Xh(w,N,q,W){let{opaque:Y,transmissive:Et,transparent:Ft}=w;M.setupLightsView(q),xe===!0&&it.setGlobalState(R.clippingPlanes,q),W&&ct.viewport(tt.copy(W)),Y.length>0&&Aa(Y,N,q),Et.length>0&&Aa(Et,N,q),Ft.length>0&&Aa(Ft,N,q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Yh(w,N,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Ut=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Ke(1,1,{generateMipmaps:!0,type:Ut?cn:Ze,minFilter:Jn,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let Et=M.state.transmissionRenderTarget[W.id],Ft=W.viewport||tt;Et.setSize(Ft.z*R.transmissionResolutionScale,Ft.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),St=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(Et),R.getClearColor(P),B=R.getClearAlpha(),B<1&&R.setClearColor(16777215,.5),R.clear(),ht&&D.render(q);let ne=R.toneMapping;R.toneMapping=Ln;let le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),xe===!0&&it.setGlobalState(R.clippingPlanes,W),Aa(w,q,W),Rt.updateMultisampleRenderTarget(Et),Rt.updateRenderTargetMipmap(Et),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ce=0,Pe=N.length;ce<Pe;ce++){let Se=N[ce],{object:we,geometry:rn,material:Dt,group:fn}=Se;if(Dt.side===Qe&&we.layers.test(W.layers)){let ge=Dt.side;Dt.side=An,Dt.needsUpdate=!0,qh(we,q,W,rn,Dt,fn),Dt.side=ge,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Rt.updateMultisampleRenderTarget(Et),Rt.updateRenderTargetMipmap(Et))}R.setRenderTarget(yt,St,Lt),R.setClearColor(P,B),le!==void 0&&(W.viewport=le),R.toneMapping=ne}function Aa(w,N,q){let W=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,Et=w.length;Y<Et;Y++){let Ft=w[Y],{object:yt,geometry:St,group:Lt}=Ft,ne=Ft.material;ne.allowOverride===!0&&W!==null&&(ne=W),yt.layers.test(q.layers)&&qh(yt,N,q,St,ne,Lt)}}function qh(w,N,q,W,Y,Et){U!==null&&Y.isNodeMaterial&&U.setObject(w,Y),w.onBeforeRender(R,N,q,W,Y,Et),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(R,N,q,W,w,Et),Y.transparent===!0&&Y.side===Qe&&Y.forceSinglePass===!1?(Y.side=An,Y.needsUpdate=!0,R.renderBufferDirect(q,N,W,Y,w,Et),Y.side=ni,Y.needsUpdate=!0,R.renderBufferDirect(q,N,W,Y,w,Et),Y.side=Qe):R.renderBufferDirect(q,N,W,Y,w,Et),w.onAfterRender(R,N,q,W,Y,Et)}function Jh(w){let N=0;for(let q of w)q.texture!==null&&N++;return N}function dr(w,N,q){N.isScene!==!0&&(N=at);let W=ot.get(w),Y=M.state.lights,Et=M.state.shadowsArray,Ft=Y.state.version,yt=rt.getParameters(w,Y.state,Et,N,q,M.state.lightProbeGridArray),St=rt.getProgramCacheKey(yt),Lt=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let ne=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=C.get(w.envMap||W.environment,ne),W.envMapRotation=W.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",Ee),Lt=new Map,W.programs=Lt,W.programVariants=new Map);let le=Lt.get(St);if(le!==void 0){if(W.currentProgram===le&&W.lightsStateVersion===Ft)return Zh(w,yt),le}else yt.uniforms=rt.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,q,yt),w.onBeforeCompile(yt,R),le=rt.acquireProgram(yt,St),Lt.set(St,le),W.uniforms=yt.uniforms;let Ut=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=it.uniform),Zh(w,yt),W.needsLights=TA(w),W.lightsStateVersion=Ft,W.needsLights&&(Ut.ambientLightColor.value=Y.state.ambient,Ut.lightProbe.value=Y.state.probe,Ut.sunLights.value=Y.state.sun,Ut.sunLightShadows.value=Y.state.sunShadow,Ut.directionalLights.value=Y.state.directional,Ut.directionalLightShadows.value=Y.state.directionalShadow,Ut.spotLights.value=Y.state.spot,Ut.spotLightShadows.value=Y.state.spotShadow,Ut.rectAreaLights.value=Y.state.rectArea,Ut.ltc_1.value=Y.state.rectAreaLTC1,Ut.ltc_2.value=Y.state.rectAreaLTC2,Ut.pointLights.value=Y.state.point,Ut.pointLightShadows.value=Y.state.pointShadow,Ut.hemisphereLights.value=Y.state.hemi,Ut.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ut.sunShadowCascade.value=Y.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Y.state.spotLightMatrix,Ut.spotLightMap.value=Y.state.spotLightMap,Ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=Jh(M.state.lightProbeGridArray),W.currentProgram=le,W.uniformsList=null,le}function CA(w,N,q,W,Y){let Et=ot.get(w),Ft=Et.currentProgram.id+","+W+","+Y,yt=Et.programVariants.get(Ft);return yt===void 0?(yt=dr(w,N,q),Et.programVariants.set(Ft,yt)):(Et.currentProgram=yt,Et.uniformsList=null,Et.outputColorSpace=W,Et.toneMapping=Y),yt}function Kh(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=er.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Zh(w,N){let q=ot.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function RA(w,N,q,W,Y){N.isScene!==!0&&(N=at),Rt.resetTextureUnits();let Et=N.fog,Ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,yt=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:he.workingColorSpace,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Lt=C.get(W.envMap||Ft,St),ne=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,le=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!q.morphAttributes.position,ce=!!q.morphAttributes.normal,Pe=!!q.morphAttributes.color,Se=Ln;W.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Se=R.toneMapping);let we=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rn=we!==void 0?we.length:0,Dt=ot.get(W),fn=M.state.lights;if(xe===!0&&(Le===!0||w!==Z)){let Ie=w===Z&&W.id===G;it.setState(W,w,Ie)}let ge=!1,ts=!1;W.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==fn.state.version||Y.isBatchedMesh&&Dt.batching===!1||!Y.isBatchedMesh&&Dt.batching===!0||Y.isBatchedMesh&&Dt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Dt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Dt.instancing===!1||!Y.isInstancedMesh&&Dt.instancing===!0||Y.isSkinnedMesh&&Dt.skinning===!1||!Y.isSkinnedMesh&&Dt.skinning===!0||Y.isInstancedMesh&&Dt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Dt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Dt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Dt.instancingMorph===!1&&Y.morphTexture!==null||Dt.envMap!==Lt||W.fog===!0&&Dt.fog!==Et||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==it.numPlanes||Dt.numIntersection!==it.numIntersection)||Dt.vertexAlphas!==ne||Dt.vertexTangents!==le||Dt.morphTargets!==Ut||Dt.morphNormals!==ce||Dt.morphColors!==Pe||Dt.morphTargetsCount!==rn||Dt.numLightProbeGrids!==Jh(M.state.lightProbeGridArray)?ge=!0:(Dt.outputColorSpace!==yt||Dt.toneMapping!==Se)&&(ts=!0):(ge=!0,Dt.__version=W.version);let an=Dt.currentProgram;(ge===!0||ts===!0)&&(an=ts===!0?CA(W,N,Y,yt,Se):dr(W,N,Y),U&&W.isNodeMaterial&&U.onUpdateProgram(W,an,Dt));let pa=!1,Bi=!1,es=!1,pe=an.getUniforms(),$e=Dt.uniforms;if(ct.useProgram(an.program)&&(pa=!0,Bi=!0,es=!0),W.id!==G&&(G=W.id,Bi=!0),pa||Z!==w){ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pe.setValue(F,"projectionMatrix",w.projectionMatrix),pe.setValue(F,"viewMatrix",w.matrixWorldInverse);let Ye=pe.map.cameraPosition;Ye!==void 0&&Ye.setValue(F,Re.setFromMatrixPosition(w.matrixWorld)),te.logarithmicDepthBuffer&&pe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Bi=!0,es=!0)}if(Dt.needsLights&&(fn.state.sunShadowMap.length>0&&pe.setValue(F,"sunShadowMap",fn.state.sunShadowMap,Rt),fn.state.directionalShadowMap.length>0&&pe.setValue(F,"directionalShadowMap",fn.state.directionalShadowMap,Rt),fn.state.spotShadowMap.length>0&&pe.setValue(F,"spotShadowMap",fn.state.spotShadowMap,Rt),fn.state.pointShadowMap.length>0&&pe.setValue(F,"pointShadowMap",fn.state.pointShadowMap,Rt)),Y.isSkinnedMesh){pe.setOptional(F,Y,"bindMatrix"),pe.setOptional(F,Y,"bindMatrixInverse");let Ie=Y.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),pe.setValue(F,"boneTexture",Ie.boneTexture,Rt))}Y.isBatchedMesh&&(pe.setOptional(F,Y,"batchingTexture"),pe.setValue(F,"batchingTexture",Y._matricesTexture,Rt),pe.setOptional(F,Y,"batchingIdTexture"),pe.setValue(F,"batchingIdTexture",Y._indirectTexture,Rt),pe.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pe.setValue(F,"batchingColorTexture",Y._colorsTexture,Rt));let Hn=q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&st.update(Y,q,an),(Bi||Dt.receiveShadow!==Y.receiveShadow)&&(Dt.receiveShadow=Y.receiveShadow,pe.setValue(F,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&($e.envMapIntensity.value=N.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=xV()),Bi){if(pe.setValue(F,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&IA($e,es),Et&&W.fog===!0&&mt.refreshFogUniforms($e,Et),mt.refreshMaterialUniforms($e,W,J,et,M.state.transmissionRenderTarget[w.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ie=x,Ye=0;for(let fi of M.state.lightProbeGridArray)fi.texture!==null&&(Ie.textures[Ye]=fi.texture,Ie.min[Ye]=fi.boundingBox.min,Ie.max[Ye]=fi.boundingBox.max,Ie.resolution[Ye]=fi.resolution,Ye++);for(let fi in Ie)Ie[fi].length=Ye;$e.probesSH.value=Ie.textures,$e.probesMin.value=Ie.min,$e.probesMax.value=Ie.max,$e.probesResolution.value=Ie.resolution}er.upload(F,Kh(Dt),$e,Rt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(er.upload(F,Kh(Dt),$e,Rt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pe.setValue(F,"center",Y.center),pe.setValue(F,"modelViewMatrix",Y.modelViewMatrix),pe.setValue(F,"normalMatrix",Y.normalMatrix),pe.setValue(F,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Ie=W.uniformsGroups;for(let Ye=0,fi=Ie.length;Ye<fi;Ye++){let $h=Ie[Ye];Nt.update($h,an),Nt.bind($h,an)}}return an}function IA(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function TA(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,N,q){let W=ot.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ot.get(w.texture).__webglTexture=N,ot.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let q=ot.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){j=w,O=N,L=q;let W=null,Y=!1,Et=!1;if(w){let yt=ot.get(w);if(yt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(F.FRAMEBUFFER,yt.__webglFramebuffer),tt.copy(w.viewport),dt.copy(w.scissor),wt=w.scissorTest,ct.viewport(tt),ct.scissor(dt),ct.setScissorTest(wt),G=-1;return}else if(yt.__webglFramebuffer===void 0)Rt.setupRenderTarget(w);else if(yt.__hasExternalTextures)Rt.rebindTextures(w,ot.get(w.texture).__webglTexture,ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ne=w.depthTexture;if(yt.__boundDepthTexture!==ne){if(ne!==null&&ot.has(ne)&&(w.width!==ne.image.width||w.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(w)}}let St=w.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(Et=!0);let Lt=ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Lt[N])?W=Lt[N][q]:W=Lt[N],Y=!0):w.samples>0&&Rt.useMultisampledRTT(w)===!1?W=ot.get(w).__webglMultisampledFramebuffer:Array.isArray(Lt)?W=Lt[q]:W=Lt,tt.copy(w.viewport),dt.copy(w.scissor),wt=w.scissorTest}else tt.copy(xt).multiplyScalar(J).floor(),dt.copy(jt).multiplyScalar(J).floor(),wt=kt;if(q!==0&&(W=k),ct.bindFramebuffer(F.FRAMEBUFFER,W)&&ct.drawBuffers(w,W),ct.viewport(tt),ct.scissor(dt),ct.setScissorTest(wt),Y){let yt=ot.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,q)}else if(Et){let yt=N;for(let St=0;St<w.textures.length;St++){let Lt=ot.get(w.textures[St]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+St,Lt.__webglTexture,q,yt)}}else if(w!==null&&q!==0){let yt=ot.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,q)}G=-1};function jh(w){let N=ot.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=te.textureFormatReadable(w.format),N.__typeReadable=te.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,q,W,Y,Et,Ft,yt=0){if(!(w&&w.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(St=St[Ft],Array.isArray(St)&&(St=St[0])),St){ct.bindFramebuffer(F.FRAMEBUFFER,St);try{let Lt=w.textures[yt],ne=Lt.format,le=Lt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+yt);let Ut=jh(Lt);if(Ut.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-W&&q>=0&&q<=w.height-Y&&F.readPixels(N,q,W,Y,pt.convert(ne),pt.convert(le),Et)}finally{let Lt=j!==null?ot.get(j).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,W,Y,Et,Ft,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(St=St[Ft],Array.isArray(St)&&(St=St[0])),St)if(N>=0&&N<=w.width-W&&q>=0&&q<=w.height-Y){ct.bindFramebuffer(F.FRAMEBUFFER,St);let Lt=w.textures[yt],ne=Lt.format,le=Lt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+yt);let Ut=jh(Lt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.bufferData(F.PIXEL_PACK_BUFFER,Et.byteLength,F.STREAM_READ),F.readPixels(N,q,W,Y,pt.convert(ne),pt.convert(le),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Pe=j!==null?ot.get(j).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,Pe);let Se=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await hf(F,Se,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Et),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ce),F.deleteSync(Se),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,q=0){let W=Math.pow(2,-q),Y=Math.floor(w.image.width*W),Et=Math.floor(w.image.height*W),Ft=N!==null?N.x:0,yt=N!==null?N.y:0;Rt.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ft,yt,Y,Et),ct.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,W=null,Y=0,Et=0){let Ft,yt,St,Lt,ne,le,Ut,ce,Pe,Se=w.isCompressedTexture?w.mipmaps[Et]:w.image;if(q!==null)Ft=q.max.x-q.min.x,yt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Lt=q.min.x,ne=q.min.y,le=q.isBox3?q.min.z:0;else{let pe=Math.pow(2,-Y);Ft=Math.floor(Se.width*pe),yt=Math.floor(Se.height*pe),w.isDataArrayTexture?St=Se.depth:w.isData3DTexture?St=Math.floor(Se.depth*pe):St=1,Lt=0,ne=0,le=0}W!==null?(Ut=W.x,ce=W.y,Pe=W.z):(Ut=0,ce=0,Pe=0);let we=pt.convert(N.format),rn=pt.convert(N.type),Dt;N.isData3DTexture?(Rt.setTexture3D(N,0),Dt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Rt.setTexture2DArray(N,0),Dt=F.TEXTURE_2D_ARRAY):(Rt.setTexture2D(N,0),Dt=F.TEXTURE_2D),ct.activeTexture(F.TEXTURE0),ct.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ct.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ct.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let fn=ct.getParameter(F.UNPACK_ROW_LENGTH),ge=ct.getParameter(F.UNPACK_IMAGE_HEIGHT),ts=ct.getParameter(F.UNPACK_SKIP_PIXELS),an=ct.getParameter(F.UNPACK_SKIP_ROWS),pa=ct.getParameter(F.UNPACK_SKIP_IMAGES);ct.pixelStorei(F.UNPACK_ROW_LENGTH,Se.width),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Se.height),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,Lt),ct.pixelStorei(F.UNPACK_SKIP_ROWS,ne),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,le);let Bi=w.isDataArrayTexture||w.isData3DTexture,es=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let pe=ot.get(w),$e=ot.get(N),Hn=ot.get(pe.__renderTarget),Ie=ot.get($e.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ye=0;Ye<St;Ye++)Bi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ot.get(w).__webglTexture,Y,le+Ye),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ot.get(N).__webglTexture,Et,Pe+Ye)),F.blitFramebuffer(Lt,ne,Lt+Ft,ne+yt,Ut,ce,Ut+Ft,ce+yt,F.DEPTH_BUFFER_BIT,F.NEAREST);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||ot.has(w)){let pe=ot.get(w),$e=ot.get(N);ct.bindFramebuffer(F.READ_FRAMEBUFFER,I),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Q);for(let Hn=0;Hn<St;Hn++)Bi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pe.__webglTexture,Y,le+Hn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,Y),es?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,Et,Pe+Hn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,Et),Y!==0?F.blitFramebuffer(Lt,ne,Lt+Ft,ne+yt,Ut,ce,Ut+Ft,ce+yt,F.COLOR_BUFFER_BIT,F.NEAREST):es?F.copyTexSubImage3D(Dt,Et,Ut,ce,Pe+Hn,Lt,ne,Ft,yt):F.copyTexSubImage2D(Dt,Et,Ut,ce,Lt,ne,Ft,yt);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else es?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Dt,Et,Ut,ce,Pe,Ft,yt,St,we,rn,Se.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,Et,Ut,ce,Pe,Ft,yt,St,we,Se.data):F.texSubImage3D(Dt,Et,Ut,ce,Pe,Ft,yt,St,we,rn,Se):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Et,Ut,ce,Ft,yt,we,rn,Se.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Et,Ut,ce,Se.width,Se.height,we,Se.data):F.texSubImage2D(F.TEXTURE_2D,Et,Ut,ce,Ft,yt,we,rn,Se);ct.pixelStorei(F.UNPACK_ROW_LENGTH,fn),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,ts),ct.pixelStorei(F.UNPACK_SKIP_ROWS,an),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,pa),Et===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Dt),ct.unbindTexture()},this.initRenderTarget=function(w){ot.get(w).__webglFramebuffer===void 0&&Rt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Rt.setTextureCube(w,0):w.isData3DTexture?Rt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Rt.setTexture2DArray(w,0):Rt.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){O=0,L=0,j=null,ct.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Yi=(i=0,t=0,e=0)=>({value:new z(i,t,e)}),Ve=(i=0)=>({value:i}),K={uSunDir:Yi(.4,.7,.3),uSunCol:Yi(2.6,2.4,2.1),uSkyCol:Yi(.5,.6,.75),uGndCol:Yi(.3,.28,.25),uHorizon:Yi(.8,.85,.9),uZenith:Yi(.3,.5,.8),uFogCol:Yi(.8,.85,.9),uFogDen:Ve(2e-5),uHaze:Ve(0),uFocusDist:Ve(5e3),uYear:Ve(9999),uNight:Ve(0),uLamps:Ve(0),uTime:Ve(0),uHour:Ve(12),uWet:Ve(0),uSnow:Ve(0),uFlower:Ve(0),uLeaf:Ve(1),uAutumn:Ve(0),uSpring:Ve(0),uGrass:Ve(1),uShadowMap:{value:null},uShadowMat:{value:new qt},uShadowOn:Ve(1),uShadowTexel:Ve(1/4096),uShadowWorld:Ve(1),uShadowOffset:Ve(55e-6),uAccents:{value:null},uNoise:{value:null},uHeight:{value:null},uHeightBox:{value:new Ae(0,0,1,1)},uCloudOff:{value:new Wt},uCloud:Ve(.2),uWind:{value:new Wt(1,0)},uTide:Ve(0),uWave:Ve(.4),uRefl:Ve(0),uReflOn:Ve(0),uReflTex:{value:null},uRes:{value:new Wt(1,1)},uTraffic:Ve(.5),uTrafficOn:Ve(0),uXray:Ve(0),uPx:Ve(.001),uMoonDir:Yi(-.4,.5,.2),uMoon:Ve(0),uFlash:Ve(0),uPlain:Ve(0)},vn=`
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
`,xn="precision highp float; uniform float uTime,uTide;";function Kf(i=256){let t=new Uint8Array(i*i),e=[8,16,32,64],n=new Float32Array(i*i),s=1337,r=()=>(s=s*16807%2147483647)/2147483647;e.forEach((c,u)=>{let f=Float32Array.from({length:c*c},r),h=.5**u;for(let d=0;d<i;d++)for(let m=0;m<i;m++){let g=m/i*c,A=d/i*c,p=Math.floor(g),V=Math.floor(A),y=g-p,x=A-V;y=y*y*(3-2*y),x=x*x*(3-2*x);let _=(M,v)=>f[v%c*c+M%c];n[d*i+m]+=h*((_(p,V)*(1-y)+_(p+1,V)*y)*(1-x)+(_(p,V+1)*(1-y)+_(p+1,V+1)*y)*x)}});let a=1/0,o=-1/0;for(let c of n)a=Math.min(a,c),o=Math.max(o,c);for(let c=0;c<n.length;c++)t[c]=(n[c]-a)/(o-a)*255;let l=new Vn(t,i,i,ii);return l.wrapS=l.wrapT=ks,l.minFilter=Jn,l.magFilter=be,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l}function Zf(i){let t=new Float32Array(i.reduce((r,a)=>r+(a.length?8:0),0)),e=new Int16Array(i.reduce((r,a)=>r+a.length,0)),n=0,s=0;for(let r of i){if(!r.length)continue;e.set(r,n);let a=1/0,o=1/0,l=1/0,c=-1/0,u=-1/0,f=-1/0;for(let h=0;h<r.length;h+=4){let d=(r[h+3]&511)*.1,m=d*.92+1.01,g=r[h]/16,A=r[h+1]/16+d*.52,p=r[h+2]/16;a=Math.min(a,g-m),o=Math.min(o,A-m),l=Math.min(l,p-m),c=Math.max(c,g+m),u=Math.max(u,A+m),f=Math.max(f,p+m)}t.set([a,o,l,c,u,f,n/4,r.length/4],s),s+=8,n+=r.length}return{cells:t,data:e,bytes:t.byteLength+e.byteLength}}function jf(i,t,e,n,s){let r=1,a=t[e]+n,o=t[e+1],l=t[e+2]+s,c=t[e+3]+n,u=t[e+4],f=t[e+5]+s;for(let h=0;h<6;h++){let d=i.planes[h],m=d.normal.x,g=d.normal.y,A=d.normal.z;if(m*(m>0?c:a)+g*(g>0?u:o)+A*(A>0?f:l)+d.constant<0)return-1;r&&m*(m>0?a:c)+g*(g>0?o:u)+A*(A>0?l:f)+d.constant<0&&(r=0)}return r}var $f=`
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
  gl_Position=projectionMatrix*viewMatrix*w; }`,yV=`#define LC_FOLIAGE 1
`+vn+`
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
}`,ir={uKeep:{value:1},uA2C:{value:1}},ta=new Ae(0,0,0,0),ms=new fe({uniforms:{...K,...ir,uSight:{value:ta}},vertexShader:xn+$f,fragmentShader:yV,alphaToCoverage:!0}),ol=new fe({uniforms:{...K,...ir,uSight:{value:new Ae(0,0,0,0)}},vertexShader:xn+$f,fragmentShader:"precision highp float; uniform float uLeaf; varying vec3 vLp; varying float vR; void main(){ if(vR<=.86&&vLp.y>.2&&fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<(1.-uLeaf)*.72) discard; }",colorWrite:!1});function ch(i){let t=new cs(i?.62:.68,i),e=t.getAttribute("position");for(let l=0;l<e.count;l++){let c=e.getY(l);e.setXYZ(l,e.getX(l)*1.55,.58+c*.68,e.getZ(l)*1.55)}let n=new Ur(.07,.11,.34,5,1,!0).toNonIndexed();if(n.translate(0,.1,0),!i)return new _e().setAttribute("position",e);let s=e.array,r=n.getAttribute("position").array,a=new Float32Array(s.length+r.length);a.set(s),a.set(r,s.length);let o=new _e;return o.setAttribute("position",new Me(a,3)),o}var ll=new fe({uniforms:{...K},transparent:!0,depthWrite:!1,blending:us,vertexShader:xn+"uniform float uPx; varying float vA; void main(){ vec4 w=modelMatrix*vec4(position.xyz,1.); w.y+=7.5; vec4 mv=viewMatrix*w; gl_Position=projectionMatrix*mv; float s=2.4/(uPx*-mv.z); gl_PointSize=clamp(s,1.6,22.); vA=min(1.,s/1.6); }",fragmentShader:"precision highp float; uniform float uLamps; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=dot(p,p); if(d>1.) discard; gl_FragColor=vec4(vec3(1.,.70,.40)*(exp(-d*5.)*1.2+exp(-d*28.)*3.2)*uLamps*vA,1.); }"});function nd(i,t,e,n){let s=Math.imul(i,73244475)^Math.imul(t,295559667);s=Math.imul(s^s>>>16,2146121005),s=(s^s>>>15)>>>0;let r=e===2?n.bank:e===1?n.garden:n.street,a=s%100,o=0;for(;o<4&&a>=r[o];)a-=r[o++];return o}function _V(i,t,e){let n=i>>9&7;return n<4&&t+(n===2?.055:n===1?-.025:0)+.0601<.31&&(n!==3||e===0)}function td(i,t=!1,e=!1,n=!1){let s=[],r=[],a=[],o=[],l=z,c=new qn,u=3617,f=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296;function h(V,y,x,_,M=4){let v=y.clone().sub(V).normalize(),E=new l(0,0,1).cross(v).normalize(),S=v.clone().cross(E),R=s.length/3;for(let T=0;T<M;T++){let U=T*Math.PI*2/M,k=E.clone().multiplyScalar(Math.cos(U)).addScaledVector(S,Math.sin(U));for(let[O,L]of[[V,x],[y,_]])s.push(...O.clone().addScaledVector(k,L).toArray()),r.push(...k.toArray()),a.push(0,0,0,-1);let I=R+2*T,Q=R+2*((T+1)%M);o.push(I,Q,I+1,I+1,Q,Q+1)}}let d=new cs(1,0).getAttribute("position"),m=new Lr(1,0).getAttribute("position");function g(V,y,x,_,M,v,E){if(e){for(let T=0;T<(i===3||_<.1?6:12);T++)f();return}let S=new Map,R=i===3||_<.1?m:d;for(let T=0;T<R.count;T++){let U=new l().fromBufferAttribute(R,T),k=U.toArray().join("/");if(!S.has(k)){S.set(k,s.length/3);let I=.92+f()*.16;s.push(V+U.x*_*I,y+U.y*M*I,x+U.z*v*I),r.push(...U.toArray()),a.push(V,y,x,E)}o.push(S.get(k))}}let A=new l(0,-.045,0),p=new l(.013,.32,-.01);if(i<2){h(A,p,.029,.019,i?4:7),h(p,new l(-.03,.86,.025),.02,.005);let V=i?t?7:4:9;for(let y=0;y<V;y++){let x=y*2.39996,_=y/V,M=.49+_*.35,v=.262-.115*_,E=new l(Math.cos(x)*v,M,Math.sin(x)*v),S=E.clone().multiplyScalar(.52);if(S.y=M-.14,i&&t){let T=new l(.005,.235+_*.36,0);h(T,S,.015,.01,3),h(S,E,.01,.005,3),h(E,E.clone().add(new l(E.x*.21,.13,E.z*.21)),.006,.002,3),h(S,E.clone().add(new l(.09*Math.sin(x),.063,-.09*Math.cos(x))),.007,.002,3)}if(!i){let T=p.clone();T.y=.235+_*.31,h(T,S,.014,.009),h(S,E,.01,.004,3);let U=E.clone().add(new l(Math.sin(x)*.095,.12,-Math.cos(x)*.095));h(S,U,.007,.002,3),h(E,E.clone().add(new l(E.x*.32,.105,E.z*.32)),.005,.001,3),g(U.x,U.y,U.z,.129,.143,.132,.92+.23*f())}let R=i?.284:.183+f()*.048;if(g(E.x,M,E.z,R,R*.93,R,.76+f()*.31),!i)for(let T=0;T<5;T++){let U=x+f()*2.9-1.45,k=.137+.043*f(),I=.079+.02*f(),Q=a.length;g(E.x+Math.cos(U)*k,M+(f()-.44)*.192,E.z+Math.sin(U)*k,I,I*1.1,I,.83+.4*f());for(let O=Q;O<a.length;O+=4)a[O]=E.x,a[O+1]=M,a[O+2]=E.z}}if(g(-.027,.795,.017,.26,.245,.24,1.08),!i){g(0,.62,0,.31,.238,.31,.79);for(let y=0;y<20;y++){let x=y*2.39996,_=.72*Math.cos(x),M=.72*Math.sin(x),v=s.length/3,E=.43+.64*f(),S=.052*Math.sin(x),R=-.052*Math.cos(x);s.push(_-S,-.12,M-R,_+S,-.12,M+R,_*1.37,E,M*1.37),o.push(v,v+1,v+2,v,v+2,v+1);for(let T=0;T<3;T++)r.push(_,.7,M),a.push(0,0,0,2)}}}else i===2&&h(A,t?new l(0,.63,0):p,.022,.014,3),g(0,.625,0,.47,.45,.45,.97);if(n&&i===1&&e){let x=o.slice(0,48),_=[];for(let M=48;M<o.length;M+=72)x.push(...o.slice(M,M+72/2)),_.push(...o.slice(M+72/2,M+72));c.userData.forks=x.length,o.splice(0,o.length,...x,..._)}return c.setIndex(o),c.setAttribute("position",new ue(s,3)),c.setAttribute("normal",new ue(r,3)),c.setAttribute("bud",new ue(a,4)),c}var EV=`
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
}`,MV=`#define LC_FOLIAGE 1
`+vn+`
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
}`,cl=class{constructor(t,e,n,s=!1){this.level=t;this.bare=s;let r=td(t,s,s,!!e.defines.DEPTH);r.instanceCount=0,r.setAttribute("inst",new en(new Float32Array(256),4).setUsage(mn));let a=this.mesh=new ae(r,e);a.visible=!1,a.frustumCulled=!1,a.renderOrder=8,a.name="canopy-"+t,a.userData.n=1,a.userData.depth=e,n?.add(a)}level;bare;mesh;used=0;dirty=!1;setSparse(t){if(this.bare||this.level!==1&&this.level!==2)return;let e=this.mesh.geometry,n=td(this.level,t);n.setAttribute("inst",e.getAttribute("inst")),n.instanceCount=0,e.dispose(),this.mesh.geometry=n}push(t,e,n,s){let r=this.mesh.geometry,a=r.getAttribute("inst").array,o=this.used*4;if(o>=a.length){let l=new Float32Array(a.length*2);l.set(a),r.dispose(),r.setAttribute("inst",new en(l,4).setUsage(mn)),a=l}(a[o]!==t||a[o+1]!==e||a[o+2]!==n||a[o+3]!==s)&&(a[o]=t,a[o+1]=e,a[o+2]=n,a[o+3]=s,this.dirty=!0),this.used++}finish(t){let e=this.mesh.geometry,n=e.getAttribute("inst");e.instanceCount=this.used,this.mesh.visible=t&&this.used>0,this.dirty&&(n.clearUpdateRanges(),n.addUpdateRange(0,this.used*4),n.needsUpdate=!0,this.dirty=!1),this.used=0}};function ed(i){return i>64?0:i>26?1:i>6?2:3}var hl=class{constructor(t,e,n){this.palette=e;let s=(r,a)=>new cl(r,new fe({uniforms:{...K,uSight:{value:ta},uBreeze:this.breeze},defines:{LC_FROST:+!!e.frost,LEVEL:r,DEPTH:+a,LC_STUDIO:+n,LC_MINI:1},vertexShader:EV,fragmentShader:a?"void main(){}":MV,colorWrite:!a}),a?void 0:t);this.main=[0,1,2,3].map(r=>s(r,!1)),this.depth=[0,1,2,3].map(r=>s(r,!0))}palette;main;depth;sources=[];regions=[];collectGrove(t,e,n,s,r,a,o,l,c){r&&this.regions.push({g:t,x:e,z:n,density:s}),a&&this.selectCells(t,e,n,s,o,this.main,c,l)}selectCells(t,e,n,s,r,a,o,l){let c=t.cells;for(let u=0;u<c.length;u+=8){let f=jf(r,c,u,e,n);if(f<0)continue;let h=c[u+7],d=Math.round(h*s);d>0&&(d-.5)/h>s&&d--,d<h&&(d+.5)/h<=s&&d++,this.select(t.data,e,n,d,r,a,o,l,c[u+6],f===1)}}ball=new Fe;breeze={value:0};sparse=!1;winter=!1;wood(t,e){if(t.length===4)for(let n=0;n<2;n++){let s=t[n].mesh,r=new cl(n,s.material,s.parent,!0);r.mesh.name="winter-"+n,t.push(r)}return t[4+e]}begin(t,e){this.winter=K.uLeaf.value<.275;let n=K.uLeaf.value<.83;if(n!==this.sparse){for(let s of[...this.main,...this.depth])s.setSparse(n);this.sparse=n}this.regions.length=0,this.sources.length=0,this.breeze.value=+e;for(let{mesh:s}of this.main)s.material.defines.LC_MINI!==+(t<.4)&&(s.material.defines.LC_MINI=+(t<.4),s.material.needsUpdate=!0)}collect(t,e,n,s,r,a,o,l,c){r&&this.sources.push({data:t,x:e,z:n,count:s}),a&&this.select(t,e,n,s,o,this.main,c,l)}select(t,e,n,s,r,a,o,l,c=0,u=!1){let f=this.ball;for(let h=c*4;h<(c+s)*4;h+=4){let d=t[h+3],m=(d&511)*.1,g=e+t[h]/16,A=t[h+1]/16,p=n+t[h+2]/16;if(f.center.set(g,A+.52*m,p),f.radius=.92*m+1,!u&&!r.intersectsSphere(f))continue;let V=l?Math.sqrt(f.center.distanceToSquared(l)):1,y=m*o/(V||1)*(.92+(t[h]&15)*.01),x=l?ed(y):Math.max(1,ed(y));this.sparse&&y>(l?14:7)&&(d&4095)<2048&&(x=Math.min(1,x)),(this.winter&&x<2&&_V(d,K.uLeaf.value,K.uFlower.value)?this.wood(a,x):a[x]).push(g,A,p,d)}}end(){for(let t of this.main)t.finish(!0)}shadows(t,e,n=!1){for(let s of this.regions)this.selectCells(s.g,s.x,s.z,s.density,t,this.depth,.6/K.uShadowWorld.value);for(let s of this.sources)this.select(s.data,s.x,s.z,s.count,t,this.depth,.6/K.uShadowWorld.value);for(let s of this.depth){s.finish(!1);let r=s.mesh.geometry;r.userData.forks&&r.setDrawRange(0,n&&K.uShadowWorld.value>.13?r.userData.forks:1/0),r.instanceCount&&e.push(s.mesh)}}get bytes(){return[...this.main,...this.depth].reduce((t,e)=>t+e.mesh.geometry.getAttribute("inst").array.byteLength,0)}};var bV=vn+`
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
}`,wV=xn+"attribute vec4 pos4; varying vec3 vW; varying vec2 vL; void main(){ vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vL=pos4.xz*2047.9375; gl_Position=projectionMatrix*viewMatrix*w; }",SV={uIce:{value:0},uWakeCount:{value:0},uWakes:{value:Array.from({length:8},()=>new Ae)}},ul={uShore:{value:null},uShoreBox:{value:new Ae(0,0,1,1)}};function ea(i){let t=new fe({uniforms:{...K,...ul,...SV,uInland:{value:i==="sea"?0:1},uMode:{value:i==="far"?2:0},uMaskLo:{value:0}},vertexShader:wV,fragmentShader:bV});return i==="sea"?(t.polygonOffset=!0,t.polygonOffsetFactor=2.5,t.polygonOffsetUnits=16):t.side=Qe,t}var id="AGFzbQEAAAABKQZgAABgAn9/AX9gAn9/AGAAAX9gBn9/f398fAF/YAh/f39/f39/fwF/AwwLAAEBAgADAAICBAUEBQFwAQEBBQMBAAIGCAF/AUGAgAQLB2AHBm1lbW9yeQIAEV9fd2FzbV9jYWxsX2N0b3JzAAALYmxvb2RfYWxsb2MAAgpibG9vZF9mcmVlAAMVX19ibG9vZF9sYXN0X3RyYXBfcHRyAAUFY292ZXIACQRncmlkAAoKvikLAgALhQoFAn8CfgF/Bn4Ef0EAIQICQCABQYCAgIAESw0AIAFpQQFHDQAgAEEBIABBAUsbIgAgAUEQIAFBEEsbIgNqIgEgAEkNACABQQBIDQBCACADrSIEfSEFIABBD2pBcHEiBq0hBwJAAkACQAJAAkBBACkDgIKEgAAiCEJ/IAZBEGoiA0EeIANnIgFrdkEBcSABQQF0a0E0aq2GgyIJUA0AIARCD3whCgNAAkAgCXqnQQJ0QaSAhIAAaigCACIBRQ0AQQAhAgNAAkAgASgCAEFwcSIAIANJDQAgCiABrSILfCAFgyIMIAd8IACtIAt8WA0FCyACQT5LDQEgAkEBaiECIAEoAhQiAQ0ACwsgCUJ/fCAJgyIJUEUNAAsLQQAhAkEAKAKcgISAACINIQACQCANDQBBoIKEgABBEEGggoSAAEEQSxutQg98QvD///8fgyILQvD///8PVg0FIAunIQALIARBACgCoICEgAAiAyAAIAMbIgGtfEIPfCAFgyIMIAd8IgsgAK0iBVgNAkEAIQIgC0Lw////D1YNBCALp0F/akEQdiIOPwAiD08NASALIQUMAgsgASgCECECAkAgASgCFCIDRQ0AIAMgAjYCEAsCQCACRQ0AIAIgAzYCFCAAIAFqIQAMAwsgAEEeIABnIgJrdkEBcSACQQF0a0E0aiICQQJ0QaSAhIAAaiADNgIAAkAgAw0AQQAgCEJ+IAKtiYM3A4CChIAACyAAIAFqIQAMAgsgCyEFIA4gD2tBAWpAAEF/Rg0CCwJAIA0NAEEAIAA2ApiAhIAACwJAIANFDQAgAygCECECAkAgAygCFCINRQ0AIA0gAjYCEAsCQCACRQ0AIAIgDTYCFAwBCyAAIANrIgJBHiACZyICa3ZBAXEgAkEBdGtBNGoiAkECdEGkgISAAGogDTYCACANDQBBAEEAKQOAgoSAAEJ+IAKtiYM3A4CChIAAC0EAIAWnIgA2ApyAhIAAQQBBADYCoICEgAALIAynIgJBcGoiDSABIA0gAWsiDkEfSyIQGyIPIAYgAmoiAyAAIAAgA2siBkEfSxsgD2tBAUEDIBAbcjYCAAJAAkAgDkEQRw0AIA9BADYCDCANQcyCyZEENgIMIA1BBDYCAAwBCyANQcyCyZEENgIMIA5BIEkNACABQQA2AgwgASAOQQJyNgIAIAJBbGogDjYCACABIA5BHiAOZyIPa3ZBAXEgD0EBdGtBNGoiD0ECdEGkgISAAGoiECgCACIONgIUIAFBADYCECAQIAE2AgACQCAORQ0AIA4gATYCEAtBAEEAKQOAgoSAAEIBIA+thoQ3A4CChIAAAkBBACgCnICEgAAgDUcNAEEAIAE2AqCAhIAADAELIA0gDSgCAEF9cSABRUEBdHI2AgALAkAgBkEgSQ0AIANBADYCDCADIAZBAnI2AgAgAEF8aiAGNgIAIAMgBkEeIAZnIgFrdkEBcSABQQF0a0E0aiINQQJ0QaSAhIAAaiIGKAIAIgE2AhQgA0EANgIQIAYgAzYCAAJAIAFFDQAgASADNgIQC0EAQQApA4CChIAAQgEgDa2GhDcDgIKEgAACQEEAKAKcgISAACAARw0AQQAgAzYCoICEgAAgAg8LIAAgACgCAEF9cSADRUEBdHI2AgAgAg8LAkBBACgCnICEgAAgAEcNAEEAQQA2AqCAhIAAIAIPCyAAIAAoAgBBAnI2AgALIAILDAAgACABEIGAgIAAC6sFAQZ/AkAgAEUNAAJAAkAgAEEgSQ0AIABBD3ENAEEAKAKcgISAACICIABNDQAgAEFwaiIDQQAoApiAhIAAIgRJDQAgAygCDEHMgsmRBEcNAEEgIQUgAyEGAkAgAygCACIHQQRHDQAgAyAETQ0BIABBYGoiBigCACEHQTAhBQsgBkUNACAHQXBxIgAgAiAGa0sNACAHQQ1xQQFHDQAgACAFSQ0AIANBADYCDCADQQA2AgAgBkEANgIAAkAgB0ECcQ0AIAYgBkF8aigCACIFayIGKAIQIQMCQCAGKAIUIgdFDQAgByADNgIQCwJAAkAgA0UNACADIAc2AhQMAQsgBUEeIAVnIgNrdkEBcSADQQF0a0E0aiIDQQJ0QaSAhIAAaiAHNgIAIAcNAEEAQQApA4CChIAAQn4gA62JgzcDgIKEgAALIAUgAGohAAsCQCAAIAZqIgNBACgCnICEgABPDQAgAygCACIFQQFxDQAgAygCECEHAkAgAygCFCIDRQ0AIAMgBzYCEAsgBUFwcSEFAkACQCAHRQ0AIAcgAzYCFAwBCyAFQR4gBWciB2t2QQFxIAdBAXRrQTRqIgdBAnRBpICEgABqIAM2AgAgAw0AQQBBACkDgIKEgABCfiAHrYmDNwOAgoSAAAsgBSAAaiIAIAZqIQMLIAZBADYCDCAGIABBAnI2AgAgA0F8aiAANgIAIAYgAEEeIABnIgdrdkEBcSAHQQF0a0E0aiIHQQJ0QaSAhIAAaiIFKAIAIgA2AhQgBkEANgIQIAUgBjYCAAJAIABFDQAgACAGNgIQC0EAQQApA4CChIAAQgEgB62GhDcDgIKEgABBACgCnICEgAAgA0cNAUEAIAY2AqCAhIAADwsQhICAgAAACyADIAMoAgBBfXEgBkVBAXRyNgIACwsJABCGgICAAAALCABBiIKEgAALvgEBBX9BACEAQQAoAoyAhIAAQYyAhIAAaiIBLQAAIQJBACgCkICEgAAhAwJAAkAgAkEBRw0AIAEoAABBgYTJAUYNAQsDQCABIABqIQIgAEEBaiIEIQAgAi0AAA0AC0EAQRM2AoiChIAAQQAgAzYCjIKEgABBACABNgKQgoSAAEEAIARBf2o2ApSChIAAAAtBAEETNgKIgoSAAEEAIAM2AoyChIAAQQAgASgABDYCkIKEgABBAEEANgKUgoSAAAALLwBBAEEENgKIgoSAAEEAIAE2AoyChIAAQQAgADYCkIKEgABBAEEANgKUgoSAAAALLwBBAEEJNgKIgoSAAEEAIAE2AoyChIAAQQAgADYCkIKEgABBAEEANgKUgoSAAAAL7gwOBH4BfwJ8A34BfwF+AX0BfwF9AX8BfQN8AX8KfAJAAkACQAJAAkACQAJAAkAgAUH/////AUsNACABrSIGQgKGIgcgAK18QoCAgIAQWg0AAkAgAA0AIAENAgsgA0H/////A0sNAiADrSIIQgGGIgkgAq18QoCAgIAQWg0CAkAgAg0AIAMNBAsCQCABRQ0AIANFDQAgACAHp2ogAk0NACACIAmnaiAASw0FCwJAIAMgA0EDbiIBQQNsa0UNAEF/DwtBACEKAkAgA0EDSQ0AIAGtIQkgBUQAAAAAAADwv6AhCyAERAAAAAAAAPC/oCEMIAIhA0IAIQcDQAJAIAMvAQAiAa1C//8Dg0IBhiINQgGEIg4gBlQNAEF/DwsCQCADQQJqIgozAQBCAYYiD0IBhCAGVA0AQX8PCwJAIANBBGoiEDMBAEIBhiIRQgGEIAZUDQBBfw8LAkACQCAAIA2nQQJ0aioCACISIBJcIAAgD6dBAnRqIhMqAgAiFCAUXHINACAAIBGnQQJ0aiIVKgIAIhYgFlwNACASuyIFIRcCQCAWuyIYIBS7IhkgGCAWIBRgGyAWIBRdIhobIgQgBGINAAJAIAQgBWNFDQAgBCEXDAELIAUgBCAEIAVmGyEXCyAZIQQCQCAaDQAgGCEEIBYgFF4NACAZIQQLIAUhGwJAIAQgBGINACAFIRsgBCAFYw0AIAQhGyAEIAVkDQAgBSEbCwJAAkAgF0QAAAAAAADAv6CbIhxEAAAAAAAAAABmRQ0AIBxEAAAAAAAAAABkDQELRAAAAAAAAAAAIRwLIBtEAAAAAAAAwD+gnCEEAkACQCAMIAxhDQAgBCEdDAELIAwhHSAEIARiDQACQCAEIAxjRQ0AIAQhHQwBCyAMIAQgBCAMZhshHQsgHCAdZA0BIBNBBGoqAgAiFrshHiAVQQRqKgIAIhS7Ih8hIAJAIBYgFlwiEw0AIB4hICAUIBRcDQAgHyEgIBQgFl0NACAeIB8gFCAWYBshIAsgACAOp0ECdGoqAgAiErshBAJAAkAgEiASXCIVRQ0AICAhIQwBCyAEISEgICAgYg0AAkAgICAEY0UNACAgISEMAQsgBCAgICAgBGYbISELIB8hIAJAIBMNACAeISAgFCAUXA0AIB4hICAUIBZdDQAgHyEgIBQgFl4NACAeISALAkACQCAVRQ0AICAhIgwBCyAEISIgICAgYg0AIAQhIiAgIARjDQAgICEiICAgBGQNACAEISILAkACQCAhRAAAAAAAAMC/oJsiI0QAAAAAAAAAAGZFDQAgI0QAAAAAAAAAAGQNAQtEAAAAAAAAAAAhIwsgIkQAAAAAAADAP6CcISACQAJAIAsgC2ENACAgISQMAQsgCyEkICAgIGINAAJAICAgC2NFDQAgICEkDAELIAsgICAgIAtmGyEkCyAjICRkDQEgHSAcYg0AICMgJGINACAZIAWhICQgBKGiIB4gBKEgHCAFoaKhISAgGyAXoSAioCAhoUQAAAAAAADAP6IhGyAFIBihICQgH6GiIAQgH6EgHCAYoaKhIgUhBAJAIBggGaEgJCAeoaIgHyAeoSAcIBmhoqEiHCAcYiITDQAgHCEEIAUgBWINACAFIQQgBSAcYw0AIBwgBSAFIBxmGyEECyAbRHsUrkfheqQ/oCEdAkACQCAgICBiIhVFDQAgBCEbDAELICAhGyAEIARiDQACQCAEICBjRQ0AIAQhGwwBCyAgIAQgBCAgZhshGwsgGyAdmmNFDQACQCATDQACQCAFIAViDQAgBSAcYw0AIAUgHGQNAQsgHCEFCwJAIBUNAAJAIAUgBWINACAFICBjDQAgBSAgZA0BCyAgIQULIAUgHWQNAQsgByAIWg0IIAIgB6dBAXRqIAE7AQAgB0IBfCINIAhaDQkgAiANp0EBdGogCi8BADsBACAHQgJ8Ig0gCFoNCiACIA2nQQF0aiAQLwEAOwEAIAdCA3whBwsgA0EGaiEDIAlCf3wiCUIAUg0ACyAHpyEKCyAKDwtBoZPmwQZBfxCIgICAAAALQaGT5sEGQX8QiICAgAAAC0Ghk+bBBkF/EIiAgIAAAAtBoZPmwQZBfxCIgICAAAALQaGT5sEGQX8QiICAgAAAC0Ghk+bBBkHwABCHgICAAAALQaGT5sEGQfkAEIeAgIAAAAtBoZPmwQZBhgEQh4CAgAAAC9QKBAZ+A38BfgR/AkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCABQf////8DSw0AIAGtIghCAYYiCSAArXxCgICAgBBaDQACQCAADQAgAQ0CCyADQf////8DSw0CIAOtIgpCAYYiCyACrXxCgICAgBBaDQICQCACDQAgAw0ECyAFQQBIDQQgBK0gBa0iDHxCgICAgBBaDQQCQCAEDQAgBQ0GCyAHQf////8DSw0GIAetQgGGIg0gBq18QoCAgIAQWg0GAkAgBg0AIAcNCAsgBCAFaiEOIAAgCadqIQ8CQCABRQ0AIAVFDQAgDyAETQ0AIA4gAEsNCQsgBiANp2ohEAJAIAFFDQAgB0UNACAPIAZNDQAgECAASw0KCyACIAunaiEBAkAgA0UNACAFRQ0AIA4gAk0NACABIARLDQsLAkAgA0UNACAHRQ0AIAEgBk0NACAQIAJLDQwLAkAgBUUNACAHRQ0AIA4gBk0NACAQIARLDQ0LAkAgCEIDg0IAUQ0AQQAPCwJAIAxCA34gClENAEEADwsCQCAHQYADRg0AQQAPC0LAACEJIAYhAQNAIAFC///9//f/n4CAfzcBACABQQhqQYCAAjsBACABQRJqQYCAAjsBACABQRRqQYCAgoB4NgEAIAFBCmpCgID+//f/3///ADcBACABQRhqIQEgCUJ+fCIJUEUNAAwOCwtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALAkAgBQ0AQQEPCyAGQQZqIQ8DQAJAIAIzAQBCAoYiDUIChCIKIAhUDQBBAA8LQgAhCUIAIQsCQCAAIA2nIhBBAXRqLgEAIgFBwUFIDQBCByELIAFB7y5KDQAgAUHAPmpB//8DcUHQD26tIQsLAkAgACAKp0EBdGouAQAiBUHBQUgNAEIHIQkgBUHvLkoNACAFQcA+akH//wNxQdAPbq0hCQsgBCAJQgOGIAt8Igk8AAACQCACQQJqMwEAQgKGIgtCAoQiDSAIVA0AQQAPCwJAIAJBBGozAQBCAoYiCkIChCIRIAhUDQBBAA8LIAYgCadBDGwiA2oiByAHLgEAIg4gACAKp0EBdGoiEi4BACIHIA4gB0gbIhMgACALp0EBdGoiFC4BACIOIAEgDiABSBsiFSATIBVIGzsBACAPIANqIhMgEy4BACITIAcgEyAHShsiByAOIAEgDiABShsiASAHIAFKGzsBACAGIANBAnIiE2oiASABLgEAIgcgEkECai4BACIBIAcgAUgbIhIgFEECai4BACIHIAAgEEEBdGpBAmouAQAiDiAHIA5IGyIQIBIgEEgbOwEAIA8gE2oiECAQLgEAIhAgASAQIAFKGyIBIAcgDiAHIA5KGyIHIAEgB0obOwEAIAYgA0EEaiIHaiIBIAEuAQAiAyAAIBGnQQF0ai4BACIBIAMgAUgbIg4gACANp0EBdGouAQAiAyAFIAMgBUgbIhAgDiAQSBs7AQAgDyAHaiIHIAcuAQAiByABIAcgAUobIgEgAyAFIAMgBUobIgUgASAFShs7AQAgAkEGaiECIARBAWohBCAMQn98IgxCAFINAAtBAQsLHAEAQYCABAsUPHN0ZC5ydD4AAAAA9P///wAAAAA=";var hh=448*1024,na=384,CV=()=>Uint8Array.from(atob(id),i=>i.charCodeAt(0));async function sd(i=CV()){let t={state:"unavailable",filtered:0,built:0,fallback:0,bytes:0};try{let{instance:e}=await WebAssembly.instantiate(i,{}),n=e.exports;n.__wasm_call_ctors?.();let s=n.blood_alloc(hh,16)>>>0;if(!s)throw Error("grid workspace");let r=n.memory.buffer,a=s+na*2,o=new Int16Array(r,s,na);return t.bytes=r.byteLength,t.state="ready",{metrics:t,prepare:(u,f,h)=>{if(t.state!=="ready"||!(f instanceof Uint16Array)||u.byteLength+f.byteLength+h.length>hh-na*2){t.fallback++;return}try{let d=a+u.byteLength,m=d+f.byteLength;if(new Int16Array(r,a,u.length).set(u),new Uint16Array(r,d,f.length).set(f),n.grid(a,u.length,d,f.length,m,h.length,s,na)===1)return h.set(new Uint8Array(r,m,h.length)),t.built++,o}catch{t.state="disabled"}t.fallback++},cover:(u,f,h,d,m,g)=>{if(t.state!=="ready"||!(h instanceof Uint16Array)||f*4+d*2>hh-na*2)return;let A=a+f*4;try{new Float32Array(r,a,f).set(u.subarray(0,f));let p=new Uint16Array(r,A,d);p.set(h.subarray(0,d));let V=n.cover(a,f,A,d,m,g)>>>0;if(V<=d&&V%3===0)return V<d&&h.set(p.subarray(0,V)),t.filtered++,V}catch{t.state="disabled"}}}}catch{return{metrics:t,prepare:void 0,cover:void 0}}}async function rd(i,t,e,n){let s=i.city,r=new URLSearchParams(location.search);s.fastView=!0,s.regionScale=!0,s.habitats=n.habitats,s.groundBounds=n.ground,s.canopy=new hl(s.group,n.mix,i.studio);for(let h of Object.values(s.mats))h.defines.LC_MEADOW=1;i.post.efficientBloom=!0,i.post.usePairedBloom();let a=()=>s.breeze=!t.matches&&r.get("wind")!=="0";a(),t.addEventListener("change",a),i.motionBudget=r.get("motion")!=="0",s.streamAhead=r.get("stream")!=="0";let[o,l]=await Promise.all([s.init(()=>{}),sd()]);if(s.prepareGrid=l?.prepare,s.coverage.kernel=l?.cover,s.mats.sea=ea("sea"),n.coast){let h=await(await e("/city/shore.bin?v="+s.version)).arrayBuffer(),d=new Float32Array(h,0,6),[m,g,A,p,V,y]=d;if(V*y!==h.byteLength-24)throw Error("Invalid shore raster");let x=new Vn(new Uint8Array(h,24),V,y,ii);x.minFilter=x.magFilter=be,x.wrapS=x.wrapT=Fn,x.needsUpdate=!0,ul.uShore.value=x,ul.uShoreBox.value.set(m,g,A,p)}let c=new Sn(26e4,26e4,1,1);c.rotateX(-Math.PI/2);{let h=c.getAttribute("position"),d=new Float32Array(h.count*4);for(let m=0;m<h.count;m++)d.set([h.getX(m),h.getY(m),h.getZ(m),0],m*4);c.setAttribute("pos4",new Me(d,4))}s.sea=new ae(c,s.mats.sea),s.sea.frustumCulled=!1,s.sea.renderOrder=9,s.group.add(s.sea),s.sea.visible=n.coast;let u=-1,f="";return document.addEventListener("click",()=>i.lightRevision++,!0),i.onFrame.push(()=>{s.sea.position.y=K.uTide.value,s.sea.visible&&(s.waterInView=!0);let h=Math.floor(i.time*20),d=i.rig.cam.view,m=d?.enabled?[d.offsetX,d.offsetY,d.width,d.height].join("/"):"";f!==m&&(f=m,i.lightRevision++),i.animateMotion=!t.matches||!!s.simulation?.(),!i.manual&&i.animateMotion&&u!==h&&i.skyReady()&&(u=h,i.lightRevision++)}),l}function ad(i,t,e){let n=document.body,s=i.city;n.dataset.engine="4.10",n.dataset.prepared=String(Math.round(performance.now())),i.onPresented=()=>{if(!e()||!s.built||!(s.loadedOnce||s.frame>16&&s.stats().tiles>30))return;i.onPresented=void 0;let r=i.r.getContext(),a=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);i.waitingForBootGPU=!0,r.flush(),n.dataset.submitted=String(Math.round(performance.now()));function o(){let l=a?r.clientWaitSync(a,0,0):r.ALREADY_SIGNALED;if(l===r.TIMEOUT_EXPIRED){setTimeout(o,8);return}if(i.waitingForBootGPU=!1,a&&r.deleteSync(a),!(r.isContextLost()||!e())){if(l===r.WAIT_FAILED){window.bootFailure();return}t.hidden=!0,n.dataset.ms=performance.now().toFixed(0),n.dataset.ready="true"}}setTimeout(o,4)}}var sr={timashevsk:{name:["Кубанская равнина","Kuban plain"],offset:180,bud:83,full:128,bloom:105,gold:288,drop:326,grass:.32,dry:.28,snow:.27},anapa:{name:["Черноморское побережье","Black Sea coast"],offset:180,bud:72,full:116,bloom:93,gold:302,drop:346,grass:.65,dry:.41,snow:0},krasnodar:{name:["Долина Кубани","Kuban valley"],offset:180,bud:77,full:122,bloom:99,gold:294,drop:335,grass:.43,dry:.22,snow:.12},khabarovsk:{name:["Средний Амур","Middle Amur"],offset:600,bud:115,full:150,bloom:134,gold:269,drop:304,grass:.05,dry:.03,snow:.79}},dl=i=>/^20[2-9]\d-\d\d-\d\d$/.test(i)&&Number.isFinite(Date.parse(i))&&new Date(i).toISOString().slice(0,10)===i;var qi=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},fl=(i,t,e,n)=>qi(i,t,n)*(1-qi(t,e,n));function Al(i,t){let e=sr[t];if(!e||!dl(i))throw RangeError("Bad regional date");let n=1+(Date.parse("2024"+i.slice(4))-Date.UTC(2024,0,1))/864e5,a=.23+.77*(qi(e.bud,e.full,n)*(1-qi(e.gold+3,e.drop,n))),o=fl(e.bud,e.bloom+6,e.full+12,n),l=fl(e.bloom-13,e.bloom,e.bloom+16,n),c=fl(e.gold-32,e.gold,e.drop,n),u=e.grass+(1-e.grass)*qi(e.bud-26,e.full-5,n)*(1-qi(e.gold+10,e.drop+12,n))-e.dry*fl(157,226,279,n),f=e.snow*(1-qi(35,e.bud-12,n)+qi(e.drop+2,365,n)),h=[3,3,0,0,0,1,1,1,2,2,2,3][Number(i.slice(5,7))-1];return{leaf:a,spring:o,flower:l,autumn:c,grass:u,snow:f,quarter:h}}function uh(i,t,e){let n=sr[i],s=[n.bloom+4,200,n.gold,15][t];return String(e)+new Date(Date.UTC(2024,0,s)).toISOString().slice(4,10)}var od={tours:[{id:"route",n:"Кореновск. На двух берегах",name:"Korenovsk. On both banks",stops:[{id:"panorama",n:"Кореновск",name:"Korenovsk",x:260,z:-460,title:"По обе стороны воды",titleEn:"On either side of the water",t:"С северо-запада на восток карту пересекает Бейсужёк Левый. Отыщи в зелени на противоположных берегах группы домов и соединяющие их дороги.",en:"The Beysuzhyok Levy crosses the map from the northwest towards the east. Find the houses on both banks and the roads between them.",seconds:12,shot:"wide"},{id:"park",n:"Школьный парк",name:"School Park",x:-104,z:-1644,title:"На северном берегу",titleEn:"On the north bank",t:"Начнём со Школьного парка. Совсем рядом с ним находится храм Саввы Освященного. От парка до ближайшего изгиба реки несколько улиц.",en:"Start in School Park near the Church of St Sabbas. A few streets separate the park from the nearest bend of the river.",seconds:12,shot:"wide"},{id:"river",n:"Бейсужёк Левый",name:"Beysuzhyok Levy River",x:194,z:-880,title:"Разлив среди кварталов",titleEn:"Water between the blocks",t:"С этого ракурса видно, как широкая полоса воды разделяет улицы Кореновска. Веди камеру на восток по изгибу берега к мосту.",en:"From this angle the water forms a wide break between the streets. Follow the curve of the bank east to the bridge.",seconds:12,shot:"wide"},{id:"bridge",n:"Восточная переправа",name:"Eastern crossing",x:2113,z:-562,title:"Два берега в одном кадре",titleEn:"Both banks in one view",t:"Мост даёт удобный ориентир. Посмотри вдоль дороги, затем повернись к реке. Вдали на южном берегу находится стадион сахарного завода.",en:"Use the bridge to get your bearings. Follow the road, then turn to the river. The sugar factory stadium lies on the south side.",seconds:12,shot:"wide"},{id:"stadium",n:"Стадион сахарного завода",name:"Sugar factory stadium",x:2427,z:406,title:"К югу от реки",titleEn:"South of the river",t:"У стадиона сравни длину игрового поля с соседними участками. Дальше маршрут идёт на запад, к культурному центру города.",en:"Compare the length of the playing field with the neighbouring plots. From the stadium the tour heads west to the cultural centre.",seconds:12,shot:"wide"},{id:"palace",n:"Районный центр культуры",name:"District cultural centre",x:-440,z:50,title:"В городском центре",titleEn:"In the town centre",t:"Отсюда до Владимирского храма совсем недалеко. Найди направление на юг и посмотри вдоль улиц к следующему кварталу.",en:"The Church of St Vladimir is a short distance away. Face south and look along the streets towards the next block.",seconds:12,shot:"close"},{id:"church",n:"Храм князя Владимира",name:"Church of St Vladimir",x:-527,z:342,title:"Над улицами Кореновска",titleEn:"Above the streets",t:"Поднимись чуть выше куполов. Со стороны храма видно, как близко друг к другу расположены крупные здания в центре города.",en:"Rise just above the domes. The view from the church shows how closely the largest buildings in the centre are grouped together.",seconds:12,shot:"close"},{id:"station",n:"Станция Кореновск",name:"Korenovsk station",x:1282,z:537,title:"К железной дороге",titleEn:"Out to the railway",t:"В конце маршрута посмотри вдоль рельсов. Затем отдали камеру, пока за прямыми улицами вновь не появится вода Бейсужка.",en:"Look along the rails at the end of the tour. Pull back until the water of the Beysuzhyok appears beyond the straight streets.",seconds:12,shot:"close"}]}]};var gs=od.tours[0],yn=gs.stops;function ld(i){let t=i.get("stop")??"1";return i.get("tour")===gs.id&&/^[1-9]\d?$/.test(t)&&+t<=yn.length?+t-1:-1}function fh(i){return yn[i].seconds*1e3}function cd({engine:i,reduced:t,q:e,visit:n,sync:s,share:r,tr:a,svg:o,warm:l}){let{rig:c,city:u}=i,f=P=>document.getElementById(P),h=f("story"),d=f("chapters"),m=f("chapterlist"),g=-1,A=!1,p=0,V=0,y=!1,x=!1,_=!1,M=!1,v=P=>String(P).padStart(2,"0"),E=P=>'<svg class="line" aria-hidden="true" viewBox="0 0 24 24"><path d="'+P+'"/></svg>',S=(P,B)=>{P.title=B,P.setAttribute("aria-label",B)};function R(){if(g<0){e.delete("tour"),e.delete("stop"),e.delete("auto");return}e.set("tour",gs.id),e.set("stop",String(g+1)),e.set("auto",A?"1":"0")}function T(){if(g<0)return;let P=innerWidth,B=innerHeight,H=P>=960||B<=510||P/B>=1.22,et=H?Math.min(.223,(h.offsetWidth+h.getBoundingClientRect().left)/P*.49):0,J=H?0:Math.min(.175,(h.offsetHeight+13)/B*.44);c.cam.setViewOffset(P,B,-Math.round(P*et),Math.round(B*J),P,B),i.lightRevision++}function U(){let P=f("tourplay"),B=g===yn.length-1;P.innerHTML=E(A?"M8 5v14M16 5v14":_?"M4 10a8 8 0 1 1 1 7M4 4v6h6":"M7 4v16l13-8Z");let H=A?a("Пауза","Pause"):_?a("Сначала","Replay"):a("Продолжить","Resume");P.append(H),S(P,H),P.setAttribute("aria-pressed",String(A)),f("tourprev").disabled=g===0,f("tournext").innerHTML=B?E("M4 13l5 5L20 6"):o("right"),S(f("tournext"),B?a("Завершить экскурсию","Finish tour"):a("Далее","Next stop")),f("tourfocus").hidden=!x,h.dataset.state=_?"ended":A?"playing":"paused"}function k(){if(g<0)return;let P=yn[g];f("storytitle").textContent=a(P.title,P.titleEn),f("storytext").textContent=a(P.t,P.en),f("chaptername").textContent=a(gs.n,gs.name),f("storycount").textContent=v(g+1)+" / "+yn.length,f("storyhint").textContent=a("Смахни карточку, чтобы сменить остановку","Swipe the card to change stops"),f("storylabel").textContent=a("На двух берегах","On both banks"),S(f("tourprev"),a("Назад","Previous stop")),S(f("tourclose"),a("Выйти из экскурсии","Exit tour")),S(f("tourlist"),a("Все остановки","All stops")),S(f("chapterclose"),a("Закрыть","Close")),S(f("tourlink"),a("Скопировать ссылку на остановку","Copy stop link")),S(f("tourfocus"),a("Вернуть ракурс","Recenter")),document.title=v(g+1)+" · "+f("storytitle").textContent+" — "+a(gs.n,gs.name),U(),T()}function I(P,B=A,H=!1){P<0||P>=yn.length||(d.open&&d.close(),g=P,A=B,x=_=y=M=!1,V=0,p=fh(g),c.hold=!1,document.body.classList.add("touring"),h.hidden=!1,f("storycopy").scrollTop=0,f("progressline").style.transform="scaleX(0)",n(yn[g],H),k())}function Q(){g<0||(d.open&&d.close(),g=-1,A=!1,c.hold=!1,h.hidden=!0,c.cam.clearViewOffset(),i.lightRevision++,document.body.classList.remove("touring"),R())}function O(){let P=yn[g];Q(),n(P,!0),(f("tourstart").hidden?f("all"):f("tourstart")).focus({preventScroll:!0})}function L(){g<0||!A||(A=!1,V=0,c.hold=!!c.fly,U(),s())}function j(){g<0||x||(L(),x=!0,_=!1,c.hold=!1,U())}function G(){if(A)return L();if(_)return I(0,!0);if(x)return I(g,!0);c.hold=!1,A=!0,V=0,U(),s()}function Z(){L(),m.replaceChildren(),yn.forEach((B,H)=>{let et=document.createElement("button"),J=document.createElement("span");J.textContent=v(H+1),et.dataset.stop=String(H+1),et.append(J,a(B.title,B.titleEn)),H===g&&et.setAttribute("aria-current","step"),et.insertAdjacentHTML("beforeend",o("right")),et.onclick=()=>{I(H,!1),f("tourlist").focus({preventScroll:!0})},m.append(et)}),d.showModal();let P=m.children[g];P.focus({preventScroll:!0}),P.scrollIntoView({block:"center"})}function tt(P){g+P===yn.length?O():I(g+P)}f("tourprev").onclick=()=>tt(-1),f("tournext").onclick=()=>tt(1),f("tourplay").onclick=G,f("tourclose").onclick=O,f("tourlink").onclick=r,f("tourfocus").onclick=()=>I(g,!1),f("tourlist").onclick=Z,f("chapterclose").onclick=()=>d.close(),d.onclick=P=>{(P.target===d&&P.clientX<d.getBoundingClientRect().left||P.target===d&&P.clientX>d.getBoundingClientRect().right)&&d.close()};let dt,wt=f("storycopy");wt.onpointerdown=P=>{P.isPrimary&&(dt=[P.clientX,P.clientY],wt.setPointerCapture(P.pointerId))},wt.onpointercancel=()=>{dt=null},wt.onpointerup=P=>{if(!dt)return;let B=P.clientX-dt[0],H=P.clientY-dt[1];dt=null,Math.abs(B)>42&&Math.abs(B)>Math.abs(H)*1.5&&(B<0?g<yn.length-1:g>0)&&tt(B<0?1:-1)},wt.addEventListener("scroll",()=>{wt.scrollTop>1&&L()}),addEventListener("keydown",P=>{if(g<0||d.open||f("drawer").open||P.target.matches("input")||!f("air").hidden||!f("move").hidden||P.ctrlKey||P.metaKey||P.altKey)return;let B={ArrowRight:()=>tt(1),ArrowLeft:()=>tt(-1),Escape:O," ":G}[P.key];typeof B!="function"||P.key===" "&&P.target.closest("button")||(P.stopImmediatePropagation(),P.preventDefault(),P.repeat||B())},!0);for(let P of["moveopen","atmos","places","info"])f(P).addEventListener("click",L,!0);return addEventListener("resize",()=>{g>=0&&(T(),V=0,c.hold=!1)}),document.addEventListener("visibilitychange",()=>{document.hidden&&L()}),t.addEventListener("change",()=>{t.matches&&g>=0&&I(g,!1,!0)}),document.fonts.ready.then(T),i.onFrame.push((P,B)=>{if(g<0||x||!A||document.hidden||!document.body.dataset.ready||c.fly||u.pending||u.inflight||u.queue.length){V=0;return}if(!y){y=!0,V=B;return}if(V&&(p-=Math.min(1500,Math.max(0,B-V))),V=B,f("progressline").style.transform="scaleX("+Math.min(1,1-p/fh(g))+")",!M&&l&&g+1<yn.length&&p<fh(g)-1400){M=!0;let H=g,et=yn[H+1];l(et.x,et.z,()=>g===H&&A&&!document.hidden)}p<=0&&(g+1<yn.length?I(g+1,!0):(_=!0,L()))}),{go:I,paint:k,pause:L,dismiss:Q,manual:j,write:R,get active(){return g>=0},get state(){return{i:g,playing:A,remaining:p,settled:y,dirty:x,finished:_}}}}var Ji=class{p=[];n=[];c=[];g=[];tri(t,e,n,s,r,a){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]],u=Math.hypot(c[0],c[1],c[2])||1;for(let f of[t,e,n])this.p.push(...f),this.n.push(c[0]/u,c[1]/u,c[2]/u),this.c.push(...s,r),this.g.push(a)}quad(t,e,n,s,r,a=0,o=0){return this.tri(t,e,n,r,a,o),this.tri(t,n,s,r,a,o),this}box(t,e,n,s,r,a,o,l={}){let c=new Qt(o),u=[c.r,c.g,c.b],{tint:f=0,glow:h=0,tx:d=0,tz:m=0,dz:g=0}=l,A=s/2,p=a/2,V=[t-A,e,n-p],y=[t+A,e,n-p],x=[t+A,e,n+p],_=[t-A,e,n+p],M=[t-A+d,e+r,n-p+m+g],v=[t+A-d,e+r,n-p+m+g],E=[t+A-d,e+r,n+p-m+g],S=[t-A+d,e+r,n+p-m+g];return this.quad(M,S,E,v,u,f,h),this.quad(V,M,v,y,u,f,h),this.quad(y,v,E,x,u,f,h),this.quad(x,E,S,_,u,f,h),this.quad(_,S,M,V,u,f,h),this}tube(t,e,n,s,r={}){for(let a=0;a<e.length-1;a++)for(let o=0;o<n;o++){let l=(u,f)=>{let h=f/n*Math.PI*2;return[t+Math.sin(h)*u[1],u[2]+Math.cos(h)*u[1]*(u[3]??1),u[0]]},c=new Qt(typeof s=="string"?s:s(a,o));this.quad(l(e[a],o),l(e[a+1],o),l(e[a+1],o+1),l(e[a],o+1),[c.r,c.g,c.b],typeof r.tint=="function"?r.tint(a,o):r.tint??0,r.glow?.(a,o)??0)}return this}flat(t,e,n,s=0){let r=new Qt(n),a=[r.r,r.g,r.b];for(let o=1;o<t.length-1;o++){this.tri(t[0],t[o+1],t[o],a,s,0);let l=c=>[c[0],c[1]-e,c[2]];this.tri(l(t[0]),l(t[o]),l(t[o+1]),a,s,0)}return this}fin(t,e,n=0){let s=new Qt(e),r=[s.r,s.g,s.b];for(let a=1;a<t.length-1;a++)this.tri(t[0],t[a],t[a+1],r,n,0),this.tri(t[0],t[a+1],t[a],r,n,0);return this}build(){let t=new _e;return t.setAttribute("position",new ue(this.p,3)),t.setAttribute("normal",new ue(this.n,3)),t.setAttribute("col",new ue(this.c,4)),t.setAttribute("glow",new ue(this.g,1)),t.computeBoundingBox(),t}},hd=xn+`attribute vec4 col; attribute float glow; attribute vec3 iTint; attribute vec2 iState; varying vec3 vW; varying vec3 vN; varying vec4 vC; varying float vG; varying vec3 vT; varying vec2 vS;
void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); vC=col; vG=glow; vT=iTint; vS=iState; gl_Position=projectionMatrix*viewMatrix*w; }`,ud=vn+`varying vec3 vW; varying vec3 vN; varying vec4 vC; varying float vG; varying vec3 vT; varying vec2 vS; uniform float uGhost;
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
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.); }`,pl=new fe({uniforms:{...K,uGhost:{value:0}},vertexShader:hd,fragmentShader:ud}),IV=new fe({uniforms:{...K,uGhost:{value:1}},vertexShader:hd,fragmentShader:ud,transparent:!0,depthTest:!1,depthWrite:!1,blending:Xi}),TV=new fe({vertexShader:"void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"void main(){}",colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2}),Ki=class{constructor(t,e,n,s,r=32){this.geo=t;this.ghost=e;this.parent=n;this.reg=s;this.cap=r,this.mesh=null,this.tint=null,this.state=null,this.make()}geo;ghost;parent;reg;mesh;n=0;tint;state;cap;make(){let t=new _e;for(let n of["position","normal","col","glow"])t.setAttribute(n,this.geo.getAttribute(n));this.tint=new en(new Float32Array(this.cap*3),3),this.state=new en(new Float32Array(this.cap*2),2),t.setAttribute("iTint",this.tint),t.setAttribute("iState",this.state);let e=new ls(t,this.ghost?IV:pl,this.cap);e.frustumCulled=!1,e.renderOrder=this.ghost?40:10,e.instanceMatrix.setUsage(mn),e.userData.depth=TV,e.matrixAutoUpdate=!1,this.mesh&&(e.instanceMatrix.array.set(this.mesh.instanceMatrix.array),this.parent.remove(this.mesh),this.mesh.dispose()),this.mesh=e,this.parent.add(e),this.ghost||this.reg(e)}add(t,e,n,s){if(this.n>=this.cap){let a=this.tint.array.slice(0),o=this.state.array.slice(0);this.cap*=2,this.make(),this.tint.array.set(a),this.state.array.set(o)}t.toArray(this.mesh.instanceMatrix.array,this.n*16);let r=this.n++;this.tint.setXYZ(r,e.r,e.g,e.b),this.state.setXY(r,n,s)}flush(){let t=this.mesh;if(t.count=this.n,t.visible=this.n>0,this.n)for(let e of[t.instanceMatrix,this.tint,this.state])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0;this.n=0}};var Te="#f9f4e3",ai="#355168",ia="#e7ae37";var dh=new Map;function Ah(i){return dh.has(i)||dh.set(i,new Qt(i).toArray()),dh.get(i)}var Zn=class extends Ji{turn(t,e){let n=this.p.length,s=Math.cos(t),r=Math.sin(t);e();for(let a of[this.p,this.n])for(let o=n;o<a.length;o+=3){let l=a[o],c=a[o+2];a[o]=s*l+r*c,a[o+2]=s*c-r*l}}beam(t,e,n,s,r,a,o,l,c=0){let u=this.p.length,f=Math.hypot(n-t,s-e),h=(n-t)/f,d=(s-e)/f;this.box(0,-a/2,r,f,a,o,l,{glow:c});for(let m of[this.p,this.n])for(let g=u;g<m.length;g+=3){let A=m[g],p=m[g+1];m[g]=h*A-d*p+(m===this.p?(t+n)/2:0),m[g+1]=d*A+h*p+(m===this.p?(e+s)/2:0)}}lathe(t,e,n,s,r=24){let a=(o,[l,c])=>[t+Math.sin(2*Math.PI*o/r)*c,l,e+Math.cos(2*Math.PI*o/r)*c];for(let o=0;o<r;o++)for(let l=1;l<n.length;l++){let c=n[l-1],u=n[l];this.quad(a(o,c),a(o+1,c),a(o+1,u),a(o,u),Ah(s))}}};var Vs={glow:8},vs={glow:1},On="#fefbf0",Si="#a49981",Rn="#754328",He="#304451",gl=class extends Zn{place(t,e,n,s,r){let a=this.p.length;this.turn(s,r);for(let o=a;o<this.p.length;o+=3)this.p[o]+=t,this.p[o+1]+=e,this.p[o+2]+=n}},ml="#e5edf0",BV="#9db9ca",ph="#287198";var FV="#567483",Zi=2*Math.PI;function gh(i,t,e,n,s,r,a=0){i.quad(t,e,n,s,Ah(r),0,a)}function UV(i,t,e,n,s=1){let r=a=>Math.sign(a)*Math.pow(Math.abs(a),s);return[t*r(Math.cos(i)),n,e*r(Math.sin(i))]}function DV(i,t,e,n,s,r=0){for(let a=0;a<n;a++){let o=a*Zi/n,l=(a+1)*Zi/n;gh(i,t(o),e(o),e(l),t(l),typeof s=="function"?s(a):s,r)}}function fd(i,t,e=64){for(let n=1;n<t.length;n++){let s=([r,a,o,,,l,c])=>u=>{let f=UV(u,r,a,o,l);return f[0]+=c||0,f};DV(i,s(t[n-1]),s(t[n]),e,t[n][3],t[n][4])}}function oi(i,t,e,n,s,r=0){let[a,o,l]=t,[c,u,f]=e;i.place(a,o,l,-Math.atan2(f-l,c-a),()=>i.beam(0,0,Math.hypot(c-a,f-l),u-o,0,n,n,s,r))}function bi(i,t,e,n,s,r,a=!0){if(i.box(t,e-.08,n,s+.32,r+.16,.21,On),i.box(t,e,n+.09,s,r,.14,ai,vs),a)for(let[o,l,c]of[[s/2+.16,.107,On],[s/2,.17,ai]])i.tube(t,[[n+l-.08,o,e+r],[n+l,o,e+r],[n+l,0,e+r]],16,c,{glow:()=>c===ai?1:0});i.box(t,e,n+.18,.075,r+(a?s/2:0),.07,Te),i.box(t,e+r*.71,n+.18,s,.085,.075,Te),i.box(t,e-.14,n+.06,s+.53,.15,.41,On)}function LV(i,t){t||i.box(0,-2,0,36,3,17,Si);for(let e of[-1,1])for(let n of[-1,1]){let s=[e*13,1,n*6],r=[0,31,n*2.6];t?oi(i,[e*8,1,n*6],r,.44,Te,10):oi(i,s,r,1.42,ml,9)}}var wi="#b45536",sa="#346466",mh="#923c23";function PV(i,t,e,n,s){if(t==="boat"){if(e){i.box(-1.3,6,0,.18,4,.21,He),i.box(-1.3,8.9,0,2.22,.13,.16,He);for(let r of[-1,1]){for(let a=-1;a<=1;a++)i.box(a,5.03,r*1.448,.7,.5,.045,ai,vs);for(let a=-7;a<=7;a++)i.box(1.17*a,3.97,r*1.78,.05,.67,.06,On);i.box(0,4.57,r*1.78,16.47,.07,.07,On)}}else{i.box(0,-3,0,20,5,4.1,Si,{tx:1.9,tz:.3}),fd(i,[[10,1.67,1.94,,,.57],[11.68,1.92,2.4,mh,0,.62],[12.68,2.13,3.8,FV,0,.55],[12.7,2.14,3.98,He,0,.55],[0,0,3.99,Si]],32),i.box(0,4,0,4.12,1.91,2.88,"#7f9298"),i.box(-.6,5.91,0,2.76,.32,2.94,Te);for(let r of[-6.6,6.6])i.lathe(r,0,[[4,1.38],[5,1.29],[5.3,.76],[5.32,0]],"#576c76",14)}return}if(t==="engine"){if(!e){i.box(0,-2,0,24,2.78,4.4,Si),i.box(0,2.28,0,21,.39,3,wi),i.box(-7.3,2.7,0,6.2,2.16,3,He),i.box(-3.23,2.67,0,3.31,3,3.44,"#293640"),i.box(-3.2,5.6,0,3.73,.26,3.85,He);for(let r=0;r<12;r++){let a=r*Zi/12,o=(r+1)*Zi/12;gh(i,[-1.6,4+1.3*Math.cos(a),1.3*Math.sin(a)],[8.93,4+1.3*Math.cos(a),1.3*Math.sin(a)],[8.93,4+1.3*Math.cos(o),1.3*Math.sin(o)],[-1.6,4+1.3*Math.cos(o),1.3*Math.sin(o)],He)}i.box(8.9,2.91,0,.3,2.12,2.14,He),i.lathe(7.46,0,[[5,.36],[6.3,.55],[6.45,.43]],"#18222a"),i.lathe(2.4,0,[[5,.62],[5.73,.61],[5.94,0]],"#26323d")}for(let r of[0,Math.PI])i.turn(r,()=>{let a=r?-1:1;e&&(i.box(-3.15*a,4.1,1.72,1.88,1.2,.06,ai,vs),i.box(0,.84,1,23,.16,.13,He),i.box(3.2*a,1.83,1.48,8.04,.18,.09,"#dbbb82"));for(let o of[-9,-7.4,-5.8,-1,1,3,5,7]){let l=o<-4?.64:.91;if(!e)i.tube(a*o,[[.8,l,1+l],[1.24,l,1+l],[1.24,0,1+l]],16,wi);else for(let c=0;c<4;c++)i.beam(a*o,1+l,a*o+l*Math.cos(c*1.57),1+l+l*Math.sin(c*1.57),1.29,.1,.11,Te)}});return}if(["station","hall","palace","theatre","museum"].includes(t)){let r=t==="station",a=t==="hall",o=t==="theatre",l=t==="palace",c=t==="museum",u=r?n>56?8:5.7:c?Math.min(8.1,n*.32):a?11:9.5,f=s*.5,h=n*(o?.56:l?.47:r?.29:.33),d=r?"#e5bda9":c?"#dca571":o?"#e1ddc9":a?"#d7c6a9":"#efdbb4",m=r?"#6d696d":c?"#904735":"#6a7478";if(e)for(let g of[0,Math.PI])i.turn(g,()=>{let A=Math.max(2,Math.floor((n-h)/7.6));for(let y=0;y<A;y++)for(let x of[-1,1]){let _=x*(h*.5+(n-h)*.5*(y+.5)/A),M=r&&n>76&&Math.abs(_)>n*.377?f+.53:f;if(a||c&&u>6)for(let v=1.47;v<u-1.6;v+=3.14)bi(i,_,v,M,1.35,1.77,!1);else bi(i,_,1.64,M,Math.min(1.82,(n-h)/A*.28),u*.44,r||l)}let p=f+.73,V=h>15?5:3;for(let y=0;y<V;y++){let x=(y-(V-1)/2)*h/(V+1),_=y===(V-1)/2;bi(i,x,_?.62:1.57,p,Math.min(2.1,h/(V+1)*.52),_?3:2.1,r),(r||a||l)&&bi(i,x,5.33,p,Math.min(2,h/(V+1)*.51),1.63,r)}i.box(0,4.32,p+1,h*.91,.3,2.54,On,Vs),(o||c)&&i.box(0,u-.9,p+.08,h*.83,1.3,.17,o?"#176a78":wi,Vs);for(let y of[-1,1])for(let x of[.41,.28])i.box(h*x*y,.28,p+1.76,.29,4.1,.29,Te);for(let y=0;y<4;y++)i.box(0,y*.155,p+2.42-y*.32,h*.76,.165,1.54,Si);r&&u>7&&(i.tube(0,[[p+.01,1.13,u+1.68],[p+.16,1.13,u+1.68],[p+.16,0,u+1.68]],24,Te),i.beam(0,u+1.68,.74,u+2.14,p+.19,.105,.1,He),i.beam(0,u+1.68,-.46,u+2.02,p+.19,.1,.12,He))});else if(i.box(0,-4,0,n,4.65,s,Si),i.box(0,.65,0,n,u-.65,s,d),i.box(0,u-.25,0,n+.54,.47,s+.54,On),i.box(0,u+.2,0,n+.73,r||c?Math.min(3.3,s*.18):.52,s+.72,m,{tx:r||c?2:0,tz:r||c?f+.34:0}),i.box(0,0,0,h,u+(r?3.6:1.33),s+1.4,d),i.box(0,u+(r?3.6:1.33),0,h+.67,.47,s+1.75,Te),(r||l)&&i.box(0,u+(r?4.05:1.74),0,h+.7,Math.min(3,h*.156),s+1.77,m,{tx:h*.5,tz:.4}),r&&n>76)for(let g of[-1,1])i.box(g*n*.438,.01,0,n*.122,u+2,s+1,d),i.box(g*n*.438,u+2,0,n*.127,3.2,s+1.41,m,{tx:n*.048,tz:f*.6});return}if(t.startsWith("yard")){let r=Number(t.slice(4)),a=2.8+r%4*.1;if(!e)i.box(0,-2,0,n,2+a,s,r%4===0?"#eadcc2":Te),i.box(0,a,0,n+.74,Math.min(3,s*.51),s+.79,r%2?"#b68b53":"#cdab6e",{tx:n*.24,tz:s/2+.38}),i.box(-n*.26,a+.2,0,.61,s*.49+.24,.59,On);else{for(let o of[-1,1])for(let l of[-.26,.26])i.box(l*n,1.08,o*s/2,.83,1,.12,ph,vs);i.box(0,.1,s/2,1.19,2.1,.1,Rn)}return}if(e&&["hut","smith","office","school"].includes(t))for(let r=-5;r<=5;r++){let a=n*r*.095,o=s/2+2.3;if(!(Math.abs(a)<.79)){i.box(a,-1,o,.082,2.14,.082,Rn);for(let l=0;l<6;l++)i.box(a,.13+l*.147,o+.05*Math.sin(l+r),n*.1,.078,.075,l%2?Rn:"#c6874b");if(t==="hut"){let l=1.53+.22*Math.sin(13*r);i.box(a,-.3,o-.43,.085,l+.32,.085,"#49712d"),i.lathe(a,o-.43,[[l-.27,.17],[l,.32],[l+.21,.13]],"#fbc136",9),i.box(a,l-.13,o-.13,.31,.29,.12,"#713c22")}}}if(t==="grove"||t==="pine"){let r=t==="pine";for(let a=0;a<(r?11:32);a++){let o=a*2.39996,l=Math.sqrt(a)*.093,c=Math.cos(o)*n*l,u=Math.sin(o)*s*l,f=14+4*Math.sin(a*71);if(e)for(let h=0;h<5;h++){let d=1.256*h+a;oi(i,[c,r?f*.57:2.1,u],[c+(r?3:.91)*Math.cos(d),r?f-1:-.33,u+(r?3:.91)*Math.sin(d)],r?.25:.41,Rn)}else{i.lathe(c,u,[[-5,.8],[1,.59],[f*.74,.16]],Rn,9);for(let h=0;h<3;h++){let d=c+Math.sin(a+h*2)*(r?2:.6),m=u+Math.cos(a+h*2)*(r?2:.6),g=f*(.4+h*.15),A=r?["#294d35","#456d3e","#58874b"]:["#7c3c1c","#b35322","#de8231"];i.lathe(d,m,r?[[f-3+h,.2],[f-1+h,3.8],[f+.5+h,2.4],[f+1+h,0]]:[[g-3,1],[g,2.48-h*.35],[g+6,0]],A[h],9)}}}return}if(t==="sail"){let r=["#c0a789","#b39372","#d2b998","#aa8d71"];for(let a=0;a<16;a++){let o=(a-7.5)*1.42,l=21+4*Math.sin(a*.22)+.73*Math.sin(a*3),c=a===5||a===6||a===7;if(!e)i.box(o,-4,0,1.58,5.35,1.8,r[a%4]),i.box(o,c?4.6:1,0,1.56,l-(c?4.6:1),1.52+.22*Math.sin(a),r[(a+2)%4],{tz:.2});else for(let u=0;u<9;u++){let f=1.7+u*2.86+o*.14;f<l&&(!c||f>4.7)&&i.box(o,f,0,1.6,.19,1.85,r[u%4])}}return}if(["estate","hut","depot","smith","school","office"].includes(t)){let r=["smith","school","office","hut"].includes(t),a=t==="depot",o=a?sa:r?t==="smith"?"#906445":t==="school"?"#607878":"#c2974d":"#7a3d32",l=r?3.1:a?3.65:6.4;if(!e)i.box(0,-4,0,n,4.6,s,Si),i.box(0,.6,0,n,l,s,r?Te:a?"#ead7ad":"#f1e4c9"),i.box(0,l+.6,0,n+1.6,s*.38,s+1.74,o,{tx:r?n*.24:.23,tz:s/2+.83}),i.box(-n*.26,l+1,0,.96,s*.4,1,wi),r||i.box(0,3.44,s*.5,n*.9,.27,2.36,o);else for(let c of[0,Math.PI])i.turn(c,()=>{for(let u=-2;u<=2;u++){let f=u*n*.18;u?bi(i,f,1.54,s*.5,Math.min(n*.1,1.2),1.28,!1):i.box(0,.59,s*.5,1.32,2.43,.2,Rn),r||(i.box(f,-1,s*.5+1,.16,4.44,.15,Rn),a||(bi(i,f,4.27,s*.5,1.16,1.54,!1),i.box(f,3.66,s*.5+1,.16,3.39,.16,Rn)))}if(!r)for(let u=0;u<20;u++)i.box((u-9.5)*n*.045,3.68,s*.5+1,.074,.96,.074,On);i.box(0,3.21,s*.5+.11,n,.11,.21,r?ph:On,Vs)});return}if(t==="board"){for(let r=-2;r<=2;r++)i.place(r*4,0,Math.sin(r)*1.4,r*.48,()=>{if(e)oi(i,[.12,5.9,0],[3.45,1.2,0],.06,He),i.box(.58,.14,0,4,.22,.85,r%2?wi:ph);else{i.lathe(0,0,[[-.5,.1],[6,.04]],He);let a=[0,.44,0],o=[3.45,1.2,0],l=[.12,5.9,0],c=[.22,2.45,.38];for(let[u,f,h]of[[a,o,ml],[o,l,r%2?"#e77728":"#1198b1"],[l,a,Te]])gh(i,u,f,c,c,h)}});return}if(t==="wheel"){let r=i.p.length;LV(i,e);for(let a=r;a<i.p.length;a++)i.p[a]*=.53;return}if(["church","timber","chapel"].includes(t)){let r=t==="chapel",a=t==="timber",o=a?"#ae7045":r?"#fff5dc":"#f9eee1",l=a?sa:r?wi:"#347689",c=n/23,u=s/16,f=r?.46:a?.61:Math.sqrt(c*u),h=i.p.length;e||(i.box(0,-6,0,22,6.85,13,Si),i.box(0,.85,0,21,6.7,12.7,o),i.box(0,7.55,0,22,3.8,13.4,l,{tx:.5,tz:6.68}),i.box(2,-4,0,11,12.3,15.8,o),i.box(2,8.29,0,11.44,2.7,16.3,l,{tx:5.7,tz:1}));for(let[d,m,g]of r||a?[[1,2.6,14]]:[[2,3.9,14],[-8.23,2.61,16]])if(!e)i.lathe(d,0,[[6,m],[g-.46,m],[g,m+.36]],o,12),i.lathe(d,0,[[g,m+.37],[g+.66,m*.77],[g+1.6,m*.96],[g+2.55,m*.91],[g+4,m*.39],[g+5.25,.04]],r?l:ia,18),i.box(d,g+5,0,.19,2.62,.16,ia),i.box(d,g+6.6,0,1.67,.17,.17,ia);else for(let A=0;A<12;A++)i.place(d,0,0,Zi*A/12,()=>bi(i,0,g-3.26,m*.966,.89,1.6));if(e)for(let d of[0,Math.PI])i.turn(d,()=>{for(let m=-1;m<=1;m++)bi(i,(d?-2:2)+m*3,2.35,7.91,1.3,3.35);for(let m of[-8.85,-5.7,9.1])bi(i,(d?-1:1)*m,2.3,6.38,1.42,3.07);if(i.box(0,7.36,6.42,21.5,.23,.32,Te,Vs),a)for(let m=0;m<18;m++)i.box(d?-2:2,1.1+m*.36,7.94,11,.05,.09,Rn)});for(let d=h;d<i.p.length;d+=3)i.p[d]*=c,i.p[d+1]*=f,i.p[d+2]*=u;return}if(t==="beacon"||t==="tower"||t==="tank"){let r=t==="beacon",a=r?17:14,o=r?Math.min(3,n*.48):1.2;if(e){for(let l=0;l<16;l++)i.turn(Zi*l/16,()=>i.box(0,a+.34,o,.073,1.2,.073,He));i.lathe(0,0,[[a+1.43,o*1.05],[a+1.56,o*1.05]],Te);for(let l=2;l<a;l+=4)i.box(0,l,o*(1-.35*l/a),.46,.94,.13,ai,vs);if(r)for(let l=0;l<8;l++)i.turn(l*Zi/8,()=>i.box(0,a+.67,o*.72,o*.44,1.47,.24,"#fff7c0",Vs))}else{for(let l=0;l<5;l++)i.lathe(0,0,[[l?a*l/5:-3,o*(1-l*.07)],[a*(l+1)/5,o*(.93-l*.07)]],r?l%2?wi:Te:sa,16);i.lathe(0,0,[[a-1,o],[a,o*1.04],[a+.38,o*1.04]],He),i.lathe(0,0,[[a+.38,o*.74],[a+2.4,o*.74]],ai,16,{glow:1}),i.lathe(0,0,[[a+2.4,o*.87],[a+3.46,.01]],wi),r||i.lathe(0,0,[[a-4,1.2],[a-3,2],[a+2.39,2],[a+2.88,0]],"#82989b",16)}return}if(t==="mill"){if(!e)i.lathe(0,0,[[-3,4],[.63,4],[8,2.5]],"#eee6ce",12),i.lathe(0,0,[[7.9,3],[10.27,0]],"#ad8154",12),i.box(0,.1,3.76,1.3,2.26,.29,Rn);else for(let r=0;r<18;r++)i.lathe(0,0,[[r*.4+.8,4.045-r*.083],[r*.4+.86,4.045-r*.083]],Rn,12);for(let r=0;r<4;r++){let a=Zi*r/4+.68,o=(l,c)=>[l*Math.cos(a)-c*Math.sin(a),7+l*Math.sin(a)+c*Math.cos(a),4.27];if(!e)oi(i,o(0,0),o(6,0),.24,Rn),oi(i,o(1.37,.91),o(6,.91),.15,Te);else for(let l=0;l<=13;l++)oi(i,o(1.37+l*.35,0),o(1.37+l*.35,1.03),.12,Te)}return}if(t==="ship"){if(e){for(let r of[-1,0,1]){let a=n*(r*.226-.046);i.box(a,9,0,1.19,16,1.25,Te),oi(i,[a,24,0],[a+14,11,0],.83,"#d7ad64"),oi(i,[a-9,11,0],[a,25,0],.13,Rn)}for(let r of[-1,1])for(let a=-2;a<=2;a++)i.box(-n*.36+a*2.35,19.1,r*s*.5,.14,2.6,.19,Te)}else{fd(i,[[n*.43,s*.38,-3,,,.43],[n*.48,s*.46,3.2,mh,0,.44],[n*.5,s*.5,9,He,0,.43],[n*.5,s*.5,9.45,Te,0,.43],[0,0,9.45,"#ad7762"]],48),i.box(-n*.36,9.3,0,14,9.6,s*.78,Te),i.box(-n*.36,18.86,0,12,3,s,ai,vs),i.box(-n*.36,21.83,0,13,.4,s+.45,Te),i.box(-n*.4,19,0,4,6,5,wi);for(let r=-1;r<=1;r++)i.box(n*(.07+r*.226),9.38,0,n*.2,1.6,s*.75,mh)}return}if(t==="dolmen"){if(!e)i.box(0,-.8,0,3.24,2.49,2.93,"#a59b85",{tx:.19,tz:.12}),i.box(0,1.65,0,3.81,.59,3.46,"#c7bca6",{tx:.2,tz:.13});else{i.tube(0,[[1.31,.27,.68],[1.53,.27,.68],[1.53,0,.68]],14,"#32332f");for(let r of[-1,1])i.box(r*1.38,-.4,1.27,.33,2,.63,"#928c80",{tx:.08,tz:.1})}return}if(["outcrop","stone","cascade"].includes(t)){let r=t==="cascade";for(let a=-4;a<=4;a++){let o=n*a/9,l=Math.sin(a)*1.25,c=3+Math.sin(a*3.67)*1.74;if(!e)i.box(o,-23,l,n*.18,23+c,s,a%2?"#998e79":"#ac9e83",{tx:.4,tz:1.6});else for(let u=0;u<4;u++)i.box(o,c-1.6*u,l+.16,n*.19,.39,s-1.2,u%2?"#bbb49e":"#8c826d",{tx:.11,tz:.09})}if(!e&&r)for(let a=-2;a<=2;a++)oi(i,[a*.44,5.1,s*.4],[a*.63,-4,s*.83],.56,a%2?BV:ml);return}if(t==="memorial"||t==="cross"){if(e){i.box(0,2.13,.77,.93,.84,.14,He);for(let r=0;r<5;r++)i.box(0,2.28+.132*r,.86,.61,.039,.05,ia,Vs)}else{for(let r=0;r<5;r++)i.box(0,r*.34-1.1,0,n-r*.41,1.41,s-r*.41,Si);if(i.box(0,1.55,0,1.59,2.48,1.5,On,{tx:.27,tz:.27}),t==="cross")i.box(0,4,0,.36,5,.32,He),i.box(0,7.18,0,3.2,.35,.32,He);else for(let r of[-1,1])i.box(r*.92,1.6,0,.94,6.32+r,1.19,He,{tx:.37,tz:.22})}return}if(!e)i.box(0,-4,0,n,10,s,Te),i.box(0,6,0,n+.74,.46,s+1,sa),i.box(0,1.9,s*.5,n*.87,3.36,.41,ai,vs),i.box(0,5.3,s*.51,n*.98,.37,3,On,Vs),t==="museum"&&i.lathe(n*.35,0,[[6.4,s*.37],[8.2,s*.31],[10.41,.4]],ml,24);else for(let r=0;r<=12;r++)i.box((r/12-.5)*n*.88,.04,s*.5+.35,.24,5.19,.47,sa)}function dd(i,[t,,e,n,s,r,a,o],l){i.place(e,o,n,s,()=>PV(i,t,l,r,a))}var Ad=[["palace",169066e3,-440.38031,50.45713,1.39743,69.66348,53.83262,43.23611,.70948],["church",169300663,-527.19575,341.94705,.01242,31.32465,20.04026,45.77514,.99987],["station",171038589,1282.37765,537.37155,.62226,42.44141,14.53698,42.44379,.99873]];function pd(i,t){let e=new dn,n=new qt,s=new Qt(16777215),r=[];i.scene.add(e);function a(o,l,c){function u(h){let d=new gl;l(d,h);let m=new Ki(d.build(),!1,e,g=>i.casters.push(g),1);return m.add(n,s,.5,0),m.flush(),m.mesh.frustumCulled=!0,m.mesh.computeBoundingSphere(),m.mesh.name=o+(h?"-trim":"-base"),m.mesh}let f=u(!1);r.push({main:f,limit:c,load:()=>u(!0),trim:null})}for(let o of Ad)a(o[0],(l,c)=>dd(l,o,c),o[0]==="ship"?1250:580);return i.onFrame.push(()=>{let o=i.rig.cam;for(let l of r){let{main:c,limit:u}=l,f=c.boundingSphere.distanceToPoint(o.position)<u*(l.trim?.visible?1.16:1);!l.trim&&f&&i.frustum.intersectsObject(c)&&(l.trim=l.load(),i.lightRevision++),l.trim&&l.trim.visible!==f&&(l.trim.visible=f,i.lightRevision++)}}),e}var xs={palace:[-440.38031,50.45713,258,35,173,334,6,"В городском центре","In the town centre"],church:[-527.19575,341.94705,337,32,99,153,10,"Над улицами Кореновска","Above the streets"],station:[1282.37765,537.37155,302,35,100,204,4,"К железной дороге","Out to the railway"]};function md(i){let[t,e,n,s,r,a]=xs[i],o=innerWidth/innerHeight,l=o<1?a*Math.max(.77,.462/o):r*Math.max(1,1.35/o),c=o<1?-.013*l:innerHeight<600?.078*l:.052*l,u=n*Math.PI/180;return{x:t-c*Math.cos(u),z:e-c*Math.sin(u),az:n,tilt:s,dist:l}}function gd([i,t]){let e=atob(t),n=0;function s(){let a=0,o=0,l;do{if(n>=e.length||o>28)throw Error("Invalid motion data");l=e.charCodeAt(n++),a|=(l&127)<<o,o+=7}while(l&128);return a>>>1^-(a&1)}let r={};for(let[a,o]of Object.entries(i)){let l=[0,0,0],c=[0,0,0];r[a]=Array.from({length:o},()=>l.map((u,f)=>(l[f]+=c[f]+=s())/1e4))}if(n!==e.length)throw Error("Bad route length");return r}var Vd=gd([{drive:1428,bike:369,shore:704,walk:482,park:386,alley:382,market:532,train:1347},"882jAuyNQMLGswio7aMCgZVAt4a1CAIAAAAEAAECAAICAAEKAAILAAEJAAIJAAEJAgIJAQAJAAEJAAIJAAELAAIHAAEJAAIWAAE8AAINAAALAAENAAIDAAEBAAIBAAEBAgIBAQADAAEBAAIBAAGuAQACcgABAAACAwABAQACAwAAAAABAwACAQABAwACAQABAQICAQEBPAACAgAAAwABAwACBQABBQACAwABBQACAwABBQACAwAABQABDgACYgABCAICBgEBCAACCAABCAACBgAACgABBgACCAABCAACBgABAAACBQABAgACAgAAAgIBBAECAgABAgACAgABBAACAgABAgACAgAAKgABFAACCAABCAACCAABBgACCgABBgLfAwIBAAYAAAgAAAYAAAYCAA4BAAYAAAQAAAQCAQQBAgYAAAIAAAAAABECAAMBAAEAAAcAAAQCABIBAAYAAQIAAgYCAAQBAAQAAAQAAAYAAAQCAAQBAAQAAAYAAXMCAl8BAAQAAAIAAAIAAAICAAQBAAAAAAIAAAQCAQIBAgAAAAQAAIcBAAAfAgABAQABAAADAAAAAgABAQADAAEBAAIBAgAAAQAFAAAWAACsAQAAAQIAAQEAAQAAAwABAAICAwEAAQAAAQAAAQAAAQIAAQEAsgEAAJYCAAAFAgEHAQIFAAAFAAAHAgAFAQAFAAAHAAAFAAAFAgAHAQB+AAE6AAIFAgAHAQAFAAAHAAAFAAAFAgAFAQAHAAAFAAEFAgIHAQBKAAACAAABAgABAQABAAABAAABAAAOAgEEAQIAAAAEAAACAgAYAQBOAAAEAAAAAAAEAgAAAQAEAAECAAICAgACAQAEAAAAAAACAAAOAgAOAQAGAAACAAEGAgIEAQAGAAACAAAGAgAEAQAEALYECA0ACAACgwEAASECAAEBAgIAAQAAAAEAAgIAAQECAAIBAAEAAgIAAQAAAB0AAvsCAgEJAQALAAIHAAELAAAHAAALAgILAQEHAAAJAAILAAEJAACCAQIC9AEBAQsAAAkAAAkAAgkAAQkAAAsCAgcBAQsAAAkAAgsAAQcAANgCAgDAAQECAQABAwAAAQACAQABAwIAAQEAAQACAQABAwAALAACAgIBtwEBAAsAAgAAAQEAAAIAAAACAgEBAQIAAAEAAgIAAQAAAAECAj0BAecBAAAAAAAAAAICAAEBAAAAAgIAAQEAAAAAAAIAAAECAAABAgBhAQJjAAECAAAAAAIAAAEAAgABAQICAAEAAAAAAAAAAAIAAgEBAQAsAAIOAAEAAAAEAAIEAgEAAQAEAAACAAIEAAECAAACAgICAQEcAACuAgACAQABAgAAAAAAAQICAgEBAAAAAQACAgABAADTBATOAQACAQBmAADKAQAAAwAAAAIAAwEAAAAAAwAAAQAAAQAAAQIAAQEAAQAAAQAAcgACUgIBCwEACQAACwAACQAACQAADQIABwEACwAACwAACQAACQIA1wEBAGMAAAkAAAsAAAkAAAsCAAkBAAkAAAsAAAsAAAkCAAkBAAsAAOEDAABBAAIBAAECAgAAAQAAAAAAAAAAAAAAAgAAAQABAAACAAAbAACzAwAACAIADgEACAAADACJAQbpAQIKAQEKAgAMAQAKAgIKAAEKAQAaAgAkAQIIAgEKAQAIAgIIAAEKAQAIAgAIAQIIAgEIAQAKAgAIAQIAAgEBAAAAAQIEAgECAQACAgAAAQIEAgECAAAEAQAAAgICAQECAgDEAQECEgIBAAEAAAIAAAACAAEBAAIAAQEAAgICAAEBAAIAAAAAQAEC6AECARgBAA4CAggBAQQCAAgBAAYCAgYAAQgBAAYCAAQBtVyRA/oJAbACAQCWAwACIgABzAEAAAACAAABAgIAAQEAAAAAAAACAgIBxFN40wsAAQAAggEAAq4DAAEEAAACAAACAAIEAAECAAAEAAACAAICAAEEAAACAK4RFI4DAv0DAgGlAgEAFAICEgABFAEAFAIAFAECBwIBAwAABgECCgIBCAAACAEAoQQCAmEBARACAAwAAg4BAQ4CAA4AAA4BAg4CAQ4BAA4CAA4AAgQBAbcBAgAEAQICAgECAAAEAQACAgIEAAECAQACAgIEAQECAgAEAAAtAQKJAQIBAwEAAQICAwABAQEAAQIAAwACAQEBAQIAAwECAwIBAAAABwEAAQICBgEBBAIACAACBAEBBgIABgAABAEPCngABAAABgAABAAAGwAAAwAADAEADgIBEAACDAAADgAADAAAEAAADgAADAAAEAAADAAA+QIBAbsBAgIIAAAEAAAEAAAIAAAEAAAGAAAGAAAEAAAIAQEEAgIGAADlAgAAHQAABwAABwAABwAABwAABwAACQEBBQKDA1amEAAFAAAHAAEFAAK+BAAA1AEAAQUAAgcAAAUAQTHXEgIHAAEFAAIJAgEFAQIHAAAFAgEJAQK2AgAB7AECAgEBAQAAAgACAQABAgAAAQACAgABAQIAAgEAAQACAgABAaMFAAJlAgEJAQIJAAEJAgIJAQELAAIHAgAJAQEJAAIJAAEJAgJ7AQHzAwACBwIBBwECBQABBwICBwEBBwACBQIBBwECBwABBwACLgIBvgEBApwBAAEIAgIGAQEKAAIGAgAIAQEIAAIGAgEIAQIIAAEIAgIIAQHWAQACNgABAgICBAEBAgACAgIBBAECAAABBAICBAEBAAACBAIBNAECmgMAAQAAAgACAAABAQAAAgACAQABAgAAAQACAgABAQAAAgACAT4BAlQAAQMAAgACAQMBAgMAAQACAgMBAQEAAgECAQEBAgMAAQECAmEBACMAAQIAAgECAQABAgAAAQACAgABAQAAAgACAQABAgAAAQACAg8BAQQAAgACAQQBAgIAAQQAAgACAQQBAgIAAAQCAQABAgQAASYCAiABAZUBAAIDAgEDAQIFAAEFAAIDAgEDAQIHAOwEC+wDAAUAAAUBAjoCASwAAAABAAUCAgEAAQEBAAMCAAEAAAEBAgMCAQEAAAMBAAECAkoAASgBAAkCAAUAAAkBAgcCAQcAAAkBAAcCAgcAAQkBAAUCAAkAAGcBAjECAQcAAAMBAAUCAAUAAgMBAQcCAAMAAAcBAgMCyQIG7wMCBwAAwQEAADsAAAAAAAAAAAAAAQAAAgAAAAAAAAACAAABAAAAAAAAAQEAAhUAAAYAAAoAAAYAAAoAAAYAAQoAAigAABYAAAAAAAACAAABAR8AAi8AAAYAAAQAAAYAAAYAAAYAAQQAAgYA8QQWkgEBBgECAgIBBgACOwEBGwICBAEBBAICBgABAgECCAIBAgACBgEBBAIABAECBgIBBAACqwEBAQ8CAgYBAQQCAgQAAQYBAgQCAQQAAgYBAQQCAgQBAQQCAg0AAX8BAgICAQQBAgACAQQAAgIBAQICAAIBAgICAQIAAgQBAQICAkcAAXcBAgQCAQABAgICAQQA8w8JuQECAAABAAIAAgEAAgAAAAAAAgIAJQECEwABAAIAAAEAAwAAAgIAAwEAAAACAAIBAQEAAAAAAQAAAAIAwAEBAgQAAQMCAAIBAAEAAAECAAABAAEAAgAAAQECAAEBAAIAAAACAAIBAAAAAgECAQEBAAEAAAMCAAABAAEAAAEAAgMCAQABAAEALAlnAAABAQEAAgoCABABAAEAAAACAQEBAgEAAAACAAABAQMAAgICAAEBAAEAAAACAQEBAgAAAAECAAABAAEAAQACAgEBAAAAAAECAKIBAQHoAQACAAIAAQEAAAAAAQIBAAECAQAAAQIAAAEAAAABAwICAgEAiAIAAEYCAAABAQAAAgICAAIBAAAAAAICAQABAgIAAAACAAIBAGQAAcADAgICAQAEAAAEAgAEAQECAAICAgAEAQAEAAACAgEEAQIEAAAPAgALAQACAAEEAgIAAQAEAAAAAgAEAQEAAAIEAgACAQACAAACAgG1BQECIQAAAAAAAAIAAgEBAgACAAIAAAEAAgAAAgIBAAECAgAAHQIAOwEAAAABAQICAQEAAAAAAAIAAQEBAQACAAIAAQEAAAAAAQIBvgIBAnwAAAMCAAABAAMAAQECAgABAAMAAAECAAABAQMAAgECAAUBACUAAAECAQABAgEAly8j3gQABAECAgIBAgEABAAAAgIAAgECBAIBSwEA1wEAAAMCAAABAAMCAgMBAQEAAAECAAEBAAMCAgEBAQMAAAECxhkargQBFQACAgEAAQIAAgABAQACAgAAAQABAgECAQIVB8MDAAABAAAAAB4CAKIBAQAAAAAAAgAAAQECAAIBAgAAAQAAAAAAAgAAAQAAAAAAAAAoAgC8AQEAAAAABAIABAEXAe0DAAQCAgABAQQAAgIAAQIAAgICAQIBAogBAAH2AQACAgABBAICAgEBAgACBAABBAAAAgICAgEBBAACAgABBAICEAEBDAACAAABBAACAAIBAAECBAABAAACAgABAAIABAECAAABAAACjQECAREBAgEAAQEAAgMAmTiQAbgPAA0BAFICAAEBAhMAARECABMBABMCAEcBAEsCAhkBARUCABkBABUAABkCABUBAhkCARcBABcC7hY//QoAEQABDwACMwAADwAAAwIABwEBBQACBwAABQAABQIABQEBBwACBQAABwAABQIBvgEBAioAAAAAAAAAAAAAAQACAgABAAAAAAAAAAAAAQACAgABAAAAAN4BAABCAAEmAgJAAQADAAADAAABAAEDAAIDAgABAe4wZ+MDAgIAAQIAAlECAREBAgIAAQIAAgEAAQIAAgACAQABAAIAAgAAAQAAAgAAAQMCAmsBAQIAAgAAAQQAAgAAAQICAAABAgQAAQAAAgIAAQIAAgACARUBAj0AAQAAAgAAAQIAAgACAQABAAAAAgIAAQEAAgICAQIBkhkM5gEAZQIBcwECCQIACQEACQIBBwECCwIACQEBCQICCQAACQEACQIBCQECFAIAEAEBAQICAQEAAwIAAQEBAQICAQEAAwIBAAECBQIAAAAAAQHyBa4CxAEAkAECAgwBAQ4CAgoBAQwCAgwBAQwAAgwCAQoBAA4CAgoBAQ4CAl0BASEAAggCAQgBAgwCAQYBAAoAAggCAQoBAggCAQoBAggCAQoBAuMBAAFnAgAHAQIJAgEHAQIJApkVD6sFAgUCAQMAAgEAAAUBAQECAgUAAXEAAg0BAQECAgAAAQEAAgEBAAACAQEAAgAAAQMAAgABAQACAjAAAYoBAAICAQACAgEAAAICAAECAQIEAgEGAAICAAECAQIAAgECAAK2AQAAagEBAAICAQABAQACAQABAAECAAIBAwACAAAAAQEBAAICAQABwgEAAgIBAQMCAgIAAQMAAgABAAECAQAAAgEAAQEBAgECAQAAAm4AAc4BAAIBAQECAgIAAAABAAECAQIAAgEAAAIBAAECAQIAAgEAAAI+AAAcAQEGAgICAAEGAAICAAEEAQIGAgECAAIGAAACAQEEAgIpAAGPBQACAQEBAgICAAABAQACAgEAAAIBAQACAgABAAECAQIBAgAC3QMAAYcFAAIFAQEFAgIHAAADAAEJAQIDAgEHAAIFAAEFAQIHAgEFAAIKAAACAQEBAgIAAAEBAAIBAQEAAgIBAAEBAAIBAAAAAQEAAgIsAAGUAgACAgEBAAICAgABAgACAgEBAAICAgAAAAABAgGPBRBwAAAAAJQBAQKWAQIBAAAAAgEAAAIAAAAAAgAAAgEAAAIAAAAAAgEAAgIAAQACoAEBASgCAAIAAAABAAACAAIAAAIBvwcIaQAAAQAAAAAAAAACAAAgAgDkAQEAAAAAAAAAAgAAAAIAAgEAAAAAAgAAAAACAAIBAgEAAgAAMAAANAAAAAIAAgEAAACy15QB4vEy59Rc/ZmWAfn0MqrOXAIAAgECAQIBAgECAQIAAAECAgIBAQECAgIKAQGoAwACAQIBAQECAAIBAAECAwIBAgECAQABAQICAAEBAQICAAEBKQACLQIBAAECAwIBAAECAwABAQICAQEBAQICAQEBAQACAQIBAQECqgECAQwBAgAAAQACAgEBAQICAgEBAQECAgIBAQEAAgACAQEBAk4CAXgBAgIAAQECAgABAQECAgEBAQEAAgACAQABAgACAQEBAgIAAc0CAgJDAQEAAgIAAQEAAAIBAgEAAQIAAgEBAQIAAgEAAQIAAAFVAgLRAQEBAgICAQEBAgACAQIBAgECAQIBAgECAQABAgICAQEBAgICNwEBEQACAgIBAgGaAhf7CAACAAAEAAAEAAAEAAAEAAAEAgACAQAMAAFAAAICAAAAAAACAAAAAAAEAAABAAAEAAAAAAAAAAACAAECAAJmAACUAQAAAAAAAwAAAgAAAwAAAAAAAQAAAAABAQACAQAAAAAAAQAA0gEAAFQCAAEBAAEAAAAAAAEAAAAAAQEAAgEAAAAAAAEAAAEAAAoAAJIDAAACAAACAAAEAAAAAAEEAAIEAAAAAAAEAAACAAACAAACANACSZMEAH8AAAAAAAIAAAEAAAACAAABAAIAAAEAAAAAAAAAAAIAAAEAAFIAAGAAAQMAAgMAAAEAAAMAAAEAAAMAAAMAAAEAAAEAygaZAf8rAAkCAVgBAlAAAAcCAAsBAQcAAgkCAAkBAQkAAgkCAAkBAQcAAg8CAAMBAEkAAcECAAIJAgAHAQELAAIHAgAJAQEJAAIJAgAJAQAJAAEHAgILAQAHAAHPBAICVwEACgABCgICCAEACgAADAABCAICCgEACgABCAICDAEACgABgQECAnMBAAYAAAICAQgBAgQAAAQCAQYBAgQAAC4AAS4CAhIBABQAACwCAVQBAg0AAA8CAQ0BAg0AAA0CAQ8BAg0AAA8CAA0BAQ0AAg0AAA8CAZQBAQIQAAADAgEDAQIFAAAFAgABAQEHAAIBAgAFAQEFAAIDAgADAQCcAQABgAECAgkBAAkAAQkAAgkCAAcBAQIAAjQC1gQf5QoCAQABAAAAAAAAEAACgAEAAQsAAAkAAgsCAQkBAAsAAAsAAgkAAQsAAAkAAAsAAgkAAQsAAE8AAl8AAQECAAIBAAEAAgIAAQEAAAIAAAEAAgIAAQEAAAIAAgEAATICAOwBAQACAAIVAAEVAAAXAAATAAIXAAEVAAATAAIZAAETAgAVAQAXAAIFAAHEAQAAHQAAGwDyFB7qCAEVAgAVAQAVAoEQkQGjFQEfAAIdAAEhAAIdAAEfAAIfAAHWAQEASgICEQABBQACFQABHQACIQABHQACIQABHQACHwABHQACIQABHQAAAwACEAABBgACBAABCAACBgABCAACBAABCAACBgEBBgICBgABBgACBgABpgMAAKQCAAIeAAGoAQACfgABAgACAQABAAACAgABAQACAgABAQACAAABAgAAHQACEwABCAC/xJsF7pg0+qIthKqbBbuONMnZLgEZAQITAgERAAIVAQH7BwKSSqMB2wUCEgABEgAARQAAAAAAHgAAHgAAHgAAHgAAHgAAIAACFAABswUAABQAABIAABIAABQAABQCABIBABIAAhQAARIAABIAABQAAAEAAPsCAAAKAAAGAAAIAAAIAAIGAAEIAAAIAAAIAAAIAAAGAAAIAAAlAADJAwACDAABCgAADAAADAAACgAADAAACgAADgAACAAADgACCgABVwAApQUAABoAABoAAAsAAAcAABoAABwAAhgAARwAABoAABoAABoAAAwAADsAAAgAAAgCAAgBAgYAAQgAAAgAAAgAAAYAAAgAAAgAAAgAAGgAApADAAEAAAAAAAAAALUHP/sBAgICAQEBAgICAQABAgECAQIBAgECAYIBAQCEAgICAgEBAQICAgEBAQICAgEBAQICAAEBAgICAQEBAgICAQEBvgECAsABAQECAgAEAQIEAgECAQICAgEGAQIgAgEQAQIAAgEGAQICAgHAAwEC2AECAQEBAAMCAgMBAQECAgMBAQECAgMBAQMCAgEBAQECAgUBAZQCAgIqAQEJAgIHAQEJAgAJAQIJAgEJAQIHAgELAQIHArgCAKYCAAkAAJcEAAITAAELAAANAAANAAINAAELAgAPAQAJAAIPAAELAAAPAAALAACTAgACAwABAwIAAQEAAwACAwABAQAABQAAAAAABQACAQABAwAABwIAowIBAgYAAU0AAAMAAAIAAgYAAQIAAAIAAAYCAAIBAgIAAQYAAAMAAKEBAAIGAAEGAAAIAAAGAAIGAgEIAQAGAAAGAAAIAAIGAAEIAAALAACNAwACHAIBHAEAGgAAGgAAHAACGgABHACNDRbICwESAAIQAAEUAgIQAdYKfdcNAB0AAhICARABAA4AABIAAA4CABIBAhAAAQ4CABIBABAAAA4CALAIAQJmAAEDAAABAgADAQABAAADAgIDAQEBAAADAgCBAQEAEwAADgAChAICAQsBAAkAAAcCAAkBAAkAAgcCAQsBAAcAAAkAAAkCAAkBAh8AAVMCAAkBAAcAAAsCAAcBAgkAAQkAAAkCAAkBAAcAAAkCiQolPAE9AgBhAQADAAAFAgADAQIFAgEDAQADAAAFAgADAQAFAgIDAQEDAgDLAQEAwQEAAAUCAAMBAgUCAQMBAAMAAAUCAAMBAAUCAgMBAQMCAAUBAIEFAAD5AgIADQECCwIBCwEACwIACQEADQAACwICCwEBCQIADQEACwAA9gQCAMoBAQIEAgEEAQAAAgARAQACAAAEAgIGAQEEAr8HQJQJAAIBAQQCApYDAACcAQAAAgAABAAABAAABAABAgACBAAABAEAAgLqCgV0AAIAAAYAAIQBAgHQBAH7AjC7DAEMAgAMAQIOAgEKAAAOAQAKAgIOAQEMAgAMAAIOAQHoAQIA5AIBAAYCAgQAAQQBAAYCAgYBAQQCAAQAAAYBAgQCAQYBAAQCAi8AAR8BAAcCAAUBAgcCAQcAAAUBAgcCAQcBAAUCAAcAAgcBAQUCAPECAQINAgEBAOgHBeIEAgEAAAAAAQAAAgAAAAAAAQIAAgECAAABAQAAAmUAAAIAAQIAAgQAAQQAAgEAAGUCAQABAgAAAAIAAQEAAgAAAAAAAasBAAIDAgACAQEEAAIEAAAAAAEGAAICAAECAAIEAAACAgEEAQIEAAA5AAECAAIEAAAIAAEGAAIGAgAEAQEIAAIGAAEGANsDH4gSAQgBAAICAIcBAABvAAAEAQIEAm4O1QoABAAABAAACAAABAAABAAACACgAg7ZCwIGAAEGAgC/AgECDQABAAICAAEBAgACAQIBAAEAAAACAgIBAQERApYBAAEAAjkAAe8BAAAEAQAEAgACAAACAABxAAAvAAAHADsAfgEHAAADAgIHAQHBAQAA1wIAAgYCAQQBAAgAAAQAAgYCAQgBAAQAAgYAAQYCGAYLAgQAAUQCAkoBAQoCAAgBAgoCAQgBAAoCAggBAQgAAgoCAQgBAAoCAgoBAYgFAgLSAwEBBQIABQECBQIBBwEAAwACBQIBBQECAwIBBwEABQICBQEB/gECAnYBAQYAAAYCAgYBAQQCAAgBAgYCAQYBAgQCAQgBAAQCAggBAWsAAgcCARQBABYCAhQBARQCAAYBAk0CARQBAhYAARQCABQBAhYCAfsEAQIrAgEOAQAMAgIKAQEOAgAKAQIOAAEKAgIMAQEMAgAMAQIAAgGpAgECCgIBCAEACgACCAIBCgEACAICCAEBCgICCAEBCgIACgECBwIBRwECEACRDCGzAgIIAAAMAAAKAAAKAAAKAAEKAAIKAAAMAAAIAACBAQAAyQEAAAAAAQQAAgIBAAICAAIAAAIAAAAAAQQAAgIAAAIAAAIAANoBAABmAAAAAAEAAAIAAAABAAACAQAAAgAAAAEAAAIAAAAAAAABAACUBwAALgAABgABBAACCAAABgD3Ai+gCQAGAgEEAAIGAQAEAgBdAPMGDukKALkEAgAXAAAAAQACAgACAQAAAgICAQEAAgAEAQABAgAEAQABAgDFAgAAkwUBAAACAAIBAgICAQIBAAACAAABAAQCAAAAAAABAAICAAIBAlwCASIBAAMCAAMBAAMCAAEBAAUCAAEAAAMBAAMCAgMBAQMCADQBAJQEAgAJAQAHAgAHAAAJAQAFAgALAQIFAgEJAQAJAgAFAQAJAgCSAQAArAEBAAUCAAEBAAMCAgUBAQECAAEBAAUCAAMBAAECAAMAAAMBAPYCAgBGAQIEAgECAQAGAgACAQAGAgACAAAEAQAEAgAEAQACAgIQAQEqAgAGAQAEAgAEAQAGAgAGAAAEAQAEAgIGAQEEAgAGAQAGAgAUAQAOAgAAAAACAQACAgAAAQICAgECAQAAAgACAQACAgAAAQAAAgC0BQAABgHjxeAE+N81vuz1Afr54QTN5DWno/UBAQkAAAsAAhsCAS8BABMAAg0AAREAAA8AAg8AAQ8AABEAAigAARIAAAIAAgEAAQAAAAICAgEBAQIAAAEAAgAAAQIAAAEAAgAAAVoAAJoDAAIMAAEIAAAOAAAKAAIKAgEMAQAMAAIKAAEKAAAMAAK+AQABFAAA7AIAAuABAAEQAAASAAIOALIFL+UOAgwAAA4AAQ4AAg4AAQwAAg4AABAAAX4BAuwBAgEKAAIIAAAKAAEIAAIKAAEIAAIKAAAKAQEIAgIIAAAMAAEfAAKnAQABBQACAwAAAwABBQACAwEBAwICAwAABQABAwACAwAALQABLQACiQMAARsBAhsCABkAARsAAhsAARkAAhsAABsAARkAAhsBARkCAhsAAKgEAAE6AAIZAAAbAAEbAAIZAAEbAQIbAgAZAAEZAAIdAAEZAAIbAAD1AQABYwACBwAACQEBCQICBwABCQACBwAABwABCwACBwABBwACCQEAmgECAcABAAIMAAEQAAIMAAAMAAEQAAIOAAAMAQEOAgIOAAEOAAIMAADQAwABnAUAAgMAAQUAAgEAAAUBAQUCAgEAAAUAAQMAAgMAAQUAAgMAAEkAAdsBAQIFAgEBAAIFAAADAAEDAAIFAAEDAAIDAAADAQEFAgIDAAB5APMXsQm8JAIyAAGaAQACEwABEwACEQABEwACEwABEQACEwABEwACEQABEwCmGFnnJAL7AQIBpQUBAAkAAgcAAQkAAAcAAAkCAgcBAQkAAAkAAgcAAQcCAAkBAFYAAuoEAAEaAAAeAgIYAQEcAAAcAAIaAAEcAgAqAQAkAAIIAAEKAAAIAgKbAQEBEgAAEgAAEgACEgIBEgEAFAACEAABEgAAFAICEAEBFAAAEgAANwACAQABDAIACAECCAABCgAACAACCgIBCgEACAAACAACDAABBgIAygMBApoBAAECAAAGAAAGAgICAQEGAAAEAAIEAAEGAgACAQIpAAFfAADSAgAAtAECAhsBARkAABsAAhkAARsAABsCABkBAhsAARkAABsAAhsCAdcBAQDZAQACGQABHQAAFwIAHQECGQABGwAAGQACGQIBHQEAGQACGQABqQEAAIkCAgAZAQIdAAEZAAAZAAIbAgEbAQAZAAAZAAIdAAEZAgAZAQKaAQABzgQAAFgAAgAAAQACAAABAAAAAgAAAQAAAAICAgEB0wIHwAECAAAALAIApgQBAQYAAgICAAYBAAQAAAYAAQQCAgQBAAQAAAYAAAQCAQQBAgQAANwBAgBGAQEIAAICAAAGAgAEAQAEAAEGAgIEAQAEAAAEAAEGAgIEAQAbAAAzAAANAgFhAQIHAAAHAgAJAQEJAAIHAAAJAgAHAQAJAAEJAgIEAQBaAAAKAAAIAgEKAQIIAAAKAAAIAgEKAQIIAAAMAgAGAQAMAAEGAAKvBQIApQEBAAIAAQECkgMSiQQAAgABAAECAAIBAAACAQAAAgABAAACAAAB1wQAAs0CAAATAAEPAAIZAAGVAQACDgAADgABDAACDAABDgACDgAADAAB4gEAArYBAAEMAAIOAAEMAAIOAAAOAAEMAAIMAAEOAAIOAAAMANEBArgCAPoBAgCmAgAACgAACAAACgACCgABBgAADAAABgAADAAACAAACAAACgACZAABqAIAAAgAAAoBAAoCAAgAAAgAAgoAAQwAAD4AAAMAAAUAAAEAABUAAL8DAAIAAAEAAAAAAAAAAAAAAQAAAgAAAAIAAAEAAAAAAAABAAACAADJCAAA4wEAAAoAAggAAQgAAAoAAAoAAAgAAAgAAAoBAAoCAggAAQgAAM8BAACDAQAABAAABAAABAACBgABBAAABAAABgAAAgAABgAAGQAABgACoAEBAeIBAgAGAAAEAAAEAAAEAAAGAAIEAAEEAAAEAAAGAAACAAAGAABuAACsAwACAgABAQEAAAIAAAAAAAAAAgAAAQAAAAACAAABAgAAAQAAAAAAnAcAAAMAAAsAAg0AAQsAq8bWBJiTLrHUigLEhdUE854u4r+KAgANAgIVAAELAAAJAAAFAAAJAQAAAgIiAAEIAAAIAAAGAQAGAgAGAAIIAAEGAAAGAQAIAgAGAAAGAAKAAgAB/AEBAAYCiAcL+wcCCgABCAACCgEBCAIACAACCgABCAACCgEBCAIAqgEAAsYBAAEIAAIEAAEKAQAEAgIIAAEGAAIIAAEEAQAKAgIEAAEIAAJUAJUDogGNBAABAQAAAgACAAABAAACAAABAAACAAABAAAAAAACAAABAAB+AADGAQAAAAAABQAAAAC0Cw8QAAEAAgMAAQEA+QwEtQIBAQICAQEAAwAAQwABwwECAgcBAAkAAAUCAQkBAgcAAAcCAAkBAQUAqAcNyQEABwEACQIABQEAkAECAB4BAgUCAQUBAAUCAAUBAAMCAAUBAAUCAAUBAAMCAAUBAAcCX9ACrwMBBAECCQIABwABCQACCQEABwIACQABBwACCwEABQIBCwACBwAAmAMBALQBAgEDAAIHAAAFAaAWjwGtDwAFAQAHAgIHAQEFAAAHAgAHAeADcYsaAAcAAE8BANsCAgEJAAIJAQALAgAJAAALAPwMGM4LAgUAARgAAgcAAQcArM4B7wT3cQAKAAAIAAAKAAAKAAAKAAAKAAAIAAAKAAAIAQAKAgAMAAC6BgAAYAAADwABDQDTBQdrAQ0BAA0CAgsAAQ0AAAsBAAsCAg0AAQ0BAKgBAgJYAAEJAAAJAQAhAgIJAAEHAAAHAQAHAgIJAAEHASYNpAIBCQECdAABxgEAAgEAAQICAgEBAQAAAgIAAQECAgIBAQEAAgAAAQIAAgECAQIBAp8DAAEEAAIGAAACAgEEAQIGAAECAAIGArIDAr8DAgQCAAQAAAYAAAQAANkHAACdAwABAwACAwAABQAAAwAADQAAHwAACgABCgECCALDBza0AwEGAAInAQAjAgEGAQIKAgEGAQIIAgEKAAIGAQAKAgEGAQIIAgEIAAIKAQBmAgHiBAECDAIBDAECCgIBDgACDAEACgIBDgGyAQKDBAEOAQIMAAEOAAIKAgHwAgECPAAACAABCgICCAEBCAACCAABCAICCgEBBgACCgAACAIBLgEC+AEAASgAAgUCAQEBAgUAAQMAWAmYBAEDAAADAAADAAIDAQEFAgABAAATAAIVAAEHAQAHAgAHAAIHAAEHAQAJAgAFAAAJAAIHAAEHAQAHAgBBAAK5AwABDQAAEQEADwICDwABEQAADwAADwECDwIBEQDZChGlAwEPAAILAABXAAEjAAIJAgAPAQALAAENAAINAABMAAEHAAIPAAARAAERAAINAACCAQAAUgIBAQECAwAAAwABAwCvBQGHAgEBAAIDAAEBAAIDAAEBAAIDAgHyAwEAhAMAAgcAAQkAAgcAAQkAAgcAAQkAAAcAAgkAAQcCAgcBAQkAArwFAAHKBAAABwACAwABBQACBwABAwACBwABAwAABQICBwEBAwACBQABmQMAAtECAAEMAAASAAIMAAEQAOcDHocBAQ4AAA4BAgwCAQ4AAAwAAhABAYEEAgCRAwACAAEBAAIAAAACAgEBpQECADcAAgQBAQYCAAYAAgQAAQYBAJ0CAgKfAQABCgEACgICCgABDAEADALhCl7CEgAGAgAIAQAGANnejQXYtyqLz9QGgsSNBf26KtKO1gYACAIABgACBgABBgAABgAACAEABAICAgABYwAAAAAAAQACAgEBAAIAAQAAAgAAAQACAgABAAAAAQEAAgICWgABxgEAAAMAAAUAAgEBAQUCAAMAAAMAAAMAAgUAAQEAAAUBAAECAqABAAF8AAADAAADAAADAQIFAgEBAAAFAAADAAIDAAEDAAAFAQABAgA6AAIOAAEDAAABAAAAAQIDAgEBAAABAPsCB7oBAQACAgMBAQECAhABAJ4BAAEGAgIGAQEKAAIGAgFgAQIeAgAGAQEEAAIEAgEGAQIEAgAxAQE9AAICAgEBAQIAAAACAgEBAQICAgEBAQIAAAECAgIBAQACAAEpAgINAQEDAgIFAQADAAEDAgIFAQEDAgIFAQEDAAIDAgAFAQEWAAKEAQIBBgECAgIACAEBAgACBgIBBgECAgABCAICAgEABgIBBgECAgABCAICAgEABgIBBgECAgABCAICAgEABgABBgICAgEBCAICAgEB9wIAAjUCAAEBAQAAAgICrQwy5QICAAABAgAAAQICAAEBAgACAQABHQAC9QEAAQUAAAcCAgUBAQUAAh4AAYYBAAIGAAEIAgAGAQIIAAEEAAJ1AAHVAgAADQICDQEBCwACCwABDwACCwABDQIADQECCwABDQACDQABZwACiwECAR8BACMAAh8AASMAAh0AASMCAB8BAiMAAR8AAh8AASMAAqAFAgGwAwEAEwACDQABEQACDwABEQKNBA/FAQIRAAERAgITAQEPAAATAAKSBAIBwAEBAg8AAQsCABEBAgsAAQ8CAA0BAg0AAQ8AAgsCAX4BACQAArQDAgFmAQARAAITAgEPAQIRAAETAgARAcgGBUIAEQIBDQECDwIADwEBJwICFQEAEQIBEwACEQEAEwIAEQEBEQICEwEAEQIBEwECEQIAEwEB2wYCAiMBAAICAQABAgACAAABAQACAgEBAAICAAABAQACngQSxAIBDwACqQEAAQgAAgoCAAgBAQgAAggAAQoAAgYAAQwAAgYAAQoCAgYBsgxChwQADAEABAIABAAABAAAAgAABAAABAAABAACBAEBAgIABAAABAAAhAEAAIQCAAACAAACAAAAAQACAgAEAAAAAAACAAACAMl9vwKvVwEIAgAEAQIIAgEGAQIGAgEyAQCyAgICGgHWWoIEyEoBEgECEAIBEAECEgIAEgEBEAICEAEAEgIBEgECEAIBEAECAwIALQABCgECFAIAsAEB3AYi1AoCCAIACgEABgABCAICCAEACgAABgAACAIBwQgBArUBAAACAgAAAQABAAECAgIAAQAAAAABAAECAgIAAQAAAAABAgDnAQEBZQACBQCPByKbAgADAQAFAgIBAAEFAQAFAgABAQAFAgADAQADAgDUAQEApAICABMBAA8CAhEBARECAA8BABMC0xMq2QcABwACCwABCQAADQIACQEC2AEAAR4Aqhc1hAMBBwECCQIABQABBwECCQIABwAABQEBCQICBwAABwABMAEC7AICABYAABIBig4GxAQCDgAAEAEBEAICEAAADgEAEAIBEAECEAIAEAABhgEBAjQCAAYAAAYBAQgCg4f5B6rNNozUXuKy+QfX0za9kGACDwIBEQACDwABEQEAEQICDwABEQACEQEBDwICEQABDwACnwEBAZkBAgIVAAEZAAIVAQEZAgI0AAEDAAIFAQEHAgIHAAEFAAIFAQG2AgIC7gEAAQkAAgsBAQkCAgkAAQkBAgkCAQkAAgsAAQkBAgkCAQkAAPQBAAKgAQEBBwICBQABBQACBwEBBwICBQABBQACBwEBBQICBwABBQACTwEBJQICAgABBAACBAEBAgICBgABAAACBgEBBAICAgABBAACAgEBRwICGwABBgACCAEBBgICBgABCAAABgECCAIBBAACCQEBBgICAAAB6wMAAsMBAQEBAgIDAAEBAAIFAQEBAgIDAAEBAAIDAQEDAvAGBxcABQAAkwEAADMBAAMCAAEAAAUAAAEAAAUBAAMCAAEAAAUAAAMAAAEAAAUBAIgDAgBUAAAFAAABAAADAQADAgAFAAABAAADAAAFAAABAQADAgADAACuBAAAWAAABgEAAgIABgAAAgAABAAABgECPAIBCQAACwAADQAACQAA2AQBACICAA0AABEAAA0AAA8BABECAA0AABEAAA0AAA8BABECAA0AACgAABEAABUAABEBABMCABMAABMAABUAABEBABMCABMA2AUtugUAFQACjQUAAQ8BAAICAgYAAQQAAgQAAQYBAAICAgYAAQQAAAQAAgQBAQQCAD0AAhMAATwAACAAAhABARQCABAAAhAAARIAAhIBARICABAAmQQS0QEAiAEBAJICAgASAQAOAgAQAAASAQIQAgEOAQASAgAQAQAQAgAQAAAQAQAeAgCKAQEADAIADAAADAEADAIADgEACgIADAEADgIACgAADgEACgIADgEAgwICACcBAAUCAAkAAAcBAAcCAAcBAAcCAB0AAhEBAQMCAAMBAAUCAIkBAQBHAgAHAAAHAQAJAk0JkQEABwAABwAACQABBQACBwAABwAACQIAIAEAJAAAAQAAAAAAAAAAAgAAAQAAAAAAAgAAAQIBAAECAgAAAQAAPAAAZgDBBAqAAQACAAICAAEGAAACAAAGAAACAAAEAAACAAAGAAACAAJMAAG8AgAAAAAAAAAAAAAADgAAAwAAAQAAAwECAwIBAwAAAQAABQAAAQAASAAABwAABQAABQACBwABBwAABwDYAweXAgAHAAAHAAAHAgAHAQAHAACNAQAAEwAABAACAgABBgAABAAAAgAABgIABAEAAgAABgAAAgAABgAAaQAAHwAABQAAAQAAAwICAwEBAwAAAwAAAwAAAwAAAwAAAQAABQAABQCHMCqPBgABAQEAAAICAAABAgEAAQIAAAACAgAAAQEGAAICAAALAgBZAQEAAAIAAAABAgEAAQIBAAACAAADAgECAQIBAAAAAAAAAgGDAQECnwEAAAIAAQECAgIBAAAAAAAAAQACAgABAAAAAAAAAQICAgEBAKIBAAEmAAIAAgAAAQAAAKUNBNwIAgIBAAEAAQEA2BkY+wQAAgABAAACAAABugMAAiIAAAAAAQAAAgMAAQIAAgMAAAAAAQAAAgMAAQIAAgMAAAgBAawBAgIBAAEBAAIDAAAAAAEDAAIBAAEBAAIBAAADAAEAAAIDAAEQAAJgAAAAAAEBAAIAAAEBALgBBL0EAQACAAEAAgEAAQAAAAEAAgEAATcAAEsAAAAAAgMAAQEAAAMAAgEAAQEAAAMAAAEAAgEAAQMAAAEAAvcBAAElAAAAAAAAAQICAgECAAACAAIAAAECAAACAAAAAAICAAEQAAAoAAIAAAEAAAAAAAAAAAIAAAEAAAAAAAIAAAEBAAACAAAAAAKQAgABfgEAAQL1BwboAgABAQECAAIBAgAAAQECAAIBAAACAgEBAQICAADwAQABDgICAAEAAAABAgICAAEAAAABAgACAAIAAAEBAgACAAAAHgIBhAEBAgAAAAQCAQABpgMO0wMBAgIABAECAAABAgIAAgECAgABAgIAlQEBAnMCAQIBAAIAAgECAQQBAAECAgQBAQEAAgQCAQEBAAIAAhkCAZkGAQAAAgIEAQECAAACAgIAAQEEAB4G7AIBBAACAAABAgACAgABHwACKwABAgAAAQECBAIBAQACAgABAgACAAABAgACAAABAgECAAIBGgACCgABAQACAAABAwACAQABAQACAAEBAwICAQABAAACAwABAAACmgIAAQIAzM/FBrL/NPKI5wnH+8cGh4E1t7flCQE1AADyAQAAUgACNQABMwAAMwAAxAUAAJQEAAJrAAFlAABrAABnAAJZAAHKAgAAlwEAAFEAAmcAAWkAAGkAAGcAAmsAAWUAAMUBAADFAgACjAEAAfoBAACFAQAAgQEAAoMBAAGDAQCBCskBmxcALAAAAQECAAIBAAAAAAAAAAECngICASoAAMQBAAAwAQIwAgEwAAAyAAAuAQIyAgGyAQAA7AEAADIBAi4CASgAAAIAAAABAAACAgAAkxNPgQwCAQEBAgICAQAAAgABAQACJQEBvwMCAiMAAR4AAjEAAS8AAi0BADECAXIAAjQAARUAAhkBARcCAhUAARkAAhAAAHoBAUwCAgAAAQIAAgEAAQABAgICAEUAAQgAAhgAARgBAhgCARgAAhgAAS0AAlsAAAEBAQICAgAAAQAAAgEAAQIBAvwCAgFHAAJHAABHAAFHAQJHAgE1AAL2AgABdAACYQEAXwIBXQCvAmczAl0BAR4AAv4DAgEvAQAxAgItAQExAgIdAQHGAQAAFQICGQEBFQIAGQECFwIBFwECFwABfwIAgwEBAgACAQABAgECAQEBAKMBAAIvAgHhAQEAMAICMAEBMAICMAEBMgAALgICrgEBAV4CAjABATACADABAlgCAQIBAjwAAWwCAAIBAgECAQABAAICAgEBAQIAAiUCARgBABgCAhgBAdcDAgINAQEYAABDAgIuAQF6AgB4AQJ4AgF6AQJ6AAHCAQIAnAIBAi4CATIBAtsBAgEiAQBKAgJIAQG7AQAAAAICFgEBGgICGAEBGAIAGAECgQEAAZEBAgIXAQEEAgBeAQJiAgFgAQC8AgAC+gcCAZEBAQKPAQIBjwEBAJEBAgKRAQEBjwEAAt4GAgEGAQDNAwIC6wIBAbsCAgK5AgEBuQICAPkBAQLLAQABiQICAIcCAQKJAgIBiQIBAosCAgHNAQEA/AMAAswGAgGiAQECqwECAaUBAQCrAQICpwEBAYwKAADyAgIC1QEBAdsBAgLXAQEB2wECANUBAQLuAgABxgsCAjsBAbcCAgC5AgECuQICAbsCAQC5AgACggECAesBAQLzAQIB7wEBAPEBAgLvAQEB8wECAooQAQGcCAAA8wECAu8BAQHzAQIA7wEBAvEBAgEoAQKsBAABhwICAIkCAQKJAgIBiQIBAokCAgGcBAEAqggAAq0CAgGdAwEClwMCAZsDAQCbAwICmQMBAToAACwCAukCAQHpAgIC6wIBAekCAgDMDAECrgwCAYwLAQKbAwABmwMCAJcDAQKbAwIBmwMBAJkDAgKmBAEBJwAChwICAYsCAQCHAgIClgMBAbgCAgI5AQE6AADRAgIC0QIBAdMCAgDRAgECzwICAcMCAQJOAAEBAgACAQIAAgHWCQEC8AkCAfEBAQDBBwAC+QICATEBAC0CAjEBAS8CAjEBAYcCAgClAwECGgABFgICwgQBAaYGAgAYAQIYAgEYAQIaAAEWAgAYAQIaAvoEMpIJAhwCAK4DAQC8AQIBlwEBAogJAgC+BAEAfQIBfQECKwIA5AMBAN8CAgHdAgEC3QIAAN8CAgDdAgEB3wICAmgBAO4BAgC6BAEBqQMCAqkDAQCpAwIAqQMBAXkCArQKAQD1AwIA9QMBiBL/A6AGAukDAQDpAwIAcwEBvCICApoKAQCbBAIBmwQBApcEAgCbBAEBmQQCApkEAQDPBQIBvQUBAv8DAgCDBAEAXQIBngoBArcDAtQPhwKqDwHbAgACzwIAAakDAQKrAwIBqQMAAqsDAAGpAwACqwMAAfQBAALqIgABrQMAAqcDAAGrAwACqwMAAKkDAAGpAwECrQMCnhH0DZ4RAAgAAJkDAQDoBAIAwgYAAJkDAQKZAwIBmQMAAJkDAADaDAGFC88C5AgAuQMAALsDAAC7AwAAmgYAAMYCAAC7AwAAggQAAPIHAADnAgAA6QIAAOUCAADpAgAA5wIBAMkCAgCQBgAA3AkAAI8BAADLAgAAywIAAMsCAADNAgAAywIAAMsCANwW0gKMGQD2DAIA1gEBAp0CAgGXAgEAmwICAJsCAQCZAgIAmQIBAIMBAgDWDgECxAECAbkCAQC1AgIAtQIAALcCAQC3AgIAtQIBALcCAgLwCAEBrAQCALQCAQC1AgIAtwIBALUCAgC5AgEAswICALcCAQKWAQIBIAEA0gkCAJcBAQD/AQIA/QEBAP8BAgD9AQEC/QECASUBANABArgX4ASSHwKCCQIBrQEBAqsBAgGvAQECqwECAa0BAACtAQECBAIBkAgBAs8BAgGBAgAChQIBAYUCAgKBAgEBhQICAoECAQFOAgLIAwABlAUBAKsBAgKvAQEBqwECAqsBAAGvAQECqwECAbABAQJVAgFzAQKsDgIB7QEAAqMCAQGfAgIAnwIBnhA3kA0BxAEAAMMBAQDHAQIAwwEAALAGAQDyBgIApQMAAHEBAoQDAgHPAgAA0wIBANECAgDRAgAA0QIBANMCAgDoCAAC2AwBAcMDAgDBAwAAwwMBAMMDAgDBAwAAwwMBALkDAgDoBwACzwIBAdgHAgC8AQAA3QMBAN8DAgDfAwAA3wMBANoKAgASAAL/AQEB+wECAP0BAACkDgEA2gECAO8CAADGBQEADgICiQMAAYkDAQCLAwIAiwMAAIcDAQCNAwIAuhYAAJQDAQDBAwICwwMAAcEDAQDDAwIAwwMAAMEDAQCyAwIAlAUAALMDAQLaCgIBwwMAAMMDAQDBAwIAwwMAAK4BAQDKBwIA3QMAAOEDAQLdAwIB1QEAAPIKAQCzBAIAkwIAAL4HAQD9AwIA+QMAAPsDAQL5AwIB/QMAAPsDAQCIAQIA3hwAAPsDAQD5AwIA+wMAAvsDAQH7AwIA+wMAAPsDAQCKCAIAvwEAAOwEAQCqCwIA+wMAAvkDAQH9AwIA+QMAAOYJAQCCAgIA0wIAANECAQDTAgIAuggAAuoIAQHrBAIA4AQAANoBAQDPBAIAzwQAAM8EAQDPBAIC0QQAAc0EAQDoDAIA8gsAAJUEAQCXBAIAlwQAAJcEAQCXBAIClwQAAcQBAQDeCAIAiQMAAJQJAQDOAgIAiQMAAIsDAQKJAwIBNQAAtAkBAO8CAgDtAgAA7wIBAOsCAgDYCwAAIQECyQMCAbYMAAD9AwEA+QMCAPsDAAD7AwEA+wMCAPsDAAD7AwEC4hcCAUMAAMMDAQDDAwIAwQMAAMMDAQDBAwIAwwMA6AbOCUwBsAECAuMCAQGgDgICnQIBAdMDAgLPAwEB0wMCAr4FAQHWAQIC0QMBAdMDAgDPAwAC0QMBAe4LAgLGAgEB4gcCAqAHAQG/BAICvQQBAb8EAgK/BAEBvwQCAr0EAQGuAQIA6BAAAqgIAQG/BAICvQQBAcEEAgK9BAEBvQQCAkkBAd4HAgL/AgEB/wICApYBAQH2CQIAtQMBArcDAgHJAQACxAgBAZkDAuQIqwOHCwD7AgIA+wIAAPsCAAD7AgAA5AkBAMIMAgAUAACtAwAArwMAAK0DAQCtAwICrQMAAa8DAAAyAQCgBALiF3eIGwDyEwEAtQEAAN0BAADbAQIA2wEBAr4EAAGUBAAAwQECAMMBAQDFAQAAwwECAsMBAQHDAQAAug4AAOYBAgDXAgEA1QIAAtkCAAHVAgIA1wIBAOkCAACfBAIAhwMBAIcDAAKJAwABhwMCAAgBACUAAO8CAOAcpwSQFgCJAgEAiQICAYkCAQKJAgIAiQIBALkBAgGUAgECnQECAJkBAQCbAQIAmQEBAdoFAALmCAIArAYBAFsCAZkBAQKbAQIAmQEBAJsBAgCZAQEBoAYCAuIBAQCFAQIAgwEBAYUBAgKDAQEAhQEAAIgOAgCABAEB3QECAt8BAQDbAQIA3QEBAd0BAgL3AQHGIMsDxQMBVwEAVQIAVQACVwEBVQIASwAAkAMBAkUCAVgBAJQOAgKdAQABmwEBAJ0BAgCaBwACggIBAXkCAHkBAnkCAXcAoQJn0gUCPgEAZgIBWQACWQCeIL0E+AgCQwAAQwABywEAApkCAAFfAAKWCQAAGQABXwACXQABMQACMwEAewIBewACeQABewACewAAnAEAAd4BAAKJAQABiQEAAocBAACJAQD6D8sDnBECdQAAdwEBdwICdQAAeQAAdQABdQEClwECAFsAAVEAAuYGAABrAQB5AgFWAALIBAAAgQEBAYUBAgKBAQAAgQEAAIUBAAHIBwECrgUCAJkBAACbAQABmwEAApkBAQCbAQIB4gMAAjsAAHcBAHUCAXkAAnUAAAUAAYQCAQIlAgAhAAAjAAEjAAIjAQCHAgIB8AIAAoYDAABHAABHAQFHAgJFAAC9AgABMQECIQIAJQAAIwABIQACDQEAGAIBFwACFwAAFwAAFwEBFwIC9gEAAJQBAAAAAQEAAgIAAAAAAAEBAALYAQEABwIADQABCQACDQAAZAEB+gcCAqoBAABTAABTAQFTAgJTAABRAAF1AAJrAQBfAgBfAAFfAAJdAABjAQHDAQICOwAAOwAAOwEBOwICOwAAOQAAPQABOQECOwIAOwABOwACOwAA3gEBACwCAUUAAkkAAPgDAQHCAQICNwAA9gUAAHcAAXcBAnUCAHkAAXUAApoFAACECAEAjQECAY8BAAKNAQAAjwEBAY8BAgIGAABHAAB3AAF3AQJ3AgB1AAGvAQACoQUAAGkBAGsCAWsAAmkAAGsBAIABAgHYAQAC3AEAANAHAAGRAQECjQECAI8BAACeBAABWgACXQEAYQIBXQACXwAALQEAiAICATsAAjsAADsAATsBAjkCABcAABkAAUcAAkcBAEcCAUUAAkcAAIECAABjAQE7AgI7AAA5AAE9AQKXAQIAxgUAAIQCAAFrAAJrAQBpAgBrAAH+AQAC6AEAAHUBAXcCAncAAHcAAHcBAegEAgIHAACDAQABgwEAAoEBAQCDAQIAFQABxAIAAmEAAF0BAV0CAmEAAF0AAGwBAUwCAl8AAF8AAV0AAtACAQCQBgIA/gIAATsAAncAAHcBAXUCAncAABMAANYBAQFrAgJrAABpAABtAAFpAQJrAgBpAAFrAAJtAABnAQBtAgFpAAJYAAA5AQFFAgJHAABHAABHAAEgAQLIAQIARwABRQAC+AkAAD4BAGkCAdgCAAKeAQAAcwEBeQICdwAAdQAAdwAB+gEBAkUCAFUAAVEAAlEAAFUBAEACAf4BAAJHAABHAQBFAgFJAAJFAAANAAE5AQJhAgBdAABfAAFfAAJfAQCZAgIBlAUAArAGAACRAQEAjQECAY0BAAJjAAAZAAFdAQJhAgBdAABfAAFfAAKKAQEAHAIBRwACRwAARQAASQEBIwICwAYAAEUAAEcBAUcCAkcAAEcAAfIBAAKmAwEAXwIAXQABYQACXQAAXQEBsAwCAjcAAGkAAGsBAWsCAmsAAGMAAREAAlMBAFMCAFEAAVUAAlEAAHUBAY0BAgJfAABdAABfAQFfAgJfAAAwAAExAAJhAQBdAgBdAAFhAAIGAADmBQEAXQIBXwACXwAA1AgBAdAGAgKMAQAAuAEAAHcAAXUBAncCAHcAAXcAAqsCAADRAQEApwECAaUBAAKnAQAApQEBAd0BAgLnAwAApwEAAKcBAAGnAQECpQECAKUBAAEOAAIaAAClAQEAqQECAaUBAAKlAQAAqQEBAagCAgJBAABYAACmDQABswEBArMBAgA3AACkAwABdwACdQEAeQIBdQACdQAA+AMBAMoDAgFpAAJtAABpAAFrAQJrAgDiCQAAjAEAATsAAjkBAD0CATsAAogBAACIBQEALwIBLwACLQAAMQABLQECvwQCAL4DAACwAgABmwEAApkBAQCbAQIBmwEAAtMJAADrAQEAdQIBdwACdwAAdQAA8wMBAdkJAgJ3AAB3AAF1AAJ5AQB1AgCrAgAB/QEAAoMBAACBAQEBgwECAoMBAACDAQAArBIBARQCAoMBAACBAQABgwEAAo4CAQDgDAIA4gYAAcsBAALLAQAAyQEBAcsBAgLJAQAA9gEAAFgBAacBAgKlAQAApwEAAKcBAAGnAQECngICAHsAAYEBAAKDAQAAgwEBAIEBAgHAAQACtgQAAG0BAWkCAmkAAG0AAGkAAcwBAQJiAgAvAAEvAALgBgAAngEBAFsCASQAAhUAABcBARcCAhcAABcAAF8AAX8BAgwCAAwAAQwAAgwAAAwBAIMEAgHTAQACDAAADAEADgIBCgACDgAAOAABAAECAAIAAAAAAAABAQACsgEBANIBAgGcAwAC7AYAAEkBAEUCAUkAAhYAADsAAV8BAl8CAF8AAF0AAWcAAqEBAQBrAgFpAAJtAABpAQBrAgEvAAIAAABHAAFHAQJHAgBHAABFAAHcAQACCgEARQIARwABRwACRwEAFwIBwggAAhUAAHkAAHMBAXkCAncA"]);var vd={routes:{drive:{way:31309943,metres:1765.32,bankM:49.62},bike:{way:31309947,metres:455.66,bankM:126.02},shore:{way:171011125,metres:866.85,bankM:38.76},walk:{way:174281477,metres:597.24,bankM:375.44},park:{way:347457899,metres:467.84,bankM:53.45},alley:{way:347457945,metres:469.25,bankM:191},market:{way:357141983,metres:655.85,bankM:91.33},train:{ways:["OSM main track, connected dry section"],metres:3206.06}}};function xd(i,t,e=!1,n=!1){let s=[];for(let r of["o","s"]){let a=t[r+"p"],o=t[r+"a"],l=t[r+"i"];if(!a||!o||!l)continue;let c=h=>[i.cx+(a[h]+a[h+4])/32,(a[h+1]+a[h+5])/32,i.cz+(a[h+2]+a[h+6])/32,a[h+3]/4],u=-1,f;for(let h=0;h+5<l.length;h+=3){let d=l[h+2],m=d*4,g=o[m],A=o[m+3];if((n?g!==17&&g!==28&&g!==29:e?g!==35||A!==0:g<30||g>32||A>=250)||l[h]!==d+1||l[h+1]!==d+3||l[h+3]!==d||l[h+5]!==d+2||o[m+1]!==0||o[m+5]!==255)continue;u!==d&&(f={kind:g,info:A,bridge:r==="s",width:o[m+2]/4,points:[c(m)]},s.push(f));let p=c(m+8),V=f.points.at(-1);if(p[3]<=V[3]){let y=Math.hypot(p[0]-V[0],p[2]-V[2]);y>0&&(p[3]=V[3]+y,f.points.push(p))}else f.points.push(p);u=d+2,h+=3}}return s.filter(r=>r.points.length>1)}var Vh=[.1,.06,.05,.05,.08,.2,.46,.78,.84,.66,.58,.6,.64,.64,.7,.8,.9,.92,.76,.58,.46,.38,.28,.18];function yd(i,t){let e=Math.floor(i);return(Vh[e]+(Vh[(e+1)%24]-Vh[e])*(i-e))*([0,6].includes(t)?.78:1)}function _d(i){let t=0;return i.map(([e,n,s],r)=>(r&&(t+=Math.hypot(e-i[r-1][0],s-i[r-1][2])),[e,n,s,t]))}function Qn(i,t){let e=0,n=i.length-1;if(t<i[e][3]||t>i[n][3])return;for(;n>e+1;){let d=e+n>>1;i[d][3]<=t?e=d:n=d}let[s,r,a,o]=i[e],[l,c,u,f]=i[n],h=(t-o)/(f-o);return[s+(l-s)*h,r+(c-r)*h,a+(u-a)*h,f-o]}function ra(i){return i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),((i^i>>>16)>>>0)/4294967296}function Ed({kind:i,info:t,width:e,points:n,bridge:s},r,a,o){let l=Math.max(1,t&15),c=(e-(i===31?1.6:i===32?2.4:2))/l,u=i===32?40:i===31?30:47,f=a*(i===30?.6:1);if(!(c<1.8))for(let h=0;h<l;h++){let d=t&16||h>=Math.floor(l/2)?1:-1,m=(h+.5-l/2)*c,g=t*131+h*37+i,A=(i===32?19:i===31?10:7)*(.9+.2*ra(g)),p=r*A*d+u*ra(g+9),V=n.at(-1)[3];for(let y=Math.floor((n[0][3]-p)/u);y*u+p<V;y++){if(ra(y+g*101)>=f)continue;let _=(y+.25+.5*ra(y-g))*u+p;if(_<n[0][3]||_>=V)continue;let[M,v,E]=Qn(n,_),S=Qn(n,Math.max(n[0][3],_-1.6)),R=Qn(n,Math.min(V,_+1.6)),T=R[0]-S[0],U=R[2]-S[2],k=Math.hypot(T,U);k<.1||o(M-m*U/k,v,E+m*T/k,d*T,d*(R[1]-S[1]),d*U,ra(y+g*59),s)}}}var Ge=Object.fromEntries(Object.entries(Vd).map(([i,t])=>{let e=_d(t);return[i,{id:i,points:e,length:e.at(-1)[3],...vd.routes[i]}]})),Vl=(i,t)=>(i%t+t)%t;function oa(i,t,e=0,n=1.6){t=Math.max(0,Math.min(i.length,t));let s=Qn(i.points,t),r=Qn(i.points,Math.max(0,t-n)),a=Qn(i.points,Math.min(i.length,t+n)),o=a[0]-r[0],l=a[2]-r[2],c=Math.hypot(o,l),u=o/c,f=l/c;return{s:t,x:s[0]-e*f,y:s[1],z:s[2]+e*u,dx:u,dz:f,dy:(a[1]-r[1])/c}}var rr=8.6,vl=Math.min(153,Ge.drive.length*.16),la=(Ge.drive.length-vl-6)/rr,vh=i=>oa(Ge.drive,vl+Math.min(i,la)*rr,1.66,1.47),jn={train:["trains",173,340,26,38],walk:["walkers",47,131,29,4],bike:["bikes",62,82,28,5.6],drive:["cars",71,76,25,9],park:["walkers",50,290,29,6],shore:["walkers",52,123,30,6]},ca=["trains","walkers","bikes","cars"];function xh(i){let t=new Date(i+108e5),e=t.getUTCMonth();return{day:t.getUTCDay(),winter:e===11||e<2}}var li={train:[10.5,.47]};function xl(i,t){if(i!=="train")return aa(i,t);let e=Ge.train,n=66,s=e.length-2*n,r=Vl(t,s*2),a=Math.min(r,s*2-r),o=oa(e,n+a,0,6);return o.y+=.16,o}function Md(i,t,e=0,n=!1,s=0){if(i!=="train")return QV(i,t,e,n,s);let r=Ge.train.length-132,a=Vl(t,r);return li.train[0]*Math.max(.085,Math.min(1,Math.sqrt(Math.min(a,r-a)/75)))}function aa(i,t){let e=Ge[i],n=e.hull[0]*.23,s=d=>Qn(e.points,Vl(d,e.length)),[r,a,o]=s(t),l=s(t-n),c=s(t+n),u=c[0]-l[0],f=c[2]-l[2],h=Math.hypot(u,f);return{x:r,y:a,z:o,s:Vl(t,e.length),dx:u/h,dz:f/h}}function QV(i,t,e,n,s){let r=Ge[i].hull[0]*.39,a=aa(i,t-r),o=aa(i,t+r),l=Math.min(1,Math.hypot(a.dx-o.dx,a.dz-o.dz));return li[i][0]*(1-.62*l)*(1-e*.16-(n?.12:0)-s*.1)}function bd(i,t){let[e,n]=Ge[t].hull,s=new _e,r=[],a=[],o=[];for(let u=0;u<=22;u++)for(let f=0;f<4;f++){let h=u*4+f;u&&!(f%2)&&r.push(h-4,h-3,h,h,h-3,h+1),a.push(0,0,0),o.push(.63,.9,.98,(1-u/22)**1.4*(f===0||f===3?.08:.69))}let l=new ue(a,3);s.setIndex(r),s.setAttribute("position",l),s.setAttribute("color",new ue(o,4));let c=new ae(s,new zi({transparent:!0,side:Qe,vertexColors:!0,depthWrite:!1}));return c.frustumCulled=!1,c.renderOrder=35,i.add(c),(u,f,h)=>{if(c.visible=h,!!h){c.material.opacity=.78-.54*f;for(let d=0;d<=22;d++){let m=aa(t,u-e*(.36+d*.059));for(let g=0;g<4;g++){let A=n*(g<2?-1:1)*(.35+d*.032+(g===0||g===3?.28:0)+.054*Math.sin(u*.53+d*1.85+g));l.setXYZ(4*d+g,m.x-m.dz*A,m.y+.085,m.z+m.dx*A)}}l.needsUpdate=!0}}}var yh="#1c3446",_h="#236c50",wd="#eff4ef",zV="#1a3b4e";function Sd(){let i=new Zn;i.box(0,.38,0,3.02,2.9,17.31,wd,{tx:.04,tz:.14}),i.box(0,3.25,0,3.06,.53,17.4,"#a8b8b8",{tx:.42,tz:.32}),i.box(0,3.78,0,1.83,.21,7.9,yh);for(let t of[-1,1]){i.box(0,.23,t*5.31,2.84,.67,2.18,yh),i.box(0,1.71,t*8.59,2.71,1.35,.2,yh),i.box(0,.75,t*8.63,2.95,.91,.2,_h),i.box(t*1.51,.91,0,.05,.47,17.28,_h);for(let e=-5;e<=5;e++){let n=Math.abs(e)===4;n&&i.box(1.51*t,.77,e*1.5,.09,2.51,1.48,_h),i.box(1.53*t,1.89,e*1.5,.095,1.09,n?.72:1.32,zV,{glow:1})}for(let e of[-1,1])i.box(t*.96,1.04,e*8.77,.5,.25,.16,wd,{glow:e===-1?2:3})}for(let t=0;t<i.p.length;t++)i.p[t]*=[1,1,1][t%3];return i.build()}var kV=["walk","bike","alley","park","market","shore"].map(i=>Ge[i]),HV=2*Math.PI;function GV(i,t,e){let n=i.points,s=1/0,r=0,a=0,o=0;for(let l=1;l<n.length;l++){let[c,,u,f]=n[l-1],[h,,d,m]=n[l],g=h-c,A=d-u,p=Math.max(0,Math.min(1,((t-c)*g+(e-u)*A)/(m-f)**2)),V=Math.hypot(t-c-g*p,e-u-A*p);V<s&&(s=V,r=f+p*(m-f),a=c+g*p,o=u+A*p)}return{at:r,dist:s,nx:a,nz:o}}function Cd(i,t,e){let n=Qn(i.points,t),s=Qn(i.points,Math.max(0,t-1.6)),r=Qn(i.points,Math.min(i.length,t+1.6)),a=Math.hypot(r[0]-s[0],r[2]-s[2])||1,o=(r[0]-s[0])/a,l=(r[2]-s[2])/a;return{x:n[0]-l*e,y:n[1],z:n[2]+o*e,dx:o,dz:l,s:t}}function WV(i,t){let e=Math.PI*t,n=i.length-2*t,s=n+e,r=s*2;function a(o){o=(o%r+r)%r;let l=o<s?1:-1,c=o%s;if(c<=n){let m=Cd(i,l>0?t+c:i.length-t-c,l*t);return m.dx*=l,m.dz*=l,m}let u=Cd(i,l>0?i.length-t:t,0),f=(c-n)/t,h=Math.cos(f)*l,d=Math.sin(f)*l;return{s:u.s,y:u.y,x:u.x+t*(d*u.dx-h*u.dz),z:u.z+t*(d*u.dz+h*u.dx),dx:h*u.dx+d*u.dz,dz:h*u.dz-d*u.dx}}return{at:a,length:r,offset:(o,l)=>GV(i,o,l).at-t}}var Eh=[.1,.05,.03,.02,.025,.06,.16,.29,.45,.53,.65,.72,.83,.85,.8,.82,.9,1,1,.91,.76,.55,.35,.19];function Rd(i,t,e,n){let s=(i%24+24)%24,r=Math.floor(s),a=Eh[r]+(Eh[(r+1)%24]-Eh[r])*(s-r);return Math.min(1,a*((t===0||t===6)&&s>9&&s<20?1.19:1)*(n?e?.12:.69:1)*(e&&s<7?.38:1))}function Id(){let i=[];for(let[t,e]of kV.entries()){let n=e.id==="bike",s=WV(e,n?.49:.33),r=n?3.55:1.23+.18*Math.sin(t*3.4),a=Math.floor(s.length/(n?44:e.id==="walk"?7.5:12)),o=Array.from({length:a},(l,c)=>{let u=(c*43+t*71+17)%113/113;return{offset:(c+.24*Math.sin(c*84.84+t))*s.length/a,seed:u,threshold:(c*.61803399+t*.17+.21)%1,phase:u*HV}});i.push({id:e.id,bike:n,route:s,speed:r,slots:o,base:!1})}return i}function Td(i,t){let e=t.bp,n=t.bi,s=new Map;if(!e||!n)return()=>{};let r=a=>Math.max(0,Math.min(31,Math.floor((a+8e3)/500)));for(let a=0;a<n.length;a+=3){let o=n[a]*4,l=n[a+1]*4,c=n[a+2]*4,u=r(Math.min(e[o],e[l],e[c])),f=r(Math.max(e[o],e[l],e[c])),h=r(Math.min(e[o+2],e[l+2],e[c+2])),d=r(Math.max(e[o+2],e[l+2],e[c+2]));for(let m=u;m<=f;m++)for(let g=h;g<=d;g++){let A=m+g*32;s.has(A)||s.set(A,[]),s.get(A).push(a)}}return(a,o)=>{let l=(a-i.cx)*16,c=(o-i.cz)*16;for(let u of s.get(r(l)+32*r(c))||[]){let f=4*n[u],h=4*n[u+1],d=4*n[u+2],m=l-e[f],g=c-e[f+2],A=e[h]-e[f],p=e[h+2]-e[f+2],V=e[d]-e[f],y=e[d+2]-e[f+2],x=A*y-p*V;if(!x)continue;let _=(m*y-g*V)/x,M=(g*A-m*p)/x;if(_>=-1e-6&&M>=-1e-6&&_+M<=1.000001)return(e[f+1]+_*(e[h+1]-e[f+1])+M*(e[d+1]-e[f+1]))/16}}}function Bd(i,t,e){let{op:n,oa:s,oi:r}=t;if(!n||!r)return;let a=[],o=[],l=[],c=n.length/4;function u(f){let h=e(i.cx+n[f]/16,i.cz+n[f+2]/16);h!==void 0&&(n[f+1]=Math.round(h*16)+1)}for(let f=0;f<r.length;f+=3){let h=r[f+2],d=4*h;if(s[d]!==17&&s[d]!==28||r[f]!==h+1||r[f+1]!==h+3||r[f+3]!==h||r[f+4]!==h+3||r[f+5]!==h+2||s[d+1]!==0||s[d+5]!==255){l.push(r[f],r[f+1],r[f+2]);continue}let m=Math.ceil(Math.hypot(n[d+8]-n[d],n[d+10]-n[d+2])/48);for(let A=d;A<d+16;A+=4)u(A);let g=h;for(let A=1;A<m;A++){let p=c+a.length/4;for(let V of[d,d+4]){let y=v=>Math.round(n[V+v]+(n[V+8+v]-n[V+v])*A/m),x=y(0),_=y(2),M=e(i.cx+x/16,i.cz+_/16);a.push(x,M===void 0?y(1):Math.round(M*16)+1,_,y(3)),o.push(s[V],s[V+1],s[V+2],s[V+3])}l.push(g+1,p+1,g,g,p+1,p),g=p}l.push(g+1,h+3,g,g,h+3,h+2),f+=3}a.length&&(t.op=new Int16Array(n.length+a.length),t.op.set(n),t.op.set(a,n.length),t.oa=new Uint8Array(s.length+o.length),t.oa.set(s),t.oa.set(o,s.length),t.oi=c+a.length/4>65535?new Uint32Array(l):new Uint16Array(l))}var bh=i=>i.split(" ").map(t=>new Qt("#"+t)),Fd=bh("e75932 198e96 e5ac25 b04564 347eb6 f8ecda 7e9e45 a26040 455a7a"),XV=bh("263148 394a5f 46403d 536582"),YV=bh("eac19a c98760 d9a07b f3c99e"),Ud=new Qt("#ffffff"),qV=new Qt("#323239"),Mh=Math.PI*2;function JV(i){let t=new Zn,e=["#362920","#5b3826","#332c29","#99552b"][i];return t.box(0,-.07,0,.33,.32,.256,"#fff",{tint:1,tx:.035}).box(0,.239,0,.34,.28,.223,"#fff",{tint:1,tx:-.06}).box(0,.508,-.012,.29,.068,.206,"#fff",{tint:.83,tx:.077}).box(0,.54,-.015,.113,.108,.107,"#db9577"),t.lathe(0,-.035,[[.61,.064],[.68,.112],[.788,.116],[.84,.077]],["#eac19a","#c98760","#d9a07b","#f3c99e"][i],8),t.lathe(0,-.019,[[.75,.12],[.838,.119],[.868,.068],[.88,0]],e,8),i===1&&t.box(0,.59,.08,.19,.205,.08,e),i===2&&t.box(0,.815,-.05,.249,.075,.3,"#f9bf40",{tx:.048,tz:.088}),(i===0||i===2)&&t.box(0,.065,.167,.274,.36,.15,"#354554",{tx:.049}).box(0,.13,.245,.199,.085,.025,"#988058"),t.build()}function KV(){let i=new Zn;return i.turn(Math.PI/2,()=>{for(let t=0;t<16;t++){let e=t*Mh/16,n=(t+1)*Mh/16;i.beam(.325*Math.cos(e),.325*Math.sin(e),.325*Math.cos(n),.325*Math.sin(n),0,.044,.042,"#202834"),t%2===0&&i.beam(0,0,.31*Math.cos(e),.31*Math.sin(e),0,.014,.017,"#abb8bf")}i.box(.28,-.022,0,.042,.044,.049,"#ffc251")}),i.build()}function ZV(){let i=new Zn;return i.turn(Math.PI/2,()=>{for(let[t,e,n,s]of[[-.54,.345,-.15,.84],[-.54,.345,0,.35],[0,.35,-.15,.84],[-.15,.84,.38,.8],[0,.35,.38,.8],[.54,.345,.33,.95]])i.beam(t,e,n,s,0,.056,.055,"#cc5533")}),i.box(0,.84,.15,.154,.064,.26,"#262631").box(0,.92,-.337,.58,.045,.045,"#263039").box(0,.74,-.45,.07,.07,.09,"#f7f6ce",{glow:2}).box(0,.68,.39,.066,.059,.069,"#f63722",{glow:3}),i.build()}function Dd(i,t,e,n,s,r){let a=e-i,o=n-t,l=Math.max(.001,Math.hypot(a,o)),c=r*Math.sqrt(Math.max(0,s*s-l*l*.25))/l;return[(i+e)*.5-o*c,(t+n)*.5+a*c]}function Ld(i){let t=new dn,e=[];i.scene.add(t);let n=(V,y)=>{let x=new Ki(V,!1,t,()=>{},y);return e.push(x),x},s=[0,1,2,3].map(V=>n(JV(V),55)),r=n(ZV(),64),a=n(KV(),128),o=n(new Ji().box(0,-.5,0,1,1,1,"#fff",{tint:1}).build(),2200),l=new ls(new Fr(1,10).rotateX(-Math.PI/2),new zi({color:"#101829",transparent:!0,opacity:.47,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),180);l.frustumCulled=!1,l.count=0,t.add(l);let c=0,u=new qt,f=new qt,h=new qt,d=new qt;function m(V,y,x,_,M,v=0,E=1,S=1,R=1){let T=Math.cos(v),U=Math.sin(v);f.set(E,0,0,x,0,S*T,-R*U,_,0,S*U,R*T,M,0,0,0,1),V.add(h.multiplyMatrices(u,f),y,.5,0)}function g(V,y,x,_,M,v,E){m(o,E,V,(y+_)*.5,(x+M)*.5,Math.atan2(M-x,_-y),v,Math.hypot(_-y,M-x)+.025,v)}function A(V,y,x,_,M,v,E){let S=Math.floor(v*4),R=Fd[Math.floor(v*Fd.length)],T=XV[S],U=_?1:.92+.14*v;u.makeRotationY(Math.atan2(-V.dx,-V.dz)),_&&u.multiply(d.makeRotationX(x)),u.scale({x:U,y:U,z:U}).setPosition(V.x,y+.035,V.z);let k=M*Mh/(_?4.7:1.42*U)+E,I=_?.918:.889+.021*Math.cos(2*k),Q=_?.124:0;if(m(s[S],R,0,I,Q,_?-.52:-.055),_){m(r,Ud,0,0,0);for(let O of[-.54,.54])m(a,Ud,0,.347,O,-M/.347)}for(let O of[-1,1]){let L=k+(O<0?Math.PI:0),j=Math.sin(L),G=Math.max(0,Math.cos(L)),Z=_?.383+.176*Math.cos(L):.096+.148*G,tt=_?.035-.176*j:-.336*j+.07*G,[dt,wt]=Dd(I,Q,Z,tt,.447,1),P=O*(_?.134:.093);g(P,I,Q,dt,wt,.135,T),g(P,dt,wt,Z,tt,.105,T),m(o,qV,P,Z-.043,tt-.045,0,.123,.091,.235);let B=I+(_?.395:.455),H=_?-.115:-.027,et=_?.948:B-.555+.07*j*j,J=_?-.34:.225*j-.086,[lt,Gt]=Dd(B,H,et,J,.306,-1);g(.211*O,B,H,lt,Gt,.111,R),g(.211*O,lt,Gt,et,J,.09,R),m(o,YV[S],.211*O,et,J,0,.086,.093,.092)}c<180&&(f.makeRotationX(_?0:x).scale({x:_?.4:.36,y:1,z:_?1:.48}),l.setMatrixAt(c++,h.multiplyMatrices(u,f)))}function p(){for(let V of e)V.flush();l.count=c,l.visible=c>0,l.visible&&(l.instanceMatrix.needsUpdate=!0),c=0}return{draw:A,flush:p}}function wh(i){let t=new Ji,e=i?5.7:4.4;t.box(0,.1,0,1.66,.35,e-.5,"#27282a").box(0,.31,0,1.86,.59,e,"#fff",{tint:1,tx:.05,tz:.12}).box(0,.9,.09,1.77,i?1.09:.6,i?5.22:2.99,"#293b4d",{tx:.16,tz:i?.26:.85,dz:.12}).box(0,i?1.99:1.5,.21,1.61,.12,i?4.96:2.14,"#fff",{tint:1}),i&&t.box(0,.88,1.13,1.83,1.19,3.32,"#fff",{tint:1});for(let s of[-1,1]){for(let r of[-1,1])t.box(.86*s,0,r*(e/2-.87),.21,.56,.63,"#181e26");t.box(.63*s,.56,-e/2,.41,.19,.09,"#fff",{glow:2}).box(.69*s,.54,e/2,.37,.24,.1,"#d33928",{glow:3})}return t.build()}var ys=(i,t)=>Math.floor(i/1e3)+"_"+Math.floor(-t/1e3),Sh="edece6 b9c4cb 2c3742 c84c39 fffdf9 728593 437188 454543 e6bd56 a8adb0".split(" ").map(i=>new Qt("#"+i)),jV=new Qt("#ffab25"),$V=new Qt("#d83729");function Pd(i,t,e,n,s){let{rig:r,city:a}=i,o=new dn,l=[],c=new Map,u=new Map,f=new Set,h=Object.fromEntries(ca.map(at=>[at,!0])),d=new Fe,m=new z,g=new qt,A=new qt,p=(at,ht)=>{let At=new Ki(at,!1,o,F=>i.casters.push(F),ht);return l.push(At),At},V=p(wh(!1),390),y=p(wh(!0),94),x={},_=Object.fromEntries(Object.keys(x).map(at=>[at,bd(o,at)])),M=p(Sd(),4),v=new Qt("#ffffff"),E=Ld(i),S=Id(),R=new Set;i.scene.add(o);for(let at of S){at.key=at.bike?"bikes":"walkers",at.distance=0;for(let ht=0;ht<at.route.length;ht++){let At=at.route.at(ht);R.add(ys(At.x,At.z))}}for(let[at,,ht]of Ge.drive.points)R.add(ys(at,ht));a.onGroundTile=(at,ht)=>{let At=xd(at,ht);for(let zt of At){let Yt=zt.points,[te,ct,ee]=Yt[Yt.length>>1],ot=0;for(let[Rt,C,b]of Yt)ot=Math.max(ot,(Rt-te)**2+(C-ct)**2+(b-ee)**2);zt.bounds=[te,ct,ee,Math.sqrt(ot)+zt.width+5]}c.set(at,At);let F=at.tx+"_"+at.ty;if(R.has(F)){let zt=Td(at,ht);Bd(at,ht,zt),u.set(F,zt)}};let T=(at,ht)=>u.get(ys(at,ht))?.(at,ht),U=(at,ht,At,F)=>(d.center.set(at,ht,At),d.radius=F,i.frustum.intersectsSphere(d)),k={value:0},I={value:0};for(let at of["overlay","structure","farov"]){let ht=a.mats[at];ht.uniforms.uMotionTime=k,ht.uniforms.uCarRadius=I,ht.uniforms.uCarCenter={value:r.focus},ht.fragmentShader=`uniform float uMotionTime,uCarRadius;uniform vec3 uCarCenter;
`+ht.fragmentShader.replaceAll("uTime*spd","uMotionTime*spd").replace("if(uTrafficOn>.5&&m>=30","if(uTrafficOn>.5&&distance(vW.xz,uCarCenter.xz)>=uCarRadius&&m>=30")}let Q={drive:0};for(let at in li)Q[at]=li[at][1]*Ge[at].length;let O=at=>Md(at,Q[at],i.night,xh(t.snapshot.ms).winter,t.snapshot.wet),L="",j=!1,G=n.has("paused")?n.get("paused")==="1":e.matches,Z=[1,2,4].includes(+n.get("pace"))?+n.get("pace"):1,tt={},dt=!1,wt=null,P,B="",H=!0,et=()=>m,J=()=>{H=!0,i.lightRevision++,s()};function lt(){L&&(j&&r.snap({...r.pose}),r.follow=null,r.goal.x=r.pose.x,r.goal.z=r.pose.z,L="",j=!1,wt=null,r.minDist=20,J())}r.onFollowLost=lt;function Gt(){let at=oa(Ge.drive,vl+Q.drive*rr,0,26);return Math.atan2(at.dx,-at.dz)*180/Math.PI-3}let xt=r.focusHeight;r.focusHeight=at=>L&&Math.hypot(at.x-m.x,at.z-m.z)<30?m.y:xt?.(at);function jt(at,ht){let At=at.distance+ht.offset,F=at.route.at(At);return F.y=at.base?F.y:T(F.x,F.z)??a.height(F.x,F.z),F}function kt(){let at=L,ht,At;if(at in li)ht=xl(at,Q[at]),At=at==="train"?1.87:at==="cat"?2.4:1.55,wt={speed:O(at)};else if(at==="drive")ht=vh(Q.drive),ht.y=T(ht.x,ht.z)??ht.y,At=1,wt={speed:rr,gap:(la-Q.drive)*rr};else{let F=S.find(zt=>zt.id===L);ht=jt(F,F.slots[0]),At=1,wt={speed:F.v??F.speed}}m.set(ht.x,ht.y+At,ht.z)}function Pt(at){if(!Object.hasOwn(jn,at))return;dt=at==="drive",r.follow=null,L=at,j=!0,h[jn[at][0]]=!0;let ht=L;if(ht in li)Q[ht]=li[ht][1]*Ge[ht].length;else if(at==="drive")Q.drive=0;else{let At=S.find(F=>F.id===at);At.distance={walk:83,bike:52,park:41,shore:146}[at]-At.slots[0].offset}return kt(),r.minDist=20,J(),$t()}function $t(){let[,at,ht,At,F]=jn[L],zt=innerWidth/innerHeight,Yt=Math.max(at,F/(.35*Math.max(.3,zt)));return{x:m.x,z:m.z,dist:Yt,az:dt?Gt():ht,tilt:At}}function xe(at,ht,At,F,zt=.066,Yt=1){g.makeRotationY(Math.atan2(-F.dx*Yt,-F.dz*Yt)).multiply(A.makeRotationX(Math.atan2((F.dy||0)*Yt,Math.hypot(F.dx,F.dz)))).setPosition(F.x,F.y+zt,F.z),at.add(g,ht,At,0)}function Le(at,ht,At,F,zt,Yt,te,ct){(at-r.focus.x)**2+(At-r.focus.z)**2>=I.value**2||L==="drive"&&Math.hypot(At-m.z,at-m.x)<12||V.n+y.n>=(i.tier==="mini"?260:460)||!U(at,ht,At,4)||(ct||(ht=T(at,At)??ht),xe(te>.91?y:V,Sh[Math.floor(te*Sh.length)],te,{x:at,y:ht,z:At,dx:F,dy:zt,dz:Yt}))}function me(at,ht){let At=0,F=0;for(let zt of[...S].sort((Yt,te)=>+(te.id===L)-+(Yt.id===L))){let Yt=zt.id===L;if(!h[zt.key]||i.mpp>.54&&!Yt)continue;let te=Rd(K.uHour.value,at,zt.bike,ht)*Math.max(0,1-t.snapshot.wet*.45-t.snapshot.snow*(zt.bike?1:.35));for(let ct of zt.slots){let ee=Yt&&ct===zt.slots[0];if(!ee&&(ct.threshold>te||At>=(i.tier==="mini"?58:110)))continue;let ot=jt(zt,ct);if(!f.has(ys(ot.x,ot.z))||!U(ot.x,ot.y+1,ot.z,2))continue;let Rt=zt.bike?.54:.27,C=zt.base?0:(T(ot.x+Rt*ot.dx,ot.z+Rt*ot.dz)??ot.y)-(T(ot.x-Rt*ot.dx,ot.z-Rt*ot.dz)??ot.y);E.draw(ot,ot.y+(zt.base?.025:.063),Math.atan2(C,2*Rt),zt.bike,zt.distance+ct.offset,ee?.055:ct.seed,ct.phase),At++,zt.bike&&F++}}E.flush(),tt.people=At-F,tt.bikes=F}function Re(at){for(let ht in li)h[jn[ht][0]]&&(Q[ht]+=at*O(ht));L==="drive"&&(Q.drive=Math.min(la,Q.drive+at),Q.drive===la&&lt()),h.cars&&(k.value+=at);for(let ht of S)if(h[ht.key]){let At=(ht.distance+ht.slots[0].offset)%(ht.route.length/2);ht.v=ht.bike?1.14+(ht.speed-1.14)*Math.min(1,Math.max(0,Math.min(At,Ge.bike.length-At)-1)/5):ht.speed,ht.distance+=at*ht.v}}let de=!1;return i.beforeCamera=(at,ht)=>{let At=i.tier==="mini",F=document.body.dataset.ready==="true"&&!G&&!document.hidden&&!j&&ca.some(te=>h[te]),zt=P==null?0:Math.min(.38,(ht-P)/1e3);(P==null||!F)&&(P=ht);let Yt=!L&&i.mpp>.94;i.animateMotion=F,de=F&&ht-P>=(Yt?At?260:130:At?65:29)&&i.skyReady(),de&&(Re(zt*Z),P=ht),L&&(kt(),!j&&r.follow===et&&(r.focusY=m.y,dt&&(r.pose.az=r.goal.az=Gt())))},i.onFrame.push((at,ht)=>{let{winter:At,day:F}=xh(t.snapshot.ms),zt=K.uHour.value,Yt=yd(zt,F)*(At?.87:1)*(1-.24*t.snapshot.snow-.1*t.snapshot.wet),te=i.tier==="mini";ta.set(m.x,m.y,m.z,L&&!j?L==="drive"?2.8:1.55:0);let ct=[r.pose.x,r.pose.z,r.pose.az,r.pose.tilt,r.pose.dist,r.focus.y,i.canvas.width,i.canvas.height,a.built,a.pending,i.tier,zt,At,F,t.snapshot.wet,t.snapshot.snow].join("/");if(!H&&!j&&B===ct&&(!de||i.mpp>3.7&&!L))return;H=!1,B=ct,de&&(i.lightRevision++,L&&(i.sDirty=!0)),f.clear();let ee=i.mpp<.72;I.value=ee?te?500:760:0,K.uTraffic.value=Yt,K.uTrafficOn.value=h.cars?1:0;for(let[ot,Rt]of c){if(ot.state!==2){c.delete(ot),u.delete(ot.tx+"_"+ot.ty);continue}if(!(!ot.objs[0]?.visible&&!(L&&ot.tx+"_"+ot.ty===ys(m.x,m.z)))&&(f.add(ot.tx+"_"+ot.ty),ee&&h.cars&&Math.abs(ot.cx-r.focus.x)<I.value+525&&Math.abs(ot.cz-r.focus.z)<I.value+525))for(let C of Rt)U(...C.bounds)&&Ed(C,k.value,Yt,Le)}if(j&&!r.fly&&(f.has(ys(m.x,m.z))||L in li)&&!a.pending&&(j=!1,r.focusY=m.y,r.startFollow(et),P=ht,J()),L==="drive"&&f.has(ys(m.x,m.z))){let ot=vh(Q.drive);ot.y=T(ot.x,ot.z)??ot.y,xe(V,jV,.2,ot,.078)}if(h.trains){let ot=xl("train",Q.train);for(let Rt=-1;Rt<=1;Rt++)xe(M,v,.6,oa(Ge.train,ot.s+Rt*18,0,7),.16)}tt.train=M.n,tt.boats=0;for(let ot of Object.keys(x)){let Rt=xl(ot,Q[ot]),C=Ge[ot].hull[0],b=h.boats&&U(Rt.x,Rt.y+1,Rt.z,C);_[ot](Rt.s,i.night,b&&i.mpp<1.6),b&&(xe(x[ot],ot==="cat"?Sh[6]:$V,.48,Rt,0),tt.boats++)}me(F,At),Object.assign(tt,{cars:V.n+y.n,density:Yt,winter:At,clock:k.value});for(let ot of l)ot.flush()}),e.addEventListener("change",()=>{G=e.matches,J()}),{manual(){dt=!1},state:h,view:Pt,framing:$t,stop:lt,stats:tt,aim:m,times:Q,get trip(){return wt},get active(){return L},get waiting(){return j},get paused(){return G},get pace(){return Z},toggle(at){h[at]=!h[at],L&&jn[L][0]===at?lt():J()},speed(at){Z=at,J()},pause(){G=!G,P=void 0,J()}}}var Be=i=>document.querySelector(i),yl=i=>[...document.querySelectorAll(i)],ar=(i,t)=>document.documentElement.lang==="ru"?i:t,t2={boats:["Суда","Boats"],trains:["Поезда","Trains"],cars:["Машины","Cars"],walkers:["Пешком","Walkers"],bikes:["Вело","Bikes"],drive:["По дороге","On the road"],walk:["Прогулка","Walk"],bike:["Велосипед","Cycling"],park:["Улицы","Streets"],shore:["По тропе","Along the trail"],launch:["Катер","Motorboat"],cat:["Катамаран","Catamaran"],train:["Поезд","Train"],motion:["Движение","Motion"],pause:["Пауза","Pause"],resume:["Продолжить","Resume"],layers:["Слои","Layers"],sim:["Симуляция","Simulation"],follow:["Следовать за объектом","Follow a subject"],stop:["Выйти из слежения","Stop following"],speed:["Скорость","Speed"],close:["Закрыть","Close"],reset:["Вернуться к объекту","Centre on subject"],more:["Сменить маршрут","Change route"]},We=i=>ar(...t2[i]),e2={boats:"M12 3v3M6 11V6h12v5M3 13l9-4 9 4-3 5M3 13l3 5M12 9v8M2 20q2 2 5 0t5 0 5 0 5 0",trains:"M5 15V6q0-3 3-3h8q3 0 3 3v9q0 3-3 3H8q-3 0-3-3Zm0-5h14m-7-7v7m-4 4h.3m7.4 0h.3m-8 4-3 3m11-3 3 3M8 20h8",cars:"M4 17v3m16-3v3M5 10l2-5h10l2 5M3 10h18v7H3zm3 3h2m8 0h2",walkers:"M15 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M5 13l2-4 5-1 3 4 4 1m-7-5-2 6 5 2 1 5m-6-7-1 4-4 3",bikes:"M8.8 16a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0Zm13.5 0a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0ZM5 16l5-8h6l-4 8H5m7 0L8 5H6m13 11L15 4h-3",pause:"M9 5v14m6-14v14",resume:"M7 4l12 8-12 8Z",close:"M6 6l12 12M6 18 18 6",arrow:"m9 6 6 6-6 6",down:"m6 9 6 6 6-6",reset:"M8 4H4v4m12-4h4v4M8 20H4v-4m12 4h4v-4M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"},ci=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(i==="pause"?3:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+e2[i]+'"/></svg>';function _s(i,t){i.setAttribute("aria-label",t),i.title=t}function Nd(i,t,e,n,s,r,a){let o=Be("#move"),l=Be("#moveopen"),c=Be("#ridebar");o.innerHTML='<div class="row"><strong id="movetitle"></strong><button id="movex">'+ci("close")+'</button></div><div id="playback"><button id="freeze"></button>'+[1,2,4].map(p=>'<button data-pace="'+p+'">'+p+"×</button>").join("")+'</div><div id="layerlist"></div><h3 id="choices"></h3><div id="rides"></div><p id="movecopy"></p>',c.innerHTML='<button id="ridepause"></button><button id="ridemenu"><strong></strong><span></span></button><button id="refocus">'+ci("reset")+'</button><button id="exitride">'+ci("close")+"</button>";for(let p of ca){let V=document.createElement("button");V.dataset.layer=p,V.innerHTML=ci(p)+"<span></span>",V.onclick=()=>u.toggle(p),Be("#layerlist").append(V)}for(let[p,[V]]of Object.entries(jn)){let y=document.createElement("button");y.dataset.ride=p,y.innerHTML=ci(V)+"<span></span>"+ci("arrow"),y.onclick=()=>d(p),Be("#rides").append(y)}let u=Pd(i,t,e,n,A);function f(){o.hidden=!0,l.setAttribute("aria-expanded","false"),document.body.classList.remove("moving-menu")}function h(){t.hide(),o.hidden=!1,o.scrollTop=0,l.setAttribute("aria-expanded","true"),document.body.classList.add("moving-menu")}function d(p,V=!1){f(),t.hide();let y=u.view(p);s(y,V)}function m(){if(!u.active)return;let p=Be("#ridemenu span"),V=u.trip,y=u.waiting?ar("Переход…","Moving…"):u.paused?We("pause"):V.halt?ar("Стоянка","Stopped")+" · "+Math.ceil(V.dwell)+ar(" с"," s"):Math.round(3.6*V.speed)+ar(" км/ч"," km/h");u.pace>1&&(y+=" · "+u.pace+"×");let x=We("sim")+" · "+y;p.textContent!==x&&(p.textContent=x)}function g(){let p=u.active,V=u.paused?"resume":"pause";l.hidden=!1,l.innerHTML=ci("walkers")+"<span>"+We("motion")+"</span>"+ci("down"),_s(l,We("motion")+" · "+We("sim")),Be("#movetitle").innerHTML=We("motion")+" <small>"+We("sim")+"</small>",Be("#choices").textContent=We("follow"),Be("#movecopy").textContent=ar("Движение по линиям карты смоделировано. Расписание не учитывается. Перетащи карту, чтобы выйти.","Simulated traffic on mapped routes. No live timetable. Drag the map to stop following.");for(let y of yl("[data-layer]"))y.querySelector("span").textContent=We(y.dataset.layer),y.setAttribute("aria-pressed",String(u.state[y.dataset.layer]));for(let y of yl("[data-ride]"))y.querySelector("span").textContent=We(y.dataset.ride),y.setAttribute("aria-pressed",String(p===y.dataset.ride));for(let y of yl("[data-pace]"))y.setAttribute("aria-pressed",String(u.pace===+y.dataset.pace)),_s(y,We("speed")+" "+y.textContent);Be("#freeze").innerHTML=ci(V)+We(V),Be("#ridepause").innerHTML=ci(V),_s(Be("#ridepause"),We(V)),_s(Be("#movex"),We("close")),_s(Be("#exitride"),We("stop")),_s(Be("#refocus"),We("reset")),_s(Be("#ridemenu"),We("more")),o.setAttribute("aria-label",We("motion")),c.hidden=!p,document.body.classList.toggle("riding",!!p),p&&(Be("#ridemenu strong").textContent=We(p),m())}function A(){u.active?n.set("ride",u.active):n.delete("ride"),u.active||u.paused!==e.matches?n.set("paused",u.paused?"1":"0"):n.delete("paused"),u.pace!==1?n.set("pace",u.pace):n.delete("pace"),g(),a()}for(let p of yl("[data-pace]"))p.onclick=()=>u.speed(+p.dataset.pace);return Be("#freeze").onclick=Be("#ridepause").onclick=()=>u.pause(),Be("#movex").onclick=()=>{f(),l.focus({preventScroll:!0})},Be("#exitride").onclick=()=>{u.stop(),r()},Be("#refocus").onclick=()=>{let p=u.framing();i.rig.snap(p),i.rig.focusY=u.aim.y,i.rig.update(0)},Be("#ridemenu").onclick=l.onclick=()=>{o.hidden?h():f()},document.addEventListener("pointerdown",p=>{!o.hidden&&!p.target.closest("#move,#moveopen,#ridemenu,#lang")&&f()}),document.addEventListener("keydown",p=>{p.key==="Escape"&&(o.hidden?u.active&&!t.open()&&!document.querySelector("#drawer").open&&(u.stop(),r()):f())}),i.onFrame.push(m),g(),{sim:u,start:d,hide:f,paint:g,get open(){return!o.hidden}}}var Od=document.baseURI;function n2(){if(typeof Ct<"u")return Ct;let i=globalThis.process,t=i?.getBuiltinModule?.("node:fs"),e=i?.getBuiltinModule?.("node:url");if(!t||!e)throw new Error("The city file could not be read: this needs Node 20.19 or newer, or a Vite build.");let n=i2(),s=e.fileURLToPath(new URL(`../cities/${n}/city.json`,Od));if(!t.existsSync(s))throw new Error(`No city "${n}": ${s} is missing. Set CITY to a folder under cities/.`);return s2(JSON.parse(t.readFileSync(s,"utf8")),n)}function i2(){if(typeof Ct<"u")return Ct.id;let i=globalThis.process,t=i?.env?.CITY;if(!t)try{let e=i?.getBuiltinModule?.("node:fs"),n=i?.getBuiltinModule?.("node:url");t=/^\s*CITY\s*=\s*['"]?([a-z0-9-]+)/m.exec(e.readFileSync(n.fileURLToPath(new URL("../.env",Od)),"utf8"))?.[1]}catch{}if(t||="timashevsk",!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t))throw new Error(`CITY must be lowercase letters, digits and hyphens, not "${t}"`);return t}function s2(i,t){let e=o=>{throw new Error(`cities/${t}/city.json: ${o}`)};(!i||typeof i!="object")&&e("must hold one JSON object"),i.v!==1&&e(`"v" is ${JSON.stringify(i.v)}; this engine reads version 1`),i.id!==t&&e(`"id" is ${JSON.stringify(i.id)} but the folder is "${t}"`);for(let o of["name","title","region","description","tz"])(typeof i[o]!="string"||!i[o])&&e(`"${o}" is required`);let n=(o,l,c)=>typeof o=="number"&&o>=l&&o<=c;(!n(i.center?.lat,-90,90)||!n(i.center?.lon,-180,180))&&e('"center" needs lat and lon');let s=i.bounds??{};(!n(s.south,-90,90)||!n(s.north,-90,90)||!n(s.west,-180,180)||!n(s.east,-180,180)||s.south>=s.north||s.west>=s.east)&&e('"bounds" needs south < north and west < east'),(i.center.lat<s.south||i.center.lat>s.north||i.center.lon<s.west||i.center.lon>s.east)&&e('"center" must lie inside "bounds"');try{new Intl.DateTimeFormat("en",{timeZone:i.tz})}catch{e(`"tz" is not a time zone name: ${i.tz}`)}(!i.view?.open||!["x","z","dist","az","tilt"].every(o=>typeof i.view.open[o]=="number"))&&e('"view.open" needs x, z, dist, az and tilt');let r=o=>{try{return typeof o=="string"&&new URL(o).protocol==="https:"}catch{return!1}};i.units!==void 0&&i.units!=="us"&&i.units!=="metric"&&e('"units" is "us" or "metric"'),i.by!==void 0&&(typeof i.by?.name!="string"||!i.by.name||i.by.url!==void 0&&!r(i.by.url))&&e('"by" needs a name, and its "url" must be an https address'),i.home!==void 0&&!r(i.home)&&e('"home" must be an https address'),i.repo!==void 0&&!r(i.repo)&&e('"repo" must be an https address');let a=i.newsletter;return a!==void 0&&(!r(a?.action)||typeof a.label!="string"||!a.label||a.tag!==void 0&&!/^[a-z0-9-]+$/.test(a.tag)||a.credit!==void 0&&!(Array.isArray(a.credit)&&typeof a.credit[0]=="string"&&r(a.credit[1])))&&e('"newsletter" needs an https "action" and a "label"; "tag" is lowercase letters, digits and hyphens; "credit" is [text, https address]'),i.credit!==void 0&&typeof i.credit!="boolean"&&e('"credit" is true or false'),i.seasons!==void 0&&!["north","south","evergreen"].includes(i.seasons)&&e('"seasons" is "north", "south" or "evergreen"'),i}var In=n2();var Qd=In.center,nn=Math.PI/180;function or(i,t=Qd.lat,e=Qd.lon){let n=i/864e5-10957.5,s=(357.529+.98560028*n)*nn,r=280.459+.98564736*n,a=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*nn,o=(23.439-36e-8*n)*nn,l=((18.697374558+24.06570982441908*n)*15+e)*nn,c=(p,V)=>{let y=l-p,x=t*nn,_=Math.asin(Math.sin(x)*Math.sin(V)+Math.cos(x)*Math.cos(V)*Math.cos(y)),M=Math.atan2(-Math.sin(y),Math.tan(V)*Math.cos(x)-Math.sin(x)*Math.cos(y));return{alt:_/nn,az:(M/nn%360+360)%360}},u=(p,V)=>[Math.atan2(Math.sin(p)*Math.cos(o)-Math.tan(V)*Math.sin(o),Math.cos(p)),Math.asin(Math.sin(V)*Math.cos(o)+Math.cos(V)*Math.sin(o)*Math.sin(p))],f=218.316+13.176396*n,h=(134.963+13.064993*n)*nn,d=(93.272+13.22935*n)*nn,m=(f+6.289*Math.sin(h))*nn,g=5.128*Math.sin(d)*nn,A=(m-a)/(2*Math.PI)%1;return A<0&&(A+=1),{sun:c(...u(a,0)),moon:c(...u(m,g)),phase:A,illum:(1-Math.cos(A*2*Math.PI))/2}}var zd=(i,t,e)=>e.set(Math.cos(i*nn)*Math.sin(t*nn),Math.sin(i*nn),-Math.cos(i*nn)*Math.cos(t*nn)),Ci=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},_l=[{a:-20,sun:[0,0,0],sky:[.014,.021,.042],gnd:[.016,.014,.016],hor:[.02,.026,.046],zen:[.004,.008,.02]},{a:-11,sun:[0,0,0],sky:[.024,.035,.07],gnd:[.024,.023,.032],hor:[.06,.064,.115],zen:[.012,.022,.058]},{a:-5,sun:[.1,.055,.07],sky:[.085,.115,.215],gnd:[.05,.043,.055],hor:[.46,.27,.25],zen:[.05,.09,.22]},{a:-.5,sun:[2.1,.86,.36],sky:[.12,.165,.3],gnd:[.12,.085,.075],hor:[.95,.5,.3],zen:[.11,.2,.44]},{a:4,sun:[4.2,2.05,.92],sky:[.185,.235,.295],gnd:[.185,.135,.1],hor:[.98,.7,.49],zen:[.22,.36,.58]},{a:12,sun:[3.5,2.45,1.55],sky:[.31,.37,.46],gnd:[.22,.19,.17],hor:[.9,.8,.68],zen:[.28,.47,.7]},{a:28,sun:[2.95,2.48,1.92],sky:[.38,.46,.56],gnd:[.27,.245,.215],hor:[.8,.85,.88],zen:[.28,.51,.77]},{a:60,sun:[2.7,2.46,2.1],sky:[.45,.55,.66],gnd:[.3,.28,.25],hor:[.78,.86,.92],zen:[.26,.5,.78]}];function kd(i,t,e){let{sun:n,moon:s,illum:r,phase:a}=or(i),o=n.alt,l=0;for(;l<_l.length-2&&_l[l+1].a<o;)l++;let c=_l[l],u=_l[l+1],f=Math.min(1,Math.max(0,(o-c.a)/(u.a-c.a))),h=Q=>c[Q].map((O,L)=>O+(u[Q][L]-O)*f),d=Math.min(1,t.cloud??.25),m=Ci(.55,1,d),g=Math.max(m,Math.min(1,(t.precipMmH??0)*.35)),A=h("sun"),p=h("sky"),V=h("gnd"),y=h("hor"),x=h("zen"),_=Ci(-4,10,o),M=Q=>Q[0]*.3+Q[1]*.59+Q[2]*.11,v=(Q,O,L=1)=>{let j=M(Q);return Q.map((G,Z)=>(G+(j*[.96,1,1.05][Z]-G)*O)*L)};zd(Math.max(o,3.2),n.az,K.uSunDir.value);let E=1-g*.86;K.uSunCol.value.fromArray(v(A,g*.8,E));let S=1+g*.5*_;K.uSkyCol.value.fromArray(v(p,g*.75,S)),K.uGndCol.value.fromArray(v(V,g*.6,1+g*.25)),K.uHorizon.value.fromArray(v(y,g*.85,1-g*.2)),K.uZenith.value.fromArray(v(x,g*.85,1+g*.2*_));let R=.34*Ci(9,1,o)*Ci(-12,-4,o),T=v(y,g*.8+.1,.92-g*.12).map((Q,O)=>Q*(.72-R)+x[O]*(.28+R));K.uFogCol.value.fromArray(T);let U=t.visibilityM??16e3;K.uHaze.value=Math.min(.9,Ci(9e3,400,U)*.85+(t.wx==="fog"?.15:0)),K.uFogDen.value=16e-6+Ci(12e3,500,U)*22e-5+g*8e-6,zd(s.alt,s.az,K.uMoonDir.value),K.uMoon.value=Ci(-2,12,s.alt)*r*(1-g*.9)*(1-_);let k=Ci(3.5,-3.5,o+(g>.6?-2.5:0));K.uLamps.value=k,K.uNight.value=Ci(0,-10,o),K.uCloud.value=d,K.uLeaf.value=e.leaf,K.uAutumn.value=e.autumn,K.uSpring.value=e.spring,K.uGrass.value=e.grass,K.uSnow.value=e.snow,K.uWet.value=e.wet,K.uWave.value=Math.min(1,(t.windMps??3)/13);let I=((t.windDir??230)+180)*nn;return K.uWind.value.set(Math.sin(I),-Math.cos(I)),{alt:o,night:K.uNight.value,sunAlt:o,phase:a}}var El=In.id,Es=(i,t)=>document.documentElement.lang==="en"?t:i,Ch=[["Весна","Spring"],["Лето","Summer"],["Осень","Autumn"],["Зима","Winter"]],Hd=new URLSearchParams(location.search);function Gd(i){let t=Hd.get("date"),e=["spring","summer","autumn","winter"].indexOf(Hd.get("season"));return dl(t)?t:e<0?i:uh(El,e,+i.slice(0,4))}function Wd(i,t=!1){let e=document.createElement("section");e.className="lc-calendar"+(t?" lc-paper":""),e.id="seasonCalendar",e.innerHTML='<div class="lc-site"><strong></strong><input type="date" min="2020-01-01" max="2099-12-31"></div><div class="lc-months"></div><small></small>';let n=document.createElement("style");n.textContent=`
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
 `,document.head.append(n),(t?document.querySelector("#presets,#modes"):document.querySelector("#weatherInfo")).after(e);let s,r=e.querySelector("input"),a=Ch.map((o,l)=>{let c=document.createElement("button");return c.type="button",c.dataset.season=["spring","summer","autumn","winter"][l],c.style.setProperty("--swatch",["#97c759","#418956","#db8a34","#99b9d1"][l]),c.onclick=()=>i(uh(El,l,+s.slice(0,4))),e.querySelector(".lc-months").append(c),c});return r.onchange=()=>{dl(r.value)?i(r.value):r.value=s},(o,l,c)=>{s=o,r.value=o,r.setAttribute("aria-label",Es("Дата сцены","Scene date")),e.querySelector("strong").textContent=Es(...sr[El].name),a.forEach((f,h)=>{f.textContent=Es(...Ch[h]),f.setAttribute("aria-pressed",String(h===l.quarter))});let u=Es(...Ch[l.quarter]);return e.querySelector("small").textContent=Es("Сезонная модель · ","Season model · ")+Es("Сезон меняет дату, свет и листву.","Choosing a season changes date, light and foliage.")+(c?Es(" Выбор отключит «Сейчас»."," Selecting a date leaves Now mode."):""),Object.assign(e.dataset,{date:o,region:El,quarter:l.quarter,leaf:l.leaf,grass:l.grass,flower:l.flower,autumn:l.autumn,snow:l.snow}),u+" · "+o.slice(8)+"."+o.slice(5,7)}}var Xd=[[-3048.62,-3038.86,2],[-3076.43,-2999.74,2],[-583.13,2200.33,2],[-538.62,2285.26,2],[-505.27,2375.18,2],[-474.67,2466.17,2],[-444.07,2557.16,2],[-408.55,2646.29,2],[-375.64,2736.47,2],[-647.13,2101.21,2],[-718.48,1998.07,2],[-765.7,1914.55,2],[-803.1,1826.26,2],[-826.97,1733.3,2],[-3073.09,-431.85,2],[-2979.94,-408.64,2],[-2886.76,-385.53,2],[-2793.59,-362.41,2],[-2747,-350.85,2],[-2653.73,-328.12,2],[-2560.35,-305.87,2],[-2466.96,-283.61,2],[-2373.69,-260.91,2],[-328.51,2844.86,2],[-275.59,2924.75,2],[-218.83,3002.13,2],[-842.78,1380.85,2],[-840.83,1284.87,2],[-844.72,1189.05,2],[-870.82,1098.1,2],[-934.59,1028.05,2],[-1022.48,990.3,2],[-1116.03,968.89,2],[-1209.63,947.6,2],[-1300.58,917.38,2],[-1378.56,862.34,2],[-1414.31,830.31,2],[-1476.21,757.02,2],[-1537.37,683.03,2],[-1597.61,608.29,2],[-1657.32,533.12,2],[-1716.92,457.87,2],[-1778.36,384.1,2],[-1839.8,310.34,2],[-1901.24,236.58,2],[-1962.68,162.81,2],[-2024.12,89.05,2],[-844.63,1578.93,2],[-843.97,1482.94,2],[-2074.5,28.58,2],[-2135.94,-45.19,2],[-2195.51,-120.45,2],[-2256.05,-194.96,2],[-773.78,1549.86,2],[-726.1,1544.99,2],[-633.79,1519.16,2],[-543.83,1485.63,2],[-453.88,1452.09,2],[-363.93,1418.55,2],[-274.26,1384.29,2],[-184.84,1349.35,2],[-95.43,1314.41,2],[-6.24,1278.89,2],[82.93,1243.33,2],[172.16,1207.92,2],[262.57,1175.63,2],[352.97,1143.33,2],[443.37,1111.01,2],[525.86,1065.71,2],[556.46,975.07,2],[583.83,883.05,2],[1209.63,317.74,2],[1166.54,296.61,2],[1078.86,257.52,2],[991.18,218.43,2],[903.5,179.35,2],[820.48,131.5,2],[743.58,74.36,2],[630.99,904,2],[690.01,979.71,2],[749.6,1054.97,2],[826.06,1112.75,2],[906,1165.91,2],[987.18,1217.14,2],[1068.79,1267.7,2],[1150.45,1318.18,2],[1232.38,1368.21,2],[1314.86,1417.32,2],[1397.08,1466.88,2],[1479.3,1516.43,2],[1520.42,1541.21,2],[1602.64,1590.76,2],[1684.86,1640.32,2],[1767.08,1689.87,2],[1849.3,1739.42,2],[1931.52,1788.98,2],[2013.74,1838.53,2],[2095.88,1888.23,2],[2177.98,1937.99,2],[2259.76,1988.26,2],[2341.48,2038.63,2],[2418.8,2095.3,2],[2494.11,2154.83,2],[2569.43,2214.36,2],[2644.74,2273.89,2],[2720.05,2333.43,2],[2794.99,2393.43,2],[2832.46,2423.43,2],[2907.19,2483.69,2],[2981.97,2543.89,2],[-2766.46,-1606.91,2],[-2701.69,-1536.06,2],[-2631.51,-1470.56,2],[-2561.4,-1404.98,2],[-2491.27,-1339.43,2],[-2421.06,-1273.95,2],[-2350.95,-1208.37,2],[-2280.87,-1142.76,2],[-2209.69,-1078.36,2],[-2138.36,-1014.1,2],[-2065.59,-951.51,2],[-1988.34,-894.94,2],[-1904.48,-848.43,2],[-1809.95,-832.48,2],[-1715.14,-817.41,2],[-1667.4,-812.81,2],[-1571.58,-806.92,2],[-1475.76,-801.14,2],[-1379.89,-796.19,2],[-1284.02,-791.23,2],[-1188.14,-786.37,2],[-1092.28,-781.19,2],[-996.89,-770.65,2],[-901.78,-757.69,2],[-807.14,-741.63,2],[-712.9,-723.36,2],[-617.91,-709.57,2],[601.01,848.44,2],[672.47,785.06,2],[749.64,727.99,2],[828.58,673.37,2],[907.19,618.3,2],[987.61,565.86,2],[1027.47,539.13,2],[1106.14,484.11,2],[1184.8,429.08,2],[-2991.81,-1775.91,2],[-2904.57,-1736.18,2],[-1610.51,3028.54,2],[-1564.37,2944.35,2],[-1518.22,2860.17,2],[-1472.02,2776.02,2],[-1425.79,2691.88,2],[-1379.56,2607.75,2],[-1333.33,2523.62,2],[-1287.1,2439.48,2],[-1240.86,2355.35,2],[-1194.63,2271.21,2],[-1148.4,2187.08,2],[-1102.17,2102.94,2],[-1055.94,2018.81,2],[-1032.73,1976.79,2],[-986.12,1892.87,2],[-939.5,1808.94,2],[-892.89,1725.02,2],[-449.2,236.31,2],[-530.18,186.12,2],[-604.35,130.57,2],[-807.85,1590.42,2],[-787.1,1454.3,2],[-768.41,1360.14,2],[-749.73,1265.97,2],[-731.04,1171.81,2],[-712.36,1077.65,2],[-694.35,983.35,2],[-676.22,889.08,2],[-657.9,794.84,2],[-639.47,700.63,2],[-622.28,606.19,2],[-613.92,558.92,2],[-597.47,464.34,2],[-580.59,369.84,2],[-562.41,275.58,2],[-528.51,86.6,2],[-512.78,-8.11,2],[-497.04,-102.81,2],[-480.64,-197.39,2],[-463.52,-291.86,2],[-446.48,-386.33,2],[-429.55,-480.83,2],[-412.98,-575.38,2],[-396.68,-669.99,2],[-289.85,-659.91,2],[-195.44,-642.5,2],[-102.67,-621.44,2],[-20.09,-573.36,2],[22.48,-551.2,2],[102.86,-498.98,2],[181.6,-444.07,2],[260.54,-389.44,2],[339.53,-334.87,2],[418.51,-280.3,2],[497.49,-225.73,2],[564.97,-157.45,2],[617.52,-77.77,2],[673.89,-.06,2],[-481.42,-690.35,2],[3041.78,2590.16,2],[-2251.06,-227.67,2],[832.9,614.86,2],[740.07,590.39,2],[647.53,564.85,2],[555.07,539.03,2],[462.55,513.43,2],[416.21,500.9,2],[323.54,475.85,2],[231.29,449.32,2],[139.66,420.69,2],[48,392.17,2],[-43.8,364.07,2],[-135.55,335.82,2],[-226.77,305.93,2],[-317.9,275.75,2],[-410.1,249.01,2],[-747.99,108.71,2],[-842.3,90.75,2],[-937.01,75.1,2],[-1031.68,59.16,2],[-1126.14,42.04,2],[-1220.12,22.61,2],[-1313.54,.49,2],[-1406.74,-22.5,2],[-1453.18,-34.62,2],[-1546.57,-56.85,2],[-1639.86,-79.48,2],[-1732.96,-102.91,2],[-1826.05,-126.36,2],[-1919.11,-149.93,2],[-2012.19,-173.46,2],[-2105.26,-196.99,2],[-2198.66,-219.13,2],[-352.29,-1083.91,2],[-2123.47,-311.2,2],[-2108.63,-406.04,2],[-2093.79,-500.89,2],[-2078.96,-595.74,2],[-2063.12,-690.42,2],[-2047.68,-785.16,2],[-2032.99,-880.01,2],[-1675.3,-920.49,2],[-1676.51,-968.18,2],[-1699.15,-1061.29,2],[-1697.98,-1157.25,2],[-1696.25,-1253.23,2],[-1694.49,-1349.21,2],[-1688.73,-1445.01,2],[1988.96,446.51,2],[1918.23,511.08,2],[1844.62,572.71,2],[1771.01,634.33,2],[1792.63,-659.63,2],[1290.86,292.51,2],[1337.2,208.44,2],[1383.54,124.36,2],[1429.88,40.29,2],[1476.22,-43.79,2],[1522.56,-127.86,2],[1568.47,-212.17,2],[1591.14,-254.48,2],[1636.49,-339.09,2],[1681.84,-423.71,2],[1727.19,-508.32,2],[1772.53,-592.94,2],[1836.76,678.88,2],[1932.09,689.95,2],[2026.73,705.4,2],[2115.01,742.85,2],[2203.25,780.67,2],[2291.38,818.73,2],[2379.25,857.38,2],[2468.19,893.52,2],[2557.09,929.76,2],[2645.53,967.09,2],[2733.62,1005.24,2],[2818.71,1049.53,2],[2859.91,1074.17,2],[2326.29,2153.31,2],[2289.77,2242.09,2],[2253.83,2331.11,2],[2218.5,2420.37,2],[2182.64,2509.43,2],[2146.79,2598.48,2],[2110.94,2687.53,2],[2075.08,2776.59,2],[2039.23,2865.64,2],[2003.37,2954.69,2],[1967.52,3043.75,2],[-504.5,-1668.19,2],[-508.95,-1764.08,2],[-508.32,-1859.61,2],[-474.68,-1948.48,2],[-440.26,-2038.1,2],[-415.65,-2130.03,2],[-415.05,-2178.02,2],[-416.08,-2274.02,2],[-417.24,-2370.01,2],[-418.34,-2466,2],[2050.34,345.91,2],[2099.02,263.17,2],[2147.71,180.42,2],[2325.12,206.11,2],[2406.29,257.37,2],[2487.35,308.8,2],[2568.4,360.25,2],[2224.47,144.52,2],[1646.5,734.59,2],[1570.54,793.3,2],[1495.3,852.9,2],[1419.36,911.61,2],[1345.27,972.65,2],[1269.07,1031,2],[1230.79,1059.96,2],[1155.21,1119.15,2],[1079.59,1178.29,2],[2782.51,165.46,2],[2662.18,296.9,2],[2732.08,232.17,2],[2782.56,1558.9,2],[2686.57,1557.56,2],[2590.58,1555.93,2],[2900.68,1156.43,2],[2888.07,1251.49,2],[2871.77,1346.09,2],[2857.29,1440.99,2],[3058.6,1559.23,2],[2962.6,1559.19,2],[2866.6,1559.18,2],[-317.78,-1471.03,2],[-326.34,-1375.42,2],[-330.62,-1327.61,2],[-339.23,-1231.99,2],[-347.64,-1136.36,2],[-599.34,-1631.44,2],[-695.2,-1626.53,2],[-791.02,-1620.71,2],[-886.6,-1611.82,2],[-982.19,-1602.91,2],[-1077.7,-1593.21,2],[-1173.24,-1583.91,2],[-1268.84,-1575.08,2],[-1364.43,-1566.26,2],[-1459.92,-1556.36,2],[-1555.47,-1547.15,2],[-1651.13,-1539.1,2],[-500.83,-1502.24,2],[-363.3,-970.53,2],[-372.75,-875,2],[-378.22,-827.31,2],[-388.79,-731.9,2],[2846.65,89.97,2],[2733.5,313.8,2],[2769.61,402.75,2],[2781.75,497.62,2],[2791.24,593.15,2],[2798.65,688.86,2],[2805.11,784.64,2],[2795.86,878.58,2],[2767.41,970.27,2],[3022.46,-41.17,2],[2941.32,10.12,2],[1782,-820.79,2],[1811.17,-909.09,2],[1866.05,-987.86,2],[1920.99,-1066.58,2],[1975.93,-1145.31,2],[2003.4,-1184.67,2],[1981.22,-1263.22,2],[1901.44,-1316.61,2],[1821.42,-1369.65,2],[1741.11,-1422.23,2],[1655.96,-1465.97,2],[1566.83,-1501.6,2],[1477.33,-1536.34,2],[1387.83,-1571.07,2],[1298.18,-1605.38,2],[1205.88,-1619.66,2],[1110.93,-1605.53,2],[1015.94,-1591.69,2],[920.86,-1578.39,2],[825.83,-1564.77,2],[730.72,-1551.78,2],[635.48,-1539.73,2],[587.81,-1534.1,2],[492.64,-1521.54,2],[397.06,-1513.94,2],[301.18,-1509.1,2],[205.3,-1504.36,2],[109.46,-1504.29,2],[13.67,-1510.65,2],[-82.12,-1517.12,2],[-177.9,-1523.61,2],[-273.78,-1528.25,2],[-411.43,-1494.75,2],[2554.73,1565.64,2],[2520.28,1655.25,2],[2485.86,1744.87,2],[2451.44,1834.49,2],[2417.03,1924.1,2],[2382.61,2013.72,2],[-316.47,-505.95,2],[-268.65,-501.88,2],[-173.6,-489.1,2],[-1164.42,-238.63,2],[-1260.38,-237.23,2],[-1356.33,-240.36,2],[-1451.7,-249.16,2],[-1546.8,-261.84,2],[-228.62,-384.26,2],[-133.2,-373.7,2],[-38.19,-366.15,2],[42.7,-315.27,2],[129.62,-274.51,2],[-941.25,-168.97,2],[-846.6,-153.04,2],[-2692.02,-1606.2,2],[-2596.14,-1608.14,2],[-2504.44,-1584.87,2],[-2427.38,-1527.66,2],[-2389.07,-1498.73,2],[-2317.97,-1434.43,2],[-2256.64,-1360.85,2],[-2204.44,-1280.63,2],[-2997.35,-690.85,2],[-2901.88,-680.83,2],[-2806.14,-674.25,2],[-2710.16,-672.86,2],[-2614.28,-668.87,2],[-2518.62,-660.91,2],[-2422.86,-654.17,2],[-2327.01,-648.96,2],[-2231.17,-643.45,2],[-2135.34,-637.78,2],[-1994.25,-614.81,2],[-1898.87,-603.97,2],[-1803.57,-592.39,2],[-1708.2,-581.64,2],[-1660.31,-578.46,2],[-1564.38,-574.83,2],[-1468.43,-571.76,2],[-1372.48,-568.75,2],[-1276.53,-565.74,2],[-1180.57,-562.72,2],[-1084.62,-563.66,2],[-988.84,-569.65,2],[-893.41,-575.49,2],[-797.55,-570.5,2],[-701.89,-562.83,2],[-606.97,-548.5,2],[-512.4,-532.06,2],[-2628.55,-418.67,2],[-2603.16,-511.25,2],[-2582.26,-604.94,2],[-2549.08,-745.06,2],[-2526.08,-838.26,2],[-2514.58,-884.87,2],[-2488.8,-977.27,2],[-2463.96,-1070,2],[-2437.15,-1162.16,2],[-2378.89,-1293.02,2],[-2326.77,-1373.64,2],[-502.88,545.24,2],[-408.55,563.02,2],[-316.23,576.06,2],[-224.4,604.05,2],[-132.87,633,2],[-41.47,662.35,2],[50.05,691.33,2],[141.99,718.95,2],[233.74,747.19,2],[325.09,776.7,2],[416.45,806.2,2],[462.17,820.8,2],[553.72,849.71,2],[-1074.06,-887.03,2],[-1066.87,-980.44,2],[-1129.76,-621.33,2],[-1127.11,-717.27,2],[-528.45,690.52,2],[-434.19,708.69,2],[-341.38,732.16,2],[-250.19,762.17,2],[-158.8,791.56,2],[-67.25,820.45,2],[24.31,849.3,2],[115.47,879.4,2],[206.73,909.16,2],[298.4,937.69,2],[390.06,966.22,2],[482.7,991.34,2],[-398.55,829.78,2],[-307.15,859.15,2],[-216.09,889.5,2],[-126.03,922.74,2],[-35.97,955.98,2],[55,986.61,2],[146.36,1016.08,2],[237.72,1045.56,2],[329.09,1075.03,2],[-738.5,-350.72,2],[-832.39,-370.73,2],[-926.49,-389.71,2],[-1021.08,-405.36,2],[-1116.61,-414.81,2],[-1212.03,-424.88,2],[-1307.64,-433.5,2],[-1403.25,-442.13,2],[-1498.86,-450.75,2],[-1546.67,-455.06,2],[-1641.57,-456.98,2],[-1737.31,-464.12,2],[-1829.34,-447.32,2],[-1925.16,-453.16,2],[-2020.99,-458.99,2],[-2164.71,-467.9,2],[-2260.52,-473.98,2],[-2356.32,-480.06,2],[-2451.97,-488.31,2],[-2547.45,-498.21,2],[789.39,533.5,2],[807.22,439.19,2],[822.72,344.45,2],[843.57,251.18,2],[903.08,120.05,2],[944.05,33.27,2],[-731,861.5,2],[-778.14,852.48,2],[-872.6,835.41,2],[-967.3,819.68,2],[-1061.37,800.52,2],[-1155.35,780.96,2],[-1249.4,761.74,2],[-976.42,892.43,2],[-942.32,703.49,2],[-926.12,608.87,2],[-909.9,514.25,2],[-893.67,419.63,2],[-877.34,325.03,2],[-860.18,230.58,2],[-841.92,136.33,2],[1222.95,204.72,2],[1266.3,119.07,2],[1311.11,34.19,2],[1361.52,-47.5,2],[1387.07,-88.14,2],[1446.78,-160.93,2],[-1610.03,268.83,2],[-1514.66,279.82,2],[-1419.35,291.25,2],[-1323.88,301.28,2],[-1228.51,312.27,2],[-1133.17,323.48,2],[-1037.83,334.74,2],[-942.54,346.38,2],[-799.26,360.5,2],[-703.96,371.78,2],[-608.71,383.69,2],[-466.23,397.18,2],[-372.07,415.82,2],[-279.33,440.28,2],[-187.44,468.08,2],[-141.55,482.15,2],[-49.79,510.38,2],[41.96,538.61,2],[133.58,567.28,2],[225.19,596,2],[316.79,624.72,2],[408.39,653.44,2],[500.32,681.05,2],[593.16,704.65,2],[684.76,724.58,2],[-1151.76,-526.87,2],[695.53,265.26,2],[675.63,359.18,2],[654.63,452.84,2],[-1286.23,862.28,2],[-1269.13,719.31,2],[-1255.24,624.32,2],[-1240.77,529.43,2],[-1234.63,481.82,2],[-1222.35,386.61,2],[-1199.15,196.02,2],[-1187.64,100.71,2],[-1162.52,-89.62,2],[-1155.86,-185.31,2],[-1153.92,-329.25,2],[533.56,116.67,2],[555.05,23.1,2],[576.39,-70.49,2],[-1526.71,-696.56,2],[-1532.71,-600.74,2],[-1560.06,-410.82,2],[-1572.88,-315.68,2],[-1586.06,-220.59,2],[-1599.63,-125.55,2],[-1625.73,15.73,2],[-1641.49,110.43,2],[-1649.9,157.69,2],[-1674.16,299.62,2],[-1689.32,394.38,2],[558.16,-255.84,2],[559.86,-351.71,2],[563.08,-447.65,2],[-549.34,-640.71,2],[-573.91,-498.96,2],[-596.32,-405.61,2],[-624.6,-313.97,2],[-654.05,-222.65,2],[-678.07,-129.7,2],[-702.13,-36.77,2],[-726.09,56.19,2],[1435.48,-191.51,2],[1351.66,-238.31,2],[1268.06,-285.38,2],[1185.15,-333.76,2],[1143.14,-356.95,2],[1058.72,-402.62,2],[976.43,-452.01,2],[388.3,1032.34,2],[420.65,892.02,2],[449.98,751.07,2],[476.91,609.61,2],[502.59,467.94,2],[517.19,373.07,2],[524.45,277.34,2],[533.49,181.78,2],[-421.14,893.36,2],[-396.24,751.53,2],[-370.54,609.85,2],[-346.37,467.89,2],[-321.88,326.01,2],[-298,184.01,2],[-281.74,89.4,2],[-273.61,42.09,2],[257.3,-523.07,2],[327.62,-457.71,2],[407.24,-404.9,2],[496.58,-374.17,2],[173.71,-373.99,2],[139.43,-236.42,2],[134.64,-141.77,2],[119.63,-47.14,2],[112.78,48.61,2],[102.18,144,2],[90.73,239.32,2],[76.79,334.3,2],[57.91,477.02,2],[39.64,619.84,2],[20.09,762.5,2],[.37,905.15,2],[-26.51,1046.5,2],[-37.48,1093.23,2],[-63.35,1185.67,2],[-86.14,1278.87,2],[-214.68,728,2],[-193.55,585.56,2],[-163.65,395.92,2],[-141.42,207.01,2],[-125.27,112.38,2],[-109.93,17.61,2],[-92.85,-76.85,2],[-80.44,-171.97,2],[-74.07,-267.76,2],[-74.97,-411.12,2],[-90.69,-505.03,2],[-80.96,-647.23,2],[-72.84,-742.89,2],[-65.58,-838.6,2],[-1714.8,-757.81,2],[-1737.45,-664.52,2],[-1758.17,-522.82,2],[-1758.16,-378.86,2],[-1756.5,-282.87,2],[-1754.84,-186.88,2],[-313.65,-873.16,2],[-218.93,-857.53,2],[-125.1,-838.87,2],[35.3,-735.86,2],[69.88,-660.66,2],[49.82,-566.78,2],[-1407.78,87.48,2],[-1423.56,182.17,2],[-1445.52,324.49,2],[-1459.56,419.45,2],[-1473.61,514.42,2],[62.83,-77.87,2],[14.86,-79.47,2],[-126.65,-100.88,2],[-216.89,-133.56,2],[-304.01,-173.73,2],[-1537.15,135.14,2],[-1442.71,152.41,2],[-1348.38,170.21,2],[-1254.08,188.19,2],[-1112.44,214.16,2],[-1018.02,231.48,2],[-924.12,251.43,2],[-293.1,-87.56,2],[-1559.58,575.48,2],[-1416.48,559.49,2],[-1320.92,550.33,2],[-1177.88,553.14,2],[-1082.89,566.99,2],[-987.92,581.05,2],[-892.93,594.91,2],[-797.87,608.28,2],[-702.88,622.18,2],[-2290.95,-705.21,2],[-2268.85,-798.63,2],[-173.73,1046.66,2],[-197.66,1139.63,2],[-2349.4,-591.36,2],[-2371.66,-449.09,2],[-2386.4,-354.23,2],[-329.39,986.32,2],[-237.54,1014.26,2],[-2946.29,-561.24,2],[-3039.46,-584.34,2],[931.69,500.59,2],[838.84,476.22,2],[700.1,437.66,2],[563.36,392.67,2],[472.07,363.05,2],[380.13,335.4,2],[288.2,307.75,2],[196.27,280.1,2],[58.12,239.5,2],[-33.47,210.74,2],[-2207.12,-1219.73,2],[-2539.95,-1481.57,2],[-429.63,-896.12,2],[-525.1,-906.06,2],[-620.38,-917.82,2],[-715.32,-931.78,2],[-810.18,-946.3,2],[-906,-951.03,2],[-1001.98,-952.65,2],[-1187.9,-908.87,2],[-1281.26,-886.58,2],[-1373.24,-859.09,2],[-1419.23,-845.35,2],[-2586.71,-1297.93,2],[-2610.09,-1204.82,2],[-2633.22,-1111.65,2],[-2656.04,-1018.4,2],[-2678.85,-925.15,2],[-2702.51,-832.11,2],[-2728.13,-739.59,2],[-940.42,-679.58,2],[-934.57,-823.42,2],[-935.19,-919.39,2],[-3003.99,-470.03,2],[-2929.17,-589.01,2],[-2900.65,-730.14,2],[-2883.29,-824.56,2],[-2865.93,-918.97,2],[-2846.05,-1012.89,2],[-2835.97,-1059.82,2],[-2813.3,-1153.1,2],[-2789.47,-1246.09,2],[-2770.16,-1340.06,2],[-2755.81,-1434.97,2],[-1142.08,903.19,2],[-1099.53,715.97,2],[-1082.51,621.52,2],[-1062.22,478.98,2],[-1049.87,383.77,2],[-1026.55,193.2,2],[-1015.08,97.89,2],[-1004.61,-45.68,2],[-1000.71,-141.59,2],[-999.42,-285.57,2],[-987.05,-428.81,2],[-974.7,-524.01,2],[463.56,-109.28,2],[419.37,-128.01,2],[330.61,-164.58,2],[240.22,-196.63,2],[-323.23,-206.97,2],[-311.95,-302.11,2],[-280.78,-442.3,2],[-268.25,-585.68,2],[-255.07,-729.01,2],[-243.38,-824.29,2],[-854.37,964.26,2],[-822.88,774.89,2],[-804.95,680.58,2],[-773.44,491.22,2],[-759.01,396.31,2],[-3026.59,-311.45,2],[-3031.63,-215.59,2],[-3036.79,-119.73,2],[-3042.94,-23.93,2],[-3045.26,24,2],[-3050.57,119.86,2],[-3058.88,215.49,2],[2728.97,2274.28,2],[2745.6,2179.73,2],[2761.09,2085,2],[2775.61,1990.1,2],[2790.13,1895.21,2],[2804.66,1800.31,2],[2819.18,1705.42,2],[2833.7,1610.52,2],[1141.93,-2034.62,2],[1163.67,-1941.16,2],[1188.45,-1848.42,2],[1211.73,-1755.29,2],[1233.92,-1661.89,2],[1270.97,-1522.76,2],[1296.57,-1430.23,2],[1308.97,-1383.86,2],[1332.83,-1290.88,2],[1357.09,-1197.99,2],[1378.47,-1104.44,2],[1397.98,-1010.45,2],[1418.44,-916.65,2],[1438.96,-822.87,2],[1307.75,-1154.99,2],[1213.25,-1138.1,2],[1117.84,-1127.75,2],[1022.33,-1118.05,2],[927.09,-1106.03,2],[831.84,-1094.01,2],[736.52,-1082.65,2],[641.18,-1071.36,2],[619.63,-831.22,2],[620.54,-927.21,2],[621.45,-1023.21,2],[623.63,-1119.17,2],[626.98,-1215.12,2],[630.33,-1311.06,2],[633.69,-1407,2],[637.04,-1502.94,2],[634.83,-1646.86,2],[629.39,-1742.53,2],[612.47,-1836.9,2],[604.13,-1932.51,2],[601.3,-2028.47,2],[-356.74,-2186.61,2],[-261.28,-2176.84,2],[-165.66,-2169.21,2],[-69.99,-2161.86,2],[25.46,-2151.72,2],[121.23,-2145.45,2],[217.12,-2140.73,2],[264.3,-2143.58,2],[360.11,-2137.49,2],[455.89,-2130.95,2],[551.62,-2123.81,2],[647.42,-2119.05,2],[743.27,-2115.07,2],[838.91,-2107.01,2],[934.78,-2101.99,2],[1030.62,-2096.48,2],[1140.72,-1799.48,2],[1046.08,-1783.35,2],[951.34,-1767.85,2],[856.61,-1752.34,2],[762.03,-1735.89,2],[666.35,-1730.54,2],[522.65,-1737.2,2],[426.75,-1741.42,2],[330.81,-1744.88,2],[282.84,-1746.31,2],[186.88,-1749.19,2],[91.06,-1755.04,2],[-4.69,-1761.84,2],[-99.99,-1773.15,2],[-193.96,-1792.6,2],[-286.62,-1817.48,2],[-381.68,-1830.89,2],[-477.11,-1841.24,2],[-614.6,-1868.99,2],[-710.4,-1862.85,2],[-806.19,-1856.52,2],[-901.96,-1849.96,2],[-997.74,-1843.37,2],[-1093.37,-1835.04,2],[-1188.54,-1822.43,2],[-1282.78,-1805.54,2],[-1378.21,-1795.39,2],[-1426.21,-1794.97,2],[-1522.01,-1792.54,2],[-1617.65,-1794.36,2],[-1713.55,-1798.91,2],[-1528.8,-1731.34,2],[-1524.37,-1635.44,2],[-1520.25,-1491.54,2],[-1520.15,-1395.54,2],[-1520.46,-1299.54,2],[-1520.77,-1203.54,2],[-1521.08,-1107.54,2],[-1377.24,-2077.53,2],[-1383.76,-1981.75,2],[-1378.11,-1885.97,2],[-1367.46,-1742.37,2],[-1359.17,-1646.73,2],[-1351.65,-1503.03,2],[-1352.96,-1407.09,2],[-1355.89,-1359.18,2],[-1361.74,-1263.36,2],[-1367.59,-1167.54,2],[-1230,-1987.28,2],[-1221.06,-1891.7,2],[-1209.47,-1748.18,2],[-1202.98,-1652.4,2],[-1197.16,-1556.58,2],[-1193.25,-1460.66,2],[-1193.68,-1364.69,2],[-1195.31,-1268.7,2],[-1196.94,-1172.72,2],[-1260.44,-2085.27,2],[-1173,-2045.64,2],[-1109.52,-1978.7,2],[-1094.06,-1884.11,2],[-1082.58,-1740.71,2],[-1077.89,-1644.82,2],[-1073.86,-1548.91,2],[-1070.57,-1452.96,2],[-1069.98,-1356.98,2],[-1068.31,-1261.02,2],[-1063,-1165.17,2],[-1001.76,-1951.72,2],[-995.72,-1807.85,2],[-991.26,-1711.95,2],[-983.09,-1568.21,2],[-975.59,-1472.51,2],[-966.17,-1377.02,2],[-822.89,-2008.55,2],[-819.06,-1912.63,2],[-811.53,-1768.83,2],[-805.74,-1673,2],[-793.57,-1529.55,2],[-784.09,-1434.01,2],[-777.09,-1338.27,2],[-773.64,-1290.39,2],[970.82,-2199.66,2],[973.26,-2056.25,2],[989.37,-1961.62,2],[1005.37,-1866.96,2],[1032.88,-1725.69,2],[1055.07,-1632.29,2],[1094.61,-1493.87,2],[1122.31,-1401.95,2],[1150.02,-1310.04,2],[1177.72,-1218.12,2],[1218.36,-1079.98,2],[1244.55,-987.62,2],[1268.26,-894.6,2],[823.04,-2050.31,2],[839.93,-1955.8,2],[856.82,-1861.3,2],[865.26,-1814.05,2],[891.38,-1672.44,2],[919.22,-1531.17,2],[939.43,-1437.32,2],[959.63,-1343.47,2],[988.76,-1252.04,2],[1018.82,-1160.87,2],[713.53,-2215.37,2],[709.25,-2071.65,2],[714.02,-1975.77,2],[722.88,-1880.24,2],[734.85,-1784.99,2],[754.39,-1642.33,2],[773.48,-1499.61,2],[784.83,-1404.29,2],[796.19,-1308.96,2],[807.54,-1213.63,2],[855.28,-1030.9,2],[878.05,-988.65,2],[923.6,-904.14,2],[543.69,-2222,2],[531.68,-2078.51,2],[522.97,-1982.9,2],[514.27,-1887.3,2],[505.75,-1791.68,2],[491.51,-1648.39,2],[481.31,-1552.93,2],[414.12,-2235.96,2],[393.75,-2093.41,2],[381.12,-1998.25,2],[368.49,-1903.08,2],[355.86,-1807.92,2],[340.6,-1664.77,2],[328.64,-1569.52,2],[319.76,-1426,2],[318.14,-1330.01,2],[317.33,-1282.02,2],[310.2,-1186.31,2],[293.97,-1091.78,2],[285.22,-996.77,2],[79.52,-2299.64,2],[67.25,-2204.43,2],[49.73,-2061.5,2],[38.43,-1966.17,2],[27.14,-1870.83,2],[17.62,-1730.42,2],[8.26,-1634.88,2],[-1.09,-1539.33,2],[-17.5,-1396.28,2],[-28.81,-1300.95,2],[-40.13,-1205.62,2],[-51.44,-1110.28,2],[-92.17,-2260.97,2],[-120.3,-2119.74,2],[-129.49,-2072.63,2],[-147.85,-1978.4,2],[-165,-1883.95,2],[-191.87,-1742.48,2],[-211.33,-1648.48,2],[-643.18,-2043.88,2],[-636.85,-1948.09,2],[-628.95,-1804.32,2],[-625.02,-1708.4,2],[-622.65,-1564.47,2],[-623.82,-1468.48,2],[-631.31,-1372.85,2],[-641.13,-1277.35,2],[-181.56,-1464.75,2],[-184.86,-1368.81,2],[-188.16,-1272.87,2],[3064.85,-136.85,2],[2989.5,-196.32,2],[2952.6,-227.03,2],[2878.81,-288.43,2],[2804.98,-349.79,2],[2731.04,-411.02,2],[2656.88,-471.98,2],[2581.84,-531.85,2],[2506.79,-591.72,2],[2774.29,-239.57,2],[2731.6,-153.62,2],[2693.28,-65.6,2],[2643.46,-79.13,2],[2770.6,-11.69,2],[2940.83,76.96,2],[3024.28,124.42,2],[2977.22,-131.28,2],[2932.15,-46.53,2],[2792.56,-145.88,2],[2836.04,-125.55,2],[2923.01,-84.9,2],[2427.74,-333.27,2],[2505.28,-288.63,2],[2100.9,459.61,2],[2192.94,486.92,2],[2285.61,511.94,2],[2263.15,397.74,2],[2316.42,323.09,2],[2151.72,365.29,2],[2196.9,280.58,2],[2242.07,195.88,2],[-121.61,986.24,2],[-211.55,952.67,2],[-301.18,918.29,2],[-390.79,883.85,2],[137.4,798.66,2],[227.81,830.9,2],[273.42,845.87,2],[964.9,1268.84,2],[889.97,1328.86,2],[815.1,1388.94,2],[740.11,1448.88,2],[665.17,1508.88,2],[591.88,1570.86,2],[519.21,1633.6,2],[446.27,1696.01,2],[373.07,1758.12,2],[299.5,1819.78,2],[225.38,1880.79,2],[151.27,1941.81,2],[77.15,2002.83,2],[1.88,2062.39,2],[-74.35,2120.75,2],[-150.57,2179.11,2],[-224.22,2239.72,2],[-252.98,2278.15,2],[-307.08,2357.44,2],[-360.98,2436.89,2],[-414.84,2516.35,2],[2210.64,67.66,2],[2255.14,-17.4,2],[2299.64,-102.46,2],[2344.14,-187.53,2],[2388.64,-272.59,2],[2583.43,824.79,2],[2621.35,736.59,2],[2659.96,648.71,2],[2668.87,860.61,2],[2708.25,773.06,2],[2567.21,428.35,2],[2530.51,517.05,2],[2492.5,605.2,2],[2454.15,693.21,2],[2434.97,737.21,2],[2396.62,825.22,2],[1516.2,1273.23,2],[1438.14,1217.35,2],[1362.78,1158.02,2],[1289.71,1095.74,2],[1415.49,1049.86,2],[1492.05,1107.77,2],[1568.61,1165.69,2],[1645.18,1223.6,2],[1774.63,1047.31,2],[1694.1,995.13,2],[1615.04,940.68,2],[1539.39,881.61,2],[1905.21,901.72,2],[1823.78,850.88,2],[1742.34,800.04,2],[1796.35,714.13,2],[1837.46,738.32,2],[1924.4,779.04,2],[1265.29,631.08,2],[1349.09,677.91,2],[1433.4,723.82,2],[1517.09,770.72,2],[1589.47,485.45,2],[1650.2,559.48,2],[1707.33,636.63,2],[1838.55,451.13,2],[1756.7,455.66,2],[1680.58,514.16,2],[1566.48,602,2],[1490.43,660.59,2],[1375.97,747.97,2],[1534.28,715.08,2],[1612.73,659.75,2],[1639.41,629.5,2],[1743.59,558.77,2],[1804.01,495.78,2],[2905.78,1644.76,2],[2963.4,1721.54,2],[3020.37,1798.81,2],[3077.19,1876.19,2],[2974.36,1494.97,2],[2893.69,1442.91,2],[3015.95,1400.28,2],[2933.54,1351.04,2],[2982.97,1303.86,2],[3065.1,1353.55,2],[2998.16,1128.77,2],[3078.38,1268.35,2],[2997.66,1216.4,2],[3038.25,1648.98,2],[3043.4,2454.7,2],[3022.4,2497.86,2],[2934.05,2371.18,2],[2975.7,2284.68,2],[3017.35,2198.19,2],[3073.92,2191.55,2],[1377.31,-409.33,2],[1327.52,-327.26,2],[1126.04,-244.33,2],[1080.54,-159.79,2],[1167.16,-188.28,2],[1210.96,-273.71,2],[1066.42,-275.98,2],[1016.76,-193.83,2],[962.8,-248.81,2],[1017.42,-327.75,2],[892.79,-435.3,2],[841.28,-354.28,2],[1207.49,-444.26,2],[1231.27,-485.96,2],[973.54,-384,2],[918.32,-305.47,2],[2568.42,239.63,2],[2828.06,433.35,2],[2919.28,462,2],[3014.01,477.54,2],[3012.54,537.04,2],[2983.83,616.23,2],[2888.1,622.65,2],[2901.78,690.88,2],[2921.49,548.29,2],[2856.91,1005.15,2],[2928.54,1000.13,2],[1031.05,97.73,2],[1117.95,138.52,2],[1194.55,137.86,2],[1240.21,53.41,2],[1263.68,11.55,2],[1311.79,-71.53,2],[1359.9,-154.6,2],[1985.02,872.55,2],[1877.34,1030.26,2],[1739.55,1096.73,2],[1645.72,1085.93,2],[1565.38,1035.91,2],[1489.52,977.1,2],[1295.48,-981.05,2],[1151.76,-972.74,2],[-901.64,-1291.79,2],[-809.74,-1264.04,2],[-718.31,-1234.81,2],[-587.92,-1186.36,2],[-1067.01,-279.15,2],[-1076.3,-183.6,2],[-1085.6,-88.05,2],[-1047.65,-75.81,2],[-1592.11,-1345.32,2],[-1588.57,-1250.05,2],[-1590.16,-1154.06,2],[-507.22,-1455.98,2],[-601.83,-1444.12,2],[-745.45,-1433.74,2],[-888.69,-1419.13,2],[-1574.69,494.85,2],[-1556.31,400.62,2],[-1537.99,306.39,2],[-1635.88,437.24,2],[-1609.47,347.22,2],[-1433.19,523.98,2],[-1148.66,1063.79,2],[-1156.12,1159.3,2],[-1193.69,1234.73,2],[-1278.31,1257.55,2],[-1317.84,1232.84,2],[-1306.91,1145.05,2],[-1467.5,-700.65,2],[-1372.82,-687.42,2],[-1276.87,-684.31,2],[-1220.58,-725.38,2],[-855.64,-658.41,2],[-1587.52,-634.58,2],[-1597.89,-717.67,2],[-1654.29,-676.12,2],[-749.43,-997.31,2],[-806.1,-1060.05,2],[-902.03,-1063.53,2],[-21.91,-196.44,2],[63.91,-186.15,2],[-812.78,1033.75,2],[-816.39,-851.79,2],[-812.34,-899.62,2],[-1358.91,494.86,2],[-1352.98,399.04,2],[-1193.35,608.86,2],[-1179.65,683.55,2],[-1919.21,-741.51,2],[-1822.65,-702.98,2],[-1881.33,-708.06,2],[-1972.45,-721.71,2],[-1742.61,375.2,2],[-1848.2,227.59,2],[-1753.73,244.47,2],[-2992.82,-1726.5,2],[-3072.2,-1672.95,2],[-2243.35,-25.31,2],[-2339.31,-22.84,2],[-2435.27,-19.98,2],[-2531.23,-17.11,2],[604.86,145.29,2],[644.72,57.96,2],[-1440.97,-899.93,2],[-1438.35,-950.53,2],[-1344.69,-971.58,2],[-1251.03,-992.63,2],[-2042.5,-355.48,2],[-1969.86,-375.28,2],[-1874.82,-361.74,2],[-2381.39,-315.29,2],[-2285.47,-311.41,2],[-2189.55,-307.52,2],[-1950.55,-286.77,2],[-1854.94,-278.15,2],[-523.36,-798.07,2],[-499.07,-1400.79,2],[-502.63,-1304.85,2],[-506.19,-1208.92,2],[-506.04,-1160.96,2],[-1725.94,-1526.43,2],[-1819.59,-1506.53,2],[-1911.92,-1480.24,2],[-1267.22,-1380.47,2],[-1271.06,-1284.54,2],[-1274.91,-1188.62,2],[-1462.52,-1109.63,2],[-1459.36,-1205.58,2],[-1435.55,-1280.38,2],[-1783.49,-1123.87,2],[-1780.79,-1219.83,2],[-1776.05,-1315.69,2],[-503.28,-1075.32,2],[-505.25,-979.36,2],[-1023.49,699.3,2],[-877.03,656.61,2],[-896.22,750.67,2],[-985.31,400.59,2],[-998.91,495.62,2],[-274.36,678.6,2],[-822.99,465.64,2],[-744.67,679.21,2],[-759.36,773.09,2],[-689.67,467.73,2],[-705.37,562.44,2],[-1143.15,362.94,2],[-1132.92,444.01,2],[-819.23,34.94,2],[-795.01,-57.94,2],[-768.76,-150.27,2],[-742.59,-242.6,2],[-725.26,-383.81,2],[-718.54,-479.58,2],[-709.19,-623.27,2],[-693.08,-766.33,2],[-687.9,-814.05,2],[-670.83,-983.45,2],[-229.58,-16.53,2],[-40.16,14.85,2],[54.54,30.53,2],[196.47,54.87,2],[290.88,72.18,2],[384.69,92.46,2],[478.07,114.74,2],[656.82,182.78,2],[787.19,243.91,2],[918.37,303.29,2],[1005.93,342.65,2],[1093.49,382.01,2],[1214.79,457.6,2],[-751.78,168.07,2],[-765.51,262.91,2],[-769.13,310.77,2],[-586.2,-229.34,2],[-382.1,-204.8,2],[617.29,617.42,2],[599.39,760.04,2],[-2184,-1252.57,2],[-2096.21,-1289.34,2],[-2009.51,-1315.14,2],[-2269.94,-1062.79,2],[-2294.15,-969.91,2],[-2320.82,-877.71,2],[-2348.89,-787.31,2],[-2370,-693.66,2],[-2621.05,-776.96,2],[-2667.27,-827.46,2],[-2146.04,-1148.31,2],[-2106.45,-1060.86,2],[-3070.63,-303.29,2],[-2890.61,-514.55,2],[-2802.37,-476.78,2],[-2718.56,-430.89,2],[-3069.4,374.45,2],[-3075.16,470.28,2],[-365.91,-1943.76,2],[-357.02,-2107.74,2],[1597.92,843.46,2],[1675.36,900.19,2],[1752.8,956.92,2],[1830.25,1013.65,2],[1895.12,391.69,2],[1809.63,348.74,2],[342.84,1714.28,2],[299.74,1628.5,2],[256.65,1542.72,2],[213.56,1456.93,2],[170.46,1371.15,2],[881.18,965.62,2],[909.58,1057.32,2],[979.39,1044.43,2],[1238.27,1304.21,2],[1166.17,1240.82,2],[1136.12,1083.86,2],[944.19,1078.64,2],[1191.72,1164.39,2],[1262.94,1228.76,2],[-217.11,2155.76,2],[427.94,1636.21,2],[-2892.55,-1784.71,2],[-2878.54,-1879.66,2],[-2879.91,-1975.53,2],[-2852.79,-2066.81,2],[-2799.4,-2140.62,2],[-2704.12,-2131.3,2],[-2608.22,-2135.56,2],[-2560.48,-2134.87,2],[-2495.49,-2065.57,2],[-2431.86,-1993.71,2],[-2367.12,-1922.83,2],[-2299.56,-1854.73,2],[-2224.8,-1794.83,2],[-2144.04,-1743.09,2],[-2057.6,-1701.62,2],[-1969.29,-1663.98,2],[-1874.77,-1652.67,2],[-1778.9,-1647.78,2],[-2401.31,-817.88,2],[-2451.71,-760.4,2],[-526.01,-1932.91,2],[-531.54,-2028.75,2],[274.94,-1852.38,2],[291.77,-1946.89,2],[308.6,-2041.4,2],[572.4,-1590.11,2],[582.6,-1685.56,2],[554.76,-1179.46,2],[558.96,-1275.37,2],[562.67,-1371.29,2],[567.3,-1467.18,2],[456.45,-1870.96,2],[464.63,-1966.61,2],[474.04,-2062.14,2],[710.2,-1441.6,2],[715.71,-1345.76,2],[720.87,-1249.9,2],[464.68,-1458.56,2],[459.92,-1362.68,2],[457.54,-1266.84,2],[465.5,-1171.17,2],[473.46,-1075.5,2],[1101.45,-1185.05,2],[1069.15,-1275.06,2],[1042.25,-1367.21,2],[1014.93,-1459.24,2],[977.2,-1542.44,2],[1085.08,-1016.99,2],[79.69,-1565.37,2],[89,-1660.92,2],[-88.89,-1974.93,2],[680.16,-1653.02,2],[390.91,-1596.64,2],[434.49,-1662.04,2],[-52.1,-1959.7,2],[-41.86,-2055.14,2],[269.29,-2290.39,2],[254.34,-2195.56,2],[231.26,-2053.43,2],[215.58,-1958.72,2],[207.74,-1911.36,2],[192.06,-1816.65,2],[164.38,-1626.68,2],[140.7,-1436.21,2],[127.31,-1341.15,2],[113.92,-1246.09,2],[100.53,-1151.02,2],[77.43,-1832.58,2],[137.91,-1876.96,2],[154.75,-1971.47,2],[171.6,-2065.98,2],[-1031.28,-1431.55,2],[-1223.04,-1439.73,2],[-1415.04,-1439.22,2],[-1556.63,-1415.95,2],[-1741.88,-1365.61,2],[-1835.18,-1343.08,2],[-1910.1,-1294.95,2],[-1903.53,-1247.55,2],[-1886.77,-1153.05,2],[-1828.32,-1079.49,2],[-182.95,-2325.36,2],[-39.36,-2316.7,2],[152.46,-2309.11,2],[344.08,-2297.8,2],[487.71,-2288.8,2],[631.15,-2278.46,2],[774.79,-2269.28,2],[870.39,-2260.47,2],[563.63,-1059.77,2],[471.87,-1032.19,2],[377.31,-1024.87,2],[233.97,-1037.89,2],[139.28,-1053.47,2],[44.99,-1071.48,2],[-92.69,-1110.03,2],[-133.79,-1134.74,2],[904.25,-1175.32,2],[888.39,-1269.99,2],[870.95,-1364.39,2],[856.29,-1459.25,2],[-1557.56,-1850.28,2],[-1557.56,-1946.28,2],[-392.09,-1402.02,2],[1252.85,-1253.45,2],[1225.1,-1345.35,2],[1199.17,-1437.78,2],[1173.52,-1530.29,2],[-1442.47,-1975.82,2],[-1633.37,-1960.89,2],[-1729.25,-1965.47,2],[-1278.9,-1995.34,2],[511.69,-989.03,2],[497.55,-894.13,2],[-112.03,-1461.95,2],[-103.07,-1368.67,2],[-104.44,-1272.68,2],[-2122.61,-2014.49,2],[-2218.51,-2018.78,2],[-2314.42,-2023.08,2],[-2332.85,-2106.28,2],[-2331.98,-2202.28,2],[-2331.11,-2298.28,2],[-2291.47,-2355.02,2],[-2195.47,-2354.72,2],[-2099.47,-2354.43,2],[-2003.47,-2354.13,2],[-1907.47,-2353.83,2],[-1814.32,-2342.58,2],[-1728.88,-2298.98,2],[-1641.32,-2259.64,2],[-1553.75,-2220.29,2],[-1509.96,-2200.62,2],[-1436.01,-2164.81,2],[2416.36,-548.98,2],[2502.7,-507.1,2],[2588.49,-464.03,2],[2459.11,127.1,2],[2372.95,167.4,2],[1658.05,351.89,2],[2288.18,574.33,2],[2180.86,595.11,2],[2102.8,539.52,2],[2193.01,668.15,2],[2109.81,620.26,2],[2074.31,690.25,2],[2305.9,708.35,2],[2342.38,619.59,2],[2404.35,572.49,2],[2448.41,591.55,2],[2879.25,2196.17,2],[2792.32,2155.44,2],[2392.42,128.81,2],[2030.51,-476.15,2],[1982.85,-392.82,2],[1935.18,-309.48,2],[1882.84,-229.13,2],[1827.45,-150.72,2],[1772.07,-72.31,2],[1700.93,-96.56,2],[1631.54,-162.22,2],[1555.44,142.14,2],[1476.06,195.36,2],[1399.61,253.43,2],[1328.4,317.27,2],[1268.05,391.52,2],[1617.15,-114.61,2],[1584.19,-149.51,2],[-2357.5,-1073.45,2],[-2399.82,-970.18,2],[-2358.99,-1108.27,2],[-3025.05,-942.83,2],[-2929.61,-933.05,2],[-2786.41,-919.42,2],[-2642.96,-906.88,2],[-2547.41,-897.58,2],[-2404.54,-879.77,2],[-1559.89,-941.09,2],[-1561.12,-845.1,2],[-1084.34,909.32,2],[-1204.54,880.38,2],[-85.87,753.07,2],[164,1151.12,2],[80.51,1114.1,2],[-2.4,1114.69,2],[1738.57,298.84,2],[1795.58,221.69,2],[1847.09,140.87,2],[1885.19,52.77,2],[1923.03,-35.45,2],[1357.72,835.45,2],[2477.72,-229.22,2],[2425.42,-148.72,2],[2404.85,-56.23,2],[2352.73,14.19,2],[2295.45,79.25,2],[2312.31,173.03,2],[1439.19,-443.94,2],[1303.35,-426.76,2],[1254.58,-344.07,2],[1130.6,-484.87,2],[1180.33,-566.98,2],[947.77,-537.9,2],[971.95,-579.37,2],[1020.31,-662.3,2],[807.55,-491.73,2],[1028.57,-488.68,2],[1075.83,-572.24,2],[1123.1,-655.8,2],[1242.45,-176.05,2],[1196.09,-91.98,2],[1158.1,-10.61,2],[398.76,-1284.11,2],[377.04,-1098.62,2],[384.3,-1194.08,2],[388.94,-1337.97,2],[389.3,-1433.95,2],[216.15,-1242.52,2],[245.44,-1325.84,2],[249.12,-1421.76,2],[175.8,-1333.84,2],[46.19,-1206.13,2],[188.77,-1187.6,2],[20.89,-1395.7,2],[47.64,-1279.11,2],[52.43,-1374.48,2],[2341.35,1588.46,2],[2435.86,1591.09,2],[882.52,45.39,2],[710.72,-126.24,2],[-204.06,-2267.52,2],[-228.44,-2125.6,2],[-244.27,-2030.91,2],[-260.1,-1936.22,2],[-290.14,-1746.6,2],[-303.77,-1651.57,2],[-312.41,-1556.18,2],[-186.39,1298.49,2],[-141.38,1281.83,2],[-111.02,1230.55,2],[-898.72,-2025.92,2],[-765.67,-2039.63,2],[-575.27,-2061.5,2],[-479.99,-2069.86,2],[1788.16,-1062.42,2],[1704.72,-1109.9,2],[1632.88,-1162.73,2],[1603.6,-1243.03,2],[1523.55,-1296,2],[1443.23,-1348.57,2],[2110.54,-559.89,2],[1847.28,-618.08,2],[1942.38,-605.64,2],[2026.05,-560.66,2],[2317.67,-612.43,2],[2240.09,-619.48,2],[2210.96,-582.07,2],[2142.57,-523.09,2],[2166.98,-434.2,2],[2234.71,-366.79,2],[2279.78,-284.04,2],[-207.07,-1190.75,2],[-302.93,-1195.45,2],[-2564.92,200.82,2],[-2566.02,296.82,2],[-2569.29,392.74,2],[-2572.84,488.66,2],[-2575.89,584.62,2],[-2963.24,391.69,2],[-2867.37,396.66,2],[-2771.5,401.63,2],[-2675.62,406.59,2],[-3007.19,322.44,2],[-2911.32,327.51,2],[-2863.39,330.04,2],[-2767.52,335.12,2],[-2671.66,340.19,2],[-3002.65,248.42,2],[-2906.88,254.96,2],[-2811.1,261.5,2],[-2715.32,268.03,2],[-2619.54,274.57,2],[-2944.22,133.5,2],[-2848.24,135.6,2],[-2752.26,137.71,2],[-2656.29,139.81,2],[-2985.06,-6.47,2],[-2889.08,-4.51,2],[-2793.1,-2.56,2],[-2697.12,-.6,2],[-2601.14,1.35,2],[-2548.38,61.42,2],[-2548.31,109.42,2],[-398.43,-43.43,2],[-2594.8,-360.93,2],[-2503.23,-333.16,2],[-2988.27,61.6,2],[-2892.31,64.45,2],[-2796.35,67.3,2],[-2700.37,68.97,2],[-2997.82,194.64,2],[-2901.89,198.11,2],[-2805.95,201.58,2],[-2710.01,205.05,2],[2321.58,510.07,2],[2358.01,421.25,2],[2392.58,331.72,2],[3021.33,1736.11,2],[1575.17,422.53,2],[1460.72,509.89,2],[1422.31,538.68,2],[1345.49,596.25,2],[-2683.21,594.37,2],[-2779.21,594.06,2],[-2875.21,593.76,2],[-2971.21,593.45,2],[-3067.21,593.14,2],[-2970.96,518.75,2],[-2875.1,523.99,2],[-2779.24,529.23,2],[-2683.39,534.47,2],[-3015.02,453.63,2],[-2919.13,458.21,2],[-2823.24,462.79,2],[-2727.35,467.38,2],[-2631.46,471.96,2],[1404.96,-323.33,2],[1427.01,-365.96,2],[1490.62,-334.21,2],[-2386.96,339.38,2],[-2461.09,350.89,2],[-2194.79,-856.73,2],[-2099.4,-845.98,2],[1257.88,-1809.97,2],[1353.87,-1810.91,2],[-1670.71,-1641.49,2],[-1668.64,-1591.14,2],[-2467.63,544.92,2],[-2392.13,416.13,2],[-2488.13,415.17,2],[-2513.6,478.4,2],[-2417.61,480.17,2],[-1076.06,1053.59,2],[-1098.82,1112.91,2],[-944.8,1133.23,2],[-826.61,-284.95,2],[-405.25,-169.06,2],[-486.27,-599.17,2],[-406.26,183.3,2],[-441.78,91.45,2],[-418.26,1127.92,2],[-557.27,1090.34,2],[-439.18,972.21,2],[-899.29,-58.63,2],[-216.03,1052.04,2],[-401.44,1071.93,2],[-258.65,1127.92,2],[465.78,10.54,2],[203.18,-106.62,2],[-441.5,649.81,2],[-446.54,608.27,2],[-522.98,651.35,2],[-511.39,456.97,2],[-33.18,310.04,2],[-103.52,270.27,2],[-60.76,431.11,2],[-585.67,-1042.27,2],[363.96,223.02,2],[460.8,216.35,2],[449.63,442.96,2],[286.55,425.56,2],[226.11,-19.89,2],[325.37,265.87,2],[-18.72,74.84,2],[287.27,154.62,2],[365.72,437.38,2],[842.81,765.17,2],[-644.95,245.28,2],[-676.07,240.21,2],[1042,1000.57,2],[-459.7,-943.12,2],[1045.99,603.13,2],[894.83,-665.54,2],[715.38,-39.5,2],[-14.19,-431.84,2],[-369.72,1059.42,2],[-421.8,-1002.96,2],[1101.38,950.11,2],[1131.25,720.85,2],[1124.35,780.01,2],[-558.97,-75.44,2],[299.4,-653.65,2],[-301.29,1028.29,2],[638.15,-255.86,2],[428.23,-909.25,2],[690.48,-524.44,2],[-435.48,-820.77,2],[-245.82,121.89,2],[-474.42,-863.34,2],[-573.45,116.49,2],[-475.56,-363.21,2],[-578.26,180.43,2],[-1053.13,1126.93,2],[-819.84,1091.53,2],[-365.19,1132.1,2],[-423.69,-333.29,2],[-315.83,-1036.71,2],[-186.57,-993.54,2],[-133.8,-910.66,2],[-265.15,-940.81,2],[-1134.37,-1112.76,2],[-992.56,-1135.94,2],[-705.47,-1133.57,2],[-564.24,-1110.01,2],[-466.67,1135.57,2],[-538.64,355.81,2],[-502.9,-931.44,2],[-440.38031,50.45713,2,51.23611],[-527.19575,341.94705,2,53.77514],[1282.37765,537.37155,2,50.44379]];function Yd(i){let t=[],e=[],s=new Uint8Array(2097152);for(let[l,c,u,f]of Xd){let h=f||i.city.height(l,c);t.push(l,h+[5.3,7.8,4.2,3.8][u],c),e.push(u);let d=(l+3072)/6-.5,m=(c+3072)/6-.5;for(let g=Math.floor(m)-4;g<=m+4;g++)for(let A=Math.floor(d)-4;A<=d+4;A++){if(A<0||g<0||A>=1024||g>=1024)continue;let p=2*(g*1024+A)+(u===1?1:0),V=Math.exp(-((A-d)**2+(g-m)**2)*(u===1?.37:.64));s[p]=Math.max(s[p],Math.round(V*(u===3?170:255)))}}let r=new Vn(s,1024,1024,Nn);r.minFilter=r.magFilter=be,r.needsUpdate=!0,K.uAccents.value=r;let a=new _e;a.setAttribute("position",new ue(t,3)),a.setAttribute("kind",new ue(e,1));let o=new _i(a,new fe({uniforms:{...K},transparent:!0,depthWrite:!1,blending:us,vertexShader:`attribute float kind;uniform float uPx,uHaze;varying float type,fade;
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
 }`}));o.renderOrder=33,i.scene.add(o),i.onFrame.push(()=>{o.visible=K.uLamps.value>.012,o.visible&&i.post.reflOn&&i.city.waterInView&&i.city.lights.push(o)})}var Ml=["mini","low","medium","high"],lr={high:{dpr:2,maxPx:42e5,minScale:.72,ao:!0,refl:!0,samples:4,shadow:4096,city:1,budget:64e7,drops:9e3,dof:1},medium:{dpr:2,maxPx:3e6,minScale:.7,ao:!0,refl:!0,samples:4,shadow:2048,city:.72,budget:32e7,drops:6e3,dof:1},low:{dpr:1.5,maxPx:21e5,minScale:.65,ao:!1,refl:!1,samples:2,shadow:2048,city:.5,budget:16e7,drops:3500,dof:.8},mini:{dpr:1.5,maxPx:15e5,minScale:.55,ao:!1,refl:!1,samples:0,shadow:1536,city:.36,budget:8e7,drops:1800,dof:0}},a2=()=>matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820;function Rh(i){let t=i.toLowerCase(),e=navigator.deviceMemory??8,n=navigator.hardwareConcurrency??4;return/swiftshader|llvmpipe|softpipe|basic render|software/.test(t)?"software":a2()?/adreno \(tm\) (7[3-9]|8)|apple gpu|immortalis|xclipse/.test(t)&&e>=6?"low":"mini":/rtx|gtx|radeon (rx|pro)|geforce|quadro|\barc\b.*[ab]\d{3}|apple m\d/.test(t)?/mx\d{3}|gt \d{3}|gtx (7|9)\d0m/.test(t)?"medium":"high":/intel.*(hd graphics|uhd)|mali|adreno|videocore/.test(t)||n<=4||e<=4?"low":"medium"}var bl=class{constructor(t){this.en=t;let n=new qn,s=new Sn(1,1);n.index=s.index,n.setAttribute("position",s.getAttribute("position"));let r=327,a=Float32Array.from({length:4*2800},()=>(r=16807*r%2147483647)/2147483647);n.setAttribute("seed",new en(a,4)),this.fm=new fe({transparent:!0,depthWrite:!1,uniforms:{...K,uRain:{value:0},uSnowF:{value:0},uC:{value:new z},uR:{value:1e3},uRt:{value:new z},uUp:{value:new z}},vertexShader:xn+"attribute vec4 seed; uniform float uRain,uSnowF,uR; uniform vec2 uWind; uniform vec3 uC,uRt,uUp; varying vec2 vU; varying float vA; varying float vS; void main(){ float isS=step(seed.w,uSnowF/max(uSnowF+uRain,.001)); float amt=max(uRain,uSnowF); vS=isS; float sp=mix(.55,.11,isS); float t=fract(seed.y-uTime*sp*(.85+.3*seed.w)); vec3 p=vec3(seed.x-.5,t,seed.z-.5); p.xz+=uWind*(1.-t)*mix(.10,.16,isS); p.x+=isS*sin(uTime*.9+seed.w*40.)*.012; vec3 base=floor(uC/(2.*uR))*0.; p.xz=fract(p.xz+.5-uC.xz/(2.*uR))-.5; p*=vec3(2.*uR,uR*.9,2.*uR); vec3 w=p+vec3(uC.x,uC.y-12.,uC.z); vec3 dir=normalize(mix(vec3(uWind.x*.18,-1.,uWind.y*.18),uUp*-1.,isS)); vec3 side=normalize(cross(dir,normalize(cameraPosition-w))); float L=mix(uR*.030,uR*.0034,isS),W=mix(uR*.0007,uR*.0034,isS); vec3 v=w+dir*position.y*L+side*position.x*W; vU=position.xy*2.; vA=step(seed.x*.999+.0005,amt)*smoothstep(0.,.08,t)*(1.-smoothstep(.85,1.,t)); gl_Position=projectionMatrix*viewMatrix*vec4(v,1.); }",fragmentShader:vn+"varying vec2 vU; varying float vA,vS; void main(){ float a=mix(1.-abs(vU.x),(1.-smoothstep(.1,1.,length(vU))),vS)*vA; vec3 c=mix(vec3(.72,.78,.86),vec3(.96,.97,1.),vS)*(uSkyCol*1.5+uSunCol*.12+vec3(1.,.8,.6)*uLamps*.10); gl_FragColor=vec4(c,a*mix(.34,.85,vS)); }"}),this.fall=new ae(n,this.fm),this.fall.frustumCulled=!1,this.fall.renderOrder=70,t.scene.add(this.fall),this.fall.visible=!1}en;fall;fm;update(t,e){let n=this.en.rig,s=this.fm.uniforms;this.fall.visible=t+e>.01,s.uRain.value=t,s.uSnowF.value=e,s.uC.value.copy(n.focus),s.uR.value=Math.max(n.pose.dist*.31,100),s.uUp.value.setFromMatrixColumn(n.cam.matrixWorld,1),this.fall.geometry.instanceCount=Math.min(2800,lr[this.en.tier].drops)}};var qd="https://api.open-meteo.com/v1/forecast?latitude=45.4635863&longitude=39.4487565&elevation=42&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m,cloud_cover,precipitation,visibility,snow_depth&wind_speed_unit=ms&timeformat=unixtime",o2=Number(new URL(qd).searchParams.get("elevation")),l2=["now","day","sunset","night","manual"],Jd=i=>l2.includes(i)?i:"now",c2=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Moscow",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),cr=i=>c2.format(i),Kd=(i,t)=>Number.isFinite(i)&&i<=t+3e4&&t-i<27e5,Ms=(i,t,e,n)=>Number.isFinite(i)?Math.max(t,Math.min(i,e)):n;function h2(i){return Number.isInteger(i)?i===0?"clear":i===1||i===2?"cloudy":i===3?"overcast":i===45||i===48?"fog":[95,96,99].includes(i)?"storm":[71,73,75,77,85,86].includes(i)?"snow":[51,53,55,56,57].includes(i)?"drizzle":[61,63,65,66,67,80,81,82].includes(i)?"rain":"unknown":"unknown"}function u2(i,t){let e=i?.current,n=e?.time*1e3;if(i.utc_offset_seconds!==0||!Number.isInteger(e?.time)||!Kd(n,t)||!Number.isFinite(e.temperature_2m)||Math.abs(e.temperature_2m)>80||!Number.isFinite(i.latitude)||!Number.isFinite(i.longitude)||Math.abs(i.latitude-45.4635863)>.1||Math.abs(i.longitude-39.4487565)>.14)throw Error("weather response");if(!Number.isFinite(e.cloud_cover)||!Number.isFinite(e.wind_speed_10m)||!Number.isFinite(e.weather_code)||i.current_units?.wind_speed_10m&&i.current_units.wind_speed_10m!=="m/s")throw Error("incomplete model");let s=i.current_units,r={weather_code:"wmo code",time:"unixtime",interval:"seconds",temperature_2m:"°C",cloud_cover:"%",precipitation:"mm",wind_speed_10m:"m/s",wind_direction_10m:"°",visibility:"m",snow_depth:"m"};if(![e.wind_direction_10m,e.precipitation,e.snow_depth,e.visibility].every(Number.isFinite)||e.visibility<0||e.snow_depth<0||e.precipitation<0||e.wind_direction_10m<0||e.wind_direction_10m>360||!s||Object.entries(r).some(([l,c])=>s[l]!==c)||!Number.isFinite(i.elevation)||Math.abs(i.elevation-o2)>2||e.cloud_cover<0||e.cloud_cover>100||e.wind_speed_10m<0||e.wind_speed_10m>100||!Number.isInteger(e.weather_code)||e.interval<60||e.interval>3600||!Number.isFinite(e.interval))throw Error("invalid model");let a=h2(e.weather_code);if(a==="unknown")throw Error("invalid weather code");let o=Ms(e.precipitation,0,180,0)*3600/Ms(e.interval,60,3600,900);return{t:n,grid:[i.latitude,i.longitude,i.elevation],tempC:e.temperature_2m,wx:a,cloud:Ms(e.cloud_cover,0,100,30)/100,visibilityM:Ms(e.visibility,10,12e4,a==="fog"?900:18e3),windMps:Ms(e.wind_speed_10m,0,80,3),windDir:Ms(e.wind_direction_10m,0,360,230),snowDepthM:Ms(e.snow_depth,0,6,0),precipMm:e.precipitation,interval:e.interval,precipMmH:o,snowMmH:a==="snow"?o:0}}function Zd(i,{load:t=fetch,now:e=Date.now}={}){let n=null,s=null,r=0,a=!1,o=!1;function l(){return Kd(n?.t,e())?n:null}function c(){o=!1,s&&(s.abort(),s=null,r=0)}async function u(){if(!o||s||e()<r)return;let f=new AbortController;s=f,r=e()+6e5,a=!1;let h=setTimeout(()=>{s===f&&(s=null,f.abort(),n=null,a=!0,i())},8e3);try{let d=await t(qd,{signal:f.signal,credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store"});if(!d.ok)throw Error("HTTP");let m=u2(await d.json(),e());s===f&&!f.signal.aborted&&(n=m,a=!1)}catch{s===f&&(a=!0,n=null)}finally{clearTimeout(h),s===f&&(s=null,i())}}return{clear(){c(),n=null,a=!1,r=0},start(){return o=!0,u()},poll:u,stop:c,value:l,failed:()=>a||!!(n&&!l()),retry(){if(!s)return r=0,u()}}}var bs=6e4,jd=180*bs,Ih=i=>new Date(i+jd).toISOString().slice(0,10),f2=i=>Math.floor((i+jd)/bs)%1440,Sl=i=>Date.parse(i+"T00:00:00+03:00"),d2="2026-06-18";function Th(i){return/^20[2-9][0-9]-\d\d-\d\d$/.test(i)&&Number.isFinite(Sl(i))&&Ih(Sl(i))===i}var wl;function Bh(i){if(wl?.day===i)return wl;let t=Sl(i);function e(n,s,r){let a=n*3600,o=s*3600;for(;o-a>1;){let l=Math.floor((a+o)/2);or(t+l*1e3).sun.alt>=-.833===r?o=l:a=l}return Math.round(o/60)}return wl={day:i,start:t,rise:e(0,12,!0),set:e(12,24,!1)},wl}function $d(i,t){let e=Jd(i.get("light")||"day"),n=i.get("date"),s=i.get("time"),r=Th(n)?n:["day","sunset","night"].includes(e)?d2:Ih(t),a=/^([01]\d|2[0-3]):[0-5]\d$/.test(s)?Number(s.slice(0,2))*60+Number(s.slice(3)):720;return{mode:e,day:r,minutes:a,weather:Object.hasOwn(tA,i.get("weather"))?i.get("weather"):"auto"}}var tA={auto:null,clear:{cloud:.025,visibilityM:42e3,windMps:1.6},cloudy:{cloud:.84,visibilityM:18e3,windMps:6},fog:{cloud:.91,visibilityM:450,windMps:1},rain:{cloud:.99,visibilityM:3800,windMps:9,precipMmH:5.5},snow:{cloud:.94,visibilityM:2500,windMps:4,precipMmH:2,snowMmH:2,snowDepthM:.095}};function eA(i,t,e){let n=i.mode==="now",s=n?Ih(t):i.day,{start:r,rise:a,set:o}=Bh(s),l=n?f2(t):i.mode==="sunset"?o-16:i.mode==="night"?1350:i.mode==="day"?805:i.minutes,c=n?t:r+bs*l,u=n&&i.weather==="auto"&&!!e,f=i.weather!=="auto",h=u?e:f?{...tA[i.weather],wx:i.weather,windDir:288}:{cloud:n?.27:i.mode==="day"?.065:.23,windDir:275,visibilityM:n?21e3:4e4,windMps:n?3:2.6},d=Math.max(0,(h.precipMmH||0)-(h.snowMmH||0));return{ms:c,day:s,m:l,real:n,live:u,sample:f,w:h,rise:a,set:o,wet:Math.min(.94,Math.sqrt(d)*.51+(h.wx==="fog"?.32:0)),snow:Math.min(.95,Math.sqrt((h.snowDepthM||0)*6)),rain:d}}function nA(i,t){i.set("light",t.mode),t.mode!=="now"?i.set("date",t.day):i.delete("date"),t.mode==="manual"?i.set("time",cr(Sl(t.day)+t.minutes*bs)):i.delete("time"),t.weather==="auto"?i.delete("weather"):i.set("weather",t.weather)}var ve=i=>document.querySelector(i),Cl=i=>[...document.querySelectorAll(i)],Ue=(i,t)=>document.documentElement.lang==="ru"?i:t,A2={now:["Сейчас","Now"],day:["День","Day"],sunset:["Закат","Sunset"],night:["Ночь","Night"],manual:["Вручную","Custom"],auto:["Авто","Auto"],clear:["Ясно","Clear"],cloudy:["Облачно","Cloudy"],overcast:["Пасмурно","Overcast"],fog:["Туман","Fog"],rain:["Дождь","Rain"],drizzle:["Морось","Drizzle"],snow:["Снег","Snow"],storm:["Гроза","Storm"],no:["Без данных","No data"],loading:["Обновление…","Updating…"],title:["Время и погода","Time & weather"],close:["Закрыть","Close"],play:["Смотреть закат","Play sunset"],pause:["Пауза","Pause"],date:["Дата в Кореновске","Date in Korenovsk"],time:["Местное время в Кореновске","Local time in Korenovsk"]},sn=i=>Ue(...A2[i]),iA={sun:"M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",moon:"M20 15a9 9 0 0 1-11-11A9 9 0 1 0 20 15Z",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 11.6.1A4 4 0 1 1 18 17Z",rain:"M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11.6.1A4 4 0 1 1 18 14ZM8 17l-2 4m7-4-2 4m7-4-2 4",close:"M6 6l12 12M6 18 18 6",snow:"M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3"},Rl=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Il=(i,t)=>{i.title=t,i.setAttribute("aria-label",t)},sA=(i,t)=>i.setAttribute("aria-pressed",String(t)),rA=(i,t)=>cr(Bh(i).start+bs*t),Fh=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+i+'"/></svg>';function aA(i,t,e,n){let s=e.searchParams,r=$d(s,Date.now());r.day=Gd(r.day),s.has("season")&&!s.has("light")&&(r.mode="day");let a=Wd(O=>{r.day=O,r.weather="auto",(r.mode==="now"||r.mode==="manual")&&(r.mode="day"),k(),I()},!0),o=ve("#atmos"),l=ve("#air"),c=ve("#hours"),u=ve("#date"),f=ve("#play"),h=Zd(T),d=()=>!l.hidden,m=!1,g=!1,A=null,p="",V="",y=0,x,_=0,M=0,v=0,E="living-city.korenovsk.weather";try{m=localStorage.getItem(E)==="on"}catch{}let S=()=>r.mode==="now"&&r.weather==="auto"&&m&&navigator.onLine&&!document.hidden;Yd(i),K.uTrafficOn.value=0,K.uTide.value=0;function R(){let{w:O,ms:L,m:j,wet:G,snow:Z,rain:tt}=x,dt=or(L).sun,wt=[Math.floor(L/bs),O.t,O.wx,O.cloud,O.windMps,O.windDir,O.visibilityM,tt,Z,O.snowMmH,x.live,r.weather,r.mode,t.matches].join();if(V===wt)return dt;V=wt;let P=Al(x.day,In.id);K.uFlower.value=P.flower;let B=x.real||x.sample?Z:P.snow,{alt:H,night:et}=kd(L,O,{...P,snow:B,wet:G}),J=Rl(-8,-2,H)*(1-Rl(2,12,H))*(1-Rl(.4,.92,O.cloud));return K.uHour.value=j/60,K.uLamps.value=Math.max(K.uLamps.value,.38*J),K.uSunCol.value.multiplyScalar(1-.09*J),K.uHorizon.value.x+=.09*J,K.uFogCol.value.x+=.18*J,K.uHaze.value+=.085*J,K.uGndCol.value.x+=.105*J,K.uHaze.value+=.018+.056*J,K.uFogDen.value+=79e-6+37e-6*J,K.uSkyCol.value.z+=.033*et,K.uSkyCol.value.y+=.037*et,K.uSkyCol.value.x+=.013*et,K.uSkyCol.value.z*=1+.04*J+.36*et,K.uHorizon.value.y+=.085*J,K.uSkyCol.value.y+=.092*J,K.uFogCol.value.y+=.083*J,K.uFogCol.value.x+=.1*J,K.uGndCol.value.y+=.042*J,K.uSkyCol.value.x+=.165*J,K.uSkyCol.value.x+=.006*et,K.uSkyCol.value.y+=.012*et,K.uSkyCol.value.z+=.021*et,K.uFogDen.value=Math.min(41e-5,K.uFogDen.value*(.66+.2*J+.34*K.uHaze.value)),K.uHaze.value=Math.min(.64,K.uHaze.value),K.uHorizon.value.x+=.16*J,K.uFogCol.value.z+=.047*et,K.uSkyCol.value.x+=.012*et,K.uSkyCol.value.z+=.022*et,i.night=et,i.soft=.62*Rl(12,1,H),i.exposure=1+.57*J+.7*et,i.lightRevision++,i.sDirty=!0,_=t.matches?0:Math.min(.83,Math.sqrt(tt)*.56),M=t.matches?0:Math.min(.86,Math.sqrt(O.snowMmH||0)*.62),!A&&_+M>.01&&(A=new bl(i)),A?.update(_,M),s.has("inspect")&&Object.assign(o.dataset,{alt:H,az:dt.az,lamps:K.uLamps.value,wet:G,snow:B,wind:O.windMps,cloud:O.cloud,night:et,ms:L,model:x.live?O.t:"",drops:_+M}),dt}function T(){let O=Date.now();x=eA(r,O,S()?h.value():null);let{w:L,real:j,ms:G,m:Z,live:tt,sample:dt,rise:wt,set:P,day:B}=x,H=R(),et=cr(G),J=document.documentElement.lang,lt=[J,B,et,r.mode,r.weather,tt,L.t,m,navigator.onLine,h.failed(),g].join();if(p===lt)return;p=lt,a(B,{...Al(B,In.id),snow:K.uSnow.value},j),o.hidden=!1,o.dataset.mode=r.mode,o.dataset.weather=tt?"model":dt||!j?"preset":"fallback",document.body.dataset.night=String(H.alt<-4);let Gt=new Intl.NumberFormat(J,{maximumFractionDigits:1}).format,xt=L.wx==="snow"?"snow":["rain","drizzle","storm"].includes(L.wx)?"rain":L.cloud>.58?"cloud":H.alt<0?"moon":"sun";ve("#symbol").innerHTML=Fh(iA[xt]),ve("#clock").textContent=ve("#local").textContent=et,ve("#clock").dateTime=et;let jt=Ue("МСК","MSK");ve("#msk").textContent=jt;let kt=g?Ue("Закат ▸","Sunset ▸"):tt?Gt(L.tempC)+" °C · "+sn(L.wx):dt?sn(L.wx)+" · "+Ue("сцена","scene"):j?m?h.failed()||!navigator.onLine?sn("no"):sn("loading"):Ue("Сейчас · МСК","Now · MSK"):sn(r.mode)+" · "+Ue("сцена","scene");ve("#skytext").textContent=kt,ve("#smallmode").textContent=g?"▶ "+sn("sunset"):tt?Gt(Math.round(L.tempC))+" °C":sn(dt?L.wx:r.mode),ve("#prettydate").textContent=new Intl.DateTimeFormat(J==="ru"?"ru-RU":"en-GB",{timeZone:"Europe/Moscow",day:"numeric",month:"short",year:"numeric"}).format(G).replace(/ г\.$/,""),ve("#west").textContent=Ue("Вид на запад","Look west"),o.dataset.playing=String(g),Il(o,sn("title")+" · "+et+" "+jt+" · "+kt),ve("#airtitle").textContent=sn("title"),Il(ve("#airclose"),sn("close")),ve("#airclose").innerHTML=Fh(iA.close);for(let $t of Cl("[data-light]"))$t.textContent=sn($t.dataset.light),sA($t,$t.dataset.light===r.mode);for(let $t of Cl("[data-wx]"))$t.textContent=sn($t.dataset.wx),sA($t,$t.dataset.wx===r.weather);ve("#conditions").textContent=Ue("Погода","Weather"),c.value=Z,c.setAttribute("aria-valuetext",et),Il(c,sn("time")),Il(u,sn("date")),u.lang=J,u.value!==B&&(u.value=B),ve("#rise").textContent=Ue("Восход ","Sunrise ")+rA(B,wt),ve("#set").textContent=Ue("Заход ","Sunset ")+rA(B,P),c.style.setProperty("--rise",wt/14.4+"%"),c.style.setProperty("--set",P/14.4+"%"),f.innerHTML=Fh(g?"M8 5v14m8-14v14":"M8 5l11 7-11 7Z")+sn(g?"pause":"play");let Pt=tt?Ue("Модель для района Кореновска","Korenovsk area model")+" · "+cr(L.t)+" "+jt+" · "+Gt(L.tempC)+" °C · "+sn(L.wx)+" · "+Gt(L.windMps)+Ue(" м/с"," m/s"):dt?Ue("Погода задана вручную. Для данных модели выбери «Сейчас» и «Авто».","Weather is simulated. Choose Now and Auto for model data."):j?m?!navigator.onLine||h.failed()?Ue("Нет свежих данных. Свет следует местному времени. Погода условная.","No fresh data. Lighting uses local time. Weather is simulated."):Ue("Запрашиваем модель для центра Кореновска…","Requesting Korenovsk model…"):Ue("Свет по местному времени. Погода условная. Можно подключить модель для центра Кореновска.","Light follows local time. Weather is simulated. You can connect the Korenovsk model."):Ue("Свет по выбранной дате. Погода условная. Для данных модели выбери «Сейчас».","Simulated weather for the selected date. Choose Now to use model data.");ve("#wstatus").textContent=Pt,ve("#source").textContent=tt?"Open-Meteo · "+Ue("модель","model"):"Open-Meteo ↗",ve("#watch").classList.toggle("live",tt),ve("#play").setAttribute("aria-pressed",String(g)),ve("#connect").textContent=m?Ue("Отключить модель","Disable model"):Ue("Включить погоду","Enable weather"),ve("#wxRetry").textContent=Ue("Повторить","Retry"),ve("#connect").hidden=!(j&&!dt),ve("#wxRetry").hidden=!(j&&!dt&&m&&h.failed()&&navigator.onLine)}function U(){s.delete("season"),nA(s,r);try{history.replaceState(null,"",e.href)}catch{}}function k(){g=!1,S()?h.start():h.stop(),U(),T()}document.addEventListener("keydown",O=>{O.key==="Escape"&&d()&&(O.preventDefault(),I(),o.focus({preventScroll:!0}))}),document.addEventListener("pointerdown",O=>{d()&&!l.contains(O.target)&&!o.contains(O.target)&&!O.target.closest("#lang")&&I()});function I(){l.hidden=!0,o.setAttribute("aria-expanded","false"),document.body.classList.remove("showair")}o.onclick=()=>{if(d()){I();return}n(),l.hidden=!1,o.setAttribute("aria-expanded","true"),document.body.classList.add("showair"),l.scrollTop=0,T()},ve("#airclose").onclick=()=>{I(),o.focus({preventScroll:!0})};for(let O of Cl("[data-light]"))O.onclick=()=>{r.day=x.day,r.mode=O.dataset.light,r.mode==="now"&&(r.weather="auto"),k()};for(let O of Cl("[data-wx]"))O.onclick=()=>{r.weather=O.dataset.wx,k()};c.oninput=()=>{Object.assign(r,{mode:"manual",minutes:Number(c.value),day:x.day}),k()},u.onchange=()=>{if(!Th(u.value)){u.value=x.day;return}r.mode==="now"&&(r.mode="manual",r.minutes=x.m),r.day=u.value,k()},f.onclick=()=>{if(g){k();return}Object.assign(r,{mode:"manual",day:x.day,minutes:x.set-35}),h.stop(),g=!0,y=performance.now(),U(),T(),I()},ve("#connect").onclick=()=>{m=!m;try{localStorage.setItem(E,m?"on":"off")}catch{}m||h.clear(),k()},ve("#wxRetry").onclick=()=>{S()&&(h.retry(),T())};function Q(){document.hidden&&g&&(g=!1,U()),S()?h.start():h.stop(),T()}return document.addEventListener("visibilitychange",Q),addEventListener("offline",()=>{h.clear(),T()}),addEventListener("online",Q),addEventListener("pagehide",()=>h.stop()),addEventListener("pageshow",Q),t.addEventListener("change",T),setInterval(()=>{document.hidden||(S()&&h.poll(),T())},1e3),i.onFrame.push(()=>{let O=performance.now();if(i.animateSky=g||_+M>.01,!!i.skyReady()){if(g){let L=Math.min(75,Math.floor((O-y)/270)),j=x.set-35+L;j!==r.minutes&&(r.minutes=j,L===75&&(g=!1),T(),U())}A&&_+M>.01&&!document.hidden&&(A.update(_,M),O-v>=(i.tier==="mini"?95:45)&&(v=O,i.lightRevision++))}}),Q(),{hide:I,open:d,refresh:T,state:r,get snapshot(){return x}}}var Tl=class{anchor;age=0;update(t,e,n,s,r){if(!t){this.anchor=void 0,this.age=0;return}let a=this.anchor;return(!a||r||++this.age>=12||Math.abs(e-a.az)>=12||Math.abs(s-a.count)>3||n-a.built>6||n<a.built)&&(this.age=0,this.anchor={az:e,built:n,count:s}),this.anchor}};function oA(i,t,e,n,s){let r=Math.min(Math.max(420,i*.44),14e3)*Math.max(1,n*.62),a=t*Math.PI/180,o=Math.cos(a),l=Math.sin(a),c={radius:r,shift:o*r*.3};if(!s||i>=900)return c;let u=Math.tan(e*Math.PI/360),f=i*u/(l+u*o),h=i*u/Math.max(.001,l-u*o),d=(h-f)*.5,m=h*l*n,g=Math.hypot((h+f)*.5,m)*1.13+16,A=Math.min(1,Math.max(0,(i-620)/280)),p=Math.min(r,Math.max(52,g)),V=p+(r-p)*A*A*(3-2*A),y=Math.min(1,Math.max(0,(V/r-.65)/.35)),x=y*y*(3-2*y);return{radius:V,shift:Math.min(d,V*.58)*(1-x)+x*c.shift}}function lA(i,t){return Math.min(55e-6,2*i/t*.36/(6*i+3990))}function cA(i,t){let e=i.packs.map(()=>({size:0,ranges:[],full:!1}));for(let[u,f,h]of Object.values(i.index))e[u].size=Math.max(e[u].size,f+h);let n=(u,f,h)=>u.find(d=>d.start<=f&&h<=d.end),s=new Map,r=!0;function a(u){let f=new Map;for(let{kind:h,tx:d,ty:m}of u){let g=i.index[h+"/"+d+"_"+m+".bin"];if(!g)continue;let[A,p,V]=g;n(e[A].ranges,p,p+V)||(f.has(A)||f.set(A,[]),f.get(A).push({start:p,end:p+V}))}for(let[h,d]of f){let m=[],{ranges:g}=e[h];d.sort((A,p)=>A.start-p.start);for(let A of d){let p=m.at(-1);p&&A.start-p.end<=10*1024&&!g.some(V=>V.start>=p.end&&V.end<=A.start)?p.end=A.end:m.push(A)}f.set(h,m)}if(s=f,r&&f.size&&(r=!1,f.size<=5))for(let[h,d]of f){if(d.length!==1)continue;let{start:m,end:g}=d[0];o(h,m,g).pending.catch(()=>{})}}function o(u,f,h){let d=e[u],m=d.size,g=n(d.ranges,f,h);if(g)return g;let A={start:f,end:h};return d.ranges.push(A),A.pending=(async()=>{let p=f>0||h<m;if(p&&d.probe&&!d.ranged){let y=d.probe;try{let x=await y.pending;if(x.byteLength===m)return A.start=0,A.end=m,x}catch{}if(d.full)return o(u,0,m).pending.then(x=>x.slice(f,h))}p&&!d.probe&&(d.probe=A);let V=await t(i.packs[u],p?{headers:{Range:"bytes="+f+"-"+(h-1)}}:{});if(V.status===200){let y=await V.arrayBuffer();if(y.byteLength!==m)throw Error("Truncated pack");return A.start=0,A.end=m,d.ranges=[A],y}if(p&&V.status===206&&V.headers.get("Content-Range")==="bytes "+f+"-"+(h-1)+"/"+m){let y=await V.arrayBuffer();if(y.byteLength===h-f)return d.ranged=!0,y}throw Error("Invalid pack response "+V.status)})().catch(p=>{if(d.ranges=d.ranges.filter(V=>V!==A),f===0&&h===m)throw p;return d.full=!0,o(u,0,m).pending.then(V=>V.slice(f,h))}),A}async function l(u,f=!1){let h=u.split("?")[0].split("/city/").pop(),d=i.index[h];if(!d)throw Error("Unknown tile "+h);let[m,g,A]=d,p=e[m],V=n(p.ranges,g,g+A);if(!V){if(f){!p.full&&!p.ranges.some(_=>_.start<g+A&&g<_.end)&&await o(m,g,g+A).pending;return}let x=n(s.get(m)||[],g,g+A);V=!p.full&&x?o(m,x.start,x.end):o(m,0,p.size)}return(await V.pending).slice(g-V.start,g-V.start+A)}function c(u){e[u]&&o(u,0,e[u].size).pending.catch(()=>{})}return{bytes:l,plan:a,join:c}}var{bytes:Uh,plan:p2,join:m2}=cA(MAP_FILES,async(i,t)=>{let e=window.__lcStart;if(e?.path===i&&!t.headers){delete window.__lcStart;let n=await e.response;if(n?.status===200)return n}return fetch(new URL(i,document.baseURI),t)});window.__lcStart?.path===MAP_FILES.packs[1]&&m2(1);function hA(i){return new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")))}async function zn(i){return hA(await Uh(i))}zn.plan=p2;zn.warm=async(i,t,e)=>{let n=Math.floor(i/1e3),s=Math.floor(-t/1e3);for(let r of["g","b"]){let a=r+"/"+n+"_"+s+".bin",o=MAP_FILES.index[a];if(!(!e()||!o||o[2]>245760))try{await Uh("/city/"+a,!0)}catch{}}};var g2="const fetch = async b => ("+hA.toString()+`)(b);
var m=(o,s,e,r)=>{let n=new Int16Array(e*r);for(let t=0;t<r;t++){let a=s+t*2*e,c=a+e,i=0;for(let u=0,y=t;u<e;u++,y+=r){let f=o[a+u]|o[c+u]<<8;i=i+(f>>>1^-(f&1))|0,n[y]=i}}return n},A=(o,s,e,r)=>{let n=new Uint8Array(e*r);for(let t=0;t<r;t++){let a=0,c=s+t*e;for(let i=0,u=t;i<e;i++,u+=r)a=a+o[c++]&255,n[u]=a}return n},U=(o,s,e)=>{let r=new Uint16Array(e),n=0;for(let t=0;t<e;t++){let a=o[s+t]|o[s+e+t]<<8;n=n+(a>>>1^-(a&1))&65535,r[t]=n}return r},b=(o,s,e)=>{let r=new Uint32Array(e),n=0;for(let t=0;t<e;t++){let a=(o[s+t]|o[s+e+t]<<8|o[s+2*e+t]<<16|o[s+3*e+t]<<24)>>>0;n=n+(a>>>1^-(a&1))|0,r[t]=n}return r};function l(o){let s=new DataView(o);if(s.getUint32(0)!==1279415346)throw new Error("unknown tile format");let e=s.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(o,8,e))),n=new Uint8Array(o),t=8+e,a={};for(let[c,[i,u,y,f]]of Object.entries(r.s))a[c]=y==="i2"?m(n,t+i,u/f,f):y==="u1"?A(n,t+i,u/f,f):y==="u2"?U(n,t+i,u):b(n,t+i,u);return delete r.s,{head:r,s:a}}var d=postMessage;onmessage=async o=>{let{id:s,url:e}=o.data;try{let r=await fetch(e);if(!r.ok)throw new Error(String(r.status));let{head:n,s:t}=l(await r.arrayBuffer()),a=0,c=Object.values(t).map(i=>(a+=i.byteLength,i.buffer));d({id:s,head:n,s:t,bytes:a},c)}catch(r){d({id:s,error:String(r)})}};
`,V2=URL.createObjectURL(new Blob([g2],{type:"text/javascript"})),Bl=class extends Worker{constructor(){super(V2,{type:"module"})}async postMessage({id:t,url:e}){try{let n=await Uh(e);super.postMessage({id:t,url:n},[n])}catch(n){this.dispatchEvent(new MessageEvent("message",{data:{id:t,error:String(n)}}))}}};var Fl=class{kernel;xy=new Float32Array(0);vp=new qt;matrix=new qt;width=0;height=0;start(t,e,n){this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.width=e,this.height=n}get bytes(){return this.xy.byteLength}compact(t,e,n,s=4){let r=e.index,a=r.array,o=Math.min(a.length,e.drawRange.count);if(o<1800||e.drawRange.start!==0)return!1;let l=this.matrix.multiplyMatrices(this.vp,n).elements,c=this.width,u=this.height,f=2*(t.length/s);this.xy.length<f&&(this.xy=new Float32Array(2**Math.ceil(Math.log2(f))));let h=this.xy;for(let g=0,A=0;g<t.length;g+=s,A+=2){let p=Math.max(-32767,t[g]),V=Math.max(-32767,t[g+1]),y=Math.max(-32767,t[g+2]),x=l[3]*p+l[7]*V+l[11]*y+32767*l[15];if(x<32767){h[A]=h[A+1]=NaN;continue}let _=.5/x;h[A]=c*(.5+_*(l[0]*p+l[4]*V+l[8]*y+32767*l[12]))-.5,h[A+1]=u*(.5+_*(l[1]*p+l[5]*V+l[9]*y+32767*l[13]))-.5}let d=this.kernel?.(h,f,a,o,c,u),m=d??0;if(d===void 0)for(let g=0;g<o;g+=3){let A=a[g]*2,p=a[g+1]*2,V=a[g+2]*2,y=h[A],x=h[A+1],_=h[p],M=h[V],v=h[p+1],E=h[V+1],S=Math.max(0,Math.ceil(Math.min(y,_,M)-.125)),R=Math.min(c-1,Math.floor(Math.max(y,_,M)+.125));if(S>R)continue;let T=Math.max(0,Math.ceil(Math.min(x,v,E)-.125)),U=Math.min(u-1,Math.floor(Math.max(x,v,E)+.125));if(!(T>U)){if(S===R&&U===T){let k=(_-y)*(U-x)-(v-x)*(S-y),I=(M-_)*(U-v)-(E-v)*(S-_),Q=(y-M)*(U-E)-(x-E)*(S-M),O=.125*(Math.max(y,_,M)-Math.min(y,_,M)+Math.max(x,E,v)-Math.min(x,E,v))+.04;if(Math.min(k,I,Q)<-O&&Math.max(k,I,Q)>O)continue}a[m++]=a[g],a[m++]=a[g+1],a[m++]=a[g+2]}}return m===o?!1:(e.setDrawRange(0,m),m&&(r.clearUpdateRanges(),r.addUpdateRange(0,m),r.needsUpdate=!0),!0)}};function v2(i,t){let e=i+32e3,n=32e3-t;if(e<0||n<0||e>=64e3||n>=64e3)return 0;let s=e%16e3,r=n%16e3;return s<32||r<32||s>15968||r>15968?0:1<<(e/16e3|0)+4*(n/16e3|0)}function x2(i,t,e){i.userData.sampleBytes=t.byteLength,i.userData.sample=(n,s)=>{n.compact(t,i,s)&&e()}}function Dh(i,t){return v2(i[t*4],i[t*4+2])}function uA(i,t,e,n=0){let s=i.index.array;if(s.length<2400)return;let r=i.getAttribute("pos4").array,a=new Uint8Array(s.length/3),o=new Uint8Array(a.length),l=new Uint8Array(64);l.fill(1);let c=Array.from({length:64},()=>new Oe),u=new z,f=A=>Math.max(0,Math.min(7,(A+32e3)/8e3|0)),h=0;for(let A=0;A<s.length;A+=3){let p=Dh(r,s[A])&Dh(r,s[A+1])&Dh(r,s[A+2]);if(a[A/3]=p?31-Math.clz32(p):16,h|=p,e===void 0)continue;let V=s[A]*4,y=f(r[V])+f(r[V+2])*8;o[A/3]=y;for(let x=A;x<A+3;x++){let _=s[x]*4;c[y].expandByPoint(u.set(e+r[_]/16,r[_+1]/16,n+r[_+2]/16))}}if(!h&&e===void 0)return;for(let A of c)A.isEmpty()||A.expandByVector(u.set(4,160,4));let d=s.slice(),m=new Me(d,1).setUsage(mn);i.setIndex(m),i.userData.extra=d.byteLength+a.byteLength+o.byteLength+l.byteLength,t&&(i.userData.fullCaster=s.length);let g=0;e===void 0&&x2(i,r,()=>{g=-1}),i.userData.maskRange=(A,p)=>{A&=h;let V=A!==g;for(let _=0;_<64;_++){let M=+(!p||c[_].isEmpty()||p.intersectsBox(c[_]));M!==l[_]&&(l[_]=M,V=!0)}if(!V)return;g=A;let y=0,x=s.length;for(let _=0;_<a.length;_++){let M=!l[o[_]]||A&1<<a[_],v=M?x-=3:y,E=_*3;d[v]=s[E],d[v+1]=s[E+1],d[v+2]=s[E+2],M||(y+=3)}i.setDrawRange(0,y),m.clearUpdateRanges(),!t&&y&&m.addUpdateRange(0,y),m.needsUpdate=!0}}function fA(i,t){let e=0,{min:n,max:s}=i;for(let r of t.planes){let{x:a,y:o,z:l}=r.normal;e=Math.max(e,-(r.constant+a*(a<0?n.x:s.x)+o*(o<0?n.y:s.y)+l*(l<0?n.z:s.z)))}return e}function dA(i,t,e){let n=fA(i,t);if(n<=0||n>120)return 1/0;let s=fA(i,e)-n;return s>.08&&s<80&&n<=2.5*s?n/s:1/0}var y2=new Float64Array(24),_2=new Float64Array(24);function AA(i,t){if(!t)return!0;let[e,n,s,r,a,o]=t,l=y2,c=_2,u=8;l[0]=e,l[1]=s,l[2]=r,l[3]=s,l[4]=r,l[5]=o,l[6]=e,l[7]=o;for(let f of i.planes){let{x:h,y:d,z:m}=f.normal,g=f.constant+d*(d<0?n:a)+.01,A=l[u-2],p=l[u-1],V=h*A+m*p+g,y=0;for(let _=0;_<u;_+=2){let M=l[_],v=l[_+1],E=h*M+m*v+g;if(V<0!=E<0){let S=V/(V-E);c[y++]=A+S*(M-A),c[y++]=p+S*(v-p)}E>=0&&(c[y++]=M,c[y++]=v),A=M,p=v,V=E}if(!y)return!1;u=y;let x=l;l=c,c=x}return!0}var Ul=class{batch=new _i(new _e,ll);last=[];next=[];buffer=new Me(new Float32Array(3*256),3).setUsage(mn);constructor(t){this.batch.renderOrder=30,this.batch.visible=!1,this.batch.frustumCulled=!1,this.batch.name="street lights",this.batch.geometry.setAttribute("position",this.buffer),t.add(this.batch)}add(t){this.next.push(t)}finish(){let t=this.next;if(this.batch.visible=t.length>0,t.length!==this.last.length||t.some((e,n)=>e!==this.last[n])){let e=t.reduce((s,r)=>s+r.geometry.attributes.position.count,0);e>this.buffer.count&&(this.batch.geometry.dispose(),this.buffer=new Me(new Float32Array(3*Jr.ceilPowerOfTwo(e)),3).setUsage(mn),this.batch.geometry.setAttribute("position",this.buffer));let n=0;for(let s of t){let r=s.geometry.attributes.position.array,a=s.position.x,o=s.position.z;for(let l=0;l<r.length;l+=4)this.buffer.setXYZ(n++,a+r[l]/16,r[l+1]/16,o+r[l+2]/16)}this.batch.geometry.setDrawRange(0,n),n&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,n*3),this.buffer.needsUpdate=!0),this.next=this.last,this.last=t}this.next.length=0}get bytes(){return this.buffer.array.byteLength}};function Lh(i){let t=[];for(let s of i)for(let r=0;r<s.length;r+=4)t.push({v:s,i:r,at:(r+2)/s.length});t.sort((s,r)=>s.at-r.at);let e=new Int16Array(t.length*4),n=new Float64Array(t.length);for(let s=0;s<t.length;s++){let r=t[s];n[s]=r.at;for(let a=0;a<4;a++)e[4*s+a]=r.v[r.i+a]}return{data:e,count:s=>{let r=0,a=n.length;for(;r<a;){let o=r+a>>>1;n[o]<=s?r=o+1:a=o}return r}}}function pA(i,t,e){let{data:n,count:s}=Lh(i),r=()=>new en(new Int16Array(n.length),4,!0).setUsage(mn),a=r(),o=r(),l=new Oe,c=new z,u=new Fe;for(let V=0;V<n.length;V+=4)l.expandByPoint(c.set(n[V]/16,n[V+1]/16,n[V+2]/16));let f=l.getBoundingSphere(new Fe);f.radius+=46;function h(V){let y=new qn;y.setAttribute("inst",V),y.instanceCount=0,y.boundingSphere=f;let x=new ae(y,ms);return x.position.set(t,0,e),x.matrixAutoUpdate=!1,x.updateMatrix(),x.updateMatrixWorld(!0),x.visible=!1,x.renderOrder=8,x.userData.n=n.length/4,x.userData.depth=ol,x}let d=h(a),m=h(o);d.geometry.userData.extra=n.byteLength*3,m.userData.shadowOnly=!0;let g=0;m.userData.clipShadow=V=>{m.geometry.instanceCount=p(o,V)};function A(V,y,x,_){g=s(y);let M=d.geometry;M.getAttribute("position")!==V&&(M.setAttribute("position",V),m.geometry.setAttribute("position",V)),M.instanceCount=_?p(a,x):0,d.visible=M.instanceCount>0}function p(V,y){let x=V.array,_=0,M=!1;for(let v=0;v<g*4;v+=4){let E=n[v+3]*.1;if(u.center.set(t+n[v]/16,n[v+1]/16+.52*E,e+n[v+2]/16),u.radius=1.15*E+1,!!y.intersectsSphere(u))for(let S=v;S<v+4;S++,_++)x[_]!==n[S]&&(x[_]=n[S],M=!0)}return M&&(V.clearUpdateRanges(),V.addUpdateRange(0,_),V.needsUpdate=!0),_/4}return{main:d,shadow:m,select:A}}function Dl(i,t,e,n,s,r,a,o=!0){if(e.length<2700)return;let l=new Uint8Array(e.length/3),c=Array.from({length:64},()=>new Oe),u=a?.(t,e,l);if(u)for(let V=0;V<64;V++){let y=V*6;u[y]>u[y+3]||(c[V].min.set(u[y]/16+n,u[y+1]/16,u[y+2]/16+s),c[V].max.set(u[y+3]/16+n,u[y+4]/16,u[y+5]/16+s))}else{let V=new z;for(let y=0;y<e.length;y+=3){let x=e[y]*4,_=Math.max(0,Math.min(7,(t[x]+8e3)/2e3|0))+Math.max(0,Math.min(7,(t[x+2]+8e3)/2e3|0))*8;l[y/3]=_;for(let M=y;M<y+3;M++){let v=e[M]*4;c[_].expandByPoint(V.set(t[v]/16+n,t[v+1]/16,t[v+2]/16+s))}}}let f=r?62:2;for(let V of c)V.isEmpty()||V.expandByScalar(f);let h=e.slice(),d=new Me(h,1).setUsage(mn);i.setIndex(d);let m=new Uint8Array(64);m.fill(1),i.userData.extra=l.byteLength+h.byteLength+m.byteLength;let g=!0,A=!1,p=!1;if(o){let V=new Int16Array(t.length/4*3);for(let y=0,x=0;y<t.length;y+=4)V[x++]=t[y],V[x++]=t[y+1],V[x++]=t[y+2];i.userData.sampleBytes=V.byteLength,i.userData.sample=(y,x)=>{y.compact(V,i,x,3)&&(p=!0)}}i.userData.nearIndex=(V,y,x=!1)=>{if(!y&&g&&!p&&!A)return;let _=Number(p||A!==x),M=!0;A=x;for(let S=0;S<64;S++){let R=c[S],T=!y||R.isEmpty()||V.intersectsBox(R);T||(M=!1),m[S]!==Number(T)&&(_++,m[S]=Number(T))}if(!_)return;p=!1,g=M;let v=0;if(M)h.set(e),v=e.length;else for(let S=0;S<l.length;S++)if(m[l[S]]){let R=S*3;h[v++]=e[R],h[v++]=e[R+1],h[v++]=e[R+2]}i.setDrawRange(0,v);let E=A&&!M;if(i.userData.fullCaster=E?e.length:0,E){for(let S=0;S<l.length;S++)if(!m[l[S]]){let R=S*3;h[v++]=e[R],h[v++]=e[R+1],h[v++]=e[R+2]}}v>0&&(d.clearUpdateRanges(),d.addUpdateRange(0,v),d.needsUpdate=!0)}}var mA=[["land","#99b278"],["park","#77a964"],["wood","#396e53"],["grass","#b4b96e"],["pitch","#93b070"],["cemetery","#a9b68c"],["golf","#a6ba7d"],["beach","#e6d8b4"],["wetland","#a5ad84"],["rock","#b3ada2"],["residential","#a2b48a"],["commercial","#d4cabb"],["industrial","#b1aa9c"],["campus","#d2cfb4"],["railyard","#ae9f90"],["construction","#cdb997"],["parking","#b9b4aa"],["plaza","#d9cbb3"],["aerodrome","#b9bd96"],["apron","#bdb9b0"],["pier","#b39f84"],["seawall","#d3ac75"],["track","#bd996c"],["playground","#cdb58b"],["scrub","#8eac68"],["reserve","#9fb07c"],["pool","#6fb7c4"],["sidewalk","#c3bbac"],["footpath","#d6cbb4"],["service","#a19b90"],["street","#86837f"],["avenue","#7a7774"],["highway","#6f6d6b"],["runway","#6e6f72"],["taxiway","#8a8987"],["rail","#776c61"],["breakwater","#9c948a"],["water","#4f7f8e"],["deckside","#b2aca2"],["busway","#a0685a"],["concourse","#c8c0b0"],["vine","#d9ac68"],["yard","#749957"],["path","#cbb898"],["beds","#745835"]],E2=mA.map(([,i])=>{let t=new Qt(i);return new z(t.r,t.g,t.b)}),TS=Object.fromEntries(mA.map(([i],t)=>[i,t])),M2=xn+`
attribute vec4 pos4; attribute vec4 attr; varying vec3 vW; varying float vAlong; varying float vMat; varying float vW8; varying float vInfo; varying float vAcross; varying vec2 vL;
void main(){ vec4 A=floor(attr*255.+.5); vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vL=pos4.xz*2047.9375; vMat=A.x; vAcross=A.y/127.5-1.; vW8=A.z*.25; vInfo=A.w; vAlong=pos4.w*8191.75; gl_Position=projectionMatrix*viewMatrix*w; }`,b2=vn+`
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
}`;function hr(i){let t=i.startsWith("far"),e=i==="overlay"||i==="faroverlay",n=new fe({uniforms:{...K,uPal:{value:E2},uMode:{value:t?2:0},uMaskLo:{value:0},uFarO:{value:new Wt}},vertexShader:M2,fragmentShader:b2,side:i==="structure"||i==="base"||i==="far"?Qe:ni});return e?(n.depthWrite=!1,n.polygonOffset=!0,n.polygonOffsetFactor=-1.5,n.polygonOffsetUnits=-6):i==="structure"?(n.polygonOffset=!0,n.polygonOffsetFactor=-1,n.polygonOffsetUnits=-1600):(n.polygonOffset=!0,n.polygonOffsetFactor=1,n.polygonOffsetUnits=4),n}var gA=`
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
`;var w2=xn+`
attribute vec4 pos4; attribute vec4 attr; attribute vec4 yr4; uniform float uYear; varying vec3 vW; varying vec3 vP; varying float vH; varying vec4 vA; varying vec2 vL;
// yr4 holds the year a building was built, low byte then high; a tile without it reads as zero, which always shows
void main(){ vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vP=pos4.xyz*2047.9375; vL=vP.xz; vH=pos4.w*4095.875; vA=floor(attr*255.+.5); gl_Position=projectionMatrix*viewMatrix*w;
  if(floor(yr4.x*255.+.5)+floor(yr4.y*255.+.5)*256.>uYear) gl_Position=vec4(2.,2.,2.,1.); }`,S2=vn+`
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
}`;function Ph(i){return new fe({uniforms:{...K,uMode:{value:i?2:0},uMaskLo:{value:0}},vertexShader:w2,fragmentShader:S2,side:Qe})}var ha=new fe({uniforms:{uYear:K.uYear},vertexShader:"attribute vec4 pos4; attribute vec4 yr4; uniform float uYear; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(pos4.xyz,1.); if(floor(yr4.x*255.+.5)+floor(yr4.y*255.+.5)*256.>uYear) gl_Position=vec4(2.,2.,2.,1.); }",fragmentShader:"void main(){}",side:Qe,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:2});var C2=(i,t,e,n)=>{let s=new Int16Array(e*n);for(let r=0;r<n;r++){let a=t+r*2*e,o=a+e,l=0;for(let c=0,u=r;c<e;c++,u+=n){let f=i[a+c]|i[o+c]<<8;l=l+(f>>>1^-(f&1))|0,s[u]=l}}return s};function VA(i,t,e){let n=new Uint8Array(i);if(new DataView(i).getUint32(0)!==1279412274)return new Int16Array(i);let s=C2(n,4,t*e,1);for(let r=0;r<e;r++){let a=0;for(let o=r*t,l=o+t;o<l;o++)a=a+s[o]|0,s[o]=a}return s}var ur=32767/16;function fr(i){return i.onUpload(function(){this.array=null}),i}function Ri(i,t,e,n){let s=new _e;return s.setAttribute("pos4",fr(new Me(i,4,!0))),s.setAttribute("attr",fr(new Me(t,4,!0))),s.setIndex(fr(new Me(e,1))),s.boundingSphere=new Fe(new z(0,185/ur,0),n/ur),s}var Ll=class{prepareGrid;groundBounds;onTilePlan;onGroundTile;onBuildingTile;group=new dn;heightData;meta;version="";have={};tiles=new Map;onBootQueue;wakeBoot;async waitForBatch(){await new Promise(t=>{let e,n=()=>{clearTimeout(e),this.wakeBoot=void 0,t()};!this.ready.length&&this.inflight&&(this.wakeBoot=n),e=setTimeout(n,this.wakeBoot?24:0)})}queue=[];inflight=0;ready=[];gradientMs=0;fastView=!1;lamps;canopy;breeze=!1;optimized=!1;streamAhead=!1;priorView=new Dn;priorFrame=-1;detailRange=0;regionScale=!1;habitats;evictions=0;coverage=new Fl;candidates=[];filterSamples(t,e,n,s=1/0){if(this.yearOn||s<=0)return;let r=performance.now()+s,a=this.coverage;a.start(t,e,n);let o=this.candidates;o.length=0;for(let l of this.tiles.values())l.state===2&&l.kind==="m"&&l.objs[0]?.visible&&o.push(l);o.sort((l,c)=>c.wantT-l.wantT);for(let l of o){if(performance.now()>=r)break;for(let c of l.objs)c.visible&&c.geometry.userData.sample?.(a,c.matrixWorld)}o.length=0}cacheStats(){let t=0,e=0,n=0,s=0,r=0;for(let o of this.tiles.values()){if(o.fails&&r++,o.state!==2)continue;let l=o.bytes+(o.extra??0);o.kind==="f"||o.kind==="l"?n+=l:this.frame-o.used<2?e+=l:s+=l,t++}let a=(this.coverage?.bytes??0)+(this.canopy?.bytes??0)+(this.lamps?.bytes??0);return{ready:t,active:e,far:n,other:s,pools:a,total:e+n+s+a,failed:r,evicted:this.evictions,farEvicted:this.farEvicted,farBudget:this.farBudget}}reflectInland=!1;mats={base:hr("base"),overlay:hr("overlay"),structure:hr("structure"),far:hr("far"),farov:hr("faroverlay"),bld:Ph(!1),bldFar:Ph(!0),water:ea("inland"),waterFar:ea("far")};treeGeo=[ch(1),ch(0)];exploring=!1;quality=1;showTrees=!0;frame=0;built=0;loadedOnce=!1;pending=0;casters=[];lights=[];budget=26e7;workers=[];jobs=new Map;jid=0;startPool(){if(!this.workers.length)for(let t=0;t<Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-1));t++){let e=new Bl(new URL("./tile.worker.ts",document.baseURI),{type:"module"});e.onmessage=n=>{let s=this.jobs.get(n.data.id);this.jobs.delete(n.data.id),n.data.error?s?.no(n.data.error):s?.ok(n.data)},this.workers.push(e)}}decode(t){return this.startPool(),new Promise((e,n)=>{let s=++this.jid;this.jobs.set(s,{ok:e,no:n}),this.workers[s%this.workers.length].postMessage({id:s,url:new URL(t,location.href).href})})}async init(t){let e=zn("/city/meta.json",{cache:"no-cache"});this.startPool(),this.meta=await(await e).json(),this.version=this.meta.v??this.meta.built;for(let[l,c]of Object.entries(this.meta.tiles))this.have[l]=new Set(c.map(([u,f])=>`${u}_${f}`));t("terrain");let n=this.meta,s=VA(await(await zn("/city/height.bin?v="+this.version)).arrayBuffer(),n.gw,n.gh);this.heightData=s;let r=new Uint16Array(n.gw*n.gh);for(let l=0;l<n.gh;l++)for(let c=0;c<n.gw;c++){let u=s[l*n.gw+c]/16;r[(n.gh-1-l)*n.gw+c]=os.toHalfFloat(u)}let a=new Vn(r,n.gw,n.gh,ii,cn);if(a.minFilter=a.magFilter=be,a.needsUpdate=!0,this.canopy&&n.gw*n.gh<=1048576){let l=new Uint16Array(r.length*2),c=n.gw,u=n.gh,f=performance.now(),h=this.heightData,d=os.toHalfFloat;if(this.fastView&&h.every(g=>g>=-2048&&g<=2048))for(let g=0;g<u;g++)for(let A=0;A<c;A++){let p=g*c+A,V=(u-1-g)*c+A;l[p*2]=d((h[A?V-1:V]-h[A+1<c?V+1:V])/16),l[p*2+1]=d((h[g?V+c:V]-h[g+1<u?V-c:V])/16)}else{let g=A=>os.fromHalfFloat(r[A]);for(let A=0;A<u;A++)for(let p=0;p<c;p++){let V=A*c+p;l[V*2]=d(g(p?V-1:V)-g(p+1<c?V+1:V)),l[V*2+1]=d(g(A?V-c:V)-g(A+1<u?V+c:V))}}this.gradientMs=performance.now()-f;let m=new Vn(l,c,u,Nn,cn);m.minFilter=m.magFilter=be,m.needsUpdate=!0;for(let g of[this.mats.base,this.mats.overlay,this.mats.structure,this.mats.far,this.mats.farov])g.uniforms.uGradient={value:m},g.defines.LC_GRADIENT=1}K.uHeight.value=a;let o=-(n.gn0+(n.gh-1)*n.cell);K.uHeightBox.value.set(n.gx0-n.cell/2,o-n.cell/2,n.gw*n.cell,n.gh*n.cell)}height(t,e){let n=this.meta,s=Math.min(Math.max((t-n.gx0)/n.cell,0),n.gw-1.001),r=Math.min(Math.max((-e-n.gn0)/n.cell,0),n.gh-1.001),a=s|0,o=r|0,l=s-a,c=r-o,u=this.heightData,f=o*n.gw+a;return((u[f]*(1-l)+u[f+1]*l)*(1-c)+(u[f+n.gw]*(1-l)+u[f+n.gw+1]*l)*c)/16}cells=new Map;cell(t,e){let n=t+"_"+e,s=this.cells.get(n);if(s)return s;let r=this.meta,a=Math.round(1e3/r.cell),o=t*a-Math.round(r.gx0/r.cell),l=e*a-Math.round(r.gn0/r.cell);if(o<0||l<0||o+a>=r.gw||l+a>=r.gh)return null;let c=1/0,u=-1/0;for(let d=0;d<=a;d++)for(let m=0;m<=a;m++){let g=this.heightData[(l+d)*r.gw+o+m]/16;c=Math.min(c,g),u=Math.max(u,g)}let f=t*1e3,h=-e*1e3;return s=new Oe(new z(f-135,c-65,h-1135),new z(f+1135,u+105,h+135)),this.cells.set(n,s),s}uncovered(t,e,n,s,r){for(let a=0;a<16;a++){if(s&1<<a)continue;let o=4*t+a%4,l=4*e+(a>>2);if(n&&!this.have.m.has(o+"_"+l))continue;let c=this.cell(o,l);if(c&&r.intersectsBox(c))return!0}return!1}waterInView=!0;build(t,e){let{head:n,s}=e;t.bytes=e.bytes,(t.kind==="b"||t.kind==="m"||t.kind==="l")&&this.onBuildingTile?.(t,s);let r=(l,c,u=!1)=>{l.position.set(t.cx,0,t.cz),l.scale.setScalar(ur),l.renderOrder=c,l.matrixAutoUpdate=!1,l.updateMatrix(),l.visible=!1,u&&(l.userData.cast=!0,l.userData.depth=ha),this.group.add(l),t.objs.push(l),l.updateMatrixWorld(!0)},a=(l,c)=>{this.fastView&&this.regionScale&&uA(l.geometry,c==="bmask",t.cx,t.cz),l.onBeforeRender=(u,f,h,d,m)=>{m.uniforms?.uMaskLo&&(m.uniforms.uMaskLo.value=t[c]??0,m.uniformsNeedUpdate=!0)}},o=t.kind==="f"||t.kind==="l"?2900:740;if(t.kind==="g"){if(this.onGroundTile?.(t,s),s.bp){let l=Ri(s.bp,s.ba,s.bi,o);this.optimized&&Dl(l,s.bp,s.bi,t.cx,t.cz,!1,this.prepareGrid,!1),r(new ae(l,this.mats.base),0)}if(s.wp&&(r(new ae(Ri(s.wp,s.wa,s.wi,o),this.mats.water),4),t.wet=Math.abs(this.height(t.cx,t.cz)-2)<6||this.reflectInland),s.op){let l=Ri(s.op,s.oa,s.oi,o);(this.optimized||this.meta.mats?.includes("yard"))&&Dl(l,s.op,s.oi,t.cx,t.cz,!1,this.prepareGrid,!1),r(new ae(l,this.mats.overlay),1)}s.sp&&r(new ae(Ri(s.sp,s.sa,s.si,o+500),this.mats.structure),6,!0)}else if(t.kind==="f"){if(s.bp){let l=new ae(Ri(s.bp,s.ba,s.bi,o),this.mats.far);a(l,"gmask"),r(l,0)}if(s.wp){let l=new ae(Ri(s.wp,s.wa,s.wi,o),this.mats.waterFar);a(l,"gmask"),r(l,4)}if(s.op){let l=new ae(Ri(s.op,s.oa,s.oi,o),this.mats.farov);a(l,"gmask"),r(l,1)}}else if(t.kind==="b"||t.kind==="m"){let l=new ae(Ri(s.p,s.a,s.i,o+200),this.mats.bld);r(l,this.optimized?-2:7,!0),(this.optimized||s.houses||s.blocks)&&Dl(l.geometry,s.p,s.i,t.cx,t.cz,!0,this.prepareGrid,t.kind==="m"&&this.fastView&&this.quality<.4),t.kind==="b"&&(t.info=s.info.slice(),t.names=n.names),t.bmesh=l,t.dated=!1,this.yearOn&&this.dated(t)}else if(t.kind==="l"){let l=new ae(Ri(s.p,s.a,s.i,o),this.mats.bldFar);a(l,"bmask"),r(l,7,!0),t.bmesh=l,t.dated=!1,this.yearOn&&this.dated(t)}else if(t.kind==="t"){if(s.t){let l=s.t.length>16e3?8:s.t.length>2e3?4:1,c=Array.from({length:l*l},()=>new Array),u=d=>Math.max(0,Math.min(l-1,Math.floor((d/16e3+.5)*l))),f=this.habitats?.[t.tx+"_"+t.ty],h=f?atob(f):"";for(let d=0;d<s.t.length;d+=4){let m=s.hab?.[d/4]??h.charCodeAt(d>>4)>>(d>>1&6)&3,g=s.t[d],A=s.t[d+2],p=this.canopy?nd(g+t.cx*16,A+t.cz*16,m,this.canopy.palette):0;c[u(g)+u(A)*l].push(g,s.t[d+1],A,s.t[d+3]+512*p+(this.canopy&&m===2?4096:0))}if(this.canopy&&s.t.length)t.grove=this.fastView?Zf(c):Lh(c);else if(this.optimized&&s.t.length){let d=pA(c,t.cx,t.cz);d.main.userData.select=d.select,this.group.add(d.main,d.shadow),t.objs.push(d.main,d.shadow)}else for(let d of c){if(!d.length)continue;let m=new Oe,g=new z;for(let V=0;V<d.length;V+=4)m.expandByPoint(g.set(d[V]/16,d[V+1]/16,d[V+2]/16));let A=new qn;A.setAttribute("position",this.treeGeo[0].getAttribute("position")),A.setAttribute("inst",fr(new en(new Int16Array(d),4,!0))),A.instanceCount=d.length/4,A.boundingSphere=m.getBoundingSphere(new Fe),A.boundingSphere.radius+=23;let p=new ae(A,ms);p.position.set(t.cx,0,t.cz),p.renderOrder=8,p.visible=!1,p.matrixAutoUpdate=!1,p.updateMatrix(),p.userData.cast=!0,p.userData.depth=ol,p.userData.n=d.length/4,this.group.add(p),t.objs.push(p),p.updateMatrixWorld(!0)}}if(s.l){let l=new _e;l.setAttribute("position",this.fastView?new Me(s.l,4,!0):fr(new Me(s.l,4,!0))),l.boundingSphere=new Fe(new z(0,20/ur,0),o/ur);let c=new _i(l,ll);c.position.set(t.cx,0,t.cz),c.scale.setScalar(ur),c.renderOrder=30,c.visible=!1,c.matrixAutoUpdate=!1,c.updateMatrix(),c.userData.lamp=!0,this.group.add(c),t.objs.push(c),c.updateMatrixWorld(!0)}}this.optimized&&(t.extra=(t.grove?.bytes??t.grove?.data.byteLength??0)+t.objs.reduce((l,c)=>l+(c.geometry.userData.extra??0)+(c.geometry.userData.sampleBytes??0),0))}get(t,e,n){let s=`${e}_${n}`;if(!this.have[t]?.has(s))return null;let r=t+s,a=this.tiles.get(r);if(!a){let o=t==="f"||t==="l"?4e3:1e3;a={key:r,kind:t,tx:e,ty:n,cx:e*o+o/2,cz:-(n*o+o/2),state:0,objs:[],used:0,bytes:0,wantT:0,fails:0},this.tiles.set(r,a)}return a}want(t,e){t&&(t.used=this.frame,t.wantT=e,t.state===0&&(t.state=1,this.queue.push(t)))}pump(){if(this.queue.length>1&&this.queue.sort((t,e)=>t.wantT-e.wantT),this.queue.length>10&&(this.queue=this.queue.filter(t=>this.frame-t.used<8?!0:(t.state=0,!1))),this.inflight<10&&this.queue.length&&this.onTilePlan?.(this.queue),this.onBootQueue&&this.queue.length){let t=this.onBootQueue;this.onBootQueue=void 0,t(new Set(this.queue.map(e=>e.kind)))}for(;this.inflight<10&&this.queue.length;){let t=this.queue.shift();if(this.frame-t.used>90){t.state=0;continue}this.inflight++,this.decode(`/city/${t.kind}/${t.tx}_${t.ty}.bin?v=${this.version}`).then(e=>this.ready.push(()=>{this.build(t,e),t.state=2,this.built++})).catch(()=>{t.fails++,setTimeout(()=>{t.state=0},Math.min(3e4,1e3*2**t.fails))}).finally(()=>{this.inflight--,(!this.inflight||this.ready.length>=4)&&this.wakeBoot?.()})}}show(t,e){if(t&&t.state===2)for(let n of t.objs)n.visible=e}update(t,e,n,s=5){this.frame++,this.loadedOnce&&this.optimized&&(s=Math.min(s,2.4));let r=performance.now()+s;for(;this.ready.length&&performance.now()<r;)this.ready.shift()();let a=Math.tan(t.fov*Math.PI/360)*2,o=this.quality,l=new Fe,c=this.meta.mats?.includes("yard"),u=t.position.distanceTo(n),f=(this.optimized||c&&u<1450)&&!this.yearOn,h=this.fastView&&o<.4&&!this.yearOn,d=f&&(!this.optimized||(K.uSunDir.value.y>.36||K.uSunDir.value.y<0)&&o<.7),m=this.regionScale&&o<.7,g=Math.max(m?3e3:8300,3300*o/a),A=(c||m)&&o<.7?1250+o*1400:Math.max(3350,2100*o/a),p=Math.max(m?5400:10800,6400*o/a),V=Math.min(p,Math.max(this.detailRange,Math.min(10100,t.position.distanceTo(n)*1.16),2700*o/a)),y=1e3*o/a,x=!1;for(let B of this.tiles.values())if(B.state===2)for(let H of B.objs)H.visible=!1;let _=new Map,M=new Map,v=new Map,E=new Map;this.casters.length=0,this.lights.length=0;let S=t.position,R=0;this.canopy?.begin(o,this.breeze);let T=this.meta.gx0/1e3,U=T+(this.meta.gw-1)*this.meta.cell/1e3,k=this.meta.gn0/1e3,I=k+(this.meta.gh-1)*this.meta.cell/1e3,Q=this.streamAhead&&this.loadedOnce&&u<1450&&!this.exploring&&!this.yearOn,O=Q&&this.priorFrame===this.frame-1&&!this.inflight&&!this.queue.length&&!this.ready.length,L=1/0,j=0,G=0,Z=0,tt=Math.ceil(Math.min(p,S.distanceTo(n)*2.2)/1e3)+1,dt=Math.floor(n.x/1e3),wt=Math.floor(-n.z/1e3),P=Math.min(tt,20);for(let B=Math.max(k,wt-P);B<=Math.min(I-1,wt+P);B++)for(let H=Math.max(T,dt-P);H<=Math.min(U-1,dt+P);H++){let et=H*1e3+500,J=-(B*1e3+500),lt=Math.max(1,Math.hypot(S.x-et,S.y,S.z-J)-500);if(lt>p)continue;l.center.set(et,185,J),l.radius=800;let Gt=this.cell(H,B),xt=Gt?e.intersectsBox(Gt):e.intersectsSphere(l);if(l.radius=940,!(xt||this.exploring&&e.intersectsSphere(l))){if(O&&Gt){let At=dA(Gt,e,this.priorView);if(At<L){let F=H+"_"+B;(lt<g&&this.have.g.has(F)&&!this.tiles.get("g"+F)?.state||this.have.m.has(F)&&!this.tiles.get((lt<A&&this.have.b.has(F)?"b":"m")+F)?.state||lt<V&&this.showTrees&&this.have.t.has(F)&&!this.tiles.get("t"+F)?.state)&&(L=At,j=H,G=B,Z=lt)}}continue}let kt=`${Math.floor(H/4)}_${Math.floor(B/4)}`,Pt=2**((B%4+4)%4*4+(H%4+4)%4),$t=lt+(xt?0:1e5),xe=this.optimized&&!this.exploring&&o<.7&&u>1750?this.groundBounds?.[H+"_"+B]:void 0,Le=xe?.[6]&&K.uSunDir.value.y<.36;if(xe&&!Le&&!AA(e,xe))v.set(kt,(v.get(kt)??0)|Pt),_.set(kt,(_.get(kt)??0)|Pt);else if(lt<g){let At=this.get("g",H,B);if(At)if(v.set(kt,(v.get(kt)??0)|Pt),this.want(At,$t),At.state===2){if(xt){if(this.show(At,!0),c||this.optimized)for(let F of At.objs)F.geometry.userData.nearIndex?.(e,f);At.wet&&(x=!0)}_.set(kt,(_.get(kt)??0)+Pt)}else xt&&R++}let me=lt<A,Re=me?this.get("b",H,B):null,de=this.get("m",H,B);(Re||de)&&E.set(kt,(E.get(kt)??0)|Pt),this.want(Re,$t+50);let at=null;if(Re&&Re.state===2)at=Re;else{if((!Re||Re.fails||de?.state===2)&&this.want(de,$t+20),de&&de.state===2)at=de;else if(me===!1){let At=this.tiles.get(`b${H}_${B}`);At?.state===2&&(at=At)}xt&&(me?Re:de&&!at)&&R++}if(at){at.used=this.frame,M.set(kt,(M.get(kt)??0)+Pt);for(let At of at.objs)At.visible=xt,At.geometry.userData.nearIndex?.(e,d||h,h&&!d),this.casters.push(At)}let ht=this.tiles.get(`g${H}_${B}`);if(ht?.state===2&&lt<g)for(let At of ht.objs)At.userData.cast&&this.casters.push(At);if(lt<V&&this.showTrees){let At=this.get("t",H,B);if(this.want(At,$t+400),xt&&At&&At.state!==2&&R++,At?.state===2){let F=this.treeGeo[lt<Math.min(y,1050)&&u<1900?0:1].getAttribute("position"),zt=Math.min(1,Math.max(.14,1.68-1.23*lt/V)),Yt=this.optimized?Jr.smoothstep(u,1450,2150):+(u>1800),te=zt*(.58+.42*Math.min(1,o))*(c&&o<.7?1-.22*Yt:1);At.used=this.frame;let ct=At.grove;ct?.cells&&this.canopy?this.canopy.collectGrove(ct,et,J,te,lt<V*.6,xt,e,S,K.uRes.value.y/a*(.56+.6*o)):ct&&this.canopy&&this.canopy.collect(ct.data,et,J,ct.count(te),lt<V*.6,xt,e,S,K.uRes.value.y/a*(.56+.6*o));for(let ee of At.objs)if(ee.userData.lamp)ee.visible=xt&&K.uLamps.value>.02,this.fastView&&o<.4&&ee.visible&&(ee.visible=!1,e.intersectsObject(ee)&&(this.lamps??=new Ul(this.group),this.lamps.add(ee))),K.uLamps.value>.02&&this.lights.push(ee);else if(ee.userData.shadowOnly)lt<V*.6&&this.casters.push(ee);else if(ee.userData.select)ee.userData.select(F,te,e,xt);else{ee.visible=xt;let ot=ee.geometry;ot.getAttribute("position")!==F&&ot.setAttribute("position",F),ot.instanceCount=Math.round(ee.userData.n*te),lt<V*.6&&this.casters.push(ee)}}}}for(let B of["f","l"])for(let H of this.have[B]??[]){let[et,J]=H.split("_").map(Number),lt=et*4e3+2e3,Gt=-(J*4e3+2e3);l.center.set(lt,185,Gt),l.radius=3e3;let xt=(B==="f"?_:M).get(H)??0;if(!e.intersectsSphere(l))continue;let jt=this.loadedOnce?xt:(B==="f"?v:E).get(H)??0;if(!this.uncovered(et,J,B==="l",jt,e))continue;let kt=Math.hypot(S.x-lt,S.y,S.z-Gt),Pt=this.get(B,et,J);if(this.want(Pt,kt*.5+(B==="l"?3e3:0)),Pt.gmask=Pt.bmask=xt,Pt.state===2&&xt<65535)for(let $t of Pt.objs)$t.geometry.userData.maskRange?.(this.yearOn?0:xt,h?e:void 0),$t.visible=!0,B==="l"&&kt<p*1.6&&this.casters.push($t),this.reflectInland&&$t.material===this.mats.waterFar&&(x=!0);else Pt.state!==2&&R++}if(!this.regionScale&&this.loadedOnce&&this.exploring&&o>=.7&&this.queue.length===0&&this.inflight<3)for(let B of["f","l"]){let H=0;for(let et of this.have[B]){let[J,lt]=et.split("_").map(Number),Gt=this.get(B,J,lt);Gt.state===0&&H++<2?this.want(Gt,9e5):Gt.state!==0&&(Gt.used=this.frame)}}Q&&(this.priorView.copy(e),this.priorFrame=this.frame),L<1/0&&!R&&!this.queue.length&&(Z<g&&this.want(this.get("g",j,G),1e6),this.want(Z<A&&this.get("b",j,G)||this.get("m",j,G),1000001),Z<V&&this.showTrees&&this.want(this.get("t",j,G),1000002)),this.canopy?.end(),this.lamps?.finish(),this.waterInView=x,this.pending=R+this.ready.length,!this.loadedOnce&&R===0&&this.frame>5&&(this.loadedOnce=!0),this.pump(),this.frame%8===0&&this.evict(),ir.uKeep.value=1}evict(){let t=[...this.tiles.values()].filter(h=>h.state===2&&h.kind!=="f"&&h.kind!=="l").sort((h,d)=>h.used-d.used),e=t.reduce((h,d)=>h+d.bytes+(d.extra??0),0),n=this.budget*Math.min(1,this.quality)-(this.canopy?.bytes??0)-(this.lamps?.bytes??0),s=Math.max(0,n*.85),r=Math.min(s*.32,18e6),a=t.reduce((h,d)=>h+(this.frame-d.used>48?d.bytes+(d.extra??0):0),0),o=e>n,l=6;for(let h of t){if(this.frame-h.used<(o?12:49)||!o&&a<=r||o&&e<=s||!l)break;h.objs.some(m=>m.visible||this.casters.includes(m))||(l--,a-=h.bytes+(h.extra??0),e-=h.bytes+(h.extra??0),this.release(h))}if(!this.optimized)return;let c=[...this.tiles.values()].filter(h=>h.state===2&&(h.kind==="f"||h.kind==="l")),u=c.reduce((h,d)=>h+d.bytes+(d.extra??0),0);if(u<=this.farBudget)return;let f=4;for(let h of c.sort((d,m)=>d.used-m.used)){if(u<=this.farBudget*.88||!f||this.frame-h.used<24)break;h.objs.some(d=>d.visible||this.casters.includes(d))||(u-=h.bytes+(h.extra??0),f--,this.farEvicted++,this.release(h))}}farEvicted=0;get farBudget(){return Math.max(4*1024*1024,Math.round(this.budget*this.quality*.14))}release(t){this.evictions++;for(let e of t.objs)this.group.remove(e),e.geometry.dispose();t.objs=[],t.grove=void 0,t.state=0,t.info=void 0,t.names=void 0,t.bmesh=void 0,t.plots=void 0,t.blocks=void 0,t.extra=t.bytes=0}yearOn=!1;yearMeta;yearHas=new Set;async yearSpan(){if(this.yearMeta===void 0){try{let t=await zn("/city/years/meta.json",{priority:"low"});this.yearMeta=t.ok?await t.json():null}catch{this.yearMeta=null}for(let[t,e]of Object.entries(this.yearMeta?.tiles??{}))for(let n of e)this.yearHas.add(t+n)}return this.yearMeta?{from:this.yearMeta.from,to:this.yearMeta.to}:null}async showYear(t){if(!(t!=null&&!await this.yearSpan())&&(K.uYear.value=t??9999,!(t==null||this.yearOn))){this.yearOn=!0;for(let e of this.tiles.values())e.bmesh&&this.dated(e)}}async dated(t){let e=t.bmesh,n=`${t.tx}_${t.ty}`;if(!(!e||t.dated||!this.yearHas.has(t.kind+n))){t.dated=!0;try{let s=await zn(`/city/years/${t.kind}/${n}.bin?v=${this.yearMeta.v}`);if(!s.ok)return;let r=new Uint16Array(await s.arrayBuffer()),a=e.geometry.getAttribute("pos4")?.count??0,o=new Uint8Array(a*4),l=0;for(let c=0;c+1<r.length&&l<a;c+=2){let u=r[c+1],f=Math.min(a,l+r[c]);if(u)for(;l<f;l++)o[l*4]=u&255,o[l*4+1]=u>>8;else l=f}t.bmesh===e&&e.geometry.setAttribute("yr4",fr(new Me(o,4,!0)))}catch{t.dated=!1}}}pick(t){let e=null,n=1/0,s=null,r=1/0,a=t.origin,o=t.direction;for(let l of this.tiles.values()){if(!l.info||l.state!==2||this.frame-l.used>5)continue;let c=new Fe(new z(l.cx,60,l.cz),820);if(!t.intersectsSphere(c))continue;let u=l.info;for(let f=0;f<u.length;f+=7){let h=l.cx+u[f]/4,d=l.cz-u[f+1]/4,m=l.cx+u[f+2]/4,g=l.cz-u[f+3]/4,A=u[f+4]/4,p=u[f+5]/4,V=m-h>250||g-d>250||d-g>250,y=0,x=V?r:n,_=(h-a.x)/o.x,M=(m-a.x)/o.x;if(y=Math.max(y,Math.min(_,M)),x=Math.min(x,Math.max(_,M)),_=(g-a.z)/o.z,M=(d-a.z)/o.z,y=Math.max(y,Math.min(_,M)),x=Math.min(x,Math.max(_,M)),_=(A-a.y)/o.y,M=(p-a.y)/o.y,y=Math.max(y,Math.min(_,M)),x=Math.min(x,Math.max(_,M)),V){y<=x&&y<r&&(r=y,s={id:`${l.key}:${f/7}`,name:l.names?.[u[f+6]]??"",x:(h+m)/2,z:(g+d)/2,base:A,top:p,box:[h,g,m,d],point:a.clone().addScaledVector(o,y)});continue}y<=x&&y<n&&(n=y,e={id:`${l.key}:${f/7}`,name:l.names?.[u[f+6]]??"",x:(h+m)/2,z:(g+d)/2,base:A,top:p,box:[h,g,m,d],point:a.clone().addScaledVector(o,y)})}}return e??s}ground(t,e=new z){if(t.direction.y>-.01)return null;let n=0,s=0;for(let r=0;r<130;r++){e.copy(t.origin).addScaledVector(t.direction,s);let a=e.y-this.height(e.x,e.z);if(a<=0)break;n=s,s+=Math.max(3,a/(1.1-t.direction.y))}for(let r=0;r<15;r++){let a=(n+s)/2;e.copy(t.origin).addScaledVector(t.direction,a),e.y>this.height(e.x,e.z)?n=a:s=a}return e}stats(){let t=0,e=0;for(let n of this.tiles.values())n.state===2&&(t++,e+=n.bytes);return{tiles:t,mb:Math.round(e/1e6),queue:this.queue.length,pending:this.pending}}};var Tn=(i,t,e)=>Math.min(e,Math.max(t,i)),R2=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,Pl=class{constructor(t,e,n){this.el=t;this.groundAt=e;this.h=n;t.addEventListener("pointerdown",r=>{if(t.setPointerCapture(r.pointerId),this.ptr.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.moved=0,this.vel.x=this.vel.z=0,this.ptr.size===1)this.mode=r.button===2||r.ctrlKey||r.metaKey||r.altKey||r.shiftKey||r.button===1?"rot":"pan",this.grab=this.rayGround(r.clientX,r.clientY);else{this.mode=null;let[a,o]=[...this.ptr.values()];this.pinch=Math.hypot(a.x-o.x,a.y-o.y),this.pinchAng=Math.atan2(o.y-a.y,o.x-a.x)}}),t.addEventListener("pointermove",r=>{let a=this.ptr.get(r.pointerId);if(!a)return;let o=r.clientX-a.x,l=r.clientY-a.y;if(this.moved+=Math.abs(o)+Math.abs(l),this.ptr.size===2){a.x=r.clientX,a.y=r.clientY;let[c,u]=[...this.ptr.values()],f=Math.hypot(c.x-u.x,c.y-u.y),h=Math.atan2(u.y-c.y,u.x-c.x);this.user(),this.pinch>0&&(this.goal.dist=Tn(this.goal.dist*(this.pinch/Math.max(f,1)),this.minDist,6400));let d=h-this.pinchAng;d>Math.PI&&(d-=2*Math.PI),d<-Math.PI&&(d+=2*Math.PI),this.goal.az-=d*180/Math.PI,this.goal.tilt=Tn(this.goal.tilt+l*.06,12,89),this.pinch=f,this.pinchAng=h;return}if(!(this.moved<4)){if(a.x=r.clientX,a.y=r.clientY,this.mode==="rot")this.user(!0),this.goal.az-=o*.28,this.goal.tilt=Tn(this.goal.tilt+l*.2,12,89);else if(this.mode==="pan"){this.user();let c=this.rayGround(r.clientX,r.clientY);if(c&&this.grab){let u=this.grab.x-c.x,f=this.grab.z-c.z;this.goal.x+=u,this.goal.z+=f,this.pose.x+=u,this.pose.z+=f,this.vel.x=this.vel.x*.6+u*.4,this.vel.z=this.vel.z*.6+f*.4,this.place()}else this.grab=c}}});let s=r=>{if(this.ptr.delete(r.pointerId)&&this.mode==="pan"&&this.moved>4&&(this.goal.x+=this.vel.x*7,this.goal.z+=this.vel.z*7),this.mode=null,this.ptr.size===1){let[a]=this.ptr.values();this.mode="pan",this.grab=this.rayGround(a.x,a.y)}};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("wheel",r=>{r.preventDefault(),this.user(!0);let a=Math.exp(Tn(r.deltaY*(r.deltaMode?18:1),-240,240)*(r.ctrlKey?.006:.0016)),o=Tn(this.goal.dist*a,this.minDist,6400),l=o/this.goal.dist;if(!this.follow){let c=this.rayGround(r.clientX,r.clientY);c&&c.distanceTo(this.focus)<this.goal.dist*1.5&&(this.goal.x+=(c.x-this.goal.x)*(1-l),this.goal.z+=(c.z-this.goal.z)*(1-l))}this.goal.dist=o},{passive:!1}),addEventListener("keydown",r=>{r.target.closest?.("input,textarea")||!r.metaKey&&!r.ctrlKey&&this.keys.add(r.key.toLowerCase())}),addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),addEventListener("blur",()=>this.keys.clear())}el;groundAt;h;cam=new tn(20,1,10,2e5);hold=!1;minDist=220;pose={x:900,z:-300,dist:6400,az:318,tilt:42};goal={...this.pose};focus=new z;focusY=10;fixedFocusY=null;focusHeight;follow=null;onUser=null;onFollowLost=null;fly=null;ptr=new Map;mode=null;grab=null;pinch=0;pinchAng=0;vel={x:0,z:0};moved=0;keys=new Set;drift=0;followBlend=0;get wasDrag(){return this.moved>6}user(t=!1){this.fly=null,this.drift=0,!t&&this.follow&&(this.follow=null,this.onFollowLost?.()),this.onUser?.()}ray(t,e){let n=this.el.getBoundingClientRect(),s=new Wt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),r=new Or;return r.setFromCamera(s,this.cam),r.ray}rayGround(t,e){return this.groundAt(this.ray(t,e),new z)}flyTo(t,e){let n={...this.pose},s={...this.goal,...t};s.az=n.az+((s.az-n.az)%360+540)%360-180;let r=Math.hypot(s.x-n.x,s.z-n.z),a=Math.max(0,r*1.1-Math.max(n.dist,s.dist))*.8;this.follow=null,this.fly={a:n,b:s,t:0,T:e??Tn(.9+Math.log10(1+r/400)*.9,.9,4),hop:a},this.goal={...s}}startFollow(t){this.follow=t,this.fly=null,this.followBlend=0}snap(t){Object.assign(this.pose,t),Object.assign(this.goal,t),this.fly=null,this.vel.x=this.vel.z=0}place(){let t=this.pose,e=t.tilt*Math.PI/180,n=t.az*Math.PI/180;t.x=Tn(t.x,-3610,3610),t.z=Tn(t.z,-3610,3610),this.focus.set(t.x,this.focusY,t.z),this.cam.position.set(t.x-Math.sin(n)*Math.cos(e)*t.dist,Math.max(this.focusY+Math.sin(e)*t.dist,this.h(t.x-Math.sin(n)*Math.cos(e)*t.dist,t.z+Math.cos(n)*Math.cos(e)*t.dist)+Tn(t.dist*.16,8,26)),t.z+Math.cos(n)*Math.cos(e)*t.dist),this.cam.up.set(0,1,0),this.cam.lookAt(this.focus),this.cam.near=Math.max(8,t.dist*.12),this.cam.far=Math.max(16e3,t.dist*(t.tilt<25?9:5)+12e3),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(!0)}update(t){let e=this.goal,n=this.pose;if(this.keys.size){let r=d=>this.keys.has(d),a=e.dist*.42*t,o=e.az*Math.PI/180,l=(r("arrowup")||r("w")?1:0)-(r("arrowdown")||r("s")?1:0),c=(r("arrowright")||r("d")?1:0)-(r("arrowleft")||r("a")?1:0);(l||c)&&(this.user(),e.x+=(Math.sin(o)*l+Math.cos(o)*c)*a,e.z+=(-Math.cos(o)*l+Math.sin(o)*c)*a);let u=(r("q")?1:0)-(r("e")?1:0);u&&(this.user(!0),e.az+=u*55*t);let f=(r("r")?1:0)-(r("f")?1:0);f&&(this.user(!0),e.tilt=Tn(e.tilt+f*34*t,12,89));let h=(r("-")||r("_")?1:0)-(r("=")||r("+")?1:0);h&&(this.user(!0),e.dist=Tn(e.dist*Math.exp(h*t*1.4),this.minDist,6400))}if(this.drift&&(e.az+=this.drift*t),this.fly&&this.hold){this.place();return}if(this.fly){let r=this.fly;r.t=Math.min(1,r.t+t/r.T);let a=R2(r.t),o=(l,c)=>l+(c-l)*a;n.x=o(r.a.x,r.b.x),n.z=o(r.a.z,r.b.z),n.az=o(r.a.az,r.b.az),n.tilt=o(r.a.tilt,r.b.tilt),n.dist=Math.exp(o(Math.log(r.a.dist),Math.log(r.b.dist)))+Math.sin(r.t*Math.PI)**2*r.hop,r.t>=1?this.fly=null:Object.assign(e,r.b)}else{if(this.follow){let o=this.follow();o?(e.x=o.x,e.z=o.z,this.followBlend=Math.min(1,this.followBlend+t*.7)):(this.follow=null,this.onFollowLost?.())}e.x=Tn(e.x,-3610,3610),e.z=Tn(e.z,-3610,3610);let r=1-Math.exp(-t*9),a=this.follow||this.mode==="pan"?1:1-Math.exp(-t*6);n.x+=(e.x-n.x)*a,n.z+=(e.z-n.z)*a,n.dist*=Math.exp((Math.log(e.dist)-Math.log(n.dist))*r),n.az+=(e.az-n.az)*r,n.tilt+=(e.tilt-n.tilt)*r}let s=this.fixedFocusY??this.follow?.()?.y??this.focusHeight?.(n)??Math.max(0,this.h(n.x,n.z));this.focusY+=(s-this.focusY)*(1-Math.exp(-t*4)),this.place()}resize(t,e){this.cam.aspect=t/e,this.place()}};var Nl=class{last=0;cpu=0;slack=0;strikes=0;hold=0;limit=0;start(t){let e=t-this.last;if(this.last=t,e<=0||e>500||!this.cpu)return this.slack=0,this.strikes=this.hold=0,this.limit=0;let n=Math.max(0,e-this.cpu);return this.slack=this.slack?.75*this.slack+.25*n:n,this.cpu>=e*.52||this.cpu>12||e<19?++this.strikes>=2&&(this.hold=8):this.strikes=0,this.hold?(this.hold--,this.limit=0):this.limit=this.cpu>=e*.52||e<19||this.cpu>12?0:Math.max(0,Math.min(3.2,(this.slack-12)*.064,8-this.cpu*.5))}finish(t){this.cpu=t}};var Ol=class{last;stamp=0;moving=!1;debt=0;severe=0;active=!1;reset(){this.last=void 0,this.severe=this.debt=0,this.active=this.moving=!1}update(t,e,n,s){if(!s||n<=.72)return this.reset(),1;let r=this.last,a=e-this.stamp,o=Math.max(1,t.dist),l=this.active?5e-4:.04,c=!!r&&(Math.abs(t.az-r.az)>l||Math.abs(t.tilt-r.tilt)>l||Math.abs(t.dist-r.dist)>o*.001||Math.abs(t.x-r.x)+Math.abs(t.z-r.z)>o*5e-4);return this.last={...t},this.stamp=e,!c||a<=0||a>900?(this.severe=this.debt=0,this.moving=this.active=!1,1):(this.moving&&(this.severe=Math.min(10,Math.max(0,this.severe+(a>55?2:a<33?-1:0))),a>27?this.debt=Math.min(8,this.debt+2):a<19&&(this.debt=Math.max(0,this.debt-1)),this.debt>=4?this.active=!0:this.debt||(this.active=!1)),this.moving=!0,this.active?(this.severe>=6?.62:.72)/n:1)}};var I2="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",Ql=class{constructor(t){this.r=t;this.quad.frustumCulled=!1,this.scene.add(this.quad)}r;quad=new ae(new Sn(2,2));scene=new yi;cam=new Wi(-1,1,1,-1,0,1);rt;refl;ao;ao2;ldr;mips=[];ups=[];edges=null;edgeK=0;edgeFailed=!1;mEdge=null;ldr2=null;efficientBloom=!1;compact=!1;sceneWidth=1;sceneHeight=1;crop=new Ae(1,1,1,1);aoOn=!0;bloomOn=!0;reflOn=!0;dof=1;dofMax=1;samples=4;sharp=.5;w=1;h=1;ow=1;oh=1;mDown=this.mat(`uniform sampler2D t; uniform vec2 px; uniform float first; uniform vec4 crop; varying vec2 vUv;
    void main(){ vec3 c=vec3(0.); float w=0.;
      for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){ vec2 uv=vUv+vec2(x,y)*px;
        if(first>.5&&crop.x<1.)uv=min(vUv*crop.xy+vec2(x,y)*px,crop.zw);
        vec3 s=texture2D(t,uv).rgb; float k=(x==0?2.:1.)*(y==0?2.:1.);
        if(first>.5){ s=min(s,vec3(16.)); k/=1.+dot(s,vec3(.3)); } c+=s*k; w+=k; }
      gl_FragColor=vec4(c/w,1.); }`,{t:null,px:new Wt,first:0,crop:this.crop});gradeAtSceneSize=!1;usePairedBloom(){this.gradeAtSceneSize=!0,this.mUp.defines.LC_PAIRED=1,this.mUp.needsUpdate=!0}mUp=this.mat(`uniform sampler2D t,b; uniform vec2 px; varying vec2 vUv;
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
    }`,{t:null,b:null,px:new Wt});mAo=this.mat(`precision highp float; uniform highp sampler2D d; uniform vec2 px; uniform mat4 ip; uniform float rad; varying vec2 vUv;
    vec3 vp(vec2 u){ u=(floor(u/px+.25)+.5)*px; float z=texture2D(d,u).r; vec4 p=ip*vec4(vec3(u,z)*2.-1.,1.); return p.xyz/p.w; }
    void main(){ float z=texture2D(d,vUv).r; if(z>=.99999){ gl_FragColor=vec4(1.); return; }
      vec3 P=vp(vUv), r=vp(vUv+vec2(px.x,0.))-P, l=P-vp(vUv-vec2(px.x,0.)), u=vp(vUv+vec2(0.,px.y))-P, b=P-vp(vUv-vec2(0.,px.y));
      vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(b.z)?u:b));
      float a=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283, occ=0., sr=clamp(rad/(-P.z)*.9/px.y,3.,64.);
      for(int i=0;i<10;i++){ float t=(float(i)+.5)/10., an=a+float(i)*2.39996; vec3 v=vp(vUv+vec2(cos(an),sin(an))*sr*sqrt(t)*px)-P; float L=length(v);
        occ+=max(0.,dot(N,v/max(L,1e-3))-.07)*smoothstep(1.,0.,L/(rad*2.4)); }
      gl_FragColor=vec4(vec3(clamp(1.-occ/10.*2.6,0.,1.)),1.); }`,{d:null,px:new Wt,ip:new qt,rad:20});mBlur=this.mat(`uniform sampler2D t; uniform highp sampler2D d; uniform vec2 px; uniform float near,far; varying vec2 vUv;
    float lz(float z){ return near*far/(far-z*(far-near)); }
    void main(){ float c=0.,w=0.,z0=lz(texture2D(d,vUv+px*.12).r);
      for(int x=-2;x<=1;x++) for(int y=-2;y<=1;y++){ vec2 u=vUv+(vec2(x,y)+.5)*px; float k=exp(-abs(lz(texture2D(d,u+px*.12).r)-z0)/(z0*.006)); c+=texture2D(t,u).r*k; w+=k; }
      gl_FragColor=vec4(vec3(c/max(w,1e-4)),1.); }`,{t:null,d:null,px:new Wt,near:1,far:2});setStudio(t){this.mGrade.defines.LC_STUDIO=Number(t),this.mGrade.needsUpdate=!0}mGrade=this.mat(`precision highp float; uniform sampler2D t,a,b,m1,m2; uniform vec4 crop; uniform highp sampler2D d; uniform float bloom,aoK,night,soft,dof,time,expo,near,far,foc,flash; varying vec2 vUv;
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
      gl_FragColor=vec4((c+(n+s+e+w)*k)/(1.+4.*k),1.); }`,{t:null,px:new Wt,sharp:.5,windowUV:new Ae(1,1,1,1)});bootMaterials(){return[this.mGrade,this.mFinal,this.mDown,this.mUp,...this.aoOn?[this.mAo,this.mBlur]:[]]}mat(t,e){return new fe({vertexShader:I2,fragmentShader:t,uniforms:Object.fromEntries(Object.entries(e).map(([n,s])=>[n,{value:s}])),depthTest:!1,depthWrite:!1,toneMapped:!1})}size(t,e,n,s){this.w=t,this.h=e,this.ow=n,this.oh=s;for(let l of[this.rt,this.refl,this.ao,this.ao2,this.ldr,this.ldr2,...this.mips,...this.ups])l?.dispose();this.ldr2=null;let r=(l,c,u={})=>new Ke(Math.max(1,l|0),Math.max(1,c|0),{type:cn,depthBuffer:!1,...u});this.rt=r(t,e,{depthBuffer:!0,samples:this.samples}),this.rt.depthTexture=new wn(t,e,pn),this.refl=r(t/2,e/2,{depthBuffer:!0}),this.refl.texture.minFilter=this.refl.texture.magFilter=be,this.ao=r(t/2,e/2,{type:Ze}),this.ao2=r(t/2,e/2,{type:Ze}),this.ldr=r(t,e,{type:Ze}),this.mips=[],this.ups=[];let a=t/2,o=e/2;for(let l=0;l<6&&a>8&&o>8;l++,a/=2,o/=2)this.mips.push(r(a,o)),this.ups.push(r(a,o))}dropEdges(){this.ldr2?.dispose(),this.ldr2=null}drawEdges(t,e,n,s){let r=!this.mEdge;this.mEdge??=this.mat(`precision highp float; uniform sampler2D t; uniform highp sampler2D d; uniform vec2 px,tf; uniform vec3 line,back; uniform float near,far,foc,k,keep,time; varying vec2 vUv;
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
        gl_FragColor=vec4(mix(c,min(w,vec3(1.)),clamp(k*1.7-n*.7,0.,1.)),1.); }`,{t:null,d:null,px:new Wt,tf:new Wt,line:new z,back:new z,near:1,far:2,foc:1,k:0,keep:0,time:0}),this.ldr2??=new Ke(this.w,this.h,{type:Ze,depthBuffer:!1});let a=this.mEdge.uniforms,o=Math.tan(t.fov*Math.PI/360);if(a.t.value=this.ldr.texture,a.d.value=this.rt.depthTexture,a.px.value.set(1/this.w,1/this.h),a.tf.value.set(o*t.aspect,o),a.line.value.fromArray(e.line),a.back.value.fromArray(e.back),a.keep.value=e.keep,a.near.value=t.near,a.far.value=t.far,a.foc.value=s,a.k.value=this.edgeK,a.time.value=n%1e3,this.pass(this.mEdge,this.ldr2),r){let l=this.r.properties.get(this.mEdge)?.currentProgram?.diagnostics;if(l&&!l.runnable)throw new Error("shader did not compile")}return this.ldr2}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n,s=this.w,r=this.h){this.sceneWidth=s,this.sceneHeight=r,this.rt.viewport.set(0,0,s,r),this.crop.set(s/this.w,r/this.h,(s-.5)/this.w,(r-.5)/this.h);let a=this.r;a.setRenderTarget(this.rt),a.clear(),a.render(t,e);let o=this.rt.depthTexture;if(this.aoOn){let p=this.mAo.uniforms;p.d.value=o,p.px.value.set(1/this.w,1/this.h),p.ip.value.copy(e.projectionMatrixInverse),p.rad.value=Math.min(90,10+n.dist*.0035),this.pass(this.mAo,this.ao),p=this.mBlur.uniforms,p.t.value=this.ao.texture,p.d.value=o,p.px.value.set(2/this.w,2/this.h),p.near.value=e.near,p.far.value=e.far,this.pass(this.mBlur,this.ao2)}let l=this.rt,c=this.compact&&n.night<.01?Math.min(3,this.mips.length):this.mips.length,u=this.efficientBloom&&this.compact&&c>1&&!this.dofMax?1:0;this.mips.forEach((p,V)=>{if(V<u||V>=c)return;let y=this.mDown.uniforms;y.t.value=l.texture,y.px.value.set(1/l.width,1/l.height),y.first.value=V===u?1:0,this.pass(this.mDown,p),l=p});let f=this.mips[c-1];for(let p=c-2;p>=u;p--){let V=this.mUp.uniforms;V.t.value=f.texture,V.b.value=this.mips[p].texture,V.px.value.set(1/f.width,1/f.height),this.pass(this.mUp,this.ups[p]),f=this.ups[p]}let h=this.mGrade.uniforms;h.t.value=this.rt.texture,h.d.value=o,h.a.value=this.ao2.texture,h.b.value=f.texture,h.m1.value=this.mips[u].texture,h.m2.value=(this.mips[1]??this.mips[0]).texture,h.bloom.value=this.bloomOn?(.012+.03*n.night)*this.mips.length/(c-u):0,h.aoK.value=this.aoOn?1-.4*n.night:0,h.night.value=n.night,h.soft.value=Math.max(n.night,n.soft),h.dof.value=this.dof*this.dofMax,h.time.value=n.time,h.expo.value=n.expo,h.near.value=e.near,h.far.value=e.far,h.foc.value=n.dist,h.flash.value=n.flash;let d=this.gradeAtSceneSize&&this.compact&&s<this.w&&!this.edgeK;this.ldr.viewport.set(0,0,d?s:this.w,d?r:this.h);let m=this.mFinal.uniforms.windowUV.value;d?m.copy(this.crop):m.set(1,1,1,1),this.pass(this.mGrade,this.ldr);let g=this.ldr;if(this.edgeK>0&&this.edges)try{g=this.drawEdges(e,this.edges,n.time,n.dist)}catch(p){console.warn("edge stage off:",p),this.edges=null,this.edgeK=0,this.edgeFailed=!0}let A=this.mFinal.uniforms;A.t.value=g.texture,A.px.value.set(1/this.w,1/this.h),A.sharp.value=s<this.w?.75:this.sharp,this.pass(this.mFinal,null)}};var zl={default:{id:"default",edges:null,overlay:!1,mono:!1},wireframe:{id:"wireframe",edges:{line:[.2,1,.42],back:[0,.016,.006],keep:.22},overlay:!0,mono:!0}},Nh={in:.7,out:.45};var Oh=class extends Error{},kl=class{constructor(t,e=!1,n=!1,s=!1){this.canvas=t;this.studio=s;this.city.optimized=n,this.r=new sl({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),this.r.autoClear=!1,this.r.outputColorSpace=as,this.r.toneMapping=Ln,this.r.info.autoReset=!1,this.r.sortObjects=!0;let r=this.r.getContext(),a=r.getExtension("WEBGL_debug_renderer_info");if(this.gpu=String(r.getParameter(a?a.UNMASKED_RENDERER_WEBGL:r.RENDERER)??""),Rh(this.gpu)==="software"&&!e)throw this.r.dispose(),new Oh(this.gpu);this.post=new Ql(this.r),this.post.setStudio(s),n&&(this.city.onBootQueue=l=>{let c=this.city.mats,u=[];(l.has("m")||l.has("b"))&&u.push(c.bld,ha),l.has("g")&&u.push(c.base,c.overlay),l.has("f")&&u.push(c.far,c.farov),l.has("l")&&u.push(c.bldFar);let f=this.city.sea,h=[o.material,...this.post.bootMaterials()];f?.visible&&h.push(f.material);let d=new yi;d.add(new ae(new _e,u),new ae(o.geometry,h)),this.r.compile(d,this.rig.cam,this.scene),this.r.getContext().flush()});for(let l of[...Object.values(this.city.mats),ms,pl])s?l.defines.LC_STUDIO=1:delete l.defines.LC_STUDIO,l.needsUpdate=!0;K.uNoise.value=Kf(),this.rig=new Pl(t,(l,c)=>this.city.ground(l,c),(l,c)=>this.city.heightData?this.city.height(l,c):5),this.scene.add(this.city.group),this.scene.matrixAutoUpdate=!1;let o=new ae(new Sn(2,2),new fe({uniforms:{...K,ip:{value:new qt}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; uniform mat4 ip; void main(){ vec4 a=ip*vec4(position.xy,1.,1.); vD=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:"precision highp float; varying vec3 vD; uniform vec3 uHorizon,uZenith,uFogCol,uSunDir,uSunCol,uMoonDir; uniform float uNight,uMoon,uCloud; float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);} void main(){ vec3 d=normalize(vD); vec3 c=mix(uFogCol,mix(uHorizon,uZenith,1.-exp(-max(d.y,0.)*4.)),smoothstep(-.02,.10,d.y)); float s=max(dot(d,uSunDir),0.); c+=uSunCol*(pow(s,1800.)*8.+pow(s,24.)*.12)*(1.-uCloud*.8); vec3 q=floor(d*420.); float st=step(.9975,h(q)); c+=st*uNight*(1.-uCloud)*.5*smoothstep(0.,.2,d.y); c+=vec3(.8,.85,1.)*smoothstep(.99985,.9999,dot(d,uMoonDir))*uNight*2.*uMoon; gl_FragColor=vec4(c,1.); }"}));o.frustumCulled=!1,o.renderOrder=n?99:-100,o.material.depthTest=n,o.onBeforeRender=(l,c,u)=>{o.material.uniforms.ip.value.multiplyMatrices(u.matrixWorld,u.projectionMatrixInverse)},this.scene.add(o),addEventListener("resize",()=>this.resize()),new ResizeObserver(()=>this.resize()).observe(t.parentElement)}canvas;studio;r;scene=new yi;city=new Ll;rig;post;motionBudget=!1;panorama=!1;orbitShadow=new Tl;submit=new Nl;shadowAz=NaN;coarseShadow=!1;travelBudget=new Ol;shadowFrustum=new Dn;sCam=new Wi(-1,1,1,-1,1,2);sRT;sScene=new yi;onFrame=[];casters=[];fps=60;frameMs=16;night=0;soft=0;exposure=1;time=0;tier="high";gpu="";scale=1;auto=!0;slow=0;fast=0;ceiling=3;settle=0;rCam=new tn;get quality(){return this.tier}flash=0;paused=!1;frustum=new Dn;mode="default";onMode=[];modeK=0;modeTick=this.onFrame.push(t=>this.fadeMode(t));setMode(t){try{let n=zl[t];if(!n)throw new Error("unknown mode "+t);n.edges&&(this.post.edges=n.edges,this.post.edgeFailed=!1),this.mode=t}catch(n){console.warn("display mode:",n),this.mode="default"}let e=zl[this.mode];for(let n of this.onMode)try{n(e)}catch{}return e}fadeMode(t){if(this.post.edgeFailed){this.post.edgeFailed=!1,this.modeK=0,this.mode!=="default"&&this.setMode("default");return}let e=zl[this.mode].edges?1:0;this.modeK!==e&&(this.modeK=e?Math.min(1,this.modeK+t/Nh.in):Math.max(0,this.modeK-t/Nh.out),this.post.edgeK=this.modeK,this.modeK===0&&this.post.dropEdges())}setShadow(t){this.sRT?.dispose(),this.sRT=new Ke(t,t,{depthBuffer:!0});let e=new wn(t,t,pn);e.compareFunction=qr,e.minFilter=e.magFilter=be,this.sRT.depthTexture=e,K.uShadowMap.value=e,K.uShadowTexel.value=1/t,this.r.setRenderTarget(this.sRT),this.r.clear(),this.r.setRenderTarget(null)}setQuality(t){this.auto=t==="auto";let e=t==="auto"?Rh(this.gpu):t;this.ceiling=3,this.apply(e==="software"?"mini":e)}apply(t){let e=lr[t];if(this.tier=t,this.city.optimized){let n=t==="mini",s=K.uNoise.value;this.post.compact=n;for(let h of[ms,pl]){let d=Number(this.studio&&n);h.defines.LC_MINI!==d&&(h.defines.LC_MINI=d,h.needsUpdate=!0)}let r=n?1:t==="low"?2:8;s.anisotropy!==r&&(s.anisotropy=r,s.needsUpdate=!0);let{base:a,overlay:o,bld:l,far:c,farov:u,bldFar:f}=this.city.mats;for(let h of[a,o,l,c,u,f]){let d={LC_MINI:Number(n),LC_EARLY:Number(!e.refl&&[a,o,l].includes(h))};(h.defines.LC_MINI!==d.LC_MINI||h.defines.LC_EARLY!==d.LC_EARLY)&&(Object.assign(h.defines,d),h.needsUpdate=!0)}}this.post.aoOn=e.ao,this.post.reflOn=e.refl,this.post.dofMax=e.dof,this.city.quality=e.city,this.city.budget=e.budget,ir.uA2C.value=e.samples?1:0,this.sRT?.width!==e.shadow&&this.setShadow(e.shadow),this.scale=1,this.slow=this.fast=0,this.settle=performance.now()+2500,this.sDirty=!0,this.resize()}pxBudget=null;resize(){this.travelBudget.reset(),this.lastDraw="";let t=this.canvas.parentElement,e=Math.max(1,t.clientWidth),n=Math.max(1,t.clientHeight),s=lr[this.tier],r=Math.min(devicePixelRatio,s.dpr),a=Math.round(e*r),o=Math.round(n*r),l=Math.min(1,Math.sqrt((this.pxBudget??s.maxPx)/(a*o)))*this.scale,c=Math.max(2,Math.round(a*l)),u=Math.max(2,Math.round(o*l));this.post.samples=s.samples>2&&c*u>33e5?2:s.samples,this.r.setPixelRatio(r),this.r.setSize(e,n,!1),this.post.sharp=l<.99?.75:.4,this.post.size(c,u,a,o),this.rig.resize(e,n),K.uPx.value=2*Math.tan(this.rig.cam.fov*Math.PI/360)/u,K.uRes.value.set(c,u),K.uReflTex.value=this.post.refl.texture}diag(){return`${this.gpu.replace(/^ANGLE \((.*)\)$/,"$1").replace(/ \(0x[0-9A-Fa-f]+\)/g,"").replace(/Direct3D11 vs_\S+ ps_\S+,?\s*/,"D3D11 ").slice(0,90)} · ${this.tier}${this.auto?" (auto)":""} · ${this.post.w}×${this.post.h} → ${this.post.ow}×${this.post.oh} · ${Math.round(this.fps)} fps`}get mpp(){return this.rig.pose.dist*2*Math.tan(this.rig.cam.fov*Math.PI/360)/this.canvas.clientHeight}sDirty=!0;sKey="";sAge=0;rTick=0;shadow(){let t=(K.uSunCol.value.x+K.uSunCol.value.y)*.5>.06;if(K.uShadowOn.value=t?1:0,!t){this.sDirty=!1;return}let e=this.rig.pose,n=K.uSunDir.value,s=this.orbitShadow.update(this.panorama&&this.coarseShadow&&this.tier==="mini"&&this.city.fastView&&e.dist>1200,e.az,this.city.built,this.city.casters.length,this.sDirty),r=s?.az??(this.coarseShadow&&Math.abs(e.az-this.shadowAz)<6?this.shadowAz:e.az),a=`${Math.round(e.x/(e.dist*.02))},${Math.round(e.z/(e.dist*.02))},${Math.round(Math.log(e.dist)*30)},${this.coarseShadow?r:Math.round(e.az/3)},${Math.round(e.tilt/3)},${n.x.toFixed(3)},${n.y.toFixed(3)},${s?.count??this.city.casters.length},${s?.built??this.city.built}`+(this.studio?[n.z.toFixed(3),this.rig.focus.y.toFixed(1),this.rig.cam.aspect,this.rig.cam.fov].join("/"):"");if(a+this.coarseShadow===this.sKey&&!this.sDirty&&++this.sAge<24)return;this.sKey=a+this.coarseShadow,this.shadowAz=r,this.sDirty=!1,this.sAge=0;let{radius:o,shift:l}=oA(e.dist,e.tilt,this.rig.cam.fov,this.rig.cam.aspect,this.studio),c=this.sCam,u=this.rig.focus,f=this.studio?u.y:0;K.uShadowOffset.value=lA(o,this.sRT.width);let h=e.az*Math.PI/180,d=l,m=u.x+Math.sin(h)*d,g=u.z-Math.cos(h)*d;c.left=c.bottom=-o,c.right=c.top=o,c.near=10,c.far=o*6+4e3,c.position.set(m+n.x*(o*3+1e3),f+n.y*(o*3+1e3),g+n.z*(o*3+1e3)),c.up.set(0,1,0),c.lookAt(m,f,g),c.updateMatrixWorld(!0),c.updateProjectionMatrix();let A=2*o/this.sRT.width,p=new z(0,0,0).applyMatrix4(c.matrixWorldInverse),V=p.x-Math.round(p.x/A)*A,y=p.y-Math.round(p.y/A)*A,x=new z().setFromMatrixColumn(c.matrixWorld,0),_=new z().setFromMatrixColumn(c.matrixWorld,1);if(c.position.addScaledVector(x,V).addScaledVector(_,y),c.updateMatrixWorld(!0),K.uShadowMat.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),K.uShadowWorld.value=A,this.city.optimized){let E=this.shadowFrustum.setFromProjectionMatrix(K.uShadowMat.value);for(let S of this.city.casters)S.userData.clipShadow?.(E)}let M=[...this.city.casters,...this.casters.filter(E=>E.visible)];this.city.canopy?.shadows(this.shadowFrustum,M,this.coarseShadow);let v=[];if(this.city.fastView)for(let E of M){let S=E.geometry;S?.userData.fullCaster&&(v.push([S,S.drawRange.count]),S.setDrawRange(0,S.userData.fullCaster))}try{this.drawList(M,c,this.sRT,!0)}finally{for(let[E,S]of v)E.setDrawRange(0,S)}}drawList(t,e,n,s){let r=[];for(let a of t)r.push([a,a.material,a.visible]),s&&(a.material=a.userData.depth??ha),a.visible=!0;this.sScene.children=t,this.sScene.matrixWorldAutoUpdate=!1,this.r.setRenderTarget(n),this.r.clear(),this.r.render(this.sScene,e),this.sScene.children=[];for(let[a,o,l]of r)a.material=o,a.visible=l}reflect(){let t=this.post.reflOn&&this.rig.pose.dist<3e4&&this.city.waterInView;if(K.uReflOn.value=t?1:0,!t)return;let e=this.rig.cam,n=this.rCam,s=K.uTide.value;n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld.set(1,0,0,0,0,-1,0,2*s,0,0,1,0,0,0,0,1).multiply(e.matrixWorld),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.set(1,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,1).multiply(e.projectionMatrix),n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let r=new Set,a=[...this.city.casters,...this.city.lights,...this.casters.filter(c=>c.visible)].filter(c=>!c.userData.n&&!r.has(c)&&r.add(c)),o=this.r.getClearColor(new Qt),l=this.r.getClearAlpha();this.r.setClearColor(0,0),K.uRefl.value=1,this.drawList(a,n,this.post.refl,!1),K.uRefl.value=0,this.r.setClearColor(o,l)}lightRevision=0;animateSky=!1;animateMotion=!1;skyFence=null;skyReady(){if(!this.skyFence)return!0;let t=this.r.getContext();return t.clientWaitSync(this.skyFence,0,0)===t.TIMEOUT_EXPIRED?!1:(t.deleteSync(this.skyFence),this.skyFence=null,!0)}windTick=-1;waitUntil=0;priorAz=NaN;sampleFilter=!0;lastDraw="";beforeCamera;frame(t,e){let n=performance.now();this.time+=t,K.uTime.value=this.time%3600,this.r.info.reset(),this.beforeCamera?.(t,e),this.rig.update(t);let s=this.rig.cam;this.frustum.setFromProjectionMatrix(new qt().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),K.uFocusDist.value=this.rig.pose.dist,this.city.update(s,this.frustum,this.rig.focus);for(let A of this.onFrame)A(t,e);if(this.city.fastView&&!this.manual&&!this.city.loadedOnce&&(this.waitUntil||(this.waitUntil=e+800),e<this.waitUntil))return;let r=this.rig.pose,a=this.post,o=this.motionBudget&&this.city.optimized&&!this.manual&&this.tier==="mini"&&!a.aoOn&&!a.reflOn&&!a.dofMax&&!a.edgeK&&!this.pxBudget&&Math.min(a.w,a.h)>=240,l=this.travelBudget.update(r,e,this.scale,o);this.coarseShadow=l<1;let c=this.submit.start(n),u=l+"|"+[r.x,r.z,r.dist,r.az,r.tilt,this.rig.focus.y].map(A=>A.toFixed(3)).join(",")+[this.lightRevision,this.city.built,this.city.pending,s.aspect,this.canvas.width,this.canvas.height,this.scale,this.tier].join("/"),f=this.city.breeze&&r.dist<420&&!this.manual&&this.city.canopy?.main.some(A=>A.level<2&&A.mesh.visible);if(this.lastDraw===u&&!this.sDirty&&!(f&&Math.floor(this.time*15)!==this.windTick&&this.skyReady()))return;this.windTick=Math.floor(this.time*15),this.lastDraw=u,this.shadow(),this.reflect();let h=Math.round(a.w*l),d=Math.round(a.h*l),m=Number.isFinite(this.priorAz)&&Math.abs(this.priorAz-r.az)>1e-5;this.priorAz=r.az,this.sampleFilter&&this.city.fastView&&this.tier==="mini"&&!a.samples&&!a.reflOn&&!this.manual&&r.dist>1200&&m&&(l<1||h*d<36e4||this.frameMs>45)&&this.city.filterSamples(s,h,d,c);let g=K.uPx.value;l<1&&(K.uPx.value=g*a.h/d,K.uRes.value.set(h,d));try{a.render(this.scene,s,{night:this.night,soft:this.soft,dist:this.rig.pose.dist,time:e/1e3,expo:this.exposure,flash:this.flash},h,d)}finally{l<1&&(K.uPx.value=g,K.uRes.value.set(a.w,a.h))}if(this.submit.finish(performance.now()-n),this.onPresented?.(),(f||this.animateSky||this.animateMotion)&&!this.skyFence){let A=this.r.getContext();this.skyFence=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0)}}onPresented;waitingForBootGPU=!1;manual=!1;start(){let t=performance.now(),e=0,n=0,s=()=>{if(requestAnimationFrame(s),document.hidden||this.manual||this.waitingForBootGPU){t=performance.now(),e=n=0;return}let r=performance.now(),a=r-t;t=r;let o=Math.min(.34,a/1e3);e+=a,n++,e>500&&(this.fps=n*1e3/e,this.frameMs=e/n,e=0,n=0,(this.rig.drift||this.rig.pose.dist!==this.rig.goal.dist)&&this.adapt(r)),this.frame(o,r)};s()}cap=1;capUntil=0;raisedAt=0;dire=0;adapt(t){if(!this.auto||t<this.settle||this.city.pending>6)return;let e=lr[this.tier],n=Ml.indexOf(this.tier);this.frameMs>20?(this.slow+=this.frameMs>45?2:1,this.fast=0):this.frameMs<17.6?(this.fast++,this.slow=Math.max(0,this.slow-1)):(this.slow=Math.max(0,this.slow-1),this.fast=0),t>this.capUntil&&(this.cap=1),this.slow>=5?(this.slow=0,t-this.raisedAt<9e3&&(this.cap=this.scale-.1,this.capUntil=t+18e4),this.scale>e.minScale+.01?(this.scale=Math.max(e.minScale,this.scale-.1),this.settle=t+1500,this.resize()):n>0&&this.frameMs>36&&++this.dire>=3&&(this.dire=0,this.ceiling=n-1,this.apply(Ml[n-1]))):this.fast>=24&&(this.fast=0,this.dire=0,this.scale<Math.min(1,this.cap)-.01?(this.scale=Math.min(1,this.scale+.1),this.raisedAt=t,this.settle=t+1500,this.resize()):this.scale>=.99&&n<this.ceiling&&this.apply(Ml[n+1]))}};var Qh=[{id:"panorama",n:"Кореновск",name:"Korenovsk",x:260,z:-460,dist:3260,az:225,tilt:48,icon:"city",alias:"korenovsk",t:"С северо-запада на восток карту пересекает Бейсужёк Левый. Отыщи в зелени на противоположных берегах группы домов и соединяющие их дороги.",en:"The Beysuzhyok Levy crosses the map from the northwest towards the east. Find the houses on both banks and the roads between them.",group:["Город","City"],anchor:null,phone:{x:260,z:-460,az:225,tilt:52,dist:4857}},{id:"park",n:"Школьный парк",name:"School Park",x:-104,z:-1644,dist:628,az:176,tilt:41,icon:"tree",alias:"",t:"Начнём со Школьного парка. Совсем рядом с ним находится храм Саввы Освященного. От парка до ближайшего изгиба реки несколько улиц.",en:"Start in School Park near the Church of St Sabbas. A few streets separate the park from the nearest bend of the river.",group:["Ландшафт","Landscape"],anchor:[-104,-1644],phone:{x:-104,z:-1644,az:176,tilt:45,dist:936}},{id:"river",n:"Бейсужёк Левый",name:"Beysuzhyok Levy River",x:194,z:-880,dist:1550,az:356,tilt:55,icon:"river",alias:"",t:"С этого ракурса видно, как широкая полоса воды разделяет улицы Кореновска. Веди камеру на восток по изгибу берега к мосту.",en:"From this angle the water forms a wide break between the streets. Follow the curve of the bank east to the bridge.",group:["Ландшафт","Landscape"],anchor:[194,-880],phone:{x:194,z:-880,az:356,tilt:59,dist:2310}},{id:"bridge",n:"Восточная переправа",name:"Eastern crossing",x:2113,z:-562,dist:889,az:114,tilt:37,icon:"bridge",alias:"",t:"Мост даёт удобный ориентир. Посмотри вдоль дороги, затем повернись к реке. Вдали на южном берегу находится стадион сахарного завода.",en:"Use the bridge to get your bearings. Follow the road, then turn to the river. The sugar factory stadium lies on the south side.",group:["Ландшафт","Landscape"],anchor:[2113,-562],phone:{x:2113,z:-562,az:114,tilt:41,dist:1325}},{id:"stadium",n:"Стадион сахарного завода",name:"Sugar factory stadium",x:2427,z:406,dist:778,az:169,tilt:44,icon:"stadium",alias:"",t:"У стадиона сравни длину игрового поля с соседними участками. Дальше маршрут идёт на запад, к культурному центру города.",en:"Compare the length of the playing field with the neighbouring plots. From the stadium the tour heads west to the cultural centre.",group:["Ландшафт","Landscape"],anchor:[2427,406],phone:{x:2427,z:406,az:169,tilt:48,dist:1159}},{id:"palace",n:"Районный центр культуры",name:"District cultural centre",x:-440,z:50,dist:250,az:60,tilt:36,icon:"museum",alias:"",t:"Отсюда до Владимирского храма совсем недалеко. Найди направление на юг и посмотри вдоль улиц к следующему кварталу.",en:"The Church of St Vladimir is a short distance away. Face south and look along the streets towards the next block.",group:["Ориентиры","Landmarks"],anchor:[-440,50],phone:{x:-440,z:50,az:60,tilt:40,dist:372}},{id:"church",n:"Храм князя Владимира",name:"Church of St Vladimir",x:-527,z:342,dist:250,az:133,tilt:36,icon:"church",alias:"церковь храм church",t:"Поднимись чуть выше куполов. Со стороны храма видно, как близко друг к другу расположены крупные здания в центре города.",en:"Rise just above the domes. The view from the church shows how closely the largest buildings in the centre are grouped together.",group:["Ориентиры","Landmarks"],anchor:[-527,342],phone:{x:-527,z:342,az:133,tilt:40,dist:372}},{id:"station",n:"Станция Кореновск",name:"Korenovsk station",x:1282,z:537,dist:250,az:206,tilt:36,icon:"train",alias:"станция вокзал railway station",t:"В конце маршрута посмотри вдоль рельсов. Затем отдали камеру, пока за прямыми улицами вновь не появится вода Бейсужка.",en:"Look along the rails at the end of the tour. Pull back until the water of the Beysuzhyok appears beyond the straight streets.",group:["Ориентиры","Landmarks"],anchor:[1282,537],phone:{x:1282,z:537,az:206,tilt:40,dist:372}}];var zh=Object.fromEntries(Qh.map(i=>[i.n,i.name]));Object.assign(zh,{"Чёрное море":"Black Sea","Азовское море":"Sea of Azov",Курджипс:"Kurdzhips",Дооб:"Doob",Тешебс:"Teshebs",Вулан:"Vulan","Ахтанизовский лиман":"Akhtanizovsky Lagoon"});var vA=Object.fromEntries(Qh.map(i=>[i.n,i.alias||""])),B2=Object.fromEntries([..."абвгдеёжзийклмнопрстуфхцчшщъыьэюя"].map((i,t)=>[i,["a","b","v","g","d","e","yo","zh","z","i","y","k","l","m","n","o","p","r","s","t","u","f","kh","ts","ch","sh","shch","","y","","e","yu","ya"][t]]));function Hl(i){return i.replace(/[а-яёë]+/gi,t=>{let e=[...t.toLowerCase().replaceAll("ë","ё")],n=t.length>1&&t.toUpperCase()===t;return e.map((s,r)=>{let a=s==="е"&&(!r||"аеёиоуыэюяьъ".includes(e[r-1]))?"ye":B2[s];return n?a.toUpperCase():t[r]!==t[r].toLowerCase()?a.charAt(0).toUpperCase()+a.slice(1):a}).join("")})}var xA={__proto__:null,улица:"Street",переулок:"Lane",шоссе:"Highway",бульвар:"Boulevard",площадь:"Square",проспект:"Avenue",проезд:"Drive",набережная:"Embankment",тупик:"Cul-de-sac",микрорайон:"District",остров:"Island",парк:"Park",сквер:"Park",район:"District",мост:"Bridge",озеро:"Lake",лиман:"Liman",протока:"Channel",бухта:"Bay",мыс:"Cape",залив:"Bay"};function F2(i){if(Object.hasOwn(zh,i))return zh[i];let t=i.trim().split(/\s+/);if(t.length>1){let e=xA[t[0].toLowerCase()],n=xA[t.at(-1).toLowerCase()];if(e||n)return Hl((e?t.slice(1):t.slice(0,-1)).join(" "))+" "+(e||n)}return Hl(i)}var Gl=i=>i.toLowerCase().replace(/[ёë]/g,"е").replace(/['’ʼъь]/g,"").replace(/[^a-zа-я0-9]+/g," ").trim();function kh(i){let t=F2(i.n),e=[i.n,t,Hl(i.n),Hl(Gl(i.n)),Object.hasOwn(vA,i.n)?vA[i.n]:""].map(Gl);return{...i,en:t,key:e[0],search:e.join(" ")}}function yA(i,t,e=10){let n=Gl(t),s=n.split(" "),r=new Set,a=[];for(let o of i){if(r.has(o.key)||!s.every(f=>o.search.includes(f)))continue;let l=new Set(o.search.split(" ")),c=o.key===n||Gl(o.en)===n?0:s.every(f=>l.has(f))?1:s.every(f=>[...l].some(h=>h.startsWith(f)))?2:3;o.id&&(c-=5),{panorama:["кореновск","korenovsk"],park:["школьный парк","school park"],river:["бейсужёк левый","beysuzhyok levy river"],bridge:["восточная переправа","eastern crossing"],stadium:["стадион сахарного завода","sugar factory stadium"],palace:["районный центр культуры","district cultural centre"],church:["храм князя владимира","church of st vladimir"],station:["станция кореновск","korenovsk station"]}[o.id]?.includes(n)&&(c=-12),r.add(o.key),a.push({item:o,rank:c})}return a.sort((o,l)=>o.rank-l.rank).slice(0,e).map(o=>o.item)}var _A="living-city.korenovsk.language";var un=[{id:"panorama",n:"Кореновск",name:"Korenovsk",x:260,z:-460,dist:3260,az:225,tilt:48,icon:"city",alias:"korenovsk",t:"С северо-запада на восток карту пересекает Бейсужёк Левый. Отыщи в зелени на противоположных берегах группы домов и соединяющие их дороги.",en:"The Beysuzhyok Levy crosses the map from the northwest towards the east. Find the houses on both banks and the roads between them.",group:["Город","City"],anchor:null,phone:{x:260,z:-460,az:225,tilt:52,dist:4857}},{id:"park",n:"Школьный парк",name:"School Park",x:-104,z:-1644,dist:628,az:176,tilt:41,icon:"tree",alias:"",t:"Начнём со Школьного парка. Совсем рядом с ним находится храм Саввы Освященного. От парка до ближайшего изгиба реки несколько улиц.",en:"Start in School Park near the Church of St Sabbas. A few streets separate the park from the nearest bend of the river.",group:["Ландшафт","Landscape"],anchor:[-104,-1644],phone:{x:-104,z:-1644,az:176,tilt:45,dist:936}},{id:"river",n:"Бейсужёк Левый",name:"Beysuzhyok Levy River",x:194,z:-880,dist:1550,az:356,tilt:55,icon:"river",alias:"",t:"С этого ракурса видно, как широкая полоса воды разделяет улицы Кореновска. Веди камеру на восток по изгибу берега к мосту.",en:"From this angle the water forms a wide break between the streets. Follow the curve of the bank east to the bridge.",group:["Ландшафт","Landscape"],anchor:[194,-880],phone:{x:194,z:-880,az:356,tilt:59,dist:2310}},{id:"bridge",n:"Восточная переправа",name:"Eastern crossing",x:2113,z:-562,dist:889,az:114,tilt:37,icon:"bridge",alias:"",t:"Мост даёт удобный ориентир. Посмотри вдоль дороги, затем повернись к реке. Вдали на южном берегу находится стадион сахарного завода.",en:"Use the bridge to get your bearings. Follow the road, then turn to the river. The sugar factory stadium lies on the south side.",group:["Ландшафт","Landscape"],anchor:[2113,-562],phone:{x:2113,z:-562,az:114,tilt:41,dist:1325}},{id:"stadium",n:"Стадион сахарного завода",name:"Sugar factory stadium",x:2427,z:406,dist:778,az:169,tilt:44,icon:"stadium",alias:"",t:"У стадиона сравни длину игрового поля с соседними участками. Дальше маршрут идёт на запад, к культурному центру города.",en:"Compare the length of the playing field with the neighbouring plots. From the stadium the tour heads west to the cultural centre.",group:["Ландшафт","Landscape"],anchor:[2427,406],phone:{x:2427,z:406,az:169,tilt:48,dist:1159}},{id:"palace",n:"Районный центр культуры",name:"District cultural centre",x:-440,z:50,dist:250,az:60,tilt:36,icon:"museum",alias:"",t:"Отсюда до Владимирского храма совсем недалеко. Найди направление на юг и посмотри вдоль улиц к следующему кварталу.",en:"The Church of St Vladimir is a short distance away. Face south and look along the streets towards the next block.",group:["Ориентиры","Landmarks"],anchor:[-440,50],phone:{x:-440,z:50,az:60,tilt:40,dist:372}},{id:"church",n:"Храм князя Владимира",name:"Church of St Vladimir",x:-527,z:342,dist:250,az:133,tilt:36,icon:"church",alias:"церковь храм church",t:"Поднимись чуть выше куполов. Со стороны храма видно, как близко друг к другу расположены крупные здания в центре города.",en:"Rise just above the domes. The view from the church shows how closely the largest buildings in the centre are grouped together.",group:["Ориентиры","Landmarks"],anchor:[-527,342],phone:{x:-527,z:342,az:133,tilt:40,dist:372}},{id:"station",n:"Станция Кореновск",name:"Korenovsk station",x:1282,z:537,dist:250,az:206,tilt:36,icon:"train",alias:"станция вокзал railway station",t:"В конце маршрута посмотри вдоль рельсов. Затем отдали камеру, пока за прямыми улицами вновь не появится вода Бейсужка.",en:"Look along the rails at the end of the tour. Pull back until the water of the Beysuzhyok appears beyond the straight streets.",group:["Ориентиры","Landmarks"],anchor:[1282,537],phone:{x:1282,z:537,az:206,tilt:40,dist:372}}];var Wl=Bt;sr[In.id]=Wl.climate;document.body.dataset.engine="4.10";document.body.dataset.region=Wl.zone;var Ot=i=>document.querySelector(i),da=document.documentElement,EA=Ot("#map"),D2=Ot("#boot"),kn=Ot("#drawer"),ui=Ot("#query"),Ii=5;document.body.dataset.stage=Ii;var ua=new URL(location.href),De=ua.searchParams,ji=matchMedia("(prefers-reduced-motion: reduce)"),L2=()=>da.lang==="ru",Zt=(i,t)=>L2()?i:t,MA={dome:"M2 19h20M3 16a9 9 0 0 1 18 0ZM6 16v3m12-3v3",stadium:"M2 8q10-8 20 0v9q-10 7-20 0zM2 8q10 8 20 0M5 10v8m14-8v8M9 12v8m6-8v8",wheel:"M6 22l6-12 6 12M12 2a8 8 0 1 1-0.01 0M12 2v8m-8 0h16",torch:"M11 22 8 11h8l-3 11zM8 9Q5 6 11 2q-1 5 5 3l-1 4Z",house:"M3 11 12 3 21 11M5 10v11h14V10M10 21v-7h4v7",tour:"M5 5a2 2 0 1 1 4 0 2 2 0 1 1-4 0M9 5h6a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h10m-3-3 3 3-3 3",focus:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0",church:"M12 2v5M10 4h4M7 12l5-5 5 5v9H7zM10 21v-5h4v5M7 13l-4 3v5h18v-5l-4-3",dunes:"M2 17c6-1 7-10 12-10 3 0 5 5 8 6M2 20h20M12 12c3 0 4 3 9 4",sun:"M6 13a6 6 0 0 1 12 0M12 2v2M4 5l2 2M20 5l-2 2M2 16q3-2 6 0t6 0 7 0M4 20h16",promenade:"M4 21V10a8 8 0 1 1 16 0v11M8 21V10a4 4 0 1 1 8 0v11M2 21h7M15 21h7",anchor:"M12 9v12M8 11h8M3 15c2 8 16 8 18 0M3 15l4 2m14-2-4 2M15 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0",museum:"M2 9h20L12 3 2 9M4 20h16M6 11v7m6-7v7m6-7v7",compass:'<path d="M12 2 17 20 12 16 7 20Z" fill="#db7245" stroke="none"/><path d="M12 3 12 16 7 20Z" fill="#143630" stroke="none"/>',plus:"M5 12h14M12 5v14",minus:"M5 12h14",up:"M5 15l7-7 7 7",down:"M5 9l7 7 7-7",right:"M9 5l7 7-7 7",x:"M6 6l12 12M18 6 6 18",info:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6m0-10v.6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",list:"M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1",link:"M10 14l4-4M7 12l-2 2a4 4 0 0 0 6 6l2-2m4-6 2-2a4 4 0 0 0-6-6l-2 2",label:"M3 4h9l9 9-8 8-10-10ZM7 8h.1",mountain:"M2 19 10 5 18 19ZM13 10l3-3 6 12h-4M7 11l3 2 2-3",river:"M2 7q3-3 6 0t6 0 7 0M2 12q3-3 6 0t6 0 7 0M2 17q3-3 6 0t6 0 7 0",tree:"M12 2 5 12h3l-5 6h18l-5-6h3ZM12 18v4",gorge:"M2 3h6l2 6-4 5 2 7H2m20-18h-6l-2 8 4 4-2 6h6",bridge:"M2 15h20M6 19V5m12 14V5M2 12l4-5q6 9 12 0l4 5M10 12v3m4-3v3",city:"M2 20h20M4 20V9h6V4h10v16M7 13h.1M7 16h.1M13 8h.1M17 8h.1M13 12h.1M17 12h.1M13 16h.1M17 16h.1",train:"M6 21l3-4m9 4-3-4M5 6q0-3 3-3h8q3 0 3 3v9q0 2-2 2H7q-2 0-2-2ZM5 11h14M12 3v8M9 14h.1M15 14h.1",pin:"M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0"};function fa(i="pin"){return'<svg class="line" aria-hidden="true" viewBox="0 0 24 24">'+(i==="compass"?MA.compass:'<path d="'+MA[i]+'"/>')+"</svg>"}for(let i of document.querySelectorAll("[data-icon]"))i.insertAdjacentHTML("afterbegin",fa(i.dataset.icon));var bA={prev:["Предыдущий вид","Previous view"],next:["Следующий вид","Next view"],home:["К первому виду","Return to first view"],lang:["Переключить на английский","Switch to Russian"],places:["Поиск места","Search places"],info:["О карте","About the map"],close:["Закрыть","Close"],north:["Повернуть на север","Face north"],in:["Приблизить","Zoom in"],out:["Отдалить","Zoom out"],tiltUp:["Посмотреть сверху","Look down"],tiltDown:["Опустить камеру","Lower camera"],link:["Скопировать ссылку на вид","Copy view link"],labels:["Подписи на карте","Map labels"],map:["Трёхмерная карта. Стрелки для перемещения, Q и E для поворота, R и F для наклона.","3D map. Arrow keys to pan, Q and E to rotate, R and F to tilt."]},hi=(i,t)=>'<a target="_blank" rel="noopener noreferrer" href="'+i+'">'+t+"</a>";function wA(){for(let i of document.querySelectorAll("[data-ru]"))i.textContent=i.dataset[da.lang];for(let[i,t]of Object.entries(bA)){let e=Ot("#"+i);e.title=Zt(...t),e.setAttribute("aria-label",e.title)}ui.placeholder=Zt("Место или улица","Place or street"),ui.setAttribute("aria-label",ui.placeholder),Ot("#lang").textContent=Zt("EN","RU"),Ot("#osm").textContent=Zt("© Участники OpenStreetMap","© OpenStreetMap contributors"),Ot("#explain").innerHTML=[Zt("Карта Кореновска. Автор — ","A map of Korenovsk by ")+hi(In.by.url,Zt("Алан Кодзаев","Alan Kodzaev"))+". "+Zt("Создана на основе ","Based on ")+hi("https://github.com/RealMithrandir/living-boston","Living Boston")+" · "+hi("https://world.pja.fyi/","Living World"),Zt("Перетаскивай карту мышью или пальцем. Колесо и щипок меняют масштаб. Правой кнопкой или двумя пальцами можно повернуть и наклонить вид. Компас возвращает север вверх.","Drag with the mouse or one finger to pan. Scroll or pinch to zoom. Right-drag or use two fingers to rotate and tilt. Tap the compass to face north."),Zt("Клавиши со стрелками перемещают карту. Q и E поворачивают камеру, R и F меняют наклон. Для поиска нажми /, для возврата к обзору — Home.","Pan with arrow keys. Use Q and E to turn, R and F to tilt, / to search and Home for the opening view."),Zt("Карта охватывает 8 × 8 км. Берега, дороги и застройка следуют карте OpenStreetMap.","The map covers 8 × 8 km. Banks, roads and buildings follow OpenStreetMap."),Zt("Шаг модели поверхности около 30 м. Крыши и кроны могут влиять на рельеф. Границы и глубина водоёмов условны.","Surface samples are about 30 m apart. Roofs and tree cover can affect the terrain. Water margins and levels are approximate."),Zt("Это художественная карта. Она не предназначена для навигации.","This illustrated map is for exploration only. Do not use it for navigation."),Zt("Вид «Ближе» показывает детали. Облик зданий, рисунок фасадов и световые эффекты стилизованы.","Closer reveals architectural details. Building shapes, façade patterns and lighting are stylised."),Zt("В экскурсии нажми на номер, чтобы открыть список остановок. Листай карточку влево и вправо или пользуйся стрелками. Нажатие на паузу останавливает перелёт. Перетаскивание карты даёт осмотреться.","In the tour, tap the stop number to open the list. Swipe the card or use the arrow keys. Pause holds the flight. Drag the map to look around."),Zt("Переключай 8 видов стрелками над заголовком или открой список «Все места».","Use the arrows above the title to switch between 8 views, or open All places."),Zt("Берега, улицы и здания","Shorelines, streets and buildings")+" · "+hi("https://www.openstreetmap.org/copyright",Zt("© Участники OpenStreetMap","© OpenStreetMap contributors"))+" · "+hi("https://opendatacommons.org/licenses/odbl/1-0/","ODbL 1.0")+" · "+hi("https://download.geofabrik.de/russia/south-fed-district.html","Geofabrik")+" · 29.12.2026.",Zt("Рельеф","Terrain")+" · "+hi("https://registry.opendata.aws/copernicus-dem/","Copernicus DEM GLO-30")+" · 30.12.2026. Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.",Zt("Часы показывают время Кореновска (МСК). Восход и заход рассчитаны для открытого горизонта. Ночная подсветка улиц, мостов и зданий условная.","The clock uses Korenovsk time (MSK). Sunrise and sunset assume a clear horizon. Street, building and bridge lights are illustrative."),Zt("В режиме «Сейчас» можно подключить погоду для центра Кореновска. Модель обновляется по запросу карты каждые 10 минут. Через 45 минут данные устаревают. Без связи сохраняется местное время, погода условная.","In Now mode you can enable modelled weather for Korenovsk. The map checks every 10 minutes and discards data after 45 minutes. Offline, the local clock continues with simulated weather."),hi("https://open-meteo.com/",Zt("Погода от Open-Meteo","Weather by Open-Meteo"))+" · "+hi("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")+" · "+Zt("Эффекты осадков и ветра смоделированы.","Wind and precipitation effects are simulated."),Zt("Движение смоделировано. Люди, поезд и машины следуют линиям OpenStreetMap.","Movement is simulated. People, the train and cars follow OpenStreetMap paths and roads."),hi("https://www.openstreetmap.org/#map=15/45.4635863/39.4487565",Zt("Место на OpenStreetMap","View on OpenStreetMap"))].filter((i,t)=>!(Ii<5&&t===7||Ii<4&&t===6||Ii<3&&t===14)).map(i=>"<p>"+i+"</p>").join("")}wA();async function P2(){let i=new kl(EA,!0,!0,!0),{city:t,rig:e}=i;i.setQuality(["mini","low","medium","high"].includes(De.get("quality"))?De.get("quality"):"auto"),i.panorama=new URLSearchParams(location.search).get("panorama")!=="0",t.detailRange=6550,t.onTilePlan=zn.plan,e.minDist=142,t.reflectInland=!0;let[,n]=await Promise.all([rd(i,ji,zn,{...Wl,ground:It,habitats:Tt}),zn("/city/places.json").then(B=>B.json())]),s,r=Ii<5?-1:ld(De),a=De.get("auto")!=="0",o=aA(i,ji,ua,()=>kn.close()),l=pd(i,o),c=[...n.poi,...n.places,...n.streets.map(([B,H,et])=>({n:B,x:H,y:et}))].filter(B=>Math.abs(B.x)<3610&&Math.abs(B.y)<3610),u=un.map(kh).concat(c.map(B=>kh({...B,z:-B.y}))),f=B=>un.find(H=>H.id===B),h=f(De.get("view"))||un[0],d=!1,m=!0,g=h.id==="panorama"&&De.get("facing")==="west",A=!1,p=B=>A&&Math.hypot(B.x-h.x,B.z-h.z)<500?xs[h.id][6]:0;e.focusHeight=B=>t.height(B.x,B.z)+p(B);let V=B=>{if(A&&B.id===h.id){let xt=md(B.id);if(s?.active&&innerWidth>=innerHeight){let[jt,kt]=xs[B.id],Pt=innerHeight<=510?1.31:innerWidth/innerHeight<1.45?1.33:1.16;return{...xt,x:jt,z:kt,dist:xt.dist*Pt}}return xt}if(g&&B.id==="panorama")return innerWidth<innerHeight?{...B.phone,az:270}:{...In.view.open,az:270};let{x:H,z:et,az:J=340,tilt:lt=41,dist:Gt=890}=B;return innerWidth<innerHeight&&B.phone?{...innerHeight<=690&&B.compact?B.compact:B.phone}:innerHeight<=510&&B.landscape?{...B.landscape}:{x:H,z:et,dist:Gt,az:J,tilt:lt}},y=B=>Zt(B.n,B.name||B.en);function x(){s?.write(),De.has("ride")&&A&&(A=!1,T()),A?De.set("detail","1"):De.delete("detail"),h.id?De.set("view",h.id):De.delete("view"),De.set("lang",da.lang),g?De.set("facing","west"):De.delete("facing");try{history.replaceState(null,"",ua.href)}catch{}}function _(B,H=!1){H||ji.matches?(e.snap(B),e.focusY=t.height(e.pose.x,e.pose.z)+p(B),e.update(0)):e.flyTo(B,s?.active?Math.min(3.9,1.65+Math.abs(Math.log(B.dist/e.pose.dist))*.36+Math.hypot(B.x-e.pose.x,B.z-e.pose.z)/2100):1.05)}let M=Nd(i,o,ji,De,(B,H)=>{s?.dismiss(),x(),d=!0,document.body.classList.add("free-explore"),_(B,H),(H||ji.matches)&&(e.focusY=v.aim.y,e.update(0))},()=>{d=!0,T()},()=>{d&&(Ot("#overview").hidden=!1),x()}),{sim:v}=M;function E(B,H=!1,et=!1,J=!1,lt=!1){lt||s?.dismiss(),M.hide(),v.stop(),document.body.classList.remove("free-explore"),e.minDist=142,A=Ii>=4&&J&&Object.hasOwn(xs,B.id),e.minDist=A?22:142,g=et&&B.id==="panorama",o.hide(),kn.open&&kn.close(),d=!1,h=B,x(),T(),_(V(B),H)}function S(){Ot("#tourentry").hidden=Ii<5||!!ui.value.trim();let B=Ot("#results");B.replaceChildren(),kn.scrollTop=0;let H=ui.value.trim()?yA(u,ui.value,40):un;for(let et of H){let J=document.createElement("button");J.type="button",et.id&&(J.dataset.view=et.id),J.innerHTML=fa(et.icon),J.append(y(et)),J.insertAdjacentHTML("beforeend",fa("right")),et.id===h.id&&et.id&&(J.className="selected"),J.onclick=()=>E(f(et.id)||et),B.append(J)}if(!H.length){let et=document.createElement("p");et.textContent=Zt("Место не найдено","No results"),B.append(et)}}function R(B){s?.pause(),M.hide(),o.hide();let H=B!=="about";Ot("#heading").textContent=H?Zt("Места","Places"):Zt(...bA.info),Ot("#menu").hidden=!H,Ot("#about").hidden=H,ui.value="",S(),kn.showModal(),(B==="search"?ui:Ot("#close")).focus({preventScroll:!0}),kn.scrollTop=0}function T(){Ot("#tourstart").hidden=Ii<5||h.id!=="panorama"||g;let B=un.indexOf(h);Ot("#steps").hidden=B<0,Ot("#position").textContent=String(B+1).padStart(2,"0")+" / "+un.length,document.title=h.id==="panorama"?Zt("Живой Кореновск","Living Korenovsk"):y(h)+" · "+Zt(In.name,In.nameEn),Ot("#where").textContent=g?Zt("Вид на запад","Looking west"):y(h),Ot("#category").textContent=h.group?Zt(...h.group):"OpenStreetMap",Ot("#description").textContent=h.t?Zt(h.t,h.en):(t.meta.lat0-h.z/t.meta.mLat).toFixed(5)+"° "+Zt("с. ш.","N")+"   ·   "+(t.meta.lon0+h.x/t.meta.mLon).toFixed(5)+"° "+Zt("в. д.","E"),Ot("#overview").hidden=h.id==="panorama"&&!d&&!g,Ot("#link").hidden=!h.id,g&&(Ot("#description").textContent=Zt(h.t,h.en));let H=Ot("#detail");H.hidden=Ii<4||!Object.hasOwn(xs,h.id),document.body.classList.toggle("has-detail",!H.hidden),H.textContent=A?Zt("Дальше","Wider"):Zt("Ближе","Closer"),H.setAttribute("aria-pressed",String(A)),A&&(Ot("#category").textContent=Zt("Условная модель","Illustrative model"),Ot("#description").textContent=Zt(...xs[h.id].slice(7))),j(),G()}for(let[B,H]of[["prev",-1],["next",1]])Ot("#"+B).onclick=()=>E(un[(un.indexOf(h)+H+un.length)%un.length]);Ot("#detail").onclick=()=>E(h,!1,!1,!A),Ot("#close").onclick=()=>kn.close(),kn.onclick=B=>{let H=kn.getBoundingClientRect();B.target===kn&&(B.clientX<H.left||B.clientX>H.right||B.clientY<H.top||B.clientY>H.bottom)&&kn.close()},ui.oninput=S,ui.onkeydown=B=>{B.key==="Enter"&&(B.preventDefault(),Ot("#results button")?.click())},Ot("#places").onclick=()=>R("search"),Ot("#all").onclick=()=>R("list"),Ot("#info").onclick=()=>R("about"),Ot("#lang").onclick=()=>{da.lang=Zt("en","ru");try{localStorage.setItem(_A,da.lang)}catch{}wA(),o.refresh(),M.paint(),x(),T(),s.paint()};let U=()=>E(un[0]);Ot("#overview").onclick=U,Ot("#home").onclick=U;let k;Ot("#link").onclick=async()=>{let B=!1;try{await navigator.clipboard.writeText(ua.href),B=!0}catch{}let H=Ot("#toast");H.hidden=!1,H.textContent=B?Zt("Ссылка на вид скопирована","View link copied"):ua.href,clearTimeout(k),k=setTimeout(()=>H.hidden=!0,3200)},Ot("#labels").onclick=()=>{Ot("#labels").setAttribute("aria-pressed",String(m=!m)),G()};let I=()=>{s?.manual(),d=!0,Ot("#overview").hidden=!1};e.onUser=()=>{v.manual(),v.waiting&&!e.fly&&v.stop(),I()};let Q=B=>{v.manual(),I(),v.active?Object.assign(e.goal,B):_({...e.goal,...B})};Ot("#north").onclick=()=>Q({az:0}),Ot("#in").onclick=()=>Q({dist:Math.max(e.minDist,e.goal.dist*.72)}),Ot("#out").onclick=()=>Q({dist:Math.min(6400,e.goal.dist/.72)}),Ot("#tiltUp").onclick=()=>Q({tilt:Math.min(89,e.goal.tilt+12)}),Ot("#tiltDown").onclick=()=>Q({tilt:Math.max(14,e.goal.tilt-12)}),addEventListener("keydown",B=>{kn.open||B.target.matches("input")||(B.key==="/"&&(B.preventDefault(),R("search")),B.key==="Home"&&U())}),addEventListener("resize",()=>{v.active?_(v.framing(),!0):d||_(V(h),!0),j(),G()});let O=un.filter(B=>B.anchor).map(B=>{let H=document.createElement("button");return H.className="pin",H.dataset.pin=B.id,H.onclick=()=>E(B),Ot("#pins").append(H),{v:B,el:H}}),L=new z;function j(){for(let B of O){let H=B.el;H.innerHTML=fa(B.v.icon),H.append(y(B.v)),H.hidden=!1,H.classList.toggle("active",B.v.id===h.id||h.id==="panorama"&&B.v.id==="waterfront"),B.w=H.offsetWidth,B.h=H.offsetHeight}}function G(){if(s?.active||A||!m||v.active){for(let lt of O)lt.el.hidden||(lt.el.hidden=!0);return}let B=innerWidth,H=innerHeight,et=Ot("#tools").getBoundingClientRect(),J=["#moveopen","#home","nav","#tools","#caption","footer","#atmos"].map(lt=>Ot(lt).getBoundingClientRect()).filter(lt=>lt.width);for(let lt of[...O].sort((Gt,xt)=>+(xt.v.id===h.id)-+(Gt.v.id===h.id))){let{el:Gt,v:xt}=lt,[jt,kt]=xt.anchor;L.set(jt,t.height(jt,kt)+1,kt).project(e.cam);let Pt=B*(L.x+1)/2,$t=H*(1-L.y)/2,xe=h.id==="panorama"&&!d,Le=e.pose.dist<1030&&h.id&&h.id!==xt.id&&!d,me=et&&$t+4>=et.top-9&&$t-lt.h-23<=et.bottom+9?et.left-12:B-10,Re=Pt-lt.w/2,de=Math.min(lt.w/2-9,Math.max(-lt.w/2+9,Re-Math.max(10,Math.min(Re,me-lt.w))));Gt.style.setProperty("--pin",Math.round(lt.w/2+de)+"px");let at=Math.round(Pt-lt.w/2-de),ht=Math.round($t-lt.h-23),At=at+lt.w,F=ht+lt.h+26;Gt.hidden=A||h.id===xt.id||Le||!m||xe&&!un.slice(1).map(zt=>zt.id).includes(xt.id)||Math.abs(L.z)>1||at<8||At>B-8||ht<8||F>H-9||J.some(zt=>at<zt.right+9&&At>zt.left-9&&ht<zt.bottom+9&&F>zt.top-9),Gt.hidden||(Gt.style.transform="translate("+at+"px,"+ht+"px)",J.push({left:at,top:ht,right:At,bottom:F}))}}Ot("#west").onclick=()=>E(un[0],!1,!0),s=cd({engine:i,reduced:ji,q:De,visit:(B,H)=>E(f(B.id),H,B.shot==="west",B.shot==="close",!0),sync:x,share:Ot("#link").onclick,tr:Zt,svg:fa,warm:zn.warm}),Ot("#tourstart").onclick=Ot("#tourentry").onclick=()=>{s.go(0,!ji.matches),Ot("#tourplay").focus({preventScroll:!0})};let Z=De.get("ride");r>=0&&!Object.hasOwn(jn,Z)?(De.delete("ride"),s.go(r,a&&!ji.matches,!0)):E(h,!0,g,!Z&&De.get("detail")==="1"),Object.hasOwn(jn,Z)?M.start(Z,!0):Z&&(De.delete("ride"),x()),document.fonts.ready.then(()=>{j(),G()}),EA.addEventListener("webglcontextlost",()=>window.bootFailure(!0));let tt=new qt,dt=performance.now();do{if(e.update(.1),i.frustum.setFromProjectionMatrix(tt.multiplyMatrices(e.cam.projectionMatrix,e.cam.matrixWorldInverse)),t.update(e.cam,i.frustum,e.focus,8),t.loadedOnce&&t.pending===0&&t.inflight===0&&t.queue.length===0)break;await t.waitForBatch()}while(performance.now()-dt<3200);De.has("inspect")&&(window.__locality={tour:s,buildings:l,engine:i,sim:v,travel:M,air:o,U:K,city:t,rig:e,select:E,views:un,index:u,pose:V,get current(){return h}});let wt=Ot("#scale"),P="";i.onFrame.push(()=>{let B=e.pose.dist,H=[e.pose.x,e.pose.z,e.pose.az,e.pose.tilt,e.pose.dist,e.focus.y,innerWidth,innerHeight,document.body.className,d].join("/");P!==H&&(P=H,Ot("#north svg").style.transform="rotate("+-e.pose.az+"deg)",G());let et=[1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].filter(lt=>lt/i.mpp<115).at(-1)||1,J=et>=1e3?et/1e3+Zt(" км"," km"):et+Zt(" м"," m");wt.textContent!==J&&(wt.innerHTML="<span>"+J+"</span>"),wt.style.width=et/i.mpp+"px"}),await new Promise(B=>requestAnimationFrame(B)),new URLSearchParams(location.search).has("inspect")&&(window.__locality={...window.__locality||{},engine:i,rig:e,city:t,U:K,profile:Wl}),ad(i,D2,()=>document.body.dataset.ready!=="lost"),i.start(),setTimeout(()=>{document.body.dataset.ready||window.bootFailure()},45e3)}P2().catch(i=>{console.error(i),window.bootFailure()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
