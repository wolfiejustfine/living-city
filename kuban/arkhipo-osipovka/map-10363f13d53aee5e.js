const MAP_FILES={"packs":["data/81add6d35766a2b3.bin","data/d2be61fd406e9a52.bin","data/bcf11de3d453b80c.bin","data/a4a353c8b4a415c3.bin","../../arkhipo-osipovka/data/7eb56700bb39e5e5.bin","../../arkhipo-osipovka/data/dcab59f119300cbe.bin","../../arkhipo-osipovka/data/9a918aae3a98a15d.bin","../../arkhipo-osipovka/data/1a9bef63fc1e365a.bin","../../arkhipo-osipovka/data/ab7e209efd1e573d.bin","../../arkhipo-osipovka/data/fdc26f11e22ed40a.bin","../../arkhipo-osipovka/data/e332310b6f2cf3bf.bin","../../arkhipo-osipovka/data/9f5569d86e9a7b58.bin","../../arkhipo-osipovka/data/5b6f88e27b14fa21.bin"],"index":{"meta.json":[0,0,674],"height.bin":[0,674,145527],"shore.bin":[0,146201,71822],"places.json":[0,218023,3811],"f/-1_0.bin":[1,0,90442],"f/0_-1.bin":[1,90442,84809],"f/0_0.bin":[1,175251,118301],"m/-1_-1.bin":[1,293552,21259],"m/-1_-2.bin":[1,314811,5037],"m/-1_0.bin":[1,319848,13049],"m/0_-1.bin":[1,332897,34666],"m/0_-2.bin":[1,367563,12726],"m/0_0.bin":[1,380289,14337],"m/1_0.bin":[1,394626,1682],"t/-1_-1.bin":[1,396308,11354],"t/-1_-2.bin":[1,407662,2959],"t/-1_0.bin":[1,410621,8160],"t/0_-1.bin":[1,418781,12110],"t/0_-2.bin":[1,430891,5476],"t/0_0.bin":[1,436367,10231],"t/1_0.bin":[1,446598,4929],"f/-1_-1.bin":[2,0,57299],"g/-1_-3.bin":[2,57299,8918],"m/-1_1.bin":[2,66217,9286],"t/-1_1.bin":[2,75503,9491],"g/-1_-1.bin":[3,0,80311],"g/-1_-2.bin":[3,80311,64799],"g/-2_-1.bin":[3,145110,57602],"g/-2_-2.bin":[3,202712,53915],"g/0_-1.bin":[3,256627,89910],"g/0_-2.bin":[3,346537,73372],"m/-2_0.bin":[3,419909,925],"m/1_-1.bin":[3,420834,9485],"m/1_-2.bin":[3,430319,706],"m/2_0.bin":[3,431025,149],"t/-2_-1.bin":[3,431174,6242],"t/-2_-2.bin":[3,437416,3167],"t/-2_0.bin":[3,440583,5699],"t/1_-1.bin":[3,446282,7435],"t/1_-2.bin":[3,453717,5794],"t/2_0.bin":[3,459511,6248],"g/-1_0.bin":[4,504879,75632],"g/-1_1.bin":[4,580511,72606],"g/-2_-3.bin":[5,0,7699],"g/0_-3.bin":[5,170981,10123],"g/0_0.bin":[5,181104,80253],"g/0_1.bin":[5,261357,72098],"g/1_0.bin":[5,333455,55834],"g/1_1.bin":[5,389289,60356],"l/-1_-1.bin":[5,449645,2857],"l/-1_0.bin":[5,452502,2028],"l/0_-1.bin":[5,454530,4510],"l/0_0.bin":[5,459040,2575],"m/0_1.bin":[5,532953,9852],"m/1_1.bin":[5,544487,421],"b/-1_-1.bin":[5,583930,35643],"b/-1_-2.bin":[5,619573,8882],"b/0_-2.bin":[5,628455,21553],"b/1_-2.bin":[5,650008,1082],"g/-2_0.bin":[6,111517,55201],"g/-2_1.bin":[6,166718,52308],"g/1_-1.bin":[6,219026,81077],"g/1_-2.bin":[6,300103,55523],"g/2_1.bin":[6,355626,50621],"m/-2_1.bin":[6,407172,434],"g/-1_2.bin":[7,0,75373],"g/2_0.bin":[7,75373,60508],"g/-3_-1.bin":[7,135881,59093],"g/-4_-1.bin":[7,194974,58697],"g/-3_-2.bin":[7,253671,29259],"g/-1_-4.bin":[7,282930,8928],"g/-4_-2.bin":[7,291858,13435],"g/-3_-3.bin":[7,305293,7247],"g/-2_-4.bin":[7,312540,8923],"g/-4_-3.bin":[7,321463,9840],"g/-3_-4.bin":[7,331303,8923],"g/-4_-4.bin":[7,340226,10967],"g/2_-1.bin":[7,351193,68983],"g/0_-4.bin":[7,420176,8923],"g/1_-3.bin":[7,429099,15545],"g/2_-2.bin":[7,444644,54161],"g/3_-1.bin":[7,498805,74054],"g/1_-4.bin":[7,572859,8923],"g/2_-3.bin":[7,581782,31329],"g/3_-2.bin":[8,0,55161],"g/2_-4.bin":[8,55161,8923],"g/3_-3.bin":[8,64084,48248],"g/3_-4.bin":[8,112332,10917],"g/-3_0.bin":[8,123249,53146],"g/-4_0.bin":[8,176395,54066],"g/-3_1.bin":[8,230461,52481],"g/-2_2.bin":[8,282942,52541],"g/-1_3.bin":[8,335483,61849],"g/-4_1.bin":[8,397332,52644],"g/-3_2.bin":[8,449976,51237],"g/-2_3.bin":[8,501213,68124],"g/-4_2.bin":[8,569337,52226],"g/-3_3.bin":[9,0,53253],"g/-4_3.bin":[9,53253,52478],"g/0_2.bin":[9,105731,68638],"g/0_3.bin":[9,174369,64608],"g/1_2.bin":[9,238977,51431],"g/3_0.bin":[9,290408,63197],"g/1_3.bin":[9,353605,68258],"g/2_2.bin":[9,421863,54284],"g/3_1.bin":[9,476147,54628],"g/2_3.bin":[9,530775,63512],"g/3_2.bin":[9,594287,47415],"g/3_3.bin":[10,0,52434],"b/0_-1.bin":[11,0,57181],"b/-1_0.bin":[11,57181,21036],"b/-1_1.bin":[11,78217,14765],"b/0_0.bin":[11,92982,22969],"b/0_1.bin":[11,115951,15693],"b/1_0.bin":[11,131644,2513],"b/1_1.bin":[11,134157,577],"m/-1_2.bin":[11,134734,1971],"b/-1_2.bin":[11,136705,2953],"b/1_-1.bin":[11,140513,15222],"b/-2_0.bin":[11,155735,1414],"b/-2_1.bin":[11,157149,638],"b/2_0.bin":[11,157787,186],"m/-4_-1.bin":[11,157973,530],"m/-1_3.bin":[11,158503,291],"m/-2_3.bin":[11,158794,230],"m/1_2.bin":[11,159024,1730],"m/1_3.bin":[11,160754,893],"m/2_2.bin":[11,161647,231],"m/2_3.bin":[11,161878,146],"b/-4_-1.bin":[11,162024,732],"b/-1_3.bin":[11,162756,412],"b/-2_3.bin":[11,163168,393],"b/1_2.bin":[11,163561,2565],"b/1_3.bin":[11,166126,1264],"b/2_2.bin":[11,167390,322],"b/2_3.bin":[11,167712,204],"t/0_1.bin":[12,39992,8991],"t/1_1.bin":[12,53912,5921],"t/-1_2.bin":[12,59833,12356],"t/-2_1.bin":[12,85323,6218],"t/2_1.bin":[12,97789,6235],"t/-3_-1.bin":[12,104024,6304],"t/-4_-1.bin":[12,110328,4797],"t/-3_-2.bin":[12,115125,1053],"t/2_-1.bin":[12,116178,5937],"t/2_-2.bin":[12,122115,6173],"t/3_-1.bin":[12,128288,5874],"t/2_-3.bin":[12,134162,1266],"t/3_-2.bin":[12,135428,6415],"t/3_-3.bin":[12,141843,3553],"t/-3_0.bin":[12,145396,6370],"t/-4_0.bin":[12,151766,6320],"t/-3_1.bin":[12,158086,6458],"t/-2_2.bin":[12,164544,6335],"t/-1_3.bin":[12,170879,18975],"t/-4_1.bin":[12,189854,6317],"t/-3_2.bin":[12,196171,6449],"t/-2_3.bin":[12,202620,12864],"t/-4_2.bin":[12,215484,6423],"t/-3_3.bin":[12,221907,6425],"t/-4_3.bin":[12,228332,6355],"t/0_2.bin":[12,234687,21581],"t/0_3.bin":[12,256268,24130],"t/1_2.bin":[12,280398,6078],"t/3_0.bin":[12,286476,5991],"t/1_3.bin":[12,292467,20077],"t/2_2.bin":[12,312544,7038],"t/3_1.bin":[12,319582,8732],"t/2_3.bin":[12,328314,12967],"t/3_2.bin":[12,341281,6532],"t/3_3.bin":[12,347813,7333],"mirror/t/1_-2.bin":[6,446289,5794]}};
var Te={v:1,id:"arkhipo-osipovka",name:"Архипо-Осиповка",nameEn:"Arkhipo-Osipovka",title:"Живая Архипо-Осиповка",tz:"Europe/Moscow",center:{lat:44.371,lon:38.53},bounds:{south:44.335133,north:44.406867,west:38.47995,east:38.58005},region:"Краснодарский край, Россия",description:"Архипо-Осиповка. Два устья.",units:"metric",air:{lat:44.371,lon:38.53,nm:40},places:[["Архипо-Осиповка",{id:"panorama",x:-69,z:920,az:12,dist:3340,tilt:38}],["Устье Вулана",{id:"vulan",x:-471,z:1448,az:33,dist:1130,tilt:46}],["Маяк на мысе",{id:"beacon",x:-860,z:1651,az:28,dist:758,tilt:37}],["Музей космонавтики",{id:"museum",x:-88,z:1190,az:34,dist:585,tilt:39}],["Памятный крест",{id:"cross",x:268,z:1029,az:327,dist:493,tilt:40}],["Мельница у укрепления",{id:"mill",x:474,z:682,az:316,dist:512,tilt:38}],["Никольский храм",{id:"church",x:297,z:58,az:329,dist:688,tilt:35}],["Устье Тешебса",{id:"teshebs",x:404,z:1582,az:307,dist:1350,tilt:44}]],by:{name:"Алан Кодзаев",url:"https://github.com/wolfiejustfine"},repo:"https://github.com/wolfiejustfine/living-city",credit:!0,view:{open:{x:-69,z:920,az:12,dist:3340,tilt:38},openPhone:{x:-69,z:920,az:12,tilt:42,dist:4910}},weather:{lat:44.3703184,lon:38.533611,elevation:12}};var Re={"0_0":[-82,-52,-1082,1077,160,82,1],"-1_0":[-1024,-50,-1024,24,175,24,0],"0_-1":[-104,-52,-82,1082,76,1082,1],"0_1":[-24,2,-2023,1024,161,-976,0],"1_0":[982,11,-1023,2018,160,24,0],"-2_0":[-2018,19,-1020,-976,237,19,0],"-1_-1":[-1076,-53,-82,82,171,1082,1],"-1_1":[-1076,-49,-2081,82,204,-918,1],"0_-2":[-81,-53,918,1082,171,2076,1],"0_2":[-20,-47,-3023,1018,114,-1977,0],"1_-1":[918,-43,-82,2081,190,1082,1],"1_1":[918,-23,-2076,2082,165,-919,1],"2_0":[1982,27,-1020,3020,129,20,0],"-3_0":[-3019,80,-1018,-1982,306,19,0],"-2_-1":[-2019,39,-19,-982,278,1019,0],"-2_1":[-2020,37,-2018,-982,214,-980,0],"-1_-2":[-1082,-53,918,81,161,2076,1],"-1_2":[-1020,-46,-3023,20,214,-1977,0],"0_-3":[-18,-5,1982,1018,13,3018,0],"0_3":[-20,-43,-4018,1024,76,-2977,0],"1_-2":[976,-53,976,2020,262,2018,0],"1_2":[982,-28,-3020,2018,139,-1982,0],"2_-1":[1977,-32,-20,3023,222,1020,0],"2_1":[1976,26,-2024,3018,157,-980,0],"3_0":[2922,-10,-1076,4081,133,81,1],"-4_0":[-4018,33,-1020,-2981,280,19,0],"-3_-1":[-3020,-4,-19,-1981,264,1020,0],"-3_1":[-3018,53,-2018,-1980,268,-982,0],"-2_-2":[-2020,-53,981,-976,155,2018,0],"-2_2":[-2018,39,-3020,-980,271,-1982,0],"-1_-3":[-1018,-5,1982,18,13,3018,0],"-1_3":[-1023,-40,-4023,20,86,-2977,0],"0_-4":[-18,-5,2982,1018,13,4018,0],"1_-3":[982,-53,1982,2018,113,3018,0],"1_3":[918,-38,-4078,2081,137,-2922,1],"2_-2":[1980,24,980,3020,241,2020,0],"2_2":[1982,28,-3023,3018,134,-1976,0],"3_-1":[2919,-23,-81,4078,222,1078,1],"3_1":[2982,51,-2018,4018,191,-982,0],"-4_-1":[-4020,-53,-19,-2980,253,1018,0],"-4_1":[-4018,113,-2020,-2982,287,-980,0],"-3_-2":[-3018,-53,980,-1980,81,2018,0],"-3_2":[-3018,75,-3020,-1982,350,-1982,0],"-2_-3":[-2018,-5,1982,-982,13,3018,0],"-2_3":[-2078,-34,-4081,-919,290,-2922,1],"-1_-4":[-1018,-5,2982,18,13,4018,0],"1_-4":[982,-5,2982,2018,13,4018,0],"2_-3":[1982,-53,1980,3020,125,3018,0],"2_3":[1977,-38,-4018,3018,129,-2977,0],"3_-2":[2980,26,980,4020,256,2020,0],"3_2":[2982,50,-3018,4018,140,-1982,0],"-4_-2":[-4018,-52,982,-2982,14,2018,0],"-4_2":[-4020,94,-3020,-2982,310,-1980,0],"-3_-3":[-3018,-5,1982,-1982,13,3018,0],"-3_3":[-3020,99,-4018,-1980,398,-2980,0],"-2_-4":[-2018,-5,2982,-982,13,4018,0],"2_-4":[1982,-5,2982,3018,13,4018,0],"3_-3":[2980,-53,1980,4019,207,3018,0],"3_3":[2982,46,-4018,4018,304,-2982,0],"-4_-3":[-4018,-5,1982,-2982,13,3018,0],"-4_3":[-4018,141,-4018,-2980,421,-2980,0],"-3_-4":[-3018,-5,2982,-1982,13,4018,0],"3_-4":[2982,-5,2982,4018,13,4018,0],"-4_-4":[-4018,-5,2982,-2982,13,4018,0]};var De={"0_0":"RAEhFEEARREFVUFUQUREERFmBERVURQERUEUFQUFQVREUWURUFQVVVQFQVhERBRRFFFBFFUBUAFQUEFEAVVQUEhRBUAVBUVEVFEAUFBRRFAVUGQEVVVURFVFFkFBFVQQBEFRFFVBRQVFQVVARBARFAUFRRUBVFVRBVUFFFUFVBRVCUkEVVVRBVVRRBBUBUVQQFRUBFRUVVGFVlSUEEUUFBQRRoFVBQGQEBBBVBUBEQFQRRBBUURRRGIUFABRQFAQUQFVBBVGVEQABABABQVRRVFVBEUQUVQVVZRVBVVQVVRQBQRAFBAVUVlRFVFEVQERJRBBAQBRUVURFVAFBQUAFCBBFBAURVRERBVEEFBVBBFRVFUUBQVFEFBBRFVVBEUEZVFFVQFRVVlEQFAVUEFUhRUREUQVUBVRUQUEFQVEUFFVFZUUFURFERRQRVAkSRBEkQZRFBABUAUFQFFVBWRBVFFAQhVAVBVEFBAB","-1_0":"FVBVVBEBVVVRVVFVRFBVRVFVVFVFFQVFVRRBVVVQVQFUVQFAFVUVBVFFEQQVFVFRVUUVQVVQVRVRQRVVFVFVVVFEVBQVVRVVEAVRRFGUGABUBVVVUFZRUEEEFFRUUZRVRRVVVVUVRFVRFFQFRRFRUEVUFBFVVEVUVUVBQRBRFRURAFURFUFUFFVVREVUVFQRhVVQBFFVRURVVQRVRVRERFFUURFREVBVUQUFFSRVVVUVRARVRVQFVQVVVRAhEVRFERREVVVQVVEVBUFUFVVVVVAFAUEBQUREASUWRlVQRVURUQVZFVUVUEFVUEQARVVBURVVQUUEFRRQVRBVEFFUQVQVVEUQQVVFVRVUFVVWVRVQVRRVVBRUFQRFAVQRVVRVBUUUIRAVVkAB","0_-1":"VZFVVRFVFVWAVVUFVVVUVVlUVVUVVUVVWRVVVVVUVVUVVVVlVEUVUVQVVVVVVVVRFVUUVRFFQVVRVVVUVVVVVZUVRVURRRVWFVBUUFFVVEVRUUhVVWVVFRRVVQRVFVFVVVVUUVUVUVZUVBFVFVFFVVVVUVUVFVVVVVRFVVVVVVVVVVVRVVUURVVFVVVFVRZVFVVEVVGVWVRVRVVVUFRVVVRVVFUVVVYVFFRFFVWVVUVFURVVUVRFVURRVFVRRVVVUWVUVVFVlVVQVUVVFUUVVFEFVVFVVVYRZVFVVRVVRVVVVVVVFVVVRVVURVVVVVVlVVSVVVVUVRVVVVVVURVRVFVlVVFEVRBVVVVVVVFRVQVVVVVVUVVREQVVVVVVRVVVFVVUVVVVVVRVVVAWVRUVVVVVVFVVVVRZFVWVVVVVBVREVVVUVVVVVFVVVVUVRVRFVVVVVVUURVURFRUVVVVVUVRUVFUFVVRRVUFVVVFVVVUVVUVVUVVVFFBVQVVVRFVVVVVVVVFYFUVFVVRVVUZVVFQVVUWUWVVUFVFRVEUVRUVFVVVVVVVVVVVEVRQ=","0_1":"QEAQURARBUEABEVAVFBURBEQFAEURFAFVFAFBVVAVVEQAABVAVRQRRVFUBEVQRRRBRARFVBVUQAARVQRQQFAEUAQBBVVAFBFAVAEUEEBBEFUVBRBQBAAEUQBBFUAQUBBQURVAAAQFEAUURUQUBBQREREVEUQREAAREUABUVAFAAEUBEBBVRVQFEUVAUBAERFUBUQBAVFBEABVVBRFUVBBFFRAQUQUURREEFEBQBFRUUREFFUUFFUQVAUBARABUVUREQFEERBQBAUEBRFEVBAAEUQVBVEBBEEAAUBVQUURBVEFQQARVUEERAVVEEUUUBEAEQAQRVVFBUBQBUFQQREAAQUQBQVQFQREURURUAEQEQQFUEFFBUFRVEBBFBREAEVAFVFEFAEEQFAVAVEARBEBARQFBEEEAFBVREUQRAAUFAB","1_0":"AAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAA","-1_-1":"BVBBUBFFUUQSRFUVVZUVFARAQUFGUQFAEFVRQQQAQkRAEFERSRIUFUGVBQRUFVVVJVFBVAQFREUEAAgRQUFUQVFBVSJQAUZVQYFUEFVQERFVAVVVRVFFARRVWFUUUARQRVVVQUFRQVEWQFFVFFEAVWQVVUFAEQUVUREFBUkVVUYEQUVGUUhUBRVlEFQgURRGABBVgkAJBEFVYVRFEVWQhVGQBBBBFQUBFBFQEQIBEBQFAQAQFFRIEFVEVUEFEUUQVVBAQEJQRQRRURARFEVEBRRAUFREBUWVUIVVVFBBlUUBUREEUEUVEVBBVVQBUUFVEFQYBBAAVRVFUUEQUUVEEVkBEVRRVRRRARBUBQCUQRAFUWVBVVQUVVVQFREUBVUYEAEFVRAAQJVJVUQhQVARVRBFlVIVQBGRUUhUFUUkFUQVQVQEEUAFVVBVERUBVRBEBQQFBARVQABQAGQAEAUACUAUFEgBAQUAQVBUVEREVFBQWEEVRVRAUVFFBAFRWVVFRFUQVUAURAUBAFFFFAEEWUREUVEUZEVUEUFFQBFVBFBEVhFB","-1_1":"RBQEVVBRVQUUUVVRFBUBUAEVVFFVEAAUVWUVQEFUBFRBFGQVRVVERBUVBUURRAQFRRVAQABBEQRBBFVEVAEUVAFUVUABUVGVRRVQQQAlVUUVYVVUFAFUGVEVVQEFWBEVAJUUgUVVEBREVEUUVEUBEQRQUERQUAVRVAVUBVFRUUUAAUQRAUFFlRUVUUVFVRRRVRRVFAVQVFAVVUFVURBVRFQRBUFRUQVAEVRUURVQRVBAVBAUFRVUQUFJBRYkVRFQUQVEVBUFRREQEARAgVFUUAVSVEWRAUJQRlQVBRFRhQEBFURUQUEAURFEUEFVABUVRVURURRAUBBFRAVVRVQUVUUUkVEQRFUFYEVQRFAVFARUVVUFQUUVEVRUFWAAFVVUVQRVARVVQQEQVEVVVVABQBFFVRBVUVQVABVUQUVkVUUVQFEAEURVEAVUUVFVVVVVFRVRFFhFRURJRFRgZRA=","0_-2":"EAQUAAJFQRARAFRQBEAURARABAUEQEQQBQEUEEEEFVBQEAAAEEEEQEAABAAEEAAEEQAAEQFQEAARQFAARABAAQhABAAQVUEBEQAFBQRVAQBEARBBEUFVAVRAQUAJEAUEUAAAAURVQUFVEABEBFAQARRUQAABSQAQUWAQBAAFAUSFBUAAEBAEABFUAFURQAEACQBUQAQEBFAhRQEAQFUAAQQAEVAABEAEBBEAJVAEUQEQARQAEBFEBEURFAFAABAABAQU","0_2":"AAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAgAAAAgAIAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIgAAAAAAAAAAAAAAAgAACAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAACAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAIAAAAAAACAAAAIAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAACgAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAgAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAgACAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAIgAAAAAACAAAgogAAACAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAgCAIAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAIAAAAAAAAAAAAAAAIAAAAAAIAAAAAAAA==","1_-1":"AQVARUlAAAREVVEAEAEFQFhJACBFBRREUEVVERVBZUQVGUAEUQIQJFFZBEBARVAQQZQAQEEBUAGRWQBAVFZVABUhQBUZEBFFkAAEVEJRVmVVUFRFFRUEEJUQFAoAABBBglkAAFQARBFBUAgEAUAFAAGUVQQVBAQEVVVBRQQUCBAQVURFFBRRAAFVUQEFVUARBABFEQRUBRRARAFGBJFABRBEFQQFQlEFFkAAQVVVVAGRQBQVUUAVgUUUFVFFBVEVRRRCElAkBUVUBQVRZUQEBQFBBAAAFQBSARGRUAVEVFlBFVBFEAQBAFFERFVBBIAQREBRVRBUQBQEVASBQCFUQkRBEBQEBAQA","2_0":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","-1_-2":"AAAAAAAAAAAAAAAAAgAAAIAAAAAAAAAAAAAAAAAAAAgAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAIAAAIAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAACAAAgAAAAAAAIAAAAAACAAAAAA","-1_2":"AAgAAAQCAAAAAgEAEAAAAAAAAAABBAAAQAARAEQAQAAAAAAAAAABABABAAAQAAAABAQAQAAAIABAQBQAAAAAAAAABABAAAAAAAABAQFAQBIAAQAAAAAEAEAAECAAAABAAAAAAQAAQEAAAAAABAEAAAAAAgAEABBAAAFAAAAAAAAAAAAEAAAQAAAAAAAAAQAAABEAAEAAAEABAAUBAAQEAAAQRAAAAAEEAAAEAAAAABAACAAAAAEARAAEAAAAQABAAAQSAAAAgQAAAAAABAIQAABRAAAABAQIYAAAQAAAAAAAAAQBgAEAAAQAAAAAAAAEEAAAAEEACQACAAAAIEAAAAEAAEgEAAAAEAFAAAAAAAAABBABAEBAAAABQABQAAABAAEIBAAABABIAAAgAAAAQAIIAQEAAAEBQAABARAAAABAAAFAAAAgAAQAAAABAEACBAAAAAAAAABQAAABAAAAAAAABAAAAQEAAQAAABAAAEgEABAAAAAAAEAAAAQEABAAAQAABAAAAAAAAQAAAAABAAAAAYEBAAAABAAAAAQAgAAQAAEAAEAAABAABBQEBgIAAQAAAAAQAEAAAABAAFUAEAQEAAAABAAAQQASABAAABBAAAAAAAA=","0_3":"AAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIACAAAAAAAAAAAAAoAAAAAAAAAAAAAAAAAAAAAAAAAIgAAAAACIAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAgAAAAAgAAIAgAAAAAAAACAAAIAAAAAACAAAAAAAAAAAAAAAAAAAACAAAAAAAIAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAACCAAAAAIAAIIAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAIAIAAAAAAAAAAAAAAAAAAAAAgCACAAAAAAAAAAAAAAAIAACAACAAAAAAAAAAAAAAAAAAAAACAAIAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAIAggAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAgAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAiAAAAgAIgAAgAAIAAAAAAAAAAAAAAAAAAAACAAAAAAAAAACAIAAAAAAAAAAAAAACAAAACAAAAAAAAAACAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAgAAAAAAAAgAAAAAAAAAAAAAAAAIAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAIAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAACAAAAAAAAAAAAIAKgAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAACAAAACAAAAAAAAAAAAAAIAAAIAAAAAAAAAAAAAAAAAAAAICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAgAAAAAAA","1_-2":"AAAAAAAAAAAAAAAAQAAAQAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAQAQAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAQEABAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAA==","1_2":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","2_-1":"AACCAAAAAAAAAAAgAgAAIAAIACCACAAIAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAACAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAgAAAAAAIAAAgAAAAgIAAAAAAAAAAAAAAAAAgAAAgAAAAAAIAAAIAAAAAAAAAAAAAAAAAAAAAAAIAAIAAAAAAAACAA=","3_0":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","-2_-2":"AAAAAAAAAAACAAACAAAAAAAAAAAAAAAAAAAAAAAAACAAAgAAAACAAACAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAA=","-1_3":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgACAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","1_3":"gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAgAAAAAAAAIAAAAAAAAAAAAAgAAAAACAACAIAAACAAAAAAAAAAIgAAAAAAAAAAAIAAAAAAAAAAAAgAAAAAAAAAAAgAAAAAAAAAAAAgAAAgAAAAAAACAAAAAAAAAIAAAAIAAAAAACgAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAgCIAAAAAAAAAAKAAAAAAAAAAAAACAACAAICAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAgAAAAAAAAAAAiAAAIAAAAAACAAAAAAAAAAAAAAAAAAAACAAAAAAAAgACCAAAAACCAAAAAAACAAAAAAAAAIAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAACAAAAAAAAIAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAIAgAAAAAAAACAAAAAAAAAAAAIAACAAAAAAAAgAAAAAgAAAAAAAAAAAAAIAAAgAAgAAAAAAAAACAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAIAACACAAAAAAAAAAAIAAAAACAAAAAAAAAAAAAAAAAAAAgAAAAAAAAIAAAIAAIAAAAAAAgAAAAAAAAACAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAgAAAAAAAACAAAAgAAAgAAAAAAAAAIAAAAAAgAAAAAAAAgAAAAAAAAAAAAAAgAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAACAAAAAAAgAAACAAAAgAAAAIAAAAAAACAAAAAAAAAgAAAgAAAgAAAAgAAAAAAAAAAACAgAAAAAAAAAAAAAAAgAAAAAgAAAAKAAAAAAAAIAAAAAAAAAAIAiAAAAgCAACAAAAAIAAAAAAAAAAAAAAAAAAAAIAAAIAAAAAggAAAAAAAAAAAAAAgA","3_-1":"AAAAAAAAAAAAAAAACgAAAAAAAAAAAAAAAAAAAAAACAACAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAggAAAAAAAAAAAAAAAAAAAACgAAIAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAgAAAgAIAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAgAAAAAiAAAAAgAAAAAIAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=","-4_-1":"IAAAAAAAAgAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAA","-3_-2":"CgAAAAAAAAAAAAAgAAAAACAAAAAAAAAAAAAAIAAAAAAAAAAgAAA=","-2_3":"AAIAAAAAAAAAAAAAIAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAACAAAAAAAAgAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAgAgAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAIIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","2_-3":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAA","2_3":"AAAACIAAAAAAAAAAACAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAgCAAAAAAAAAAAAAAAAAAAAAIAAAAAAgAAAAAAAAAAAAIAAAAAAACAAAgAAAAAAAAAACAAggAAAAAAAAAIAAgAAAAAAIAAAAACAACAAAAAAAAAAAAAAAAAIAAAAAAAAAAACACAAAAAAAAAAIAAAAAAAIAAAAAAAAAAIAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAgAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAIAAAIAAACAAAAAIAAAAAgAgAAAAAAAAAAAAAAAAAAAAAACAAAAIAIAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAIAAAAAAAAAAAIAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAgAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAgCAAAAAAgAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAgAAAAAAAAAAAAAAAAAIAAIIAAAAAAAAAAAAIA"};var Fe={zone:"coast",climate:{name:["Черноморское побережье","Black Sea coast"],offset:180,bud:72,full:116,bloom:93,gold:302,drop:346,grass:.65,dry:.41,snow:0},mix:{street:[49,16,6,9,20],garden:[26,10,1,57,6],bank:[20,22,50,5,3]},coast:!1,distance:6400,x:3610,z:3610};var Mh=0,pl=1,wh=2;var Fr=1,Ch=2,Hs=3,$n=0,hn=1,Qt=2,is=0,Oi=1,ss=2,ml=3,gl=4,Sh=5;var rs=100,Ih=101,Th=102,Bh=103,Rh=104,Dh=200,Fh=201,Uh=202,Lh=203,vl=204,xl=205,Ph=206,Nh=207,Oh=208,Qh=209,kh=210,zh=211,Vh=212,Hh=213,Gh=214,Ua=0,La=1,Pa=2,Fs=3,Na=4,Oa=5,Qa=6,ka=7,yl=0,Wh=1,Yh=2,Un=0,_l=1,bl=2,El=3,Ml=4,wl=5,Cl=6,Sl=7;var Il=300,as=301,Gs=302,Ao=303,lo=304,Us=1e3,Rn=1001,za=1002,Yt=1003,Xh=1004;var Ur=1005;var Mt=1006,co=1007;var Xn=1008;var qt=1009,Tl=1010,Bl=1011,Ws=1012,ho=1013,un=1014,Ln=1015,an=1016,uo=1017,fo=1018,os=1020,Rl=35902,Dl=35899,Fl=1021,Ul=1022,qn=1023,fi=1026,gi=1027,ei=1028,po=1029,Pn=1030,mo=1031;var go=1033,Lr=33776,Pr=33777,Nr=33778,Or=33779,vo=35840,xo=35841,yo=35842,_o=35843,bo=36196,Eo=37492,Mo=37496,wo=37488,Co=37489,Qr=37490,So=37491,Io=37808,To=37809,Bo=37810,Ro=37811,Do=37812,Fo=37813,Uo=37814,Lo=37815,Po=37816,No=37817,Oo=37818,Qo=37819,ko=37820,zo=37821,Vo=36492,Ho=36494,Go=36495,Wo=36283,Yo=36284,kr=36285,Xo=36286;var mr=2300,Va=2301,Da=2302,ol=2303,Al=2400,ll=2401,cl=2402;var qh=3200;var Ll=0,Jh=1,vi="",En="srgb",$i="srgb-linear",gr="linear",yt="srgb";var Fa=7680;var Kh=519,Zh=512,jh=513,$h=514,zr=515,eu=516,tu=517,Pl=518,Nl=519,nu=35044,dn=35048;var Ol="300 es",Dn=2e3,vr=2001;function Df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ff(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iu(){let i=xr("canvas");return i.style.display="block",i}var Kc={},Ls=null;function Ql(...i){let e="THREE."+i.shift();Ls?Ls("log",e,...i):console.log(e,...i)}function su(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=su(i);let e="THREE."+i.shift();if(Ls)Ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=su(i);let e="THREE."+i.shift();if(Ls)Ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dr(...i){let e=i.join(" ");e in Kc||(Kc[e]=!0,Xe(...i))}function ru(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var au={[Ua]:Ua,[Pa]:Qa,[Na]:Na,[Fs]:Oa,[La]:La,[Qa]:Pa,[ka]:ka,[Oa]:Fs},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zc=1234567,fr=Math.PI/180,Ps=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function kl(i,e){return(i%e+e)%e}function Uf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lf(i,e,t){return i!==e?(t-i)/(e-i):0}function pr(i,e,t){return(1-t)*i+t*e}function Pf(i,e,t,n){return pr(i,e,1-Math.exp(-t*n))}function Nf(i,e=1){return e-Math.abs(kl(i,e*2)-e)}function Of(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zf(i,e){return i+Math.random()*(e-i)}function Vf(i){return i*(.5-Math.random())}function Hf(i){i!==void 0&&(Zc=i);let e=Zc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gf(i){return i*fr}function Wf(i){return i*Ps}function Yf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),A=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),c=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,A*u,A*c,o*l);break;case"YZY":i.set(A*c,o*h,A*u,o*l);break;case"ZXZ":i.set(A*u,A*c,o*h,o*l);break;case"XZX":i.set(o*h,A*m,A*d,o*l);break;case"YXY":i.set(A*d,o*h,A*m,o*l);break;case"ZYZ":i.set(A*m,A*d,o*h,o*l);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ou(i,e){if(e.constructor===Float32Array)return i;let t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Au(i,e){if(e.constructor===Float32Array)return i;let t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Vr={DEG2RAD:fr,RAD2DEG:Ps,generateUUID:Ys,clamp:At,euclideanModulo:kl,mapLinear:Uf,inverseLerp:Lf,lerp:pr,damp:Pf,pingpong:Nf,smoothstep:Of,smootherstep:Qf,randInt:kf,randFloat:zf,randFloatSpread:Vf,seededRandom:Hf,degToRad:Gf,radToDeg:Wf,isPowerOfTwo:Yf,ceilPowerOfTwo:Xf,floorPowerOfTwo:zl,setQuaternionFromProperEuler:qf,normalize:Au,denormalize:ou},We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let A=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],c=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(u!==g||A!==c||l!==d||h!==m){let f=A*c+l*d+h*m+u*g;f<0&&(c=-c,d=-d,m=-m,g=-g,f=-f);let p=1-o;if(f<.9995){let v=Math.acos(f),_=Math.sin(v);p=Math.sin(p*v)/_,o=Math.sin(o*v)/_,A=A*p+c*o,l=l*p+d*o,h=h*p+m*o,u=u*p+g*o}else{A=A*p+c*o,l=l*p+d*o,h=h*p+m*o,u=u*p+g*o;let v=1/Math.sqrt(A*A+l*l+h*h+u*u);A*=v,l*=v,h*=v,u*=v}}e[t]=A,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],A=n[s+1],l=n[s+2],h=n[s+3],u=r[a],c=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+A*d-l*c,e[t+1]=A*m+h*c+l*u-o*d,e[t+2]=l*m+h*d+o*c-A*u,e[t+3]=h*m-o*u-A*c-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,A=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),c=A(n/2),d=A(s/2),m=A(r/2);switch(a){case"XYZ":this._x=c*h*u+l*d*m,this._y=l*d*u-c*h*m,this._z=l*h*m+c*d*u,this._w=l*h*u-c*d*m;break;case"YXZ":this._x=c*h*u+l*d*m,this._y=l*d*u-c*h*m,this._z=l*h*m-c*d*u,this._w=l*h*u+c*d*m;break;case"ZXY":this._x=c*h*u-l*d*m,this._y=l*d*u+c*h*m,this._z=l*h*m+c*d*u,this._w=l*h*u-c*d*m;break;case"ZYX":this._x=c*h*u-l*d*m,this._y=l*d*u+c*h*m,this._z=l*h*m-c*d*u,this._w=l*h*u+c*d*m;break;case"YZX":this._x=c*h*u+l*d*m,this._y=l*d*u+c*h*m,this._z=l*h*m-c*d*u,this._w=l*h*u-c*d*m;break;case"XZY":this._x=c*h*u-l*d*m,this._y=l*d*u-c*h*m,this._z=l*h*m+c*d*u,this._w=l*h*u+c*d*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],A=t[9],l=t[2],h=t[6],u=t[10],c=n+o+u;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-A)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-A)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(A+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(A+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,A=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*A,this._y=s*h+a*A+r*o-n*l,this._z=r*h+a*l+n*A-s*o,this._w=a*h-n*o-s*A-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let A=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);A=Math.sin(A*l)/h,t=Math.sin(t*l)/h,this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this._onChangeCallback()}else this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,A=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+A*l+a*u-o*h,this.y=n+A*h+o*l-r*u,this.z=s+A*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,A=t.z;return this.x=s*A-r*o,this.y=r*a-n*A,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return VA.copy(this).projectOnVector(e),this.sub(VA)}reflect(e){return this.sub(VA.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},VA=new k,jc=new jn,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,A,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,l)}set(e,t,n,s,r,a,o,A,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=A,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],A=n[6],l=n[1],h=n[4],u=n[7],c=n[2],d=n[5],m=n[8],g=s[0],f=s[3],p=s[6],v=s[1],_=s[4],y=s[7],E=s[2],M=s[5],x=s[8];return r[0]=a*g+o*v+A*E,r[3]=a*f+o*_+A*M,r[6]=a*p+o*y+A*x,r[1]=l*g+h*v+u*E,r[4]=l*f+h*_+u*M,r[7]=l*p+h*y+u*x,r[2]=c*g+d*v+m*E,r[5]=c*f+d*_+m*M,r[8]=c*p+d*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*A+s*r*l-s*a*A}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],h=e[8],u=h*a-o*l,c=o*A-h*r,d=l*r-a*A,m=t*u+n*c+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(s*l-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=c*g,e[4]=(h*t-s*A)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*A-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*a+l*o)+a+e,-s*l,s*A,-s*(-l*a+A*o)+o+t,0,0,1),this}scale(e,t){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(HA.makeScale(e,t)),this}rotate(e){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(HA.makeRotation(-e)),this}translate(e,t){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(HA.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},HA=new Ke,$c=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jf(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:$c,fromXYZ:eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:$c,fromXYZ:eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var ht=Jf();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,Ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=xr("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kf=0,Ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(GA(s[a].image)):r.push(GA(s[a]))}else r=GA(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function GA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Zf=0,WA=new k,mn=class i extends Zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=Mt,a=Xn,o=qn,A=qt,l=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Ys(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=A,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(WA).x}get height(){return this.source.getSize(WA).y}get depth(){return this.source.getSize(WA).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Il)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Il;mn.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,A=e.elements,l=A[0],h=A[4],u=A[8],c=A[1],d=A[5],m=A[9],g=A[2],f=A[6],p=A[10];if(Math.abs(h-c)<.01&&Math.abs(u-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+c)<.1&&Math.abs(u+g)<.1&&Math.abs(m+f)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,E=(p+1)/2,M=(h+c)/4,x=(u+g)/4,b=(m+f)/4;return _>y&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((f-m)*(f-m)+(u-g)*(u-g)+(c-h)*(c-h));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(u-g)/v,this.z=(c-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,A,l,h,u,c,d,m,g,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,A,l,h,u,c,d,m,g,f)}set(e,t,n,s,r,a,o,A,l,h,u,c,d,m,g,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=A,p[2]=l,p[6]=h,p[10]=u,p[14]=c,p[3]=d,p[7]=m,p[11]=g,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),A=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let c=a*h,d=a*u,m=o*h,g=o*u;t[0]=A*h,t[4]=-A*u,t[8]=l,t[1]=d+m*l,t[5]=c-g*l,t[9]=-o*A,t[2]=g-c*l,t[6]=m+d*l,t[10]=a*A}else if(e.order==="YXZ"){let c=A*h,d=A*u,m=l*h,g=l*u;t[0]=c+g*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=g+c*o,t[10]=a*A}else if(e.order==="ZXY"){let c=A*h,d=A*u,m=l*h,g=l*u;t[0]=c-g*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=g-c*o,t[2]=-a*l,t[6]=o,t[10]=a*A}else if(e.order==="ZYX"){let c=a*h,d=a*u,m=o*h,g=o*u;t[0]=A*h,t[4]=m*l-d,t[8]=c*l+g,t[1]=A*u,t[5]=g*l+c,t[9]=d*l-m,t[2]=-l,t[6]=o*A,t[10]=a*A}else if(e.order==="YZX"){let c=a*A,d=a*l,m=o*A,g=o*l;t[0]=A*h,t[4]=g-c*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+m,t[10]=c-g*u}else if(e.order==="XZY"){let c=a*A,d=a*l,m=o*A,g=o*l;t[0]=A*h,t[4]=-u,t[8]=l*h,t[1]=c*u+g,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=g*u+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,$f)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),wi.crossVectors(n,_n),wi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),wi.crossVectors(n,_n)),wi.normalize(),la.crossVectors(_n,wi),s[0]=wi.x,s[4]=la.x,s[8]=_n.x,s[1]=wi.y,s[5]=la.y,s[9]=_n.y,s[2]=wi.z,s[6]=la.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],A=n[8],l=n[12],h=n[1],u=n[5],c=n[9],d=n[13],m=n[2],g=n[6],f=n[10],p=n[14],v=n[3],_=n[7],y=n[11],E=n[15],M=s[0],x=s[4],b=s[8],S=s[12],I=s[1],D=s[5],U=s[9],V=s[13],B=s[2],z=s[6],P=s[10],Q=s[14],ee=s[3],G=s[7],K=s[11],te=s[15];return r[0]=a*M+o*I+A*B+l*ee,r[4]=a*x+o*D+A*z+l*G,r[8]=a*b+o*U+A*P+l*K,r[12]=a*S+o*V+A*Q+l*te,r[1]=h*M+u*I+c*B+d*ee,r[5]=h*x+u*D+c*z+d*G,r[9]=h*b+u*U+c*P+d*K,r[13]=h*S+u*V+c*Q+d*te,r[2]=m*M+g*I+f*B+p*ee,r[6]=m*x+g*D+f*z+p*G,r[10]=m*b+g*U+f*P+p*K,r[14]=m*S+g*V+f*Q+p*te,r[3]=v*M+_*I+y*B+E*ee,r[7]=v*x+_*D+y*z+E*G,r[11]=v*b+_*U+y*P+E*K,r[15]=v*S+_*V+y*Q+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],A=e[9],l=e[13],h=e[2],u=e[6],c=e[10],d=e[14],m=e[3],g=e[7],f=e[11],p=e[15],v=A*d-l*c,_=o*d-l*u,y=o*c-A*u,E=a*d-l*h,M=a*c-A*h,x=a*u-o*h;return t*(g*v-f*_+p*y)-n*(m*v-f*E+p*M)+s*(m*_-g*E+p*x)-r*(m*y-g*M+f*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],A=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*A)+s*(r*l-a*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],A=e[6],l=e[7],h=e[8],u=e[9],c=e[10],d=e[11],m=e[12],g=e[13],f=e[14],p=e[15],v=t*o-n*a,_=t*A-s*a,y=t*l-r*a,E=n*A-s*o,M=n*l-r*o,x=s*l-r*A,b=h*g-u*m,S=h*f-c*m,I=h*p-d*m,D=u*f-c*g,U=u*p-d*g,V=c*p-d*f,B=v*V-_*U+y*D+E*I-M*S+x*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return e[0]=(o*V-A*U+l*D)*z,e[1]=(s*U-n*V-r*D)*z,e[2]=(g*x-f*M+p*E)*z,e[3]=(c*M-u*x-d*E)*z,e[4]=(A*I-a*V-l*S)*z,e[5]=(t*V-s*I+r*S)*z,e[6]=(f*y-m*x-p*_)*z,e[7]=(h*x-c*y+d*_)*z,e[8]=(a*U-o*I+l*b)*z,e[9]=(n*I-t*U-r*b)*z,e[10]=(m*M-g*y+p*v)*z,e[11]=(u*y-h*M-d*v)*z,e[12]=(o*S-a*D-A*b)*z,e[13]=(t*D-n*S+s*b)*z,e[14]=(g*_-m*E-f*v)*z,e[15]=(h*E-u*_+c*v)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,A=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*A,l*A+s*o,0,l*o+s*A,h*o+n,h*A-s*a,0,l*A-s*o,h*A+s*a,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,A=t._w,l=r+r,h=a+a,u=o+o,c=r*l,d=r*h,m=r*u,g=a*h,f=a*u,p=o*u,v=A*l,_=A*h,y=A*u,E=n.x,M=n.y,x=n.z;return s[0]=(1-(g+p))*E,s[1]=(d+y)*E,s[2]=(m-_)*E,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(c+p))*M,s[6]=(f+v)*M,s[7]=0,s[8]=(m+_)*x,s[9]=(f-v)*x,s[10]=(1-(c+g))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),A=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let l=1/a,h=1/o,u=1/A;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=A,this}makePerspective(e,t,n,s,r,a,o=Dn,A=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),c=(t+e)/(t-e),d=(n+s)/(n-s),m,g;if(A)m=r/(a-r),g=a*r/(a-r);else if(o===Dn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===vr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn,A=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),c=-(t+e)/(t-e),d=-(n+s)/(n-s),m,g;if(A)m=1/(a-r),g=a/(a-r);else if(o===Dn)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===vr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=c,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new k,Vn=new qe,jf=new k(0,0,0),$f=new k(1,1,1),wi=new k,la=new k,_n=new k,th=new qe,nh=new jn,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],A=s[1],l=s[5],h=s[9],u=s[2],c=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,l),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(At(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(th,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nh.setFromEuler(this),this.setFromQuaternion(nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ep=0,ih=new k,ys=new jn,oi=new qe,ca=new k,or=new k,tp=new k,np=new jn,sh=new k(1,0,0),rh=new k(0,1,0),ah=new k(0,0,1),oh={type:"added"},ip={type:"removed"},_s={type:"childadded",child:null},YA={type:"childremoved",child:null},Mn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Ri,n=new jn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ke}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(sh,e)}rotateY(e){return this.rotateOnAxis(rh,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,t){return ih.copy(e).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sh,e)}translateY(e){return this.translateOnAxis(rh,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(or,ca,this.up):oi.lookAt(ca,or,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(oi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oh),_s.child=e,this.dispatchEvent(_s),_s.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ip),YA.child=e,this.dispatchEvent(YA),YA.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oh),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let l=0,h=A.length;l<h;l++){let u=A[l];r(e.shapes,u)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,l=this.material.length;A<l;A++)o.push(r(e.materials,this.material[A]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];s.animations.push(r(e.animations,A))}}if(t){let o=a(e.geometries),A=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),c=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),c.length>0&&(n.skeletons=c),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let A=[];for(let l in o){let h=o[l];delete h.metadata,A.push(h)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new k(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sp={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,A=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,n),p=this._getHandJoint(l,g);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],c=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&c>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return o!==null&&(o.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},ha={h:0,s:0,l:0};function XA(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=kl(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=XA(a,r,e+1/3),this.g=XA(a,r,e),this.b=XA(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return ht.workingToColorSpace(rn.copy(this),e),Math.round(At(rn.r*255,0,255))*65536+Math.round(At(rn.g*255,0,255))*256+Math.round(At(rn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),A,l,h=(o+a)/2;if(o===a)A=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return e.h=A,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=En){ht.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(ha);let n=pr(Ci.h,ha.h,t),s=pr(Ci.s,ha.s,t),r=pr(Ci.l,ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new ke;ke.NAMES=lu;var pi=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new k,Ai=new k,qA=new k,li=new k,bs=new k,Es=new k,Ah=new k,JA=new k,KA=new k,ZA=new k,jA=new ft,$A=new ft,el=new ft,Bi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),Ai.subVectors(n,t),qA.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(Ai),A=Hn.dot(qA),l=Ai.dot(Ai),h=Ai.dot(qA),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let c=1/u,d=(l*A-o*h)*c,m=(a*h-o*A)*c;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,A){return this.getBarycoord(e,t,n,s,li)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,li.x),A.addScaledVector(a,li.y),A.addScaledVector(o,li.z),A)}static getInterpolatedAttribute(e,t,n,s,r,a){return jA.setScalar(0),$A.setScalar(0),el.setScalar(0),jA.fromBufferAttribute(e,t),$A.fromBufferAttribute(e,n),el.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jA,r.x),a.addScaledVector($A,r.y),a.addScaledVector(el,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),Ai.subVectors(e,t),Hn.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Hn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Es.subVectors(r,n),JA.subVectors(e,n);let A=bs.dot(JA),l=Es.dot(JA);if(A<=0&&l<=0)return t.copy(n);KA.subVectors(e,s);let h=bs.dot(KA),u=Es.dot(KA);if(h>=0&&u<=h)return t.copy(s);let c=A*u-h*l;if(c<=0&&A>=0&&h<=0&&A-h>0)return a=A/(A-h),t.copy(n).addScaledVector(bs,a);ZA.subVectors(e,r);let d=bs.dot(ZA),m=Es.dot(ZA);if(m>=0&&d<=m)return t.copy(r);let g=d*l-A*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Es,o);let f=h*m-d*u;if(f<=0&&u-h>=0&&d-m>=0)return Ah.subVectors(r,s),o=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Ah,o);let p=1/(f+g+c);return a=g*p,o=c*p,t.copy(n).addScaledVector(bs,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ot=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),da.subVectors(this.max,Ar),Ms.subVectors(e.a,Ar),ws.subVectors(e.b,Ar),Cs.subVectors(e.c,Ar),Si.subVectors(ws,Ms),Ii.subVectors(Cs,ws),Ji.subVectors(Ms,Cs);let t=[0,-Si.z,Si.y,0,-Ii.z,Ii.y,0,-Ji.z,Ji.y,Si.z,0,-Si.x,Ii.z,0,-Ii.x,Ji.z,0,-Ji.x,-Si.y,Si.x,0,-Ii.y,Ii.x,0,-Ji.y,Ji.x,0];return!tl(t,Ms,ws,Cs,da)||(t=[1,0,0,0,1,0,0,0,1],!tl(t,Ms,ws,Cs,da))?!1:(fa.crossVectors(Si,Ii),t=[fa.x,fa.y,fa.z],tl(t,Ms,ws,Cs,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new k,new k,new k,new k,new k,new k,new k,new k],Gn=new k,ua=new Ot,Ms=new k,ws=new k,Cs=new k,Si=new k,Ii=new k,Ji=new k,Ar=new k,da=new k,fa=new k,Ki=new k;function tl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),A=e.dot(Ki),l=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(A,l,h),Math.min(A,l,h))>o)return!1}return!0}var ui=rp();function rp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let A=0;A<256;++A){let l=A-127;l<-27?(n[A]=0,n[A|256]=32768,s[A]=24,s[A|256]=24):l<-14?(n[A]=1024>>-l-14,n[A|256]=1024>>-l-14|32768,s[A]=-l-1,s[A|256]=-l-1):l<=15?(n[A]=l+15<<10,n[A|256]=l+15<<10|32768,s[A]=13,s[A|256]=13):l<128?(n[A]=31744,n[A|256]=64512,s[A]=24,s[A|256]=24):(n[A]=31744,n[A|256]=64512,s[A]=13,s[A|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let A=1;A<1024;++A){let l=A<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[A]=l|h}for(let A=1024;A<2048;++A)r[A]=939524096+(A-1024<<13);for(let A=1;A<31;++A)a[A]=A<<23;a[31]=1199570944,a[32]=2147483648;for(let A=33;A<63;++A)a[A]=2147483648+(A-32<<23);a[63]=3347054592;for(let A=1;A<64;++A)A!==32&&(o[A]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function ap(i){Math.abs(i)>65504&&Xe("DataUtils.toHalfFloat(): Value out of range."),i=At(i,-65504,65504),ui.floatView[0]=i;let e=ui.uint32View[0],t=e>>23&511;return ui.baseTable[t]+((e&8388607)>>ui.shiftTable[t])}function op(i){let e=i>>10;return ui.uint32View[0]=ui.mantissaTable[ui.offsetTable[e]+(i&1023)]+ui.exponentTable[e],ui.floatView[0]}var es=class{static toHalfFloat(e){return ap(e)}static fromHalfFloat(e){return op(e)}},Nt=new k,pa=new We,Ap=0,Et=class extends Zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?Vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ou(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Au(e,this.array)}};var _r=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var br=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},lp=new Ot,lr=new k,nl=new k,Dt=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(nl)),this.expandByPoint(lr.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cp=0,Bn=new qe,il=new Mn,Ss=new k,bn=new Ot,cr=new Ot,Wt=new k,_t=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?br:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return il.lookAt(e),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(bn.min,cr.min),bn.expandByPoint(Wt),Wt.addVectors(bn.max,cr.max),bn.expandByPoint(Wt)):(bn.expandByPoint(cr.min),bn.expandByPoint(cr.max))}bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],A=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Wt.fromBufferAttribute(o,l),A&&(Ss.fromBufferAttribute(e,l),Wt.add(Ss)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],A=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)o[S]=new k,A[S]=new k;let h=new k,u=new k,c=new k,d=new We,m=new We,g=new We,f=new k,p=new k;function v(S,I,D){l[S]=l[I]=l[D]=1,h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,I),c.fromBufferAttribute(n,D),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,I),g.fromBufferAttribute(r,D),u.sub(h),c.sub(h),m.sub(d),g.sub(d);let U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(f.copy(u).multiplyScalar(g.y).addScaledVector(c,-m.y).multiplyScalar(U),p.copy(c).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(U),o[S].add(f),o[I].add(f),o[D].add(f),A[S].add(p),A[I].add(p),A[D].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let S=0,I=_.length;S<I;++S){let D=_[S],U=D.start,V=D.count;for(let B=U,z=U+V;B<z;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new k,E=new k,M=new k,x=new k;function b(S){M.fromBufferAttribute(s,S),x.copy(M);let I=o[S];y.copy(I),y.sub(M.multiplyScalar(M.dot(I))).normalize(),E.crossVectors(x,I);let U=E.dot(A[S])<0?-1:1;a.setXYZW(S,y.x,y.y,y.z,U)}for(let S=0,I=n.count;S<I;++S)l[S]&&b(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,d=n.count;c<d;c++)n.setXYZ(c,0,0,0);let s=new k,r=new k,a=new k,o=new k,A=new k,l=new k,h=new k,u=new k;if(e)for(let c=0,d=e.count;c<d;c+=3){let m=e.getX(c+0),g=e.getX(c+1),f=e.getX(c+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),A.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),o.add(h),A.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,A.x,A.y,A.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let c=0,d=t.count;c<d;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(c+0,h.x,h.y,h.z),n.setXYZ(c+1,h.x,h.y,h.z),n.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,A){let l=o.array,h=o.itemSize,u=o.normalized,c=new l.constructor(A.length*h),d=0,m=0;for(let g=0,f=A.length;g<f;g++){o.isInterleavedBufferAttribute?d=A[g]*o.data.stride+o.offset:d=A[g]*h;for(let p=0;p<h;p++)c[m++]=l[d++]}return new Et(c,h,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let A=s[o],l=e(A,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let A=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let c=l[h],d=e(c,n);A.push(d)}t.morphAttributes[o]=A}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(e[l]=A[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let l=n[A];e.data.attributes[A]=l.toJSON(e.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],h=[];for(let u=0,c=l.length;u<c;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[A]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let c=0,d=u.length;c<d;c++)h.push(u[c].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sl=new k,hp=new k,up=new Ke,Wn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sl.subVectors(n,t).cross(hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||up.getNormalMatrix(e),s=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dp=0,Di=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Oi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=xl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let A=r[o];delete A.metadata,a.push(A)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hi=new k,rl=new k,ma=new k,ga=new k,ks=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rl.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ga.copy(this.origin).sub(rl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ma),o=ga.dot(this.direction),A=-ga.dot(ma),l=ga.lengthSq(),h=Math.abs(1-a*a),u,c,d,m;if(h>0)if(u=a*A-o,c=a*o-A,m=r*h,u>=0)if(c>=-m)if(c<=m){let g=1/h;u*=g,c*=g,d=u*(u+a*c+2*o)+c*(a*u+c+2*A)+l}else c=r,u=Math.max(0,-(a*c+o)),d=-u*u+c*(c+2*A)+l;else c=-r,u=Math.max(0,-(a*c+o)),d=-u*u+c*(c+2*A)+l;else c<=-m?(u=Math.max(0,-(-a*r+o)),c=u>0?-r:Math.min(Math.max(-r,-A),r),d=-u*u+c*(c+2*A)+l):c<=m?(u=0,c=Math.min(Math.max(-r,-A),r),d=c*(c+2*A)+l):(u=Math.max(0,-(a*r+o)),c=u>0?r:Math.min(Math.max(-r,-A),r),d=-u*u+c*(c+2*A)+l);else c=a>0?-r:r,u=Math.max(0,-(a*c+o)),d=-u*u+c*(c+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rl).addScaledVector(ma,c),d}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,A=n+a;return A<0?null:o<0?this.at(A,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,A,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,c=this.origin;return l>=0?(n=(e.min.x-c.x)*l,s=(e.max.x-c.x)*l):(n=(e.max.x-c.x)*l,s=(e.min.x-c.x)*l),h>=0?(r=(e.min.y-c.y)*h,a=(e.max.y-c.y)*h):(r=(e.max.y-c.y)*h,a=(e.min.y-c.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-c.z)*u,A=(e.max.z-c.z)*u):(o=(e.max.z-c.z)*u,A=(e.min.z-c.z)*u),n>A||o>s)||((o>n||n!==n)&&(n=o),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,A=o.x,l=o.y,h=o.z,u=e.x-a.x,c=e.y-a.y,d=e.z-a.z,m=t.x-a.x,g=t.y-a.y,f=t.z-a.z,p=n.x-a.x,v=n.y-a.y,_=n.z-a.z,y=Math.abs(A),E=Math.abs(l),M=Math.abs(h),x,b,S,I,D,U,V,B,z,P,Q,ee;if(y>=E&&y>=M?(S=A,U=u,z=m,ee=p,A>=0?(x=l,b=h,I=c,D=d,V=g,B=f,P=v,Q=_):(x=h,b=l,I=d,D=c,V=f,B=g,P=_,Q=v)):E>=M?(S=l,U=c,z=g,ee=v,l>=0?(x=h,b=A,I=d,D=u,V=f,B=m,P=_,Q=p):(x=A,b=h,I=u,D=d,V=m,B=f,P=p,Q=_)):(S=h,U=d,z=f,ee=_,h>=0?(x=A,b=l,I=u,D=c,V=m,B=g,P=p,Q=v):(x=l,b=A,I=c,D=u,V=g,B=m,P=v,Q=p)),S===0)return null;let G=x/S,K=b/S,te=1/S,he=I-G*U,Me=D-K*U,N=V-G*z,R=B-K*z,H=P-G*ee,j=Q-K*ee,Z=H*R-j*N,Ae=he*j-Me*H,Ye=N*Me-R*he;if(s){if(Z<0||Ae<0||Ye<0)return null}else if((Z<0||Ae<0||Ye<0)&&(Z>0||Ae>0||Ye>0))return null;let ve=Z+Ae+Ye;if(ve===0)return null;let $e=te*(Z*U+Ae*z+Ye*ee);return(ve>0?$e<0:$e>0)?null:this.at($e/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fi=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lh=new qe,Zi=new ks,va=new Dt,ch=new k,xa=new k,ya=new k,_a=new k,al=new k,ba=new k,hh=new k,Ea=new k,ot=class extends Mn{constructor(e=new _t,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ba.set(0,0,0);for(let A=0,l=r.length;A<l;A++){let h=o[A],u=r[A];h!==0&&(al.fromBufferAttribute(u,e),a?ba.addScaledVector(al,h):ba.addScaledVector(al.sub(t),h))}t.add(ba)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(va.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(va,ch)===null||Zi.origin.distanceToSquared(ch)>(e.far-e.near)**2))&&(lh.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(lh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,A=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,c=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=c.length;m<g;m++){let f=c[m],p=a[f.materialIndex],v=Math.max(f.start,d.start),_=Math.min(o.count,Math.min(f.start+f.count,d.start+d.count));for(let y=v,E=_;y<E;y+=3){let M=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=Ma(this,p,e,n,l,h,u,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let f=m,p=g;f<p;f+=3){let v=o.getX(f),_=o.getX(f+1),y=o.getX(f+2);s=Ma(this,a,e,n,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(a))for(let m=0,g=c.length;m<g;m++){let f=c[m],p=a[f.materialIndex],v=Math.max(f.start,d.start),_=Math.min(A.count,Math.min(f.start+f.count,d.start+d.count));for(let y=v,E=_;y<E;y+=3){let M=y,x=y+1,b=y+2;s=Ma(this,p,e,n,l,h,u,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(A.count,d.start+d.count);for(let f=m,p=g;f<p;f+=3){let v=f,_=f+1,y=f+2;s=Ma(this,a,e,n,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function fp(i,e,t,n,s,r,a,o){let A;if(e.side===hn?A=n.intersectTriangle(a,r,s,!0,o):A=n.intersectTriangle(s,r,a,e.side===$n,o),A===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ea);return l<t.near||l>t.far?null:{distance:l,point:Ea.clone(),object:i}}function Ma(i,e,t,n,s,r,a,o,A,l){i.getVertexPosition(o,xa),i.getVertexPosition(A,ya),i.getVertexPosition(l,_a);let h=fp(i,e,t,n,xa,ya,_a,hh);if(h){let u=new k;Bi.getBarycoord(hh,xa,ya,_a,u),s&&(h.uv=Bi.getInterpolatedAttribute(s,o,A,l,u,new We)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,o,A,l,u,new We)),a&&(h.normal=Bi.getInterpolatedAttribute(a,o,A,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let c={a:o,b:A,c:l,normal:new k,materialIndex:0};Bi.getNormal(xa,ya,_a,c.normal),h.face=c,h.barycoord=u}return h}var gn=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,A,l=Yt,h=Yt,u,c){super(null,a,o,A,l,h,s,r,u,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new qe,uh=new qe,wa=[],dh=new Ot,pp=new qe,hr=new ot,ur=new Dt,ts=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ot),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),dh.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),ur.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),uh.multiplyMatrices(n,Is),hr.matrixWorld=uh,hr.raycast(e,wa);for(let a=0,o=wa.length;a<o;a++){let A=wa[a];A.instanceId=r,A.object=this,t.push(A)}wa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gn(new Float32Array(s*this.count),s,this.count,ei,Ln));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,A=s*e;return r[A]=o,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new Dt,mp=new We(.5,.5),Ca=new k,Fn=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],A=r[2],l=r[3],h=r[4],u=r[5],c=r[6],d=r[7],m=r[8],g=r[9],f=r[10],p=r[11],v=r[12],_=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-a,d-h,p-m,E-v).normalize(),s[1].setComponents(l+a,d+h,p+m,E+v).normalize(),s[2].setComponents(l+o,d+u,p+g,E+_).normalize(),s[3].setComponents(l-o,d-u,p-g,E-_).normalize(),n)s[4].setComponents(A,c,f,y).normalize(),s[5].setComponents(l-A,d-c,p-f,E-y).normalize();else if(s[4].setComponents(l-A,d-c,p-f,E-y).normalize(),t===Dn)s[5].setComponents(l+A,d+c,p+f,E+y).normalize();else if(t===vr)s[5].setComponents(A,c,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=mp.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fh=new qe,Ya=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fn),n[s].setFromProjectionMatrix(fh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Xa=class extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ph=new qe,hl=new ks,Sa=new Dt,Ia=new k,mi=class extends Mn{constructor(e=new _t,t=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;ph.copy(s).invert(),hl.copy(e.ray).applyMatrix4(ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),A=o*o,l=n.index,u=n.attributes.position;if(l!==null){let c=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=c,g=d;m<g;m++){let f=l.getX(m);Ia.fromBufferAttribute(u,f),mh(Ia,f,A,s,e,t,this)}}else{let c=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=c,g=d;m<g;m++)Ia.fromBufferAttribute(u,m),mh(Ia,m,A,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mh(i,e,t,n,s,r,a){let o=hl.distanceSqToPoint(i);if(o<t){let A=new k;hl.closestPointToPoint(i,A),A.applyMatrix4(n);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Er=class extends mn{constructor(e=[],t=as,n,s,r,a,o,A,l,h){super(e,t,n,s,r,a,o,A,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var wn=class extends mn{constructor(e,t,n=un,s,r,a,o=Yt,A=Yt,l,h=fi,u=1){if(h!==fi&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:u};super(c,s,r,a,o,A,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mr=class extends wn{constructor(e,t=un,n=as,s,r,a=Yt,o=Yt,A,l=fi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,A,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wr=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zs=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let A=[],l=[],h=[],u=[],c=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function m(g,f,p,v,_,y,E,M,x,b,S){let I=y/x,D=E/b,U=y/2,V=E/2,B=M/2,z=x+1,P=b+1,Q=0,ee=0,G=new k;for(let K=0;K<P;K++){let te=K*D-V;for(let he=0;he<z;he++){let Me=he*I-U;G[g]=Me*v,G[f]=te*_,G[p]=B,l.push(G.x,G.y,G.z),G[g]=0,G[f]=0,G[p]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(he/x),u.push(1-K/b),Q+=1}}for(let K=0;K<b;K++)for(let te=0;te<x;te++){let he=c+te+z*K,Me=c+te+z*(K+1),N=c+(te+1)+z*(K+1),R=c+(te+1)+z*K;A.push(he,Me,R),A.push(Me,N,R),ee+=6}o.addGroup(d,ee,S),d+=ee,c+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Cr=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],A=[],l=new k,h=new We;a.push(0,0,0),o.push(0,0,1),A.push(.5,.5);for(let u=0,c=3;u<=t;u++,c+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[c]/e+1)/2,h.y=(a[c+1]/e+1)/2,A.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sr=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],c=[],d=[],m=0,g=[],f=n/2,p=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(d,2));function v(){let y=new k,E=new k,M=0,x=(t-e)/n;for(let b=0;b<=r;b++){let S=[],I=b/r,D=I*(t-e)+e;for(let U=0;U<=s;U++){let V=U/s,B=V*A+o,z=Math.sin(B),P=Math.cos(B);E.x=D*z,E.y=-I*n+f,E.z=D*P,u.push(E.x,E.y,E.z),y.set(z,x,P).normalize(),c.push(y.x,y.y,y.z),d.push(V,1-I),S.push(m++)}g.push(S)}for(let b=0;b<s;b++)for(let S=0;S<r;S++){let I=g[S][b],D=g[S+1][b],U=g[S+1][b+1],V=g[S][b+1];(e>0||S!==0)&&(h.push(I,D,V),M+=3),(t>0||S!==r-1)&&(h.push(D,U,V),M+=3)}l.addGroup(p,M,0),p+=M}function _(y){let E=m,M=new We,x=new k,b=0,S=y===!0?e:t,I=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,f*I,0),c.push(0,I,0),d.push(.5,.5),m++;let D=m;for(let U=0;U<=s;U++){let B=U/s*A+o,z=Math.cos(B),P=Math.sin(B);x.x=S*P,x.y=f*I,x.z=S*z,u.push(x.x,x.y,x.z),c.push(0,I,0),M.x=z*.5+.5,M.y=P*.5*I+.5,d.push(M.x,M.y),m++}for(let U=0;U<s;U++){let V=E+U,B=D+U;y===!0?h.push(B,B+1,V):h.push(B+1,B,V),b+=3}l.addGroup(p,b,y===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ir=class i extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new k,y=new k,E=new k;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],y),d(t[M+2],E),A(_,y,E,v)}function A(v,_,y,E){let M=E+1,x=[];for(let b=0;b<=M;b++){x[b]=[];let S=v.clone().lerp(y,b/M),I=_.clone().lerp(y,b/M),D=M-b;for(let U=0;U<=D;U++)U===0&&b===M?x[b][U]=S:x[b][U]=S.clone().lerp(I,U/D)}for(let b=0;b<M;b++)for(let S=0;S<2*(M-b)-1;S++){let I=Math.floor(S/2);S%2===0?(c(x[b][I+1]),c(x[b+1][I]),c(x[b][I])):(c(x[b][I+1]),c(x[b+1][I+1]),c(x[b+1][I]))}}function l(v){let _=new k;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new k;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=f(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(y,1-E)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],E=a[v+4],M=Math.max(_,y,E),x=Math.min(_,y,E);M>.9&&x<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function c(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let v=new k,_=new k,y=new k,E=new k,M=new We,x=new We,b=new We;for(let S=0,I=0;S<r.length;S+=9,I+=6){v.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),M.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),b.set(a[I+4],a[I+5]),E.copy(v).add(_).add(y).divideScalar(3);let D=f(E);g(M,I+0,v,D),g(x,I+2,_,D),g(b,I+4,y,D)}}function g(v,_,y,E){E<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=E/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ns=class i extends Ir{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Tr=class i extends Ir{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Cn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),A=Math.floor(s),l=o+1,h=A+1,u=e/o,c=t/A,d=[],m=[],g=[],f=[];for(let p=0;p<h;p++){let v=p*c-a;for(let _=0;_<l;_++){let y=_*u-r;m.push(y,-v,0),g.push(0,0,1),f.push(_/o),f.push(1-p/A)}}for(let p=0;p<A;p++)for(let v=0;v<o;v++){let _=v+l*p,y=v+l*(p+1),E=v+1+l*(p+1),M=v+1+l*p;d.push(_,y,M),d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function As(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gh(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=As(i[t]);for(let s in n)e[s]=n[s]}return e}function gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var cu={clone:As,merge:on},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qa=class extends dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ja=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ka=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],A=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ll:r=e,o=2*t-n;break;case cl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(A===void 0)switch(this.getSettings_().endingEnd){case ll:a=e,A=2*n-t;break;case cl:a=1,A=n+s[1]-s[0];break;default:a=e-1,A=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(A-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,h=this._offsetPrev,u=this._offsetNext,c=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),g=m*m,f=g*m,p=-c*f+2*c*g-c*m,v=(1+c)*f+(-1.5-2*c)*g+(-.5+c)*m+1,_=(-1-d)*f+(1.5+d)*g+.5*m,y=d*f-d*g;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+v*a[l+E]+_*a[A+E]+y*a[u+E];return r}},ja=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,h=(n-t)/(s-t),u=1-h;for(let c=0;c!==o;++c)r[c]=a[l+c]*u+a[A+c]*h;return r}},$a=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},eo=class extends Ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=e*o,l=A-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),g=1-m;for(let f=0;f!==o;++f)r[f]=a[l+f]*g+a[A+f]*m;return r}let c=o*2,d=e-1;for(let m=0;m!==o;++m){let g=a[l+m],f=a[A+m],p=d*c+m*2,v=u[p],_=u[p+1],y=e*c+m*2,E=h[y],M=h[y+1],x=_p(n,t,v,E,s);r[m]=hu(x,g,_,M,f)}return r}};function hu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _p(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=hu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let A=yp(r,e,t,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-o/A))}return r}var Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ta(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Va:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break;case ol:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ta(this.settings)&&(vh(this.settings.inTangents,e),vh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ta(this.settings)&&(xh(this.settings.inTangents,e),xh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let A=n[o];if(typeof A=="number"&&isNaN(A)){Je("KeyframeTrack: Time is not a valid number.",this,o,A),e=!1;break}if(a!==null&&a>A){Je("KeyframeTrack: Out of order keys.",this,o,A,a),e=!1;break}a=A}if(s!==void 0&&Ff(s))for(let o=0,A=s.length;o!==A;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=e.length-1,a=1;for(let o=1;o<r;++o){let A=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)A=!0;else{let u=o*n,c=u-n,d=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[c+m]||g!==t[d+m]){A=!0;break}}}if(A){if(o!==a){e[a]=e[o];let u=o*n,c=a*n;for(let d=0;d!==n;++d)t[c+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,A=a*n,l=0;l!==n;++l)t[A+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Va;var Li=class extends Sn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=mr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};to.prototype.ValueTypeName="color";var no=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="number";var io=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)jn.slerpFlat(r,0,a,l-o,a,l,A);return r}},Br=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new io(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=mr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="vector";var ro=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,A,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),A?A(h):h},this.setURLModifier=function(h){return A=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,c=l.length;u<c;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new ro,ao=class{constructor(e){this.manager=e!==void 0?e:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=new k,Ra=new jn,Kn=new k,Rr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,Ra,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,Ra,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ba,Ra,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,Ra,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new k,yh=new We,_h=new We,Zt=class extends Rr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,yh,_h),t.subVectors(_h,yh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/A,t-=a.offsetY*n/l,s*=a.width/A,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ni=class extends Rr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,A=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,A=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Yn=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Bs=-90,Rs=1,Vs=class extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Bs,Rs,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Bs,Rs,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Bs,Rs,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Bs,Rs,e,t);o.layers=this.layers,this.add(o);let A=new Zt(Bs,Rs,e,t);A.layers=this.layers,this.add(A);let l=new Zt(Bs,Rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,A]=t;for(let l of t)this.remove(l);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,A,l,h]=this.children,u=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,c,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},oo=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Gl="\\[\\]\\.:\\/",bp=new RegExp("["+Gl+"]","g"),Wl="[^"+Gl+"]",Ep="[^"+Gl.replace("\\.","")+"]",Mp=/((?:WC+[\/:])*)/.source.replace("WC",Wl),wp=/(WCOD+)?/.source.replace("WCOD",Ep),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),Sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),Ip=new RegExp("^"+Mp+wp+Cp+Sp+"$"),Tp=["material","materials","bones","map"],ul=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(e){let t=Ip.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let A=n(o.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=ul;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ov=new Float32Array(1);var bh=new qe,Dr=class{constructor(e,t,n=0,s=1/0){this.ray=new ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,n=[]){return dl(e,this,n,t),n.sort(Eh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)dl(e[s],this,n,t);return n.sort(Eh),n}};function Eh(i,e){return i.distance-e.distance}function dl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)dl(r[a],e,t,!0)}}var fl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Yl(i,e,t,n){let s=Bp(n);switch(t){case Fl:return i*e;case ei:return i*e/s.components*s.byteLength;case po:return i*e/s.components*s.byteLength;case Pn:return i*e*2/s.components*s.byteLength;case mo:return i*e*2/s.components*s.byteLength;case Ul:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case go:return i*e*4/s.components*s.byteLength;case Lr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:case _o:return Math.max(i,16)*Math.max(e,8)/4;case vo:case yo:return Math.max(i,8)*Math.max(e,8)/2;case bo:case Eo:case wo:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case Qr:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vo:case Ho:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kr:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bp(i){switch(i){case qt:case Tl:return{byteLength:1,components:1};case Ws:case Bl:case an:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case un:case ho:case Ln:return{byteLength:4,components:1};case Rl:case Dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Uu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dp(i){let e=new WeakMap;function t(o,A){let l=o.array,h=o.usage,u=l.byteLength,c=i.createBuffer();i.bindBuffer(A,c),i.bufferData(A,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:c,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,A,l){let h=A.array,u=A.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let c=0;for(let d=1;d<u.length;d++){let m=u[c],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++c,u[c]=g)}u.length=c+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let A=e.get(o);A&&(i.deleteBuffer(A.buffer),e.delete(o))}function a(o,A){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,A));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,A),l.version=o.version}}return{get:s,remove:r,update:a}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mm=`#ifdef USE_ENVMAP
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tm=`PhysicalMaterial material;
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
#endif`,Bm=`uniform sampler2D dfgLUT;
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
}`,Rm=`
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform float backgroundBlurriness;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,ag=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Fp,alphahash_pars_fragment:Up,alphamap_fragment:Lp,alphamap_pars_fragment:Pp,alphatest_fragment:Np,alphatest_pars_fragment:Op,aomap_fragment:Qp,aomap_pars_fragment:kp,batching_pars_vertex:zp,batching_vertex:Vp,begin_vertex:Hp,beginnormal_vertex:Gp,bsdfs:Wp,iridescence_fragment:Yp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:Zp,color_fragment:jp,color_pars_fragment:$p,color_pars_vertex:em,color_vertex:tm,common:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:Am,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:dm,envmap_physical_pars_fragment:Mm,envmap_vertex:fm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:vm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:ym,lights_lambert_fragment:_m,lights_lambert_pars_fragment:bm,lights_pars_begin:Em,lights_toon_fragment:wm,lights_toon_pars_fragment:Cm,lights_phong_fragment:Sm,lights_phong_pars_fragment:Im,lights_physical_fragment:Tm,lights_physical_pars_fragment:Bm,lights_fragment_begin:Rm,lights_fragment_maps:Dm,lights_fragment_end:Fm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Om,map_fragment:Qm,map_pars_fragment:km,map_particle_fragment:zm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Wm,morphcolor_vertex:Ym,morphnormal_vertex:Xm,morphtarget_pars_vertex:qm,morphtarget_vertex:Jm,normal_fragment_begin:Km,normal_fragment_maps:Zm,normal_pars_fragment:jm,normal_pars_vertex:$m,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:a0,packing:o0,premultiplied_alpha_fragment:A0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:v0,skinning_pars_vertex:x0,skinning_vertex:y0,skinnormal_vertex:_0,specularmap_fragment:b0,specularmap_pars_fragment:E0,tonemapping_fragment:M0,tonemapping_pars_fragment:w0,transmission_fragment:C0,transmission_pars_fragment:S0,uv_pars_fragment:I0,uv_pars_vertex:T0,uv_vertex:B0,worldpos_vertex:R0,background_vert:D0,background_frag:F0,backgroundCube_vert:U0,backgroundCube_frag:L0,cube_vert:P0,cube_frag:N0,depth_vert:O0,depth_frag:Q0,distance_vert:k0,distance_frag:z0,equirect_vert:V0,equirect_frag:H0,linedashed_vert:G0,linedashed_frag:W0,meshbasic_vert:Y0,meshbasic_frag:X0,meshlambert_vert:q0,meshlambert_frag:J0,meshmatcap_vert:K0,meshmatcap_frag:Z0,meshnormal_vert:j0,meshnormal_frag:$0,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:ag,points_frag:og,shadow_vert:Ag,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},Ce={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ni={basic:{uniforms:on([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:on([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:on([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:on([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:on([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:on([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:on([Ce.points,Ce.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:on([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:on([Ce.common,Ce.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:on([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:on([Ce.sprite,Ce.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:on([Ce.common,Ce.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:on([Ce.lights,Ce.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ni.physical={uniforms:on([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var qo={r:0,b:0,g:0},ug=new qe,Lu=new Ke;Lu.set(-1,0,0,0,1,0,0,0,1);function dg(i,e,t,n,s,r){let a=new ke(0),o=s===!0?0:1,A,l,h=null,u=0,c=null;function d(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let y=v.backgroundBlurriness>0;_=e.get(_,y)}return _}function m(v){let _=!1,y=d(v);y===null?f(a,o):y&&y.isColor&&(f(y,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,_){let y=d(_);y&&y.isCubeTexture?(l===void 0&&(l=new ot(new zs(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:As(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lu),l.material.toneMapped=ht.getTransfer(y.colorSpace)!==yt,(h!==y||u!==y.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,c=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(A===void 0&&(A=new ot(new Cn(2,2),new dt({name:"BackgroundMaterial",uniforms:As(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=y,A.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,A.material.toneMapped=ht.getTransfer(y.colorSpace)!==yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),A.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||c!==i.toneMapping)&&(A.material.needsUpdate=!0,h=y,u=y.version,c=i.toneMapping),A.layers.enableAll(),v.unshift(A,A.geometry,A.material,0,0,null))}function f(v,_){v.getRGB(qo,Hl(i)),t.buffers.color.setClear(qo.r,qo.g,qo.b,_,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:m,addToRenderList:g,dispose:p}}function fg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(D,U,V,B,z){let P=!1,Q=u(D,B,V,U);r!==Q&&(r=Q,l(r.object)),P=d(D,B,V,z),P&&m(D,B,V,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,y(D,U,V,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function A(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,U,V,B){let z=B.wireframe===!0,P=n[U.id];P===void 0&&(P={},n[U.id]=P);let Q=D.isInstancedMesh===!0?D.id:0,ee=P[Q];ee===void 0&&(ee={},P[Q]=ee);let G=ee[V.id];G===void 0&&(G={},ee[V.id]=G);let K=G[z];return K===void 0&&(K=c(A()),G[z]=K),K}function c(D){let U=[],V=[],B=[];for(let z=0;z<t;z++)U[z]=0,V[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:B,object:D,attributes:{},index:null}}function d(D,U,V,B){let z=r.attributes,P=U.attributes,Q=0,ee=V.getAttributes();for(let G in ee)if(ee[G].location>=0){let te=z[G],he=P[G];if(he===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(he=D.instanceColor)),te===void 0||te.attribute!==he||he&&te.data!==he.data)return!0;Q++}return r.attributesNum!==Q||r.index!==B}function m(D,U,V,B){let z={},P=U.attributes,Q=0,ee=V.getAttributes();for(let G in ee)if(ee[G].location>=0){let te=P[G];te===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));let he={};he.attribute=te,te&&te.data&&(he.data=te.data),z[G]=he,Q++}r.attributes=z,r.attributesNum=Q,r.index=B}function g(){let D=r.newAttributes;for(let U=0,V=D.length;U<V;U++)D[U]=0}function f(D){p(D,0)}function p(D,U){let V=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;V[D]=1,B[D]===0&&(i.enableVertexAttribArray(D),B[D]=1),z[D]!==U&&(i.vertexAttribDivisor(D,U),z[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let V=0,B=U.length;V<B;V++)U[V]!==D[V]&&(i.disableVertexAttribArray(V),U[V]=0)}function _(D,U,V,B,z,P,Q){Q===!0?i.vertexAttribIPointer(D,U,V,z,P):i.vertexAttribPointer(D,U,V,B,z,P)}function y(D,U,V,B){g();let z=B.attributes,P=V.getAttributes(),Q=U.defaultAttributeValues;for(let ee in P){let G=P[ee];if(G.location>=0){let K=z[ee];if(K===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let te=K.normalized,he=K.itemSize,Me=e.get(K);if(Me===void 0)continue;let N=Me.buffer,R=Me.type,H=Me.bytesPerElement,j=R===i.INT||R===i.UNSIGNED_INT||K.gpuType===ho;if(K.isInterleavedBufferAttribute){let Z=K.data,Ae=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Ye=K.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let ve=0;ve<G.locationSize;ve++)p(G.location+ve,Z.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<G.locationSize;ve++)f(G.location+ve);i.bindBuffer(i.ARRAY_BUFFER,N);for(let ve=0;ve<G.locationSize;ve++)_(G.location+ve,he/G.locationSize,R,te,Ae*H,(Ye+he/G.locationSize*ve)*H,j)}else{if(K.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)p(G.location+Z,K.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Z=0;Z<G.locationSize;Z++)f(G.location+Z);i.bindBuffer(i.ARRAY_BUFFER,N);for(let Z=0;Z<G.locationSize;Z++)_(G.location+Z,he/G.locationSize,R,te,he*H,he/G.locationSize*Z*H,j)}}else if(Q!==void 0){let te=Q[ee];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(G.location,te);break;case 3:i.vertexAttrib3fv(G.location,te);break;case 4:i.vertexAttrib4fv(G.location,te);break;default:i.vertexAttrib1fv(G.location,te)}}}}v()}function E(){S();for(let D in n){let U=n[D];for(let V in U){let B=U[V];for(let z in B){let P=B[z];for(let Q in P)h(P[Q].object),delete P[Q];delete B[z]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let V in U){let B=U[V];for(let z in B){let P=B[z];for(let Q in P)h(P[Q].object),delete P[Q];delete B[z]}}delete n[D.id]}function x(D){for(let U in n){let V=n[U];for(let B in V){let z=V[B];if(z[D.id]===void 0)continue;let P=z[D.id];for(let Q in P)h(P[Q].object),delete P[Q];delete z[D.id]}}}function b(D){for(let U in n){let V=n[U],B=D.isInstancedMesh===!0?D.id:0,z=V[B];if(z!==void 0){for(let P in z){let Q=z[P];for(let ee in Q)h(Q[ee].object),delete Q[ee];delete z[P]}delete V[B],Object.keys(V).length===0&&delete n[U]}}}function S(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:f,disableUnusedAttributes:v}}function pg(i,e,t){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),t.update(l,n,1)}function a(A,l,h){h!==0&&(i.drawArraysInstanced(n,A,l,h),t.update(l,n,h))}function o(A,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,h);let c=0;for(let d=0;d<h;d++)c+=l[d];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===an&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==qt&&x!==Ln&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=A(l);h!==l&&(Xe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:c,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,maxSamples:E,samples:M}}function gg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Wn,o=new Ke,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){let d=u.length!==0||c||n!==0||s;return s=c,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,c){t=h(u,c,0)},this.setState=function(u,c,d){let m=u.clippingPlanes,g=u.clipIntersection,f=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!f)r?h(null):l();else{let v=r?0:n,_=v*4,y=p.clippingState||null;A.value=y,y=h(m,c,_,d);for(let E=0;E!==_;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,c,d,m){let g=u!==null?u.length:0,f=null;if(g!==0){if(f=A.value,m!==!0||f===null){let p=d+g*4,v=c.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<p)&&(f=new Float32Array(p));for(let _=0,y=d;_!==g;++_,y+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(f,y),f[y+3]=a.constant}A.value=f,A.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,f}}var Wr=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zs(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:is});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Mt),new Vs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},du=256,vg=3,xg=20,Pu=256,Nu=16,yg=3,_g=new k,bg=new ke,Ko=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new ot(new zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=_g}=r,A=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,c=A.autoClearColor,d=A.autoClearDepth,m=A.autoClearStencil,g=e.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,g===null&&(e.background=A.getClearColor(bg));let f=new Vs(n,s,h);return f.position.copy(o),f.update(A,e),A.autoClear=u,A.autoClearColor=c,A.autoClearDepth=d,A.autoClearStencil=m,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(du,zl(e))}_fromTexture(e,t){e.mapping===as||e.mapping===Gs?this._setSize(e.image.length===0?du:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fu(e,!1,!1),n=Math.log2(e)-vg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===as||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Eg(),this._integrationMaterial=Mg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let A=o>0?Math.log2(t)+.5*Math.log2(6/(Pu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=A,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function fu(i,e,t){return new Wr(i,{minFilter:Xn,generateMipmaps:e,type:an,colorSpace:$i,depthBuffer:t})}function Yr(i,e,t){return new dt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:hn,blending:is,depthTest:!1,depthWrite:!1})}function Eg(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pu}u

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
	`)}function Mg(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nu}},`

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
	`)}function wg(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xg}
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
	`)}function pu(){return Yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mu(){return Yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,d=!1){return c==null?null:d?a(c):r(c)}function r(c){if(c&&c.isTexture){let d=c.mapping;if(d===Ao||d===lo)if(e.has(c)){let m=e.get(c).texture;return o(m,c.mapping)}else{let m=c.image;if(m&&m.height>0){let g=new Wr(m.height);return g.fromEquirectangularTexture(i,c),e.set(c,g),c.addEventListener("dispose",l),o(g.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let d=c.mapping,m=d===Ao||d===lo,g=d===as||d===Gs;if(m||g){let f=t.get(c),p=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return n===null&&(n=new Ko(i)),f=m?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),f.texture;if(f!==void 0)return f.texture;{let v=c.image;return m&&v&&v.height>0||g&&v&&A(v)?(n===null&&(n=new Ko(i)),f=m?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),c.addEventListener("dispose",h),f.texture):null}}}return c}function o(c,d){return d===Ao?c.mapping=as:d===lo&&(c.mapping=Gs),c}function A(c){let d=0,m=6;for(let g=0;g<m;g++)c[g]!==void 0&&d++;return d===m}function l(c){let d=c.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(c){let d=c.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Sg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function Ig(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){A(m.target)}function A(m){m.index!==null&&e.remove(m.index);for(let f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(e.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(m){let g=m.attributes;for(let f in g)e.update(g[f],i.ARRAY_BUFFER)}function u(m){let g=m.index,f=m.attributes.position,p=0;if(f===void 0)return;let v=g!==null?g.array.length:f.array.length/3-1,_=f.count>=65535?br:_r,y=new _(Math.ceil(v/3)*6,1),E=y.array;if(g!==null){let x=g.array;p=g.version;for(let b=0,S=0;b<v;b+=3){let I=x[b+0],D=x[b+1],U=x[b+2];E[S++]=I,E[S++]=D,E[S++]=D,E[S++]=U,E[S++]=U,E[S++]=I}}else{p=f.version;for(let x=0,b=0;x<v;x+=3){let S=x+0,I=x+1,D=x+2;E[b++]=S,E[b++]=I,E[b++]=I,E[b++]=D,E[b++]=D,E[b++]=S}}y.version=p;let M=r.get(m);M&&e.remove(M),r.set(m,y)}function c(m){let g=r.get(m);if(g){let f=m.index;f!==null&&g.version<f.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let g=s[m].deref();g!==void 0&&A(g)}}return{get:l,update:h,getWireframeAttribute:c,dispose:d}}function Tg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function A(u,c){i.drawElements(n,c,r,u*a),t.update(c,n,1)}function l(u,c,d){d!==0&&(i.drawElementsInstanced(n,c,r,u*a,d),t.update(c,n,d))}function h(u,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,u,0,d);let g=0;for(let f=0;f<d;f++)g+=c[f];t.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=A,this.renderInstances=l,this.renderMultiDraw=h}function Bg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rg(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,A){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,c=n.get(o);if(c===void 0||c.count!==u){let S=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",S)};c!==void 0&&c.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let y=o.attributes.position.count*_,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*E*4*u),x=new yr(M,y,E,u);x.type=Ln,x.needsUpdate=!0;let b=_*4;for(let I=0;I<u;I++){let D=f[I],U=p[I],V=v[I],B=y*E*4*I;for(let z=0;z<D.count;z++){let P=z*b;d===!0&&(s.fromBufferAttribute(D,z),M[B+P+0]=s.x,M[B+P+1]=s.y,M[B+P+2]=s.z,M[B+P+3]=0),m===!0&&(s.fromBufferAttribute(U,z),M[B+P+4]=s.x,M[B+P+5]=s.y,M[B+P+6]=s.z,M[B+P+7]=0),g===!0&&(s.fromBufferAttribute(V,z),M[B+P+8]=s.x,M[B+P+9]=s.y,M[B+P+10]=s.z,M[B+P+11]=V.itemSize===4?s.w:1)}}c={count:u,texture:x,size:new We(y,E)},n.set(o,c),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=o.morphTargetsRelative?1:1-d;A.getUniforms().setValue(i,"morphTargetBaseInfluence",m),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function Dg(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,c=e.get(l,u);if(r.get(c)!==h&&(e.update(c),r.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return c}function o(){r=new WeakMap}function A(l){let h=l.target;h.removeEventListener("dispose",A),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Fg={[_l]:"LINEAR_TONE_MAPPING",[bl]:"REINHARD_TONE_MAPPING",[El]:"CINEON_TONE_MAPPING",[Ml]:"ACES_FILMIC_TONE_MAPPING",[Cl]:"AGX_TONE_MAPPING",[Sl]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function Ug(i,e,t,n,s,r){let a=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,A=null,l=null,h=new _t;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let u=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ot(h,u),d=new Ni(-1,1,1,-1,0,1),m=null,g=null,f=!1,p,v=null,_=[],y=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),A!==null&&A.setSize(E,M);for(let x=0;x<_.length;x++){let b=_[x];b.setSize&&b.setSize(E,M)}},this.setEffects=function(E){_=E,y=_.length>0&&_[0].isRenderPass===!0;let M=a.width,x=a.height;_.length>0&&o===null&&(o=new Xt(M,x,{type:an,depthBuffer:!1,stencilBuffer:!1}),A=new Xt(M,x,{type:an,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&_.some(S=>S.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new wn(M,x),r===!0&&(l.format=gi,l.type=os)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let S=0;S<_.length;S++){let I=_[S];I.setSize&&I.setSize(M,x),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(E,M){if(f||E.toneMapping===Un&&_.length===0)return!1;if(v=M,M!==null){let x=M.width,b=M.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return y===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Un,!0},this.hasRenderPass=function(){return y},this.end=function(E,M){E.toneMapping=p,f=!0;let x=a,b=o;for(let S=0;S<_.length;S++){let I=_[S];I.enabled!==!1&&(I.render(E,b,x,M),I.needsSwap!==!1&&(x=b,b=b===o?A:o))}if(m!==E.outputColorSpace||g!==E.toneMapping){m=E.outputColorSpace,g=E.toneMapping,u.defines={},ht.getTransfer(m)===yt&&(u.defines.SRGB_TRANSFER="");let S=Fg[g];S&&(u.defines[S]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(c,d),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),A!==null&&A.dispose(),h.dispose(),u.dispose()}}var Ou=new mn,Qu=new wn(1,1),ku=new Mr(1),zu=new yr,Vu=new Wa,Hu=new Er,gu=[],vu=[],xu=new Float32Array(16),yu=new Float32Array(9),_u=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jo(i,e){let t=vu[e];t===void 0&&(t=new Int32Array(e),vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;_u.set(n),i.uniformMatrix2fv(this.addr,!1,_u),zt(t,n)}}function kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),zt(t,n)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),zt(t,n)}}function Vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function $o(i){return i.version===0&&(i.compareFunction=Nl,i.needsUpdate=!0),i}function Kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$o(Qu):r=Ou,t.setTexture2D(e||r,s)}function Zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vu,s)}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$o(ku):r=Hu,t.setTextureCube(e||r,s)}function $g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zu,s)}function e1(i){switch(i){case 5126:return Lg;case 35664:return Pg;case 35665:return Ng;case 35666:return Og;case 35674:return Qg;case 35675:return kg;case 35676:return zg;case 5124:case 35670:return Vg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Yg;case 36294:return Xg;case 36295:return qg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return $g}}function t1(i,e){i.uniform1fv(this.addr,e)}function n1(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function i1(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function s1(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function r1(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function a1(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function o1(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A1(i,e){i.uniform1iv(this.addr,e)}function l1(i,e){i.uniform2iv(this.addr,e)}function c1(i,e){i.uniform3iv(this.addr,e)}function h1(i,e){i.uniform4iv(this.addr,e)}function u1(i,e){i.uniform1uiv(this.addr,e)}function d1(i,e){i.uniform2uiv(this.addr,e)}function f1(i,e){i.uniform3uiv(this.addr,e)}function p1(i,e){i.uniform4uiv(this.addr,e)}function m1(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$o(Qu):a=Ou;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function g1(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vu,r[a])}function v1(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$o(ku):a=Hu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function x1(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zu,r[a])}function y1(i){switch(i){case 5126:return t1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return a1;case 35676:return o1;case 5124:case 35670:return A1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return h1;case 5125:return u1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return x1}}var Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e1(t.type)}},Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y1(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function bu(i,e){i.seq.push(e),i.map[e.id]=e}function _1(i,e,t){let n=i.name,s=n.length;for(Xl.lastIndex=0;;){let r=Xl.exec(n),a=Xl.lastIndex,o=r[1],A=r[2]==="]",l=r[3];if(A&&(o=o|0),l===void 0||l==="["&&a+2===s){bu(t,l===void 0?new Jl(o,i,e):new Kl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Zl(o),bu(t,u)),t=u}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),A=e.getUniformLocation(t,o.name);_1(o,A,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],A=n[o.id];A.needsUpdate!==!1&&o.setValue(e,A.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Eu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var b1=37297,E1=0;function M1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mu=new Ke;function w1(i){ht._getMatrix(Mu,ht.workingColorSpace,i);let e=`mat3( ${Mu.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+M1(i.getShaderSource(e),o)}else return r}function C1(i,e){let t=w1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S1={[_l]:"Linear",[bl]:"Reinhard",[El]:"Cineon",[Ml]:"ACESFilmic",[Cl]:"AgX",[Sl]:"Neutral",[wl]:"Custom"};function I1(i,e){let t=S1[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jo=new k;function T1(){ht.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function R1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Gr(i){return i!==""}function Cu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Su(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(F1,U1)}function U1(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jl(t)}var L1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(i){return i.replace(L1,P1)}function P1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var N1={[Fr]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function O1(i){return N1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q1={[Gs]:"ENVMAP_MODE_REFRACTION"};function k1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z1={[yl]:"ENVMAP_BLENDING_MULTIPLY",[Wh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function V1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":z1[i.combine]||"ENVMAP_BLENDING_NONE"}function H1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,A=O1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=k1(t),u=V1(t),c=B1(t),d=R1(r),m=s.createProgram(),g,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Gr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Gr).join(`
`),f.length>0&&(f+=`
`)):(g=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),f=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?at.tonemapping_pars_fragment:"",t.toneMapping!==Un?I1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,C1("linearToOutputTexel",t.outputColorSpace),T1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),a=jl(a),a=Cu(a,t),a=Su(a,t),o=jl(o),o=Cu(o,t),o=Su(o,t),a=Iu(a),o=Iu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=p+g+a,_=p+f+o,y=Eu(s,s.VERTEX_SHADER,v),E=Eu(s,s.FRAGMENT_SHADER,_);s.attachShader(m,y),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(y)||"",V=s.getShaderInfoLog(E)||"",B=D.trim(),z=U.trim(),P=V.trim(),Q=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,E);else{let G=wu(s,y,"vertex"),K=wu(s,E,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+G+`
`+K)}else B!==""?Xe("WebGLProgram: Program Info Log:",B):(z===""||P==="")&&(ee=!1);ee&&(I.diagnostics={runnable:Q,programLog:B,vertexShader:{log:z,prefix:g},fragmentShader:{log:P,prefix:f}})}s.deleteShader(y),s.deleteShader(E),x=new Xs(s,m),b=D1(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,b1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var G1=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ec(e),t.set(e,n)),n}},ec=class{constructor(e){this.id=G1++,this.code=e,this.usedTimes=0}};function W1(i){return i===Pn||i===Qr||i===kr}function Y1(i,e,t,n,s,r){let a=new Os,o=new $l,A=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return A.add(x),x===0?"uv":`uv${x}`}function m(x,b,S,I,D,U){let V=I.fog,B=D.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Q=e.get(x.envMap||z,P),ee=c[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,te=K!==void 0?K.length:0,he=0;B.morphAttributes.position!==void 0&&(he=1),B.morphAttributes.normal!==void 0&&(he=2),B.morphAttributes.color!==void 0&&(he=3);let Me,N,R,H;if(ee){let we=ni[ee];Me=we.vertexShader,N=we.fragmentShader}else{Me=x.vertexShader,N=x.fragmentShader;let we=o.getVertexShaderStage(x),bt=o.getFragmentShaderStage(x);o.update(x,we,bt),R=we.id,H=bt.id}let j=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),Ae=D.isInstancedMesh===!0,Ye=D.isBatchedMesh===!0,ve=!!x.map,$e=!!x.matcap,Ge=!!Q,Ne=Ge&&Q.isPMREMTexture===!0,Ze=!!x.aoMap,wt=!!x.lightMap,Lt=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Ct=!!x.displacementMap,ae=!!x.emissiveMap,oe=!!x.metalnessMap,Be=!!x.roughnessMap,de=x.anisotropy>0,F=x.clearcoat>0,et=x.diffuseRoughness>0,it=x.dispersion>0,tt=x.retroreflectivity>0,ce=x.iridescence>0,pe=x.sheen>0,Ie=x.transmission>0,Ve=de&&!!x.anisotropyMap,T=F&&!!x.clearcoatMap,w=F&&!!x.clearcoatNormalMap,Y=F&&!!x.clearcoatRoughnessMap,le=et&&!!x.diffuseRoughnessMap,re=ce&&!!x.iridescenceMap,me=ce&&!!x.iridescenceThicknessMap,be=pe&&!!x.sheenColorMap,ne=pe&&!!x.sheenRoughnessMap,ie=!!x.specularMap,xe=!!x.specularColorMap,L=!!x.specularIntensityMap,se=Ie&&!!x.transmissionMap,$=Ie&&!!x.thicknessMap,ye=!!x.gradientMap,fe=!!x.alphaMap,ge=x.alphaTest>0,Qe=!!x.alphaHash,rt=!!x.extensions,ue=Un;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ue=i.toneMapping);let He=Ne?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,st={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Me,fragmentShader:N,defines:x.defines,customVertexShaderID:R,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ye,batchingColor:Ye&&D._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&D.instanceColor!==null,instancingMorph:Ae&&D.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ve,matcap:$e,envMap:Ge,envMapMode:Ge&&Q.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?He.length-1:null,envMapSize:Ne?He[0].width:null,aoMap:Ze,lightMap:wt,bumpMap:Lt,normalMap:mt,displacementMap:Ct,emissiveMap:ae,normalMapObjectSpace:mt&&x.normalMapType===Jh,normalMapTangentSpace:mt&&x.normalMapType===Ll,packedNormalMap:mt&&x.normalMapType===Ll&&W1(x.normalMap.format),metalnessMap:oe,roughnessMap:Be,anisotropy:de,anisotropyMap:Ve,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:et,diffuseRoughnessMap:le,dispersion:it,retroreflection:tt,iridescence:ce,iridescenceMap:re,iridescenceThicknessMap:me,sheen:pe,sheenColorMap:be,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:xe,specularIntensityMap:L,transmission:Ie,transmissionMap:se,thicknessMap:$,gradientMap:ye,opaque:x.transparent===!1&&x.blending===Oi&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:ge,alphaHash:Qe,combine:x.combine,mapUv:ve&&d(x.map.channel),aoMapUv:Ze&&d(x.aoMap.channel),lightMapUv:wt&&d(x.lightMap.channel),bumpMapUv:Lt&&d(x.bumpMap.channel),normalMapUv:mt&&d(x.normalMap.channel),displacementMapUv:Ct&&d(x.displacementMap.channel),emissiveMapUv:ae&&d(x.emissiveMap.channel),metalnessMapUv:oe&&d(x.metalnessMap.channel),roughnessMapUv:Be&&d(x.roughnessMap.channel),anisotropyMapUv:Ve&&d(x.anisotropyMap.channel),clearcoatMapUv:T&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(x.sheenRoughnessMap.channel),specularMapUv:ie&&d(x.specularMap.channel),specularColorMapUv:xe&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:se&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:fe&&d(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(mt||de),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(ve||fe),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:he,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ve&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===yt,decodeVideoTextureEmissive:ae&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===yt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qt,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:rt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&x.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=A.has(1),st.vertexUv2s=A.has(2),st.vertexUv3s=A.has(3),A.clear(),st}function g(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let S in x.defines)b.push(S),b.push(x.defines[S]);return x.isRawShaderMaterial===!1&&(f(b,x),p(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=c[x.type],S;if(b){let I=ni[b];S=cu.clone(I.uniforms)}else S=x.uniforms;return S}function _(x,b){let S=h.get(b);return S!==void 0?++S.usedTimes:(S=new H1(i,b,x,s),l.push(S),h.set(b,S)),S}function y(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:_,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:M}}function X1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,A){i.get(a)[o]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function q1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ru(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(c){let d=0;return c.isInstancedMesh&&(d+=2),c.isSkinnedMesh&&(d+=1),d}function o(c,d,m,g,f,p){let v=i[e];return v===void 0?(v={id:c.id,object:c,geometry:d,material:m,materialVariant:a(c),groupOrder:g,renderOrder:c.renderOrder,z:f,group:p},i[e]=v):(v.id=c.id,v.object=c,v.geometry=d,v.material=m,v.materialVariant=a(c),v.groupOrder=g,v.renderOrder=c.renderOrder,v.z=f,v.group=p),e++,v}function A(c,d,m,g,f,p,v){v.reversedDepth===!0&&(f=-f);let _=o(c,d,m,g,f,p);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function l(c,d,m,g,f,p){let v=o(c,d,m,g,f,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(c,d){t.length>1&&t.sort(c||q1),n.length>1&&n.sort(d||Bu),s.length>1&&s.sort(d||Bu)}function u(){for(let c=e,d=i.length;c<d;c++){let m=i[c];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:u,sort:h}}function J1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ru,i.set(n,[a])):s>=r.length?(a=new Ru,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function K1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ke};break;case"SpotLight":t={position:new k,direction:new k,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var j1=0;function $1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e2(i){let e=new K1,t=Z1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new qe,a=new qe;function o(l){let h=0,u=0,c=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,m=0,g=0,f=0,p=0,v=0,_=0,y=0,E=0,M=0,x=0,b=0,S=0,I=0;l.sort($1);for(let U=0,V=l.length;U<V;U++){let B=l[U],z=B.color,P=B.intensity,Q=B.distance,ee=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Pn?ee=B.shadow.map.texture:ee=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=z.r*P,u+=z.g*P,c+=z.b*P;else if(B.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(B.sh.coefficients[G],P);I++}else if(B.isSunLight){let G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let K=B.shadow,te=t.get(B);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=ee;let he=K.getViewportCount();for(let Me=0;Me<he;Me++)n.sunShadowMatrix[g+Me]=K.getMatrix(Me),n.sunShadowCascade[g+Me]=K._cascadeData[Me];g+=he,m++}n.sun[d]=G,d++}else if(B.isDirectionalLight){let G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let K=B.shadow,te=t.get(B);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,n.directionalShadow[f]=te,n.directionalShadowMap[f]=ee,n.directionalShadowMatrix[f]=B.shadow.matrix,E++}n.directional[f]=G,f++}else if(B.isSpotLight){let G=e.get(B);G.position.setFromMatrixPosition(B.matrixWorld),G.color.copy(z).multiplyScalar(P),G.distance=Q,G.coneCos=Math.cos(B.angle),G.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),G.decay=B.decay,n.spot[v]=G;let K=B.shadow;if(B.map&&(n.spotLightMap[b]=B.map,b++,K.updateMatrices(B),B.castShadow&&S++),n.spotLightMatrix[v]=K.matrix,B.castShadow){let te=t.get(B);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=ee,x++}v++}else if(B.isRectAreaLight){let G=e.get(B);G.color.copy(z).multiplyScalar(P),G.halfWidth.set(B.width*.5,0,0),G.halfHeight.set(0,B.height*.5,0),n.rectArea[_]=G,_++}else if(B.isPointLight){let G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),G.distance=B.distance,G.decay=B.decay,B.castShadow){let K=B.shadow,te=t.get(B);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=ee,n.pointShadowMatrix[p]=B.shadow.matrix,M++}n.point[p]=G,p++}else if(B.isHemisphereLight){let G=e.get(B);G.skyColor.copy(B.color).multiplyScalar(P),G.groundColor.copy(B.groundColor).multiplyScalar(P),n.hemi[y]=G,y++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=c;let D=n.hash;(D.sunLength!==d||D.directionalLength!==f||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==_||D.hemiLength!==y||D.numSunShadows!==m||D.numDirectionalShadows!==E||D.numPointShadows!==M||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=f,n.spot.length=v,n.rectArea.length=_,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=I,D.sunLength=d,D.directionalLength=f,D.pointLength=p,D.spotLength=v,D.rectAreaLength=_,D.hemiLength=y,D.numSunShadows=m,D.numDirectionalShadows=E,D.numPointShadows=M,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=I,n.version=j1++)}function A(l,h){let u=0,c=0,d=0,m=0,g=0,f=0,p=h.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){let y=l[v];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let E=n.directional[c];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),c++}else if(y.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),f++}}}return{setup:o,setupView:A,state:n}}function Du(i){let e=new e2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function A(){e.setup(t),s.sort((u,c)=>u.priority-c.priority||u.id-c.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:A,setupLightsView:l,pushLight:a,pushShadow:o}}function t2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Du(i),e.set(s,[o])):r>=a.length?(o=new Du(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var n2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i2=`uniform sampler2D shadow_pass;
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
}`,s2=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],r2=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Fu=new qe,Hr=new k,ql=new k;function a2(i,e,t){let n=new Fn,s=new We,r=new We,a=new ft,o=new Ja,A=new Ka,l={},h=t.maxTextureSize,u={[$n]:hn,[hn]:$n,[Qt]:Qt},c=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:n2,fragmentShader:i2}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let m=new _t;m.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ot(m,c),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let p=this.type;this.render=function(M,x,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Ch&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let S=i.getRenderTarget(),I=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(is),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=p!==this.type;V&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=M.length;B<z;B++){let P=M[B],Q=P.shadow;if(Q===void 0){Xe("WebGLShadowMap:",P,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ee=Q.getFrameExtents();s.multiply(ee),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,Q.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=G,Q.map===null||V===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Hs){if(P.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Xt(s.x,s.y,{format:Pn,type:an,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),Q.map.texture.name=P.name+".shadowMap",Q.map.depthTexture=new wn(s.x,s.y,Ln),Q.map.depthTexture.name=P.name+".shadowMapDepth",Q.map.depthTexture.format=fi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Yt,Q.map.depthTexture.magFilter=Yt}else P.isPointLight?(Q.map=new Wr(s.x),Q.map.depthTexture=new Mr(s.x,un)):(Q.map=new Xt(s.x,s.y),Q.map.depthTexture=new wn(s.x,s.y,un)),Q.map.depthTexture.name=P.name+".shadowMap",Q.map.depthTexture.format=fi,this.type===Fr?(Q.map.depthTexture.compareFunction=G?Pl:zr,Q.map.depthTexture.minFilter=Mt,Q.map.depthTexture.magFilter=Mt):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Yt,Q.map.depthTexture.magFilter=Yt);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let K=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();P.isPointLight!==!0&&Q.updateMatrices(P,b);let te=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:b.layers;for(let he=0;he<K;he++){let Me=Q.getCamera(he);if(P.isPointLight){let N=Q.camera,R=Q.matrix,H=P.distance||N.far;H!==N.far&&(N.far=H,N.updateProjectionMatrix()),Hr.setFromMatrixPosition(P.matrixWorld),N.position.copy(Hr),ql.copy(N.position),ql.add(s2[he]),N.up.copy(r2[he]),N.lookAt(ql),N.updateMatrixWorld(),R.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Fu.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Fu,N.coordinateSystem,N.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,he),i.clear();else{he===0&&(i.setRenderTarget(Q.map),i.clear());let N=Q.getViewport(he);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),U.viewport(a)}n=Q.getFrustum(he),y(x,b,Me,P,te,this.type)}Q.isPointLightShadow!==!0&&this.type===Hs&&v(Q,b),Q.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(S,I,D)};function v(M,x){let b=e.update(g);c.defines.VSM_SAMPLES!==M.blurSamples&&(c.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Xt(s.x,s.y,{format:Pn,type:an}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),c.uniforms.shadow_pass.value=M.map.depthTexture,c.uniforms.resolution.value.set(M.map.width,M.map.height),c.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,c,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,d,g,null)}function _(M,x,b,S){let I=null,D=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)I=D;else if(I=b.isPointLight===!0?A:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=I.uuid,V=x.uuid,B=l[U];B===void 0&&(B={},l[U]=B);let z=B[V];z===void 0&&(z=I.clone(),B[V]=z,x.addEventListener("dispose",E)),I=z}if(I.visible=x.visible,I.wireframe=x.wireframe,S===Hs?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=b}return I}function y(M,x,b,S,I,D){if(M.visible===!1)return;if(M.layers.test(I)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Hs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let B=e.update(M),z=M.material;if(Array.isArray(z)){let P=B.groups;for(let Q=0,ee=P.length;Q<ee;Q++){let G=P[Q],K=z[G.materialIndex];if(K&&K.visible){let te=_(M,K,S,D);M.onBeforeShadow(i,M,x,b,B,te,G),i.renderBufferDirect(b,null,B,te,M,G),M.onAfterShadow(i,M,x,b,B,te,G)}}}else if(z.visible){let P=_(M,z,S,D);M.onBeforeShadow(i,M,x,b,B,P,null),i.renderBufferDirect(b,null,B,P,M,null),M.onAfterShadow(i,M,x,b,B,P,null)}}let V=M.children;for(let B=0,z=V.length;B<z;B++)y(V[B],x,b,S,I,D)}function E(M){M.target.removeEventListener("dispose",E);for(let b in l){let S=l[b],I=M.target.uuid;I in S&&(S[I].dispose(),delete S[I])}}}function o2(i,e){function t(){let L=!1,se=new ft,$=null,ye=new ft(0,0,0,0);return{setMask:function(fe){$!==fe&&!L&&(i.colorMask(fe,fe,fe,fe),$=fe)},setLocked:function(fe){L=fe},setClear:function(fe,ge,Qe,rt,ue){ue===!0&&(fe*=rt,ge*=rt,Qe*=rt),se.set(fe,ge,Qe,rt),ye.equals(se)===!1&&(i.clearColor(fe,ge,Qe,rt),ye.copy(se))},reset:function(){L=!1,$=null,ye.set(-1,0,0,0)}}}function n(){let L=!1,se=!1,$=null,ye=null,fe=null;return{setReversed:function(ge){if(se!==ge){let Qe=e.get("EXT_clip_control");ge?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),se=ge;let rt=fe;fe=null,this.setClear(rt)}},getReversed:function(){return se},setTest:function(ge){ge?Z(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(ge){$!==ge&&!L&&(i.depthMask(ge),$=ge)},setFunc:function(ge){if(se&&(ge=au[ge]),ye!==ge){switch(ge){case Ua:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=ge}},setLocked:function(ge){L=ge},setClear:function(ge){fe!==ge&&(fe=ge,se&&(ge=1-ge),i.clearDepth(ge))},reset:function(){L=!1,$=null,ye=null,fe=null,se=!1}}}function s(){let L=!1,se=null,$=null,ye=null,fe=null,ge=null,Qe=null,rt=null,ue=null;return{setTest:function(He){L||(He?Z(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(He){se!==He&&!L&&(i.stencilMask(He),se=He)},setFunc:function(He,st,we){($!==He||ye!==st||fe!==we)&&(i.stencilFunc(He,st,we),$=He,ye=st,fe=we)},setOp:function(He,st,we){(ge!==He||Qe!==st||rt!==we)&&(i.stencilOp(He,st,we),ge=He,Qe=st,rt=we)},setLocked:function(He){L=He},setClear:function(He){ue!==He&&(i.clearStencil(He),ue=He)},reset:function(){L=!1,se=null,$=null,ye=null,fe=null,ge=null,Qe=null,rt=null,ue=null}}}let r=new t,a=new n,o=new s,A={},l=new WeakMap,h={},u={},c={},d=new WeakMap,m=[],g=null,f=!1,p=null,v=null,_=null,y=null,E=null,M=null,x=null,b=new ke(0,0,0),S=0,I=!1,D=null,U=null,V=null,B=null,z=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ee=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),Q=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Q=ee>=2);let K=null,te={},he=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),N=new ft().fromArray(he),R=new ft().fromArray(Me);function H(L,se,$,ye){let fe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(L,ge),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<$;Qe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(se+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ge}let j={};j[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Fs),Lt(!1),mt(pl),Z(i.CULL_FACE),Ze(is);function Z(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ae(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ye(L,se){return c[L]!==se?(i.bindFramebuffer(L,se),c[L]=se,L===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=se),L===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=se),!0):!1}function ve(L,se){let $=m,ye=!1;if(L){$=d.get(se),$===void 0&&($=[],d.set(se,$));let fe=L.textures;if($.length!==fe.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Qe=fe.length;ge<Qe;ge++)$[ge]=i.COLOR_ATTACHMENT0+ge;$.length=fe.length,ye=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ye=!0);ye&&i.drawBuffers($)}function $e(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Ge={[rs]:i.FUNC_ADD,[Ih]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};Ge[Bh]=i.MIN,Ge[Rh]=i.MAX;let Ne={[Dh]:i.ZERO,[Fh]:i.ONE,[Uh]:i.SRC_COLOR,[vl]:i.SRC_ALPHA,[kh]:i.SRC_ALPHA_SATURATE,[Oh]:i.DST_COLOR,[Ph]:i.DST_ALPHA,[Lh]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[Qh]:i.ONE_MINUS_DST_COLOR,[Nh]:i.ONE_MINUS_DST_ALPHA,[zh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Gh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(L,se,$,ye,fe,ge,Qe,rt,ue,He){if(L===is){f===!0&&(Ae(i.BLEND),f=!1);return}if(f===!1&&(Z(i.BLEND),f=!0),L!==Sh){if(L!==p||He!==I){if((v!==rs||E!==rs)&&(i.blendEquation(i.FUNC_ADD),v=rs,E=rs),He)switch(L){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",L);break}else switch(L){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ml:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",L);break}_=null,y=null,M=null,x=null,b.set(0,0,0),S=0,p=L,I=He}return}fe=fe||se,ge=ge||$,Qe=Qe||ye,(se!==v||fe!==E)&&(i.blendEquationSeparate(Ge[se],Ge[fe]),v=se,E=fe),($!==_||ye!==y||ge!==M||Qe!==x)&&(i.blendFuncSeparate(Ne[$],Ne[ye],Ne[ge],Ne[Qe]),_=$,y=ye,M=ge,x=Qe),(rt.equals(b)===!1||ue!==S)&&(i.blendColor(rt.r,rt.g,rt.b,ue),b.copy(rt),S=ue),p=L,I=!1}function wt(L,se){L.side===Qt?Ae(i.CULL_FACE):Z(i.CULL_FACE);let $=L.side===hn;se&&($=!$),Lt($),L.blending===Oi&&L.transparent===!1?Ze(is):Ze(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ye=L.stencilWrite;o.setTest(ye),ye&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ae(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function mt(L){L!==Mh?(Z(i.CULL_FACE),L!==U&&(L===pl?i.cullFace(i.BACK):L===wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),U=L}function Ct(L){L!==V&&(Q&&i.lineWidth(L),V=L)}function ae(L,se,$){L?(Z(i.POLYGON_OFFSET_FILL),(B!==se||z!==$)&&(B=se,z=$,a.getReversed()&&(se=-se,$=-$),i.polygonOffset(se,$))):Ae(i.POLYGON_OFFSET_FILL)}function oe(L){L?Z(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function Be(L){L===void 0&&(L=i.TEXTURE0+P-1),K!==L&&(i.activeTexture(L),K=L)}function de(L,se,$){$===void 0&&(K===null?$=i.TEXTURE0+P-1:$=K);let ye=te[$];ye===void 0&&(ye={type:void 0,texture:void 0},te[$]=ye),(ye.type!==L||ye.texture!==se)&&(K!==$&&(i.activeTexture($),K=$),i.bindTexture(L,se||j[L]),ye.type=L,ye.texture=se)}function F(){let L=te[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function tt(){try{i.texSubImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function ce(){try{i.texSubImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function pe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function Ve(){try{i.texStorage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function w(){try{i.texImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function Y(){try{i.texImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function le(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function re(L,se){u[L]!==se&&(i.pixelStorei(L,se),u[L]=se)}function me(L){N.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),N.copy(L))}function be(L){R.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),R.copy(L))}function ne(L,se){let $=l.get(se);$===void 0&&($=new WeakMap,l.set(se,$));let ye=$.get(L);ye===void 0&&(ye=i.getUniformBlockIndex(se,L.name),i.uniformBlockBinding(se,ye,ye),$.set(L,ye))}function ie(L,se,$){let fe=l.get(se).get(L);A[fe]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,$),A[fe]=$)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,te={},c={},A={},d=new WeakMap,m=[],g=null,f=!1,p=null,v=null,_=null,y=null,E=null,M=null,x=null,b=new ke(0,0,0),S=0,I=!1,D=null,U=null,V=null,B=null,z=null,N.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:Ae,bindFramebuffer:Ye,drawBuffers:ve,useProgram:$e,setBlending:Ze,setMaterial:wt,setFlipSided:Lt,setCullFace:mt,setLineWidth:Ct,setPolygonOffset:ae,setScissorTest:oe,activeTexture:Be,bindTexture:de,unbindTexture:F,compressedTexImage2D:et,compressedTexImage3D:it,texImage2D:w,texImage3D:Y,pixelStorei:re,getParameter:le,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:Ve,texStorage3D:T,texSubImage2D:tt,texSubImage3D:ce,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ie,scissor:me,viewport:be,reset:xe}}function A2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,h=new WeakMap,u=new Set,c,d=new WeakMap,m=new Set,g=new FinalizationRegistry(T=>m.delete(T)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,w){return f?new OffscreenCanvas(T,w):xr("canvas")}function v(T,w,Y){let le=1,re=Ve(T);if((re.width>Y||re.height>Y)&&(le=Y/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let me=Math.floor(le*re.width),be=Math.floor(le*re.height);c===void 0&&(c=p(me,be));let ne=w?p(me,be):c;return ne.width=me,ne.height=be,ne.getContext("2d").drawImage(T,0,0,me,be),Xe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+me+"x"+be+")."),ne}else return"data"in T&&Xe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),T;return T}function _(T){return T.generateMipmaps}function y(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,w,Y,le,re,me=!1){if(T!==null){if(i[T]!==void 0)return i[T];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let be;le&&(be=e.get("EXT_texture_norm16"),be||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=w;if(w===i.RED&&(Y===i.FLOAT&&(ne=i.R32F),Y===i.HALF_FLOAT&&(ne=i.R16F),Y===i.UNSIGNED_BYTE&&(ne=i.R8),Y===i.UNSIGNED_SHORT&&be&&(ne=be.R16_EXT),Y===i.SHORT&&be&&(ne=be.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.R8UI),Y===i.UNSIGNED_SHORT&&(ne=i.R16UI),Y===i.UNSIGNED_INT&&(ne=i.R32UI),Y===i.BYTE&&(ne=i.R8I),Y===i.SHORT&&(ne=i.R16I),Y===i.INT&&(ne=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(ne=i.RG32F),Y===i.HALF_FLOAT&&(ne=i.RG16F),Y===i.UNSIGNED_BYTE&&(ne=i.RG8),Y===i.UNSIGNED_SHORT&&be&&(ne=be.RG16_EXT),Y===i.SHORT&&be&&(ne=be.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Y===i.UNSIGNED_INT&&(ne=i.RG32UI),Y===i.BYTE&&(ne=i.RG8I),Y===i.SHORT&&(ne=i.RG16I),Y===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Y===i.UNSIGNED_INT&&(ne=i.RGB32UI),Y===i.BYTE&&(ne=i.RGB8I),Y===i.SHORT&&(ne=i.RGB16I),Y===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Y===i.BYTE&&(ne=i.RGBA8I),Y===i.SHORT&&(ne=i.RGBA16I),Y===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&be&&(ne=be.RGB16_EXT),Y===i.SHORT&&be&&(ne=be.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){let ie=me?gr:ht.getTransfer(re);Y===i.FLOAT&&(ne=i.RGBA32F),Y===i.HALF_FLOAT&&(ne=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ne=ie===yt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&be&&(ne=be.RGBA16_EXT),Y===i.SHORT&&be&&(ne=be.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(T,w){let Y;return T?w===null||w===un||w===os?Y=i.DEPTH24_STENCIL8:w===Ln?Y=i.DEPTH32F_STENCIL8:w===Ws&&(Y=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===un||w===os?Y=i.DEPTH_COMPONENT24:w===Ln?Y=i.DEPTH_COMPONENT32F:w===Ws&&(Y=i.DEPTH_COMPONENT16),Y}function b(T,w){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==Yt&&T.minFilter!==Mt?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function S(T){let w=new WeakRef(T);n.get(T).__ref=w,m.add(w),g.register(T,w,w)}function I(T){let w=n.get(T).__ref;w!==void 0&&(m.delete(w),g.unregister(w))}function D(T){V(T.target)}function U(T){B(T.target)}function V(T){T.removeEventListener("dispose",D),I(T),P(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function B(T){T.removeEventListener("dispose",U),I(T),ee(T)}function z(){for(let T of m){let w=T.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):V(w))}m.clear(),u.clear()}function P(T){let w=n.get(T);if(w.__webglInit===void 0)return;let Y=T.source,le=d.get(Y);if(le){let re=le[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&Q(T),Object.keys(le).length===0&&d.delete(Y)}n.remove(T)}function Q(T){let w=n.get(T);i.deleteTexture(w.__webglTexture);let Y=T.source,le=d.get(Y);delete le[w.__cacheKey],a.memory.textures--}function ee(T){let w=n.get(T);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=T.depthTexture;if(Y&&Y.renderTarget===T&&V(Y),T.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let me=0;me<w.__webglFramebuffer[re].length;me++)i.deleteFramebuffer(w.__webglFramebuffer[re][me]);else i.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)i.deleteFramebuffer(w.__webglFramebuffer[re]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let le=T.textures;for(let re=0,me=le.length;re<me;re++){let be=n.get(le[re]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(le[re])}n.remove(T)}let G=0;function K(){G=0}function te(){return G}function he(T){G=T}function Me(){let T=G;return T>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,T}function N(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.mipmapsAutoUpdate),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function R(T,w){let Y=n.get(T);if(T.isVideoTexture&&pe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&Y.__version!==T.version){let le=T.image;if(le===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(Y,T,w);return}}else T.isExternalTexture&&(Y.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function H(T,w){let Y=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){wt(Y,T,w);return}else T.isExternalTexture&&(Y.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function j(T,w){let Y=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){wt(Y,T,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function Z(T,w){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){Lt(Y,T,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let Ae={[Us]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},Ye={[Yt]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},ve={[Zh]:i.NEVER,[Nl]:i.ALWAYS,[jh]:i.LESS,[zr]:i.LEQUAL,[$h]:i.EQUAL,[Pl]:i.GEQUAL,[eu]:i.GREATER,[tu]:i.NOTEQUAL};function $e(T,w){if(w.type===Ln&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Mt||w.magFilter===co||w.magFilter===Ur||w.magFilter===Xn||w.minFilter===Mt||w.minFilter===co||w.minFilter===Ur||w.minFilter===Xn)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Ae[w.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ae[w.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ae[w.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ye[w.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ye[w.minFilter]),w.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Yt||w.minFilter!==Ur&&w.minFilter!==Xn||w.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ge(T,w){let Y=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",D),S(w));let le=w.source,re=d.get(le);re===void 0&&(re={},d.set(le,re));let me=N(w);if(me!==T.__cacheKey){re[me]===void 0&&(re[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),re[me].usedTimes++;let be=re[T.__cacheKey];be!==void 0&&(re[T.__cacheKey].usedTimes--,be.usedTimes===0&&Q(w)),T.__cacheKey=me,T.__webglTexture=re[me].texture}return Y}function Ne(T,w,Y){return Math.floor(Math.floor(T/Y)/w)}function Ze(T,w,Y,le){let me=T.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,le,w.data);else{me.sort((L,se)=>L.start-se.start);let be=0;for(let L=1;L<me.length;L++){let se=me[be],$=me[L],ye=se.start+se.count,fe=Ne($.start,w.width,4),ge=Ne(se.start,w.width,4);$.start<=ye+1&&fe===ge&&Ne($.start+$.count-1,w.width,4)===fe?se.count=Math.max(se.count,$.start+$.count-se.start):(++be,me[be]=$)}me.length=be+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let L=0,se=me.length;L<se;L++){let $=me[L],ye=Math.floor($.start/4),fe=Math.ceil($.count/4),ge=ye%w.width,Qe=Math.floor(ye/w.width),rt=fe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(i.TEXTURE_2D,0,ge,Qe,rt,ue,Y,le,w.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function wt(T,w,Y){let le=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=i.TEXTURE_3D);let re=Ge(T,w),me=w.source;t.bindTexture(le,T.__webglTexture,i.TEXTURE0+Y);let be=n.get(me);if(me.version!==be.__version||re===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ue=ht.getPrimaries(ht.workingColorSpace),He=w.colorSpace===vi?null:ht.getPrimaries(w.colorSpace),st=w.colorSpace===vi||ue===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=v(w.image,!1,s.maxTextureSize);ie=Ie(w,ie);let xe=r.convert(w.format,w.colorSpace),L=r.convert(w.type),se=M(w.internalFormat,xe,L,w.normalized,w.colorSpace,w.isVideoTexture);$e(le,w);let $,ye=w.mipmaps,fe=w.isVideoTexture!==!0,ge=be.__version===void 0||re===!0,Qe=me.dataReady,rt=b(w,ie);if(w.isDepthTexture)se=x(w.format===gi,w.type),ge&&(fe?t.texStorage2D(i.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,xe,L,null));else if(w.isDataTexture)if(ye.length>0){fe&&ge&&t.texStorage2D(i.TEXTURE_2D,rt,se,ye[0].width,ye[0].height);for(let ue=0,He=ye.length;ue<He;ue++)$=ye[ue],fe?Qe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,$.width,$.height,xe,L,$.data):t.texImage2D(i.TEXTURE_2D,ue,se,$.width,$.height,0,xe,L,$.data);w.generateMipmaps=!1}else fe?(ge&&t.texStorage2D(i.TEXTURE_2D,rt,se,ie.width,ie.height),Qe&&Ze(w,ie,xe,L)):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,xe,L,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){fe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,se,ye[0].width,ye[0].height,ie.depth);for(let ue=0,He=ye.length;ue<He;ue++)if($=ye[ue],w.format!==qn)if(xe!==null)if(fe){if(Qe)if(w.layerUpdates.size>0){let st=Yl($.width,$.height,w.format,w.type);for(let we of w.layerUpdates){let bt=$.data.subarray(we*st/$.data.BYTES_PER_ELEMENT,(we+1)*st/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,we,$.width,$.height,1,xe,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,$.width,$.height,ie.depth,xe,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,se,$.width,$.height,ie.depth,0,$.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,$.width,$.height,ie.depth,xe,L,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,se,$.width,$.height,ie.depth,0,xe,L,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{fe&&ge&&t.texStorage2D(i.TEXTURE_2D,rt,se,ye[0].width,ye[0].height);for(let ue=0,He=ye.length;ue<He;ue++)$=ye[ue],w.format!==qn?xe!==null?fe?Qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,$.width,$.height,xe,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,se,$.width,$.height,0,$.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Qe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,$.width,$.height,xe,L,$.data):t.texImage2D(i.TEXTURE_2D,ue,se,$.width,$.height,0,xe,L,$.data)}else if(w.isDataArrayTexture)if(fe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,se,ie.width,ie.height,ie.depth),Qe)if(w.layerUpdates.size>0){let ue=Yl(ie.width,ie.height,w.format,w.type);for(let He of w.layerUpdates){let st=ie.data.subarray(He*ue/ie.data.BYTES_PER_ELEMENT,(He+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ie.width,ie.height,1,xe,L,st)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,L,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,xe,L,ie.data);else if(w.isData3DTexture)fe?(ge&&t.texStorage3D(i.TEXTURE_3D,rt,se,ie.width,ie.height,ie.depth),Qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,L,ie.data)):t.texImage3D(i.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,xe,L,ie.data);else if(w.isFramebufferTexture){if(ge)if(fe)t.texStorage2D(i.TEXTURE_2D,rt,se,ie.width,ie.height);else{let ue=ie.width,He=ie.height;for(let st=0;st<rt;st++)t.texImage2D(i.TEXTURE_2D,st,se,ue,He,0,xe,L,null),ue>>=1,He>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ie.parentNode!==ue){ue.appendChild(ie),u.add(w),ue.onpaint=He=>{let st=He.changedElements;for(let we of u)st.includes(we.image)&&(we.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let st=i.RGBA,we=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,we,bt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(fe&&ge){let ue=Ve(ye[0]);t.texStorage2D(i.TEXTURE_2D,rt,se,ue.width,ue.height)}for(let ue=0,He=ye.length;ue<He;ue++)$=ye[ue],fe?Qe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,xe,L,$):t.texImage2D(i.TEXTURE_2D,ue,se,xe,L,$);w.generateMipmaps=!1}else if(fe){if(ge){let ue=Ve(ie);t.texStorage2D(i.TEXTURE_2D,rt,se,ue.width,ue.height)}Qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,L,ie)}else t.texImage2D(i.TEXTURE_2D,0,se,xe,L,ie);_(w)&&w.mipmapsAutoUpdate===!0&&y(le),be.__version=me.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Lt(T,w,Y){if(w.image.length!==6)return;let le=Ge(T,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Y);let me=n.get(re);if(re.version!==me.__version||le===!0){t.activeTexture(i.TEXTURE0+Y);let be=ht.getPrimaries(ht.workingColorSpace),ne=w.colorSpace===vi?null:ht.getPrimaries(w.colorSpace),ie=w.colorSpace===vi||be===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let xe=w.isCompressedTexture||w.image[0].isCompressedTexture,L=w.image[0]&&w.image[0].isDataTexture,se=[];for(let we=0;we<6;we++)!xe&&!L?se[we]=v(w.image[we],!0,s.maxCubemapSize):se[we]=L?w.image[we].image:w.image[we],se[we]=Ie(w,se[we]);let $=se[0],ye=r.convert(w.format,w.colorSpace),fe=r.convert(w.type),ge=M(w.internalFormat,ye,fe,w.normalized,w.colorSpace),Qe=w.isVideoTexture!==!0,rt=me.__version===void 0||le===!0,ue=re.dataReady,He=b(w,$);$e(i.TEXTURE_CUBE_MAP,w);let st;if(w.isDepthTexture){if(ge=x(w.format===gi,w.type),rt)if(Qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,$.width,$.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ge,$.width,$.height,0,ye,fe,null)}else if(xe){Qe&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ge,$.width,$.height);for(let we=0;we<6;we++){st=se[we].mipmaps;for(let bt=0;bt<st.length;bt++){let Ht=st[bt];w.format!==qn?ye!==null?Qe?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt,0,0,Ht.width,Ht.height,ye,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt,ge,Ht.width,Ht.height,0,Ht.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt,0,0,Ht.width,Ht.height,ye,fe,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt,ge,Ht.width,Ht.height,0,ye,fe,Ht.data)}}}else{if(st=w.mipmaps,Qe&&rt){st.length>0&&He++;let we=Ve(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ge,we.width,we.height)}for(let we=0;we<6;we++)if(L){Qe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,se[we].width,se[we].height,ye,fe,se[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ge,se[we].width,se[we].height,0,ye,fe,se[we].data);for(let bt=0;bt<st.length;bt++){let Ei=st[bt].image[we].image;Qe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt+1,0,0,Ei.width,Ei.height,ye,fe,Ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt+1,ge,Ei.width,Ei.height,0,ye,fe,Ei.data)}}else{Qe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ye,fe,se[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ge,ye,fe,se[we]);for(let bt=0;bt<st.length;bt++){let Ht=st[bt];Qe?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt+1,0,0,ye,fe,Ht.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt+1,ge,ye,fe,Ht.image[we])}}}_(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),me.__version=re.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function mt(T,w,Y,le,re,me){let be=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),ie=M(Y.internalFormat,be,ne,Y.normalized,Y.colorSpace),xe=n.get(w),L=n.get(Y);if(L.__renderTarget=w,!xe.__hasExternalTextures){let se=Math.max(1,w.width>>me),$=Math.max(1,w.height>>me);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,me,ie,se,$,w.depth,0,be,ne,null):t.texImage2D(re,me,ie,se,$,0,be,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ce(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,re,L.__webglTexture,0,tt(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,re,L.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(T,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,T),w.depthBuffer){let le=w.depthTexture,re=le&&le.isDepthTexture?le.type:null,me=x(w.stencilBuffer,re),be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(w),me,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(w),me,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,T)}else{let le=w.textures;for(let re=0;re<le.length;re++){let me=le[re],be=r.convert(me.format,me.colorSpace),ne=r.convert(me.type),ie=M(me.internalFormat,be,ne,me.normalized,me.colorSpace);ce(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(w),ie,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(w),ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(T,w,Y){let le=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(w.depthTexture);re.__renderTarget=w;let me=le?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||me.width!==w.width||me.height!==w.height)&&(me.width=w.width,me.height=w.height,w.depthTexture.needsUpdate=!0),le?Z(w.depthTexture,0):R(w.depthTexture,0);let be=re.__webglTexture,ne=tt(w),ie=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,xe=w.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===fi)ce(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ie,be,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ie,be,0);else if(w.depthTexture.format===gi)ce(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ie,be,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ie,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(T){let w=n.get(T),Y=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let le=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=le}if(T.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let le=0;le<6;le++)ae(w.__webglFramebuffer[le],T,le);else T.texture.mipmaps.length>0?ae(w.__webglFramebuffer[0],T,0):ae(w.__webglFramebuffer,T,0);else if(Y){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=i.createRenderbuffer(),Ct(w.__webglDepthbuffer[le],T,!1);else{let re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,me)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ct(w.__webglDepthbuffer,T,!1);else{let re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(T,w,Y){let le=n.get(T);w!==void 0&&mt(le.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&oe(T)}function de(T){let w=T.texture,Y=n.get(T),le=n.get(w);T.addEventListener("dispose",U),S(T);let re=T.textures,me=T.isWebGLCubeRenderTarget===!0,be=re.length>1;if(be||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=w.version,a.memory.textures++),me){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let ie=0;ie<w.mipmaps.length;ie++)Y.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else Y.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(be)for(let ne=0,ie=re.length;ne<ie;ne++){let xe=n.get(re[ne]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ce(T)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){let ie=re[ne];Y.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let xe=r.convert(ie.format,ie.colorSpace),L=r.convert(ie.type),se=M(ie.internalFormat,xe,L,ie.normalized,ie.colorSpace,T.isXRRenderTarget===!0),$=tt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(Y.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),$e(i.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)mt(Y.__webglFramebuffer[ne][ie],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else mt(Y.__webglFramebuffer[ne],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);_(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ne=0,ie=re.length;ne<ie;ne++){let xe=re[ne],L=n.get(xe),se=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,L.__webglTexture),$e(se,xe),mt(Y.__webglFramebuffer,T,xe,i.COLOR_ATTACHMENT0+ne,se,0),_(xe)&&y(se)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,le.__webglTexture),$e(ne,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)mt(Y.__webglFramebuffer[ie],T,w,i.COLOR_ATTACHMENT0,ne,ie);else mt(Y.__webglFramebuffer,T,w,i.COLOR_ATTACHMENT0,ne,0);_(w)?y(ne):w.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&oe(T)}function F(T){let w=T.textures;for(let Y=0,le=w.length;Y<le;Y++){let re=w[Y];if(_(re)&&re.mipmapsAutoUpdate===!0){let me=E(T),be=n.get(re).__webglTexture;t.bindTexture(me,be),y(me),t.unbindTexture()}}}let et=[];function it(T){if(T.samples>0){if(ce(T)===!1){let w=T.textures,Y=T.width,le=T.height,re=i.COLOR_BUFFER_BIT,me=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(T),ne=w.length>1;if(ne)for(let xe=0;xe<w.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<w.length;xe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let L=n.get(w[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,Y,le,0,0,Y,le,re,i.NEAREST),A===!0&&(et.length=0,et.push(i.COLOR_ATTACHMENT0+xe),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&et.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let xe=0;xe<w.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let L=n.get(w[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&A){let w=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function tt(T){return Math.min(s.maxSamples,T.samples)}function ce(T){let w=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pe(T){let w=a.render.frame;h.get(T)!==w&&(h.set(T,w),T.update())}function Ie(T,w){let Y=T.colorSpace,le=T.format,re=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Y!==$i&&Y!==vi&&(ht.getTransfer(Y)===yt?(le!==qn||re!==qt)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",Y)),w}function Ve(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Me,this.resetTextureUnits=K,this.getTextureUnits=te,this.setTextureUnits=he,this.setTexture2D=R,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=Z,this.rebindTextures=Be,this.setupRenderTarget=de,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ce,this.dispose=z}function l2(i,e){function t(n,s=vi){let r,a=ht.getTransfer(s);if(n===qt)return i.UNSIGNED_BYTE;if(n===uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return i.BYTE;if(n===Bl)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===ho)return i.INT;if(n===un)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===Fl)return i.ALPHA;if(n===Ul)return i.RGB;if(n===qn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===ei)return i.RED;if(n===po)return i.RED_INTEGER;if(n===Pn)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===Lr||n===Pr||n===Nr||n===Or)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===xo||n===yo||n===_o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===Eo||n===Mo||n===wo||n===Co||n===Qr||n===So)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bo||n===Eo)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wo)return r.COMPRESSED_R11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qr)return r.COMPRESSED_RG11_EAC;if(n===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===To||n===Bo||n===Ro||n===Do||n===Fo||n===Uo||n===Lo||n===Po||n===No||n===Oo||n===Qo||n===ko||n===zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Po)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Ho||n===Go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Yo||n===kr||n===Xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var c2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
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

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:c2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends Zn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",A=1,l=null,h=null,u=null,c=null,d=null,m=null,g=typeof XRWebGLBinding<"u",f=new tc,p={},v=t.getContextAttributes(),_=null,y=null,E=[],M=[],x=new We,b=null,S=null,I=new Zt;I.viewport=new ft;let D=new Zt;D.viewport=new ft;let U=[I,D],V=new oo,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let R=E[N];return R===void 0&&(R=new Qs,E[N]=R),R.getTargetRaySpace()},this.getControllerGrip=function(N){let R=E[N];return R===void 0&&(R=new Qs,E[N]=R),R.getGripSpace()},this.getHand=function(N){let R=E[N];return R===void 0&&(R=new Qs,E[N]=R),R.getHandSpace()};function P(N){let R=M.indexOf(N.inputSource);if(R===-1)return;let H=E[R];H!==void 0&&(H.update(N.inputSource,N.frame,l||a),H.dispatchEvent({type:N.type,data:N.inputSource}))}function Q(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ee);for(let N=0;N<E.length;N++){let R=M[N];R!==null&&(M[N]=null,E[N].disconnect(R))}B=null,z=null,f.reset();for(let N in p)delete p[N];if(e.setRenderTarget(_),d=null,c=null,u=null,s=null,y=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),S!==null){let N=S.camera;N.fov=S.fov,N.zoom=S.zoom,N.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,j=null,Z=null;v.depth&&(Z=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=v.stencil?gi:fi,j=v.stencil?os:un);let Ae={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),c=u.createProjectionLayer(Ae),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),y=new Xt(c.textureWidth,c.textureHeight,{format:qn,type:qt,depthTexture:new wn(c.textureWidth,c.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let H={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xt(d.framebufferWidth,d.framebufferHeight,{format:qn,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(A),l=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ee(N){for(let R=0;R<N.removed.length;R++){let H=N.removed[R],j=M.indexOf(H);j>=0&&(M[j]=null,E[j].disconnect(H))}for(let R=0;R<N.added.length;R++){let H=N.added[R],j=M.indexOf(H);if(j===-1){for(let Ae=0;Ae<E.length;Ae++)if(Ae>=M.length){M.push(H),j=Ae;break}else if(M[Ae]===null){M[Ae]=H,j=Ae;break}if(j===-1)break}let Z=E[j];Z&&Z.connect(H)}}function G(N,R){R===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(R.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let R=N.near,H=N.far;f.texture!==null&&(f.depthNear>0&&(R=f.depthNear),f.depthFar>0&&(H=f.depthFar)),V.near=D.near=I.near=R,V.far=D.far=I.far=H,(B!==V.near||z!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),B=V.near,z=V.far),V.layers.mask=N.layers.mask|6,I.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let j=N.parent,Z=V.cameras;G(V,j);for(let Ae=0;Ae<Z.length;Ae++)G(Z[Ae],j);V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),S===null&&N.isPerspectiveCamera&&(S={camera:N,fov:N.fov,zoom:N.zoom}),K(N,V,j)};function K(N,R,H){H===null?N.matrix.copy(R.matrixWorld):(N.matrix.copy(H.matrixWorld),N.matrix.invert(),N.matrix.multiply(R.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ps*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(c===null&&d===null))return A},this.setFoveation=function(N){A=N,c!==null&&(c.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(N){return p[N]};let te=null;function he(N,R){if(h=R.getViewerPose(l||a),m=R,h!==null){let H=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let j=!1;H.length!==V.cameras.length&&(V.cameras.length=0,j=!0);for(let ve=0;ve<H.length;ve++){let $e=H[ve],Ge=null;if(d!==null)Ge=d.getViewport($e);else{let Ze=u.getViewSubImage(c,$e);Ge=Ze.viewport,ve===0&&(e.setRenderTargetTextures(y,Ze.colorTexture,Ze.depthStencilTexture),e.setRenderTarget(y))}let Ne=U[ve];Ne===void 0&&(Ne=new Zt,Ne.layers.enable(ve),Ne.viewport=new ft,U[ve]=Ne),Ne.matrix.fromArray($e.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray($e.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ve===0&&(V.matrix.copy(Ne.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),j===!0&&V.cameras.push(Ne)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let ve=u.getDepthInformation(H[0]);ve&&ve.isValid&&ve.texture&&f.init(ve,s.renderState)}if(Z&&Z.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let ve=0;ve<H.length;ve++){let $e=H[ve].camera;if($e){let Ge=p[$e];Ge||(Ge=new wr,p[$e]=Ge);let Ne=u.getCameraImage($e);Ge.sourceTexture=Ne}}}}for(let H=0;H<E.length;H++){let j=M[H],Z=E[H];j!==null&&Z!==void 0&&Z.update(j,R,l||a)}te&&te(N,R),R.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:R}),m=null}let Me=new Uu;Me.setAnimationLoop(he),this.setAnimationLoop=function(N){te=N},this.dispose=function(){}}},u2=new qe,Gu=new Ke;Gu.set(-1,0,0,0,1,0,0,0,1);function d2(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Hl(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,v,_,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),c(f,p),p.isMeshPhysicalMaterial&&d(f,p,y)):p.isMeshMatcapMaterial?(r(f,p),m(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),g(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?A(f,p,v,_):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===hn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===hn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(f.envMap.value=_,f.envMapRotation.value.setFromMatrix4(u2.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Gu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function A(f,p,v,_){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*v,f.scale.value=_*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function c(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function d(f,p,v){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,p){p.matcap&&(f.matcap.value=p.matcap)}function g(f,p){let v=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f2(i,e,t,n){let s={},r={};function a(v,_){let y=_.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,_){let y=s[v.id];y===void 0&&(m(v),y=A(v),s[v.id]=y,v.addEventListener("dispose",f));let E=_.program;n.updateUBOMapping(v,E);let M=e.render.frame;r[v.id]!==M&&(l(v),r[v.id]=M)}function A(v){let _=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(v){let _=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,x=y.length;M<x;M++){let b=y[M];if(Array.isArray(b))for(let S=0,I=b.length;S<I;S++)h(b[S],M,S,E);else h(b,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,y,E){if(c(v,_,y,E)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let S=0;S<x.length;S++){let I=x[S],D=g(I,!0);u(I,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,_,y){typeof v=="number"||typeof v=="boolean"?_[y]=v:v.isMatrix3?(_[y]=v.elements[0],_[y+1]=v.elements[1],_[y+2]=v.elements[2],_[y+3]=0,_[y+4]=v.elements[3],_[y+5]=v.elements[4],_[y+6]=v.elements[5],_[y+7]=0,_[y+8]=v.elements[6],_[y+9]=v.elements[7],_[y+10]=v.elements[8],_[y+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-y),y):v.toArray(_,y)}function c(v,_,y,E){let M=v.value,x=_+"_"+y;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let b=E[x],S=!1;for(let I=0;I<M.length;I++)d(M[I],b,I)===!0&&(S=!0);return S}return d(M,E,x)}function d(v,_,y){if(_[y]===void 0)return typeof v=="number"||typeof v=="boolean"?_[y]=v:ArrayBuffer.isView(v)?_[y]=v.slice():_[y]=v.clone(),!0;{let E=_[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return _[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let _=v.uniforms,y=0,E=16;for(let x=0,b=_.length;x<b;x++){let S=Array.isArray(_[x])?_[x]:[_[x]];for(let I=0,D=S.length;I<D;I++){let U=S[I],V=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(_[x])||Array.isArray(U.value),z=y;for(let Q=0,ee=V.length;Q<ee;Q++){let G=V[Q],K=g(G,B),te=y%E,he=te%K.boundary,Me=te+he;y+=he,Me!==0&&E-Me<K.storage&&(y+=E-Me),Q===0&&(z=y),y+=K.storage}let P=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new P((y-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let M=y%E;return M>0&&(y+=E-M),v.__size=y,v.__cache={},this}function g(v,_){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(v){let _=v.target;_.removeEventListener("dispose",f),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var p2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function m2(){return ti===null&&(ti=new gn(p2,16,16,Pn,an),ti.name="DFG_LUT",ti.minFilter=Mt,ti.magFilter=Mt,ti.wrapS=Rn,ti.wrapT=Rn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Zo=class{constructor(e={}){let{canvas:t=iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:c=!1,outputBufferType:d=qt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=d,f=new Set([go,mo,po]),p=new Set([qt,un,Ws,os,uo,fo]),v=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,M=null,x=[],b=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,U=null,V=null,B=null,z=null;this._outputColorSpace=En;let P=0,Q=0,ee=null,G=-1,K=null,te=new ft,he=new ft,Me=null,N=new ke(0),R=0,H=t.width,j=t.height,Z=1,Ae=null,Ye=null,ve=new ft(0,0,H,j),$e=new ft(0,0,H,j),Ge=!1,Ne=new Fn,Ze=new Ya,wt=!1,Lt=!1,mt=new qe,Ct=new k,ae=new ft,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function de(){return ee===null?Z:1}let F=n;function et(C,O){return t.getContext(C,O)}let it,tt,ce,pe,Ie,Ve,T,w,Y,le,re,me,be,ne,ie,xe,L,se,$,ye,fe,ge,Qe;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",we,!1),F===null){let O="webgl2";if(F=et(O,C),F===null)throw et(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(C){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Je("WebGLRenderer: "+C.message),C}function rt(){it=new Sg(F),it.init(),fe=new l2(F,it),tt=new mg(F,it,e,fe),ce=new o2(F,it),tt.reversedDepthBuffer&&c&&ce.buffers.depth.setReversed(!0),V=F.createFramebuffer(),B=F.createFramebuffer(),z=F.createFramebuffer(),pe=new Bg(F),Ie=new X1,Ve=new A2(F,it,ce,Ie,tt,fe,pe),T=new Cg(I),w=new Dp(F),ge=new fg(F,w),Y=new Ig(F,w,pe,ge),le=new Dg(F,Y,w,ge,pe),se=new Rg(F,tt,Ve),ie=new gg(Ie),re=new Y1(I,T,it,tt,ge,ie),me=new d2(I,Ie),be=new J1,ne=new t2(it),L=new dg(I,T,ce,le,m,A),xe=new a2(I,le,tt),Qe=new f2(F,pe,tt,ce),$=new pg(F,it,pe),ye=new Tg(F,it,pe),pe.programs=re.programs,I.capabilities=tt,I.extensions=it,I.properties=Ie,I.renderLists=be,I.shadowMap=xe,I.state=ce,I.info=pe}g!==qt&&(S=new Ug(g,t.width,t.height,o,s,r));let ue=new nc(I,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=it.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=it.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(H,j,!1))},this.getSize=function(C){return C.set(H,j)},this.setSize=function(C,O,q=!0){if(ue.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,j=O,t.width=Math.floor(C*Z),t.height=Math.floor(O*Z),q===!0&&(t.style.width=C+"px",t.style.height=O+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(H*Z,j*Z).floor()},this.setDrawingBufferSize=function(C,O,q){H=C,j=O,Z=q,t.width=Math.floor(C*q),t.height=Math.floor(O*q),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(g===qt){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(te)},this.getViewport=function(C){return C.copy(ve)},this.setViewport=function(C,O,q,W){C.isVector4?ve.set(C.x,C.y,C.z,C.w):ve.set(C,O,q,W),ce.viewport(te.copy(ve).multiplyScalar(de()).round())},this.getScissor=function(C){return C.copy($e)},this.setScissor=function(C,O,q,W){C.isVector4?$e.set(C.x,C.y,C.z,C.w):$e.set(C,O,q,W),ce.scissor(he.copy($e).multiplyScalar(de()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(C){ce.setScissorTest(Ge=C)},this.setOpaqueSort=function(C){Ae=C},this.setTransparentSort=function(C){Ye=C},this.getClearColor=function(C){return C.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,q=!0){let W=0;if(C){let X=!1;if(ee!==null){let Ee=ee.texture.format;X=f.has(Ee)}if(X){let Ee=ee.texture.type,Ue=p.has(Ee),_e=L.getClearColor(),Se=L.getClearAlpha(),Oe=_e.r,nt=_e.g,lt=_e.b;Ue?(v[0]=Oe,v[1]=nt,v[2]=lt,v[3]=Se,F.clearBufferuiv(F.COLOR,0,v)):(_[0]=Oe,_[1]=nt,_[2]=lt,_[3]=Se,F.clearBufferiv(F.COLOR,0,_))}else W|=F.COLOR_BUFFER_BIT}O&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",we,!1),L.dispose(),be.dispose(),ne.dispose(),Ve.dispose(),Ie.dispose(),T.dispose(),le.dispose(),Y.dispose(),ge.dispose(),Qe.dispose(),re.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",kc),ue.removeEventListener("sessionend",zc),Yi.stop()};function He(C){C.preventDefault(),Ql("WebGLRenderer: Context Lost."),D=!0}function st(){Ql("WebGLRenderer: Context Restored."),D=!1;let C=pe.autoReset,O=xe.enabled,q=xe.autoUpdate,W=xe.needsUpdate,X=xe.type;rt(),pe.autoReset=C,xe.enabled=O,xe.autoUpdate=q,xe.needsUpdate=W,xe.type=X}function we(C){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function bt(C){let O=C.target;O.removeEventListener("dispose",bt),Ht(O)}function Ht(C){Ei(C),Ie.remove(C)}function Ei(C){let O=Ie.get(C).programs;O!==void 0&&(O.forEach(function(q){re.releaseProgram(q)}),C.isShaderMaterial&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,q,W,X,Ee){O===null&&(O=oe);let Ue=X.isMesh&&X.matrixWorld.determinantAffine()<0,_e=wf(C,O,q,W,X);ce.setMaterial(W,Ue);let Se=q.index,Oe=1;if(W.wireframe===!0){if(Se=Y.getWireframeAttribute(q),Se===void 0)return;Oe=2}let nt=q.drawRange,lt=q.attributes.position,Le=nt.start*Oe,ct=(nt.start+nt.count)*Oe;Ee!==null&&(Le=Math.max(Le,Ee.start*Oe),ct=Math.min(ct,(Ee.start+Ee.count)*Oe)),Se!==null?(Le=Math.max(Le,0),ct=Math.min(ct,Se.count)):lt!=null&&(Le=Math.max(Le,0),ct=Math.min(ct,lt.count));let Pt=ct-Le;if(Pt<0||Pt===1/0)return;ge.setup(X,W,_e,q,Se);let It,St=$;if(Se!==null&&(It=w.get(Se),St=ye,St.setIndex(It)),X.isMesh)W.wireframe===!0?(ce.setLineWidth(W.wireframeLinewidth*de()),St.setMode(F.LINES)):St.setMode(F.TRIANGLES);else if(X.isLine){let tn=W.linewidth;tn===void 0&&(tn=1),ce.setLineWidth(tn*de()),X.isLineSegments?St.setMode(F.LINES):X.isLineLoop?St.setMode(F.LINE_LOOP):St.setMode(F.LINE_STRIP)}else X.isPoints?St.setMode(F.POINTS):X.isSprite&&St.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(it.get("WEBGL_multi_draw"))St.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let tn=X._multiDrawStarts,Pe=X._multiDrawCounts,ln=X._multiDrawCount,gt=Se?w.get(Se).bytesPerElement:1,Xi=Ie.get(W).currentProgram.getUniforms();for(let nn=0;nn<ln;nn++)Xi.setValue(F,"_gl_DrawID",nn),St.render(tn[nn]/gt,Pe[nn])}else if(X.isInstancedMesh)St.renderInstances(Le,Pt,X.count);else if(q.isInstancedBufferGeometry){let tn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pe=Math.min(q.instanceCount,tn);St.renderInstances(Le,Pt,Pe)}else St.render(Le,Pt)};function Qc(C,O,q,W){U!==null&&C.isNodeMaterial&&U.setObject(W,C),wt===!0&&ie.setState(C,q,!1),C.transparent===!0&&C.side===Qt&&C.forceSinglePass===!1?(C.side=hn,C.needsUpdate=!0,ar(C,O,W),C.side=$n,C.needsUpdate=!0,ar(C,O,W),C.side=Qt):ar(C,O,W)}this.compile=function(C,O,q=null){q===null&&(q=C),U!==null&&U.renderStart(C,O,q),M=ne.get(q),M.init(O),b.push(M),q.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),C!==q&&C.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Lt=this.localClippingEnabled,wt=ie.init(this.clippingPlanes,Lt),wt===!0&&ie.setGlobalState(this.clippingPlanes,O),U!==null&&xe.render(M.state.shadowsArray,q,O);let W=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ee=X.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){let _e=Ee[Ue];Qc(_e,q,O,X),W.add(_e)}else Qc(Ee,q,O,X),W.add(Ee)}),M=b.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(C,O,q=null){let W=this.compile(C,O,q);return new Promise(X=>{function Ee(){if(W.forEach(function(Ue){let Se=Ie.get(Ue).currentProgram;(Se===void 0||Se.isReady())&&W.delete(Ue)}),W.size===0){X(C);return}setTimeout(Ee,10)}it.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let kA=null;function Ef(C){kA&&kA(C)}function kc(){Yi.stop()}function zc(){Yi.start()}let Yi=new Uu;Yi.setAnimationLoop(Ef),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(C){kA=C,ue.setAnimationLoop(C),C===null?Yi.stop():Yi.start()},ue.addEventListener("sessionstart",kc),ue.addEventListener("sessionend",zc),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(C,O);let q=ue.enabled===!0&&ue.isPresenting===!0,W=S!==null&&(ee===null||q)&&S.begin(I,ee);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,O,ee),M=ne.get(C,b.length),M.init(O),M.state.textureUnits=Ve.getTextureUnits(),b.push(M),mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ze.setFromArrayCamera(O):Ne.setFromProjectionMatrix(mt,Dn,O.reversedDepth),Lt=this.localClippingEnabled,wt=ie.init(this.clippingPlanes,Lt),E=be.get(C,x.length),E.init(),x.push(E),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ue=I.xr.getDepthSensingMesh();Ue!==null&&zA(Ue,O,-1/0,I.sortObjects)}zA(C,O,0,I.sortObjects),E.finish(),U!==null&&U.updateLights(M.state.lightsArray),I.sortObjects===!0&&E.sort(Ae,Ye),Be=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Be&&L.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),wt===!0&&ie.beginShadows();let X=M.state.shadowsArray;if(xe.render(X,C,O),wt===!0&&ie.endShadows(),(W&&S.hasRenderPass())===!1){let Ue=E.opaque,_e=E.transmissive;if(M.setupLights(),O.isArrayCamera){let Se=O.cameras;if(_e.length>0)for(let Oe=0,nt=Se.length;Oe<nt;Oe++){let lt=Se[Oe];Hc(Ue,_e,C,lt)}Be&&L.render(C);for(let Oe=0,nt=Se.length;Oe<nt;Oe++){let lt=Se[Oe];Vc(E,C,lt,lt.viewport)}}else _e.length>0&&Hc(Ue,_e,C,O),Be&&L.render(C),Vc(E,C,O)}ee!==null&&Q===0&&(Ve.updateMultisampleRenderTarget(ee),Ve.updateRenderTargetMipmap(ee)),W&&S.end(I),C.isScene===!0&&C.onAfterRender(I,C,O),ge.resetDefaultState(),G=-1,K=null,b.pop(),b.length>0?(M=b[b.length-1],Ve.setTextureUnits(M.state.textureUnits),wt===!0&&ie.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function zA(C,O,q,W){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Ue=O.isArrayCamera?Ze:Ne;if(!C.frustumCulled||C.intersectsFrustum(Ue)){W&&ae.setFromMatrixPosition(C.matrixWorld).applyMatrix4(mt);let _e=le.update(C),Se=C.material;Se.visible&&E.push(C,_e,Se,q,ae.z,null,O)}}else if(C.isMesh||C.isLine||C.isPoints){let Ue=O.isArrayCamera?Ze:Ne;if(!C.frustumCulled||C.intersectsFrustum(Ue)){let _e=le.update(C),Se=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ae.copy(C.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ae.copy(_e.boundingSphere.center)),ae.applyMatrix4(C.matrixWorld).applyMatrix4(mt)),Array.isArray(Se)){let Oe=_e.groups;for(let nt=0,lt=Oe.length;nt<lt;nt++){let Le=Oe[nt],ct=Se[Le.materialIndex];ct&&ct.visible&&E.push(C,_e,ct,q,ae.z,Le,O)}}else Se.visible&&E.push(C,_e,Se,q,ae.z,null,O)}}}let Ee=C.children;for(let Ue=0,_e=Ee.length;Ue<_e;Ue++)zA(Ee[Ue],O,q,W)}function Vc(C,O,q,W){let{opaque:X,transmissive:Ee,transparent:Ue}=C;M.setupLightsView(q),wt===!0&&ie.setGlobalState(I.clippingPlanes,q),W&&ce.viewport(te.copy(W)),X.length>0&&oa(X,O,q),Ee.length>0&&oa(Ee,O,q),Ue.length>0&&oa(Ue,O,q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Hc(C,O,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Le=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Xt(1,1,{generateMipmaps:!0,type:Le?an:qt,minFilter:Xn,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Ee=M.state.transmissionRenderTarget[W.id],Ue=W.viewport||te;Ee.setSize(Ue.z*I.transmissionResolutionScale,Ue.w*I.transmissionResolutionScale);let _e=I.getRenderTarget(),Se=I.getActiveCubeFace(),Oe=I.getActiveMipmapLevel();I.setRenderTarget(Ee),I.getClearColor(N),R=I.getClearAlpha(),R<1&&I.setClearColor(16777215,.5),I.clear(),Be&&L.render(q);let nt=I.toneMapping;I.toneMapping=Un;let lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),wt===!0&&ie.setGlobalState(I.clippingPlanes,W),oa(C,q,W),Ve.updateMultisampleRenderTarget(Ee),Ve.updateRenderTargetMipmap(Ee),it.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ct=0,Pt=O.length;ct<Pt;ct++){let It=O[ct],{object:St,geometry:tn,material:Pe,group:ln}=It;if(Pe.side===Qt&&St.layers.test(W.layers)){let gt=Pe.side;Pe.side=hn,Pe.needsUpdate=!0,Gc(St,q,W,tn,Pe,ln),Pe.side=gt,Pe.needsUpdate=!0,Le=!0}}Le===!0&&(Ve.updateMultisampleRenderTarget(Ee),Ve.updateRenderTargetMipmap(Ee))}I.setRenderTarget(_e,Se,Oe),I.setClearColor(N,R),lt!==void 0&&(W.viewport=lt),I.toneMapping=nt}function oa(C,O,q){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,Ee=C.length;X<Ee;X++){let Ue=C[X],{object:_e,geometry:Se,group:Oe}=Ue,nt=Ue.material;nt.allowOverride===!0&&W!==null&&(nt=W),_e.layers.test(q.layers)&&Gc(_e,O,q,Se,nt,Oe)}}function Gc(C,O,q,W,X,Ee){U!==null&&X.isNodeMaterial&&U.setObject(C,X),C.onBeforeRender(I,O,q,W,X,Ee),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(I,O,q,W,C,Ee),X.transparent===!0&&X.side===Qt&&X.forceSinglePass===!1?(X.side=hn,X.needsUpdate=!0,I.renderBufferDirect(q,O,W,X,C,Ee),X.side=$n,X.needsUpdate=!0,I.renderBufferDirect(q,O,W,X,C,Ee),X.side=Qt):I.renderBufferDirect(q,O,W,X,C,Ee),C.onAfterRender(I,O,q,W,X,Ee)}function Wc(C){let O=0;for(let q of C)q.texture!==null&&O++;return O}function ar(C,O,q){O.isScene!==!0&&(O=oe);let W=Ie.get(C),X=M.state.lights,Ee=M.state.shadowsArray,Ue=X.state.version,_e=re.getParameters(C,X.state,Ee,O,q,M.state.lightProbeGridArray),Se=re.getProgramCacheKey(_e),Oe=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let nt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=T.get(C.envMap||W.environment,nt),W.envMapRotation=W.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener("dispose",bt),Oe=new Map,W.programs=Oe,W.programVariants=new Map);let lt=Oe.get(Se);if(lt!==void 0){if(W.currentProgram===lt&&W.lightsStateVersion===Ue)return Xc(C,_e),lt}else _e.uniforms=re.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,q,_e),C.onBeforeCompile(_e,I),lt=re.acquireProgram(_e,Se),Oe.set(Se,lt),W.uniforms=_e.uniforms;let Le=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Le.clippingPlanes=ie.uniform),Xc(C,_e),W.needsLights=Sf(C),W.lightsStateVersion=Ue,W.needsLights&&(Le.ambientLightColor.value=X.state.ambient,Le.lightProbe.value=X.state.probe,Le.sunLights.value=X.state.sun,Le.sunLightShadows.value=X.state.sunShadow,Le.directionalLights.value=X.state.directional,Le.directionalLightShadows.value=X.state.directionalShadow,Le.spotLights.value=X.state.spot,Le.spotLightShadows.value=X.state.spotShadow,Le.rectAreaLights.value=X.state.rectArea,Le.ltc_1.value=X.state.rectAreaLTC1,Le.ltc_2.value=X.state.rectAreaLTC2,Le.pointLights.value=X.state.point,Le.pointLightShadows.value=X.state.pointShadow,Le.hemisphereLights.value=X.state.hemi,Le.sunShadowMatrix.value=X.state.sunShadowMatrix,Le.sunShadowCascade.value=X.state.sunShadowCascade,Le.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Le.spotLightMatrix.value=X.state.spotLightMatrix,Le.spotLightMap.value=X.state.spotLightMap,Le.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Wc(M.state.lightProbeGridArray),W.currentProgram=lt,W.uniformsList=null,lt}function Mf(C,O,q,W,X){let Ee=Ie.get(C),Ue=Ee.currentProgram.id+","+W+","+X,_e=Ee.programVariants.get(Ue);return _e===void 0?(_e=ar(C,O,q),Ee.programVariants.set(Ue,_e)):(Ee.currentProgram=_e,Ee.uniformsList=null,Ee.outputColorSpace=W,Ee.toneMapping=X),_e}function Yc(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=Xs.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Xc(C,O){let q=Ie.get(C);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function wf(C,O,q,W,X){O.isScene!==!0&&(O=oe),Ve.resetTextureUnits();let Ee=O.fog,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,_e=ee===null?I.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ht.workingColorSpace,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Oe=T.get(W.envMap||Ue,Se),nt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,lt=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!q.morphAttributes.position,ct=!!q.morphAttributes.normal,Pt=!!q.morphAttributes.color,It=Un;W.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(It=I.toneMapping);let St=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,tn=St!==void 0?St.length:0,Pe=Ie.get(W),ln=M.state.lights;if(wt===!0&&(Lt===!0||C!==K)){let Bt=C===K&&W.id===G;ie.setState(W,C,Bt)}let gt=!1,Xi=!1;W.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==ln.state.version||X.isBatchedMesh&&Pe.batching===!1||!X.isBatchedMesh&&Pe.batching===!0||X.isBatchedMesh&&Pe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pe.instancing===!1||!X.isInstancedMesh&&Pe.instancing===!0||X.isSkinnedMesh&&Pe.skinning===!1||!X.isSkinnedMesh&&Pe.skinning===!0||X.isInstancedMesh&&Pe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pe.instancingMorph===!1&&X.morphTexture!==null||Pe.envMap!==Oe||W.fog===!0&&Pe.fog!==Ee||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ie.numPlanes||Pe.numIntersection!==ie.numIntersection)||Pe.vertexAlphas!==nt||Pe.vertexTangents!==lt||Pe.morphTargets!==Le||Pe.morphNormals!==ct||Pe.morphColors!==Pt||Pe.morphTargetsCount!==tn||Pe.numLightProbeGrids!==Wc(M.state.lightProbeGridArray)?gt=!0:(Pe.outputColorSpace!==_e||Pe.toneMapping!==It)&&(Xi=!0):(gt=!0,Pe.__version=W.version);let nn=Pe.currentProgram;(gt===!0||Xi===!0)&&(nn=Xi===!0?Mf(W,O,X,_e,It):ar(W,O,X),U&&W.isNodeMaterial&&U.onUpdateProgram(W,nn,Pe));let Aa=!1,Mi=!1,qi=!1,pt=nn.getUniforms(),Kt=Pe.uniforms;if(ce.useProgram(nn.program)&&(Aa=!0,Mi=!0,qi=!0),W.id!==G&&(G=W.id,Mi=!0),Aa||K!==C){ce.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),pt.setValue(F,"projectionMatrix",C.projectionMatrix),pt.setValue(F,"viewMatrix",C.matrixWorldInverse);let Gt=pt.map.cameraPosition;Gt!==void 0&&Gt.setValue(F,Ct.setFromMatrixPosition(C.matrixWorld)),tt.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pt.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,Mi=!0,qi=!0)}if(Pe.needsLights&&(ln.state.sunShadowMap.length>0&&pt.setValue(F,"sunShadowMap",ln.state.sunShadowMap,Ve),ln.state.directionalShadowMap.length>0&&pt.setValue(F,"directionalShadowMap",ln.state.directionalShadowMap,Ve),ln.state.spotShadowMap.length>0&&pt.setValue(F,"spotShadowMap",ln.state.spotShadowMap,Ve),ln.state.pointShadowMap.length>0&&pt.setValue(F,"pointShadowMap",ln.state.pointShadowMap,Ve)),X.isSkinnedMesh){pt.setOptional(F,X,"bindMatrix"),pt.setOptional(F,X,"bindMatrixInverse");let Bt=X.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),pt.setValue(F,"boneTexture",Bt.boneTexture,Ve))}X.isBatchedMesh&&(pt.setOptional(F,X,"batchingTexture"),pt.setValue(F,"batchingTexture",X._matricesTexture,Ve),pt.setOptional(F,X,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",X._indirectTexture,Ve),pt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",X._colorsTexture,Ve));let zn=q.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&se.update(X,q,nn),(Mi||Pe.receiveShadow!==X.receiveShadow)&&(Pe.receiveShadow=X.receiveShadow,pt.setValue(F,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Kt.envMapIntensity.value=O.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=m2()),Mi){if(pt.setValue(F,"toneMappingExposure",I.toneMappingExposure),Pe.needsLights&&Cf(Kt,qi),Ee&&W.fog===!0&&me.refreshFogUniforms(Kt,Ee),me.refreshMaterialUniforms(Kt,W,Z,j,M.state.transmissionRenderTarget[C.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Bt=y,Gt=0;for(let ai of M.state.lightProbeGridArray)ai.texture!==null&&(Bt.textures[Gt]=ai.texture,Bt.min[Gt]=ai.boundingBox.min,Bt.max[Gt]=ai.boundingBox.max,Bt.resolution[Gt]=ai.resolution,Gt++);for(let ai in Bt)Bt[ai].length=Gt;Kt.probesSH.value=Bt.textures,Kt.probesMin.value=Bt.min,Kt.probesMax.value=Bt.max,Kt.probesResolution.value=Bt.resolution}Xs.upload(F,Yc(Pe),Kt,Ve)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Xs.upload(F,Yc(Pe),Kt,Ve),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pt.setValue(F,"center",X.center),pt.setValue(F,"modelViewMatrix",X.modelViewMatrix),pt.setValue(F,"normalMatrix",X.normalMatrix),pt.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Bt=W.uniformsGroups;for(let Gt=0,ai=Bt.length;Gt<ai;Gt++){let Jc=Bt[Gt];Qe.update(Jc,nn),Qe.bind(Jc,nn)}}return nn}function Cf(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function Sf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(C,O,q){let W=Ie.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ie.get(C.texture).__webglTexture=O,Ie.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let q=Ie.get(C);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,q=0){ee=C,P=O,Q=q;let W=null,X=!1,Ee=!1;if(C){let _e=Ie.get(C);if(_e.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),te.copy(C.viewport),he.copy(C.scissor),Me=C.scissorTest,ce.viewport(te),ce.scissor(he),ce.setScissorTest(Me),G=-1;return}else if(_e.__webglFramebuffer===void 0)Ve.setupRenderTarget(C);else if(_e.__hasExternalTextures)Ve.rebindTextures(C,Ie.get(C.texture).__webglTexture,Ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let nt=C.depthTexture;if(_e.__boundDepthTexture!==nt){if(nt!==null&&Ie.has(nt)&&(C.width!==nt.image.width||C.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(C)}}let Se=C.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(Ee=!0);let Oe=Ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Oe[O])?W=Oe[O][q]:W=Oe[O],X=!0):C.samples>0&&Ve.useMultisampledRTT(C)===!1?W=Ie.get(C).__webglMultisampledFramebuffer:Array.isArray(Oe)?W=Oe[q]:W=Oe,te.copy(C.viewport),he.copy(C.scissor),Me=C.scissorTest}else te.copy(ve).multiplyScalar(Z).floor(),he.copy($e).multiplyScalar(Z).floor(),Me=Ge;if(q!==0&&(W=V),ce.bindFramebuffer(F.FRAMEBUFFER,W)&&ce.drawBuffers(C,W),ce.viewport(te),ce.scissor(he),ce.setScissorTest(Me),X){let _e=Ie.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,q)}else if(Ee){let _e=O;for(let Se=0;Se<C.textures.length;Se++){let Oe=Ie.get(C.textures[Se]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Se,Oe.__webglTexture,q,_e)}}else if(C!==null&&q!==0){let _e=Ie.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,q)}G=-1};function qc(C){let O=Ie.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=tt.textureFormatReadable(C.format),O.__typeReadable=tt.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,q,W,X,Ee,Ue,_e=0){if(!(C&&C.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(Se=Se[Ue],Array.isArray(Se)&&(Se=Se[0])),Se){ce.bindFramebuffer(F.FRAMEBUFFER,Se);try{let Oe=C.textures[_e],nt=Oe.format,lt=Oe.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let Le=qc(Oe);if(Le.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-W&&q>=0&&q<=C.height-X&&F.readPixels(O,q,W,X,fe.convert(nt),fe.convert(lt),Ee)}finally{let Oe=ee!==null?Ie.get(ee).__webglFramebuffer:null;ce.bindFramebuffer(F.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,O,q,W,X,Ee,Ue,_e=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(Se=Se[Ue],Array.isArray(Se)&&(Se=Se[0])),Se)if(O>=0&&O<=C.width-W&&q>=0&&q<=C.height-X){ce.bindFramebuffer(F.FRAMEBUFFER,Se);let Oe=C.textures[_e],nt=Oe.format,lt=Oe.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let Le=qc(Oe);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),F.readPixels(O,q,W,X,fe.convert(nt),fe.convert(lt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Pt=ee!==null?Ie.get(ee).__webglFramebuffer:null;ce.bindFramebuffer(F.FRAMEBUFFER,Pt);let It=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ru(F,It,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ct),F.deleteSync(It),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,q=0){let W=Math.pow(2,-q),X=Math.floor(C.image.width*W),Ee=Math.floor(C.image.height*W),Ue=O!==null?O.x:0,_e=O!==null?O.y:0;Ve.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ue,_e,X,Ee),ce.unbindTexture()},this.copyTextureToTexture=function(C,O,q=null,W=null,X=0,Ee=0){let Ue,_e,Se,Oe,nt,lt,Le,ct,Pt,It=C.isCompressedTexture?C.mipmaps[Ee]:C.image;if(q!==null)Ue=q.max.x-q.min.x,_e=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,nt=q.min.y,lt=q.isBox3?q.min.z:0;else{let pt=Math.pow(2,-X);Ue=Math.floor(It.width*pt),_e=Math.floor(It.height*pt),C.isDataArrayTexture?Se=It.depth:C.isData3DTexture?Se=Math.floor(It.depth*pt):Se=1,Oe=0,nt=0,lt=0}W!==null?(Le=W.x,ct=W.y,Pt=W.z):(Le=0,ct=0,Pt=0);let St=fe.convert(O.format),tn=fe.convert(O.type),Pe;O.isData3DTexture?(Ve.setTexture3D(O,0),Pe=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ve.setTexture2DArray(O,0),Pe=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(O,0),Pe=F.TEXTURE_2D),ce.activeTexture(F.TEXTURE0),ce.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),ce.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ce.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let ln=ce.getParameter(F.UNPACK_ROW_LENGTH),gt=ce.getParameter(F.UNPACK_IMAGE_HEIGHT),Xi=ce.getParameter(F.UNPACK_SKIP_PIXELS),nn=ce.getParameter(F.UNPACK_SKIP_ROWS),Aa=ce.getParameter(F.UNPACK_SKIP_IMAGES);ce.pixelStorei(F.UNPACK_ROW_LENGTH,It.width),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,It.height),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,Oe),ce.pixelStorei(F.UNPACK_SKIP_ROWS,nt),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);let Mi=C.isDataArrayTexture||C.isData3DTexture,qi=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let pt=Ie.get(C),Kt=Ie.get(O),zn=Ie.get(pt.__renderTarget),Bt=Ie.get(Kt.__renderTarget);ce.bindFramebuffer(F.READ_FRAMEBUFFER,zn.__webglFramebuffer),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Gt=0;Gt<Se;Gt++)Mi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(C).__webglTexture,X,lt+Gt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(O).__webglTexture,Ee,Pt+Gt)),F.blitFramebuffer(Oe,nt,Oe+Ue,nt+_e,Le,ct,Le+Ue,ct+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Ie.has(C)){let pt=Ie.get(C),Kt=Ie.get(O);ce.bindFramebuffer(F.READ_FRAMEBUFFER,B),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let zn=0;zn<Se;zn++)Mi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.__webglTexture,X,lt+zn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,X),qi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,Ee,Pt+zn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kt.__webglTexture,Ee),X!==0?F.blitFramebuffer(Oe,nt,Oe+Ue,nt+_e,Le,ct,Le+Ue,ct+_e,F.COLOR_BUFFER_BIT,F.NEAREST):qi?F.copyTexSubImage3D(Pe,Ee,Le,ct,Pt+zn,Oe,nt,Ue,_e):F.copyTexSubImage2D(Pe,Ee,Le,ct,Oe,nt,Ue,_e);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else qi?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Pe,Ee,Le,ct,Pt,Ue,_e,Se,St,tn,It.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,Ee,Le,ct,Pt,Ue,_e,Se,St,It.data):F.texSubImage3D(Pe,Ee,Le,ct,Pt,Ue,_e,Se,St,tn,It):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ee,Le,ct,Ue,_e,St,tn,It.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,Le,ct,It.width,It.height,St,It.data):F.texSubImage2D(F.TEXTURE_2D,Ee,Le,ct,Ue,_e,St,tn,It);ce.pixelStorei(F.UNPACK_ROW_LENGTH,ln),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gt),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,Xi),ce.pixelStorei(F.UNPACK_SKIP_ROWS,nn),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,Aa),Ee===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Pe),ce.unbindTexture()},this.initRenderTarget=function(C){Ie.get(C).__webglFramebuffer===void 0&&Ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ve.setTextureCube(C,0):C.isData3DTexture?Ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ve.setTexture2DArray(C,0):Ve.setTexture2D(C,0),ce.unbindTexture()},this.resetState=function(){P=0,Q=0,ee=null,ce.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Qi=(i=0,e=0,t=0)=>({value:new k(i,e,t)}),vt=(i=0)=>({value:i}),J={uSunDir:Qi(.4,.7,.3),uSunCol:Qi(2.6,2.4,2.1),uSkyCol:Qi(.5,.6,.75),uGndCol:Qi(.3,.28,.25),uHorizon:Qi(.8,.85,.9),uZenith:Qi(.3,.5,.8),uFogCol:Qi(.8,.85,.9),uFogDen:vt(2e-5),uHaze:vt(0),uFocusDist:vt(5e3),uYear:vt(9999),uNight:vt(0),uLamps:vt(0),uTime:vt(0),uHour:vt(12),uWet:vt(0),uSnow:vt(0),uFlower:vt(0),uLeaf:vt(1),uAutumn:vt(0),uSpring:vt(0),uGrass:vt(1),uShadowMap:{value:null},uShadowMat:{value:new qe},uShadowOn:vt(1),uShadowTexel:vt(1/4096),uShadowWorld:vt(1),uShadowOffset:vt(55e-6),uAccents:{value:null},uNoise:{value:null},uHeight:{value:null},uHeightBox:{value:new ft(0,0,1,1)},uCloudOff:{value:new We},uCloud:vt(.2),uWind:{value:new We(1,0)},uTide:vt(0),uWave:vt(.4),uRefl:vt(0),uReflOn:vt(0),uReflTex:{value:null},uRes:{value:new We(1,1)},uTraffic:vt(.5),uTrafficOn:vt(0),uXray:vt(0),uPx:vt(.001),uMoonDir:Qi(-.4,.5,.2),uMoon:vt(0),uFlash:vt(0),uPlain:vt(0)},vn=`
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
`,xn="precision highp float; uniform float uTime,uTide;";function Wu(i=256){let e=new Uint8Array(i*i),t=[8,16,32,64],n=new Float32Array(i*i),s=1337,r=()=>(s=s*16807%2147483647)/2147483647;t.forEach((l,h)=>{let u=Float32Array.from({length:l*l},r),c=.5**h;for(let d=0;d<i;d++)for(let m=0;m<i;m++){let g=m/i*l,f=d/i*l,p=Math.floor(g),v=Math.floor(f),_=g-p,y=f-v;_=_*_*(3-2*_),y=y*y*(3-2*y);let E=(M,x)=>u[x%l*l+M%l];n[d*i+m]+=c*((E(p,v)*(1-_)+E(p+1,v)*_)*(1-y)+(E(p,v+1)*(1-_)+E(p+1,v+1)*_)*y)}});let a=1/0,o=-1/0;for(let l of n)a=Math.min(a,l),o=Math.max(o,l);for(let l=0;l<n.length;l++)e[l]=(n[l]-a)/(o-a)*255;let A=new gn(e,i,i,ei);return A.wrapS=A.wrapT=Us,A.minFilter=Xn,A.magFilter=Mt,A.generateMipmaps=!0,A.anisotropy=8,A.needsUpdate=!0,A}function Yu(i){let e=new Float32Array(i.reduce((r,a)=>r+(a.length?8:0),0)),t=new Int16Array(i.reduce((r,a)=>r+a.length,0)),n=0,s=0;for(let r of i){if(!r.length)continue;t.set(r,n);let a=1/0,o=1/0,A=1/0,l=-1/0,h=-1/0,u=-1/0;for(let c=0;c<r.length;c+=4){let d=(r[c+3]&511)*.1,m=d*.92+1.01,g=r[c]/16,f=r[c+1]/16+d*.52,p=r[c+2]/16;a=Math.min(a,g-m),o=Math.min(o,f-m),A=Math.min(A,p-m),l=Math.max(l,g+m),h=Math.max(h,f+m),u=Math.max(u,p+m)}e.set([a,o,A,l,h,u,n/4,r.length/4],s),s+=8,n+=r.length}return{cells:e,data:t,bytes:e.byteLength+t.byteLength}}function Xu(i,e,t,n,s){let r=1,a=e[t]+n,o=e[t+1],A=e[t+2]+s,l=e[t+3]+n,h=e[t+4],u=e[t+5]+s;for(let c=0;c<6;c++){let d=i.planes[c],m=d.normal.x,g=d.normal.y,f=d.normal.z;if(m*(m>0?l:a)+g*(g>0?h:o)+f*(f>0?u:A)+d.constant<0)return-1;r&&m*(m>0?a:l)+g*(g>0?o:h)+f*(f>0?A:u)+d.constant<0&&(r=0)}return r}var qu=`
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
  gl_Position=projectionMatrix*viewMatrix*w; }`,g2=`#define LC_FOLIAGE 1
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
}`,Js={uKeep:{value:1},uA2C:{value:1}},Xr=new ft(0,0,0,0),ls=new dt({uniforms:{...J,...Js,uSight:{value:Xr}},vertexShader:xn+qu,fragmentShader:g2,alphaToCoverage:!0}),eA=new dt({uniforms:{...J,...Js,uSight:{value:new ft(0,0,0,0)}},vertexShader:xn+qu,fragmentShader:"precision highp float; uniform float uLeaf; varying vec3 vLp; varying float vR; void main(){ if(vR<=.86&&vLp.y>.2&&fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<(1.-uLeaf)*.72) discard; }",colorWrite:!1});function ic(i){let e=new ns(i?.62:.68,i),t=e.getAttribute("position");for(let A=0;A<t.count;A++){let l=t.getY(A);t.setXYZ(A,t.getX(A)*1.55,.58+l*.68,t.getZ(A)*1.55)}let n=new Sr(.07,.11,.34,5,1,!0).toNonIndexed();if(n.translate(0,.1,0),!i)return new _t().setAttribute("position",t);let s=t.array,r=n.getAttribute("position").array,a=new Float32Array(s.length+r.length);a.set(s),a.set(r,s.length);let o=new _t;return o.setAttribute("position",new Et(a,3)),o}var tA=new dt({uniforms:{...J},transparent:!0,depthWrite:!1,blending:ss,vertexShader:xn+"uniform float uPx; varying float vA; void main(){ vec4 w=modelMatrix*vec4(position.xyz,1.); w.y+=7.5; vec4 mv=viewMatrix*w; gl_Position=projectionMatrix*mv; float s=2.4/(uPx*-mv.z); gl_PointSize=clamp(s,1.6,22.); vA=min(1.,s/1.6); }",fragmentShader:"precision highp float; uniform float uLamps; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=dot(p,p); if(d>1.) discard; gl_FragColor=vec4(vec3(1.,.70,.40)*(exp(-d*5.)*1.2+exp(-d*28.)*3.2)*uLamps*vA,1.); }"});function Zu(i,e,t,n){let s=Math.imul(i,73244475)^Math.imul(e,295559667);s=Math.imul(s^s>>>16,2146121005),s=(s^s>>>15)>>>0;let r=t===2?n.bank:t===1?n.garden:n.street,a=s%100,o=0;for(;o<4&&a>=r[o];)a-=r[o++];return o}function v2(i,e,t){let n=i>>9&7;return n<4&&e+(n===2?.055:n===1?-.025:0)+.0601<.31&&(n!==3||t===0)}function Ju(i,e=!1,t=!1,n=!1){let s=[],r=[],a=[],o=[],A=k,l=new Yn,h=3617,u=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function c(v,_,y,E,M=4){let x=_.clone().sub(v).normalize(),b=new A(0,0,1).cross(x).normalize(),S=x.clone().cross(b),I=s.length/3;for(let D=0;D<M;D++){let U=D*Math.PI*2/M,V=b.clone().multiplyScalar(Math.cos(U)).addScaledVector(S,Math.sin(U));for(let[P,Q]of[[v,y],[_,E]])s.push(...P.clone().addScaledVector(V,Q).toArray()),r.push(...V.toArray()),a.push(0,0,0,-1);let B=I+2*D,z=I+2*((D+1)%M);o.push(B,z,B+1,B+1,z,z+1)}}let d=new ns(1,0).getAttribute("position"),m=new Tr(1,0).getAttribute("position");function g(v,_,y,E,M,x,b){if(t){for(let D=0;D<(i===3||E<.1?6:12);D++)u();return}let S=new Map,I=i===3||E<.1?m:d;for(let D=0;D<I.count;D++){let U=new A().fromBufferAttribute(I,D),V=U.toArray().join("/");if(!S.has(V)){S.set(V,s.length/3);let B=.92+u()*.16;s.push(v+U.x*E*B,_+U.y*M*B,y+U.z*x*B),r.push(...U.toArray()),a.push(v,_,y,b)}o.push(S.get(V))}}let f=new A(0,-.045,0),p=new A(.013,.32,-.01);if(i<2){c(f,p,.029,.019,i?4:7),c(p,new A(-.03,.86,.025),.02,.005);let v=i?e?7:4:9;for(let _=0;_<v;_++){let y=_*2.39996,E=_/v,M=.49+E*.35,x=.262-.115*E,b=new A(Math.cos(y)*x,M,Math.sin(y)*x),S=b.clone().multiplyScalar(.52);if(S.y=M-.14,i&&e){let D=new A(.005,.235+E*.36,0);c(D,S,.015,.01,3),c(S,b,.01,.005,3),c(b,b.clone().add(new A(b.x*.21,.13,b.z*.21)),.006,.002,3),c(S,b.clone().add(new A(.09*Math.sin(y),.063,-.09*Math.cos(y))),.007,.002,3)}if(!i){let D=p.clone();D.y=.235+E*.31,c(D,S,.014,.009),c(S,b,.01,.004,3);let U=b.clone().add(new A(Math.sin(y)*.095,.12,-Math.cos(y)*.095));c(S,U,.007,.002,3),c(b,b.clone().add(new A(b.x*.32,.105,b.z*.32)),.005,.001,3),g(U.x,U.y,U.z,.129,.143,.132,.92+.23*u())}let I=i?.284:.183+u()*.048;if(g(b.x,M,b.z,I,I*.93,I,.76+u()*.31),!i)for(let D=0;D<5;D++){let U=y+u()*2.9-1.45,V=.137+.043*u(),B=.079+.02*u(),z=a.length;g(b.x+Math.cos(U)*V,M+(u()-.44)*.192,b.z+Math.sin(U)*V,B,B*1.1,B,.83+.4*u());for(let P=z;P<a.length;P+=4)a[P]=b.x,a[P+1]=M,a[P+2]=b.z}}if(g(-.027,.795,.017,.26,.245,.24,1.08),!i){g(0,.62,0,.31,.238,.31,.79);for(let _=0;_<20;_++){let y=_*2.39996,E=.72*Math.cos(y),M=.72*Math.sin(y),x=s.length/3,b=.43+.64*u(),S=.052*Math.sin(y),I=-.052*Math.cos(y);s.push(E-S,-.12,M-I,E+S,-.12,M+I,E*1.37,b,M*1.37),o.push(x,x+1,x+2,x,x+2,x+1);for(let D=0;D<3;D++)r.push(E,.7,M),a.push(0,0,0,2)}}}else i===2&&c(f,e?new A(0,.63,0):p,.022,.014,3),g(0,.625,0,.47,.45,.45,.97);if(n&&i===1&&t){let y=o.slice(0,48),E=[];for(let M=48;M<o.length;M+=72)y.push(...o.slice(M,M+72/2)),E.push(...o.slice(M+72/2,M+72));l.userData.forks=y.length,o.splice(0,o.length,...y,...E)}return l.setIndex(o),l.setAttribute("position",new ut(s,3)),l.setAttribute("normal",new ut(r,3)),l.setAttribute("bud",new ut(a,4)),l}var x2=`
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
}`,y2=`#define LC_FOLIAGE 1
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
}`,nA=class{constructor(e,t,n,s=!1){this.level=e;this.bare=s;let r=Ju(e,s,s,!!t.defines.DEPTH);r.instanceCount=0,r.setAttribute("inst",new jt(new Float32Array(256),4).setUsage(dn));let a=this.mesh=new ot(r,t);a.visible=!1,a.frustumCulled=!1,a.renderOrder=8,a.name="canopy-"+e,a.userData.n=1,a.userData.depth=t,n?.add(a)}level;bare;mesh;used=0;dirty=!1;setSparse(e){if(this.bare||this.level!==1&&this.level!==2)return;let t=this.mesh.geometry,n=Ju(this.level,e);n.setAttribute("inst",t.getAttribute("inst")),n.instanceCount=0,t.dispose(),this.mesh.geometry=n}push(e,t,n,s){let r=this.mesh.geometry,a=r.getAttribute("inst").array,o=this.used*4;if(o>=a.length){let A=new Float32Array(a.length*2);A.set(a),r.dispose(),r.setAttribute("inst",new jt(A,4).setUsage(dn)),a=A}(a[o]!==e||a[o+1]!==t||a[o+2]!==n||a[o+3]!==s)&&(a[o]=e,a[o+1]=t,a[o+2]=n,a[o+3]=s,this.dirty=!0),this.used++}finish(e){let t=this.mesh.geometry,n=t.getAttribute("inst");t.instanceCount=this.used,this.mesh.visible=e&&this.used>0,this.dirty&&(n.clearUpdateRanges(),n.addUpdateRange(0,this.used*4),n.needsUpdate=!0,this.dirty=!1),this.used=0}};function Ku(i){return i>64?0:i>26?1:i>6?2:3}var iA=class{constructor(e,t,n){this.palette=t;let s=(r,a)=>new nA(r,new dt({uniforms:{...J,uSight:{value:Xr},uBreeze:this.breeze},defines:{LC_FROST:+!!t.frost,LEVEL:r,DEPTH:+a,LC_STUDIO:+n,LC_MINI:1},vertexShader:x2,fragmentShader:a?"void main(){}":y2,colorWrite:!a}),a?void 0:e);this.main=[0,1,2,3].map(r=>s(r,!1)),this.depth=[0,1,2,3].map(r=>s(r,!0))}palette;main;depth;sources=[];regions=[];collectGrove(e,t,n,s,r,a,o,A,l){r&&this.regions.push({g:e,x:t,z:n,density:s}),a&&this.selectCells(e,t,n,s,o,this.main,l,A)}selectCells(e,t,n,s,r,a,o,A){let l=e.cells;for(let h=0;h<l.length;h+=8){let u=Xu(r,l,h,t,n);if(u<0)continue;let c=l[h+7],d=Math.round(c*s);d>0&&(d-.5)/c>s&&d--,d<c&&(d+.5)/c<=s&&d++,this.select(e.data,t,n,d,r,a,o,A,l[h+6],u===1)}}ball=new Dt;breeze={value:0};sparse=!1;winter=!1;wood(e,t){if(e.length===4)for(let n=0;n<2;n++){let s=e[n].mesh,r=new nA(n,s.material,s.parent,!0);r.mesh.name="winter-"+n,e.push(r)}return e[4+t]}begin(e,t){this.winter=J.uLeaf.value<.275;let n=J.uLeaf.value<.83;if(n!==this.sparse){for(let s of[...this.main,...this.depth])s.setSparse(n);this.sparse=n}this.regions.length=0,this.sources.length=0,this.breeze.value=+t;for(let{mesh:s}of this.main)s.material.defines.LC_MINI!==+(e<.4)&&(s.material.defines.LC_MINI=+(e<.4),s.material.needsUpdate=!0)}collect(e,t,n,s,r,a,o,A,l){r&&this.sources.push({data:e,x:t,z:n,count:s}),a&&this.select(e,t,n,s,o,this.main,l,A)}select(e,t,n,s,r,a,o,A,l=0,h=!1){let u=this.ball;for(let c=l*4;c<(l+s)*4;c+=4){let d=e[c+3],m=(d&511)*.1,g=t+e[c]/16,f=e[c+1]/16,p=n+e[c+2]/16;if(u.center.set(g,f+.52*m,p),u.radius=.92*m+1,!h&&!r.intersectsSphere(u))continue;let v=A?Math.sqrt(u.center.distanceToSquared(A)):1,_=m*o/(v||1)*(.92+(e[c]&15)*.01),y=A?Ku(_):Math.max(1,Ku(_));this.sparse&&_>(A?14:7)&&(d&4095)<2048&&(y=Math.min(1,y)),(this.winter&&y<2&&v2(d,J.uLeaf.value,J.uFlower.value)?this.wood(a,y):a[y]).push(g,f,p,d)}}end(){for(let e of this.main)e.finish(!0)}shadows(e,t,n=!1){for(let s of this.regions)this.selectCells(s.g,s.x,s.z,s.density,e,this.depth,.6/J.uShadowWorld.value);for(let s of this.sources)this.select(s.data,s.x,s.z,s.count,e,this.depth,.6/J.uShadowWorld.value);for(let s of this.depth){s.finish(!1);let r=s.mesh.geometry;r.userData.forks&&r.setDrawRange(0,n&&J.uShadowWorld.value>.13?r.userData.forks:1/0),r.instanceCount&&t.push(s.mesh)}}get bytes(){return[...this.main,...this.depth].reduce((e,t)=>e+t.mesh.geometry.getAttribute("inst").array.byteLength,0)}};var _2=vn+`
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
}`,b2=xn+"attribute vec4 pos4; varying vec3 vW; varying vec2 vL; void main(){ vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vL=pos4.xz*2047.9375; gl_Position=projectionMatrix*viewMatrix*w; }",E2={uIce:{value:0},uWakeCount:{value:0},uWakes:{value:Array.from({length:8},()=>new ft)}},sA={uShore:{value:null},uShoreBox:{value:new ft(0,0,1,1)}};function qr(i){let e=new dt({uniforms:{...J,...sA,...E2,uInland:{value:i==="sea"?0:1},uMode:{value:i==="far"?2:0},uMaskLo:{value:0}},vertexShader:b2,fragmentShader:_2});return i==="sea"?(e.polygonOffset=!0,e.polygonOffsetFactor=2.5,e.polygonOffsetUnits=16):e.side=Qt,e}var ju="AGFzbQEAAAABKQZgAABgAn9/AX9gAn9/AGAAAX9gBn9/f398fAF/YAh/f39/f39/fwF/AwwLAAEBAgADAAICBAUEBQFwAQEBBQMBAAIGCAF/AUGAgAQLB2AHBm1lbW9yeQIAEV9fd2FzbV9jYWxsX2N0b3JzAAALYmxvb2RfYWxsb2MAAgpibG9vZF9mcmVlAAMVX19ibG9vZF9sYXN0X3RyYXBfcHRyAAUFY292ZXIACQRncmlkAAoKvikLAgALhQoFAn8CfgF/Bn4Ef0EAIQICQCABQYCAgIAESw0AIAFpQQFHDQAgAEEBIABBAUsbIgAgAUEQIAFBEEsbIgNqIgEgAEkNACABQQBIDQBCACADrSIEfSEFIABBD2pBcHEiBq0hBwJAAkACQAJAAkBBACkDgIKEgAAiCEJ/IAZBEGoiA0EeIANnIgFrdkEBcSABQQF0a0E0aq2GgyIJUA0AIARCD3whCgNAAkAgCXqnQQJ0QaSAhIAAaigCACIBRQ0AQQAhAgNAAkAgASgCAEFwcSIAIANJDQAgCiABrSILfCAFgyIMIAd8IACtIAt8WA0FCyACQT5LDQEgAkEBaiECIAEoAhQiAQ0ACwsgCUJ/fCAJgyIJUEUNAAsLQQAhAkEAKAKcgISAACINIQACQCANDQBBoIKEgABBEEGggoSAAEEQSxutQg98QvD///8fgyILQvD///8PVg0FIAunIQALIARBACgCoICEgAAiAyAAIAMbIgGtfEIPfCAFgyIMIAd8IgsgAK0iBVgNAkEAIQIgC0Lw////D1YNBCALp0F/akEQdiIOPwAiD08NASALIQUMAgsgASgCECECAkAgASgCFCIDRQ0AIAMgAjYCEAsCQCACRQ0AIAIgAzYCFCAAIAFqIQAMAwsgAEEeIABnIgJrdkEBcSACQQF0a0E0aiICQQJ0QaSAhIAAaiADNgIAAkAgAw0AQQAgCEJ+IAKtiYM3A4CChIAACyAAIAFqIQAMAgsgCyEFIA4gD2tBAWpAAEF/Rg0CCwJAIA0NAEEAIAA2ApiAhIAACwJAIANFDQAgAygCECECAkAgAygCFCINRQ0AIA0gAjYCEAsCQCACRQ0AIAIgDTYCFAwBCyAAIANrIgJBHiACZyICa3ZBAXEgAkEBdGtBNGoiAkECdEGkgISAAGogDTYCACANDQBBAEEAKQOAgoSAAEJ+IAKtiYM3A4CChIAAC0EAIAWnIgA2ApyAhIAAQQBBADYCoICEgAALIAynIgJBcGoiDSABIA0gAWsiDkEfSyIQGyIPIAYgAmoiAyAAIAAgA2siBkEfSxsgD2tBAUEDIBAbcjYCAAJAAkAgDkEQRw0AIA9BADYCDCANQcyCyZEENgIMIA1BBDYCAAwBCyANQcyCyZEENgIMIA5BIEkNACABQQA2AgwgASAOQQJyNgIAIAJBbGogDjYCACABIA5BHiAOZyIPa3ZBAXEgD0EBdGtBNGoiD0ECdEGkgISAAGoiECgCACIONgIUIAFBADYCECAQIAE2AgACQCAORQ0AIA4gATYCEAtBAEEAKQOAgoSAAEIBIA+thoQ3A4CChIAAAkBBACgCnICEgAAgDUcNAEEAIAE2AqCAhIAADAELIA0gDSgCAEF9cSABRUEBdHI2AgALAkAgBkEgSQ0AIANBADYCDCADIAZBAnI2AgAgAEF8aiAGNgIAIAMgBkEeIAZnIgFrdkEBcSABQQF0a0E0aiINQQJ0QaSAhIAAaiIGKAIAIgE2AhQgA0EANgIQIAYgAzYCAAJAIAFFDQAgASADNgIQC0EAQQApA4CChIAAQgEgDa2GhDcDgIKEgAACQEEAKAKcgISAACAARw0AQQAgAzYCoICEgAAgAg8LIAAgACgCAEF9cSADRUEBdHI2AgAgAg8LAkBBACgCnICEgAAgAEcNAEEAQQA2AqCAhIAAIAIPCyAAIAAoAgBBAnI2AgALIAILDAAgACABEIGAgIAAC6sFAQZ/AkAgAEUNAAJAAkAgAEEgSQ0AIABBD3ENAEEAKAKcgISAACICIABNDQAgAEFwaiIDQQAoApiAhIAAIgRJDQAgAygCDEHMgsmRBEcNAEEgIQUgAyEGAkAgAygCACIHQQRHDQAgAyAETQ0BIABBYGoiBigCACEHQTAhBQsgBkUNACAHQXBxIgAgAiAGa0sNACAHQQ1xQQFHDQAgACAFSQ0AIANBADYCDCADQQA2AgAgBkEANgIAAkAgB0ECcQ0AIAYgBkF8aigCACIFayIGKAIQIQMCQCAGKAIUIgdFDQAgByADNgIQCwJAAkAgA0UNACADIAc2AhQMAQsgBUEeIAVnIgNrdkEBcSADQQF0a0E0aiIDQQJ0QaSAhIAAaiAHNgIAIAcNAEEAQQApA4CChIAAQn4gA62JgzcDgIKEgAALIAUgAGohAAsCQCAAIAZqIgNBACgCnICEgABPDQAgAygCACIFQQFxDQAgAygCECEHAkAgAygCFCIDRQ0AIAMgBzYCEAsgBUFwcSEFAkACQCAHRQ0AIAcgAzYCFAwBCyAFQR4gBWciB2t2QQFxIAdBAXRrQTRqIgdBAnRBpICEgABqIAM2AgAgAw0AQQBBACkDgIKEgABCfiAHrYmDNwOAgoSAAAsgBSAAaiIAIAZqIQMLIAZBADYCDCAGIABBAnI2AgAgA0F8aiAANgIAIAYgAEEeIABnIgdrdkEBcSAHQQF0a0E0aiIHQQJ0QaSAhIAAaiIFKAIAIgA2AhQgBkEANgIQIAUgBjYCAAJAIABFDQAgACAGNgIQC0EAQQApA4CChIAAQgEgB62GhDcDgIKEgABBACgCnICEgAAgA0cNAUEAIAY2AqCAhIAADwsQhICAgAAACyADIAMoAgBBfXEgBkVBAXRyNgIACwsJABCGgICAAAALCABBiIKEgAALvgEBBX9BACEAQQAoAoyAhIAAQYyAhIAAaiIBLQAAIQJBACgCkICEgAAhAwJAAkAgAkEBRw0AIAEoAABBgYTJAUYNAQsDQCABIABqIQIgAEEBaiIEIQAgAi0AAA0AC0EAQRM2AoiChIAAQQAgAzYCjIKEgABBACABNgKQgoSAAEEAIARBf2o2ApSChIAAAAtBAEETNgKIgoSAAEEAIAM2AoyChIAAQQAgASgABDYCkIKEgABBAEEANgKUgoSAAAALLwBBAEEENgKIgoSAAEEAIAE2AoyChIAAQQAgADYCkIKEgABBAEEANgKUgoSAAAALLwBBAEEJNgKIgoSAAEEAIAE2AoyChIAAQQAgADYCkIKEgABBAEEANgKUgoSAAAAL7gwOBH4BfwJ8A34BfwF+AX0BfwF9AX8BfQN8AX8KfAJAAkACQAJAAkACQAJAAkAgAUH/////AUsNACABrSIGQgKGIgcgAK18QoCAgIAQWg0AAkAgAA0AIAENAgsgA0H/////A0sNAiADrSIIQgGGIgkgAq18QoCAgIAQWg0CAkAgAg0AIAMNBAsCQCABRQ0AIANFDQAgACAHp2ogAk0NACACIAmnaiAASw0FCwJAIAMgA0EDbiIBQQNsa0UNAEF/DwtBACEKAkAgA0EDSQ0AIAGtIQkgBUQAAAAAAADwv6AhCyAERAAAAAAAAPC/oCEMIAIhA0IAIQcDQAJAIAMvAQAiAa1C//8Dg0IBhiINQgGEIg4gBlQNAEF/DwsCQCADQQJqIgozAQBCAYYiD0IBhCAGVA0AQX8PCwJAIANBBGoiEDMBAEIBhiIRQgGEIAZUDQBBfw8LAkACQCAAIA2nQQJ0aioCACISIBJcIAAgD6dBAnRqIhMqAgAiFCAUXHINACAAIBGnQQJ0aiIVKgIAIhYgFlwNACASuyIFIRcCQCAWuyIYIBS7IhkgGCAWIBRgGyAWIBRdIhobIgQgBGINAAJAIAQgBWNFDQAgBCEXDAELIAUgBCAEIAVmGyEXCyAZIQQCQCAaDQAgGCEEIBYgFF4NACAZIQQLIAUhGwJAIAQgBGINACAFIRsgBCAFYw0AIAQhGyAEIAVkDQAgBSEbCwJAAkAgF0QAAAAAAADAv6CbIhxEAAAAAAAAAABmRQ0AIBxEAAAAAAAAAABkDQELRAAAAAAAAAAAIRwLIBtEAAAAAAAAwD+gnCEEAkACQCAMIAxhDQAgBCEdDAELIAwhHSAEIARiDQACQCAEIAxjRQ0AIAQhHQwBCyAMIAQgBCAMZhshHQsgHCAdZA0BIBNBBGoqAgAiFrshHiAVQQRqKgIAIhS7Ih8hIAJAIBYgFlwiEw0AIB4hICAUIBRcDQAgHyEgIBQgFl0NACAeIB8gFCAWYBshIAsgACAOp0ECdGoqAgAiErshBAJAAkAgEiASXCIVRQ0AICAhIQwBCyAEISEgICAgYg0AAkAgICAEY0UNACAgISEMAQsgBCAgICAgBGYbISELIB8hIAJAIBMNACAeISAgFCAUXA0AIB4hICAUIBZdDQAgHyEgIBQgFl4NACAeISALAkACQCAVRQ0AICAhIgwBCyAEISIgICAgYg0AIAQhIiAgIARjDQAgICEiICAgBGQNACAEISILAkACQCAhRAAAAAAAAMC/oJsiI0QAAAAAAAAAAGZFDQAgI0QAAAAAAAAAAGQNAQtEAAAAAAAAAAAhIwsgIkQAAAAAAADAP6CcISACQAJAIAsgC2ENACAgISQMAQsgCyEkICAgIGINAAJAICAgC2NFDQAgICEkDAELIAsgICAgIAtmGyEkCyAjICRkDQEgHSAcYg0AICMgJGINACAZIAWhICQgBKGiIB4gBKEgHCAFoaKhISAgGyAXoSAioCAhoUQAAAAAAADAP6IhGyAFIBihICQgH6GiIAQgH6EgHCAYoaKhIgUhBAJAIBggGaEgJCAeoaIgHyAeoSAcIBmhoqEiHCAcYiITDQAgHCEEIAUgBWINACAFIQQgBSAcYw0AIBwgBSAFIBxmGyEECyAbRHsUrkfheqQ/oCEdAkACQCAgICBiIhVFDQAgBCEbDAELICAhGyAEIARiDQACQCAEICBjRQ0AIAQhGwwBCyAgIAQgBCAgZhshGwsgGyAdmmNFDQACQCATDQACQCAFIAViDQAgBSAcYw0AIAUgHGQNAQsgHCEFCwJAIBUNAAJAIAUgBWINACAFICBjDQAgBSAgZA0BCyAgIQULIAUgHWQNAQsgByAIWg0IIAIgB6dBAXRqIAE7AQAgB0IBfCINIAhaDQkgAiANp0EBdGogCi8BADsBACAHQgJ8Ig0gCFoNCiACIA2nQQF0aiAQLwEAOwEAIAdCA3whBwsgA0EGaiEDIAlCf3wiCUIAUg0ACyAHpyEKCyAKDwtBoZPmwQZBfxCIgICAAAALQaGT5sEGQX8QiICAgAAAC0Ghk+bBBkF/EIiAgIAAAAtBoZPmwQZBfxCIgICAAAALQaGT5sEGQX8QiICAgAAAC0Ghk+bBBkHwABCHgICAAAALQaGT5sEGQfkAEIeAgIAAAAtBoZPmwQZBhgEQh4CAgAAAC9QKBAZ+A38BfgR/AkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCABQf////8DSw0AIAGtIghCAYYiCSAArXxCgICAgBBaDQACQCAADQAgAQ0CCyADQf////8DSw0CIAOtIgpCAYYiCyACrXxCgICAgBBaDQICQCACDQAgAw0ECyAFQQBIDQQgBK0gBa0iDHxCgICAgBBaDQQCQCAEDQAgBQ0GCyAHQf////8DSw0GIAetQgGGIg0gBq18QoCAgIAQWg0GAkAgBg0AIAcNCAsgBCAFaiEOIAAgCadqIQ8CQCABRQ0AIAVFDQAgDyAETQ0AIA4gAEsNCQsgBiANp2ohEAJAIAFFDQAgB0UNACAPIAZNDQAgECAASw0KCyACIAunaiEBAkAgA0UNACAFRQ0AIA4gAk0NACABIARLDQsLAkAgA0UNACAHRQ0AIAEgBk0NACAQIAJLDQwLAkAgBUUNACAHRQ0AIA4gBk0NACAQIARLDQ0LAkAgCEIDg0IAUQ0AQQAPCwJAIAxCA34gClENAEEADwsCQCAHQYADRg0AQQAPC0LAACEJIAYhAQNAIAFC///9//f/n4CAfzcBACABQQhqQYCAAjsBACABQRJqQYCAAjsBACABQRRqQYCAgoB4NgEAIAFBCmpCgID+//f/3///ADcBACABQRhqIQEgCUJ+fCIJUEUNAAwOCwtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALQd/aoPYFQX8QiICAgAAAC0Hf2qD2BUF/EIiAgIAAAAtB39qg9gVBfxCIgICAAAALAkAgBQ0AQQEPCyAGQQZqIQ8DQAJAIAIzAQBCAoYiDUIChCIKIAhUDQBBAA8LQgAhCUIAIQsCQCAAIA2nIhBBAXRqLgEAIgFBwUFIDQBCByELIAFB7y5KDQAgAUHAPmpB//8DcUHQD26tIQsLAkAgACAKp0EBdGouAQAiBUHBQUgNAEIHIQkgBUHvLkoNACAFQcA+akH//wNxQdAPbq0hCQsgBCAJQgOGIAt8Igk8AAACQCACQQJqMwEAQgKGIgtCAoQiDSAIVA0AQQAPCwJAIAJBBGozAQBCAoYiCkIChCIRIAhUDQBBAA8LIAYgCadBDGwiA2oiByAHLgEAIg4gACAKp0EBdGoiEi4BACIHIA4gB0gbIhMgACALp0EBdGoiFC4BACIOIAEgDiABSBsiFSATIBVIGzsBACAPIANqIhMgEy4BACITIAcgEyAHShsiByAOIAEgDiABShsiASAHIAFKGzsBACAGIANBAnIiE2oiASABLgEAIgcgEkECai4BACIBIAcgAUgbIhIgFEECai4BACIHIAAgEEEBdGpBAmouAQAiDiAHIA5IGyIQIBIgEEgbOwEAIA8gE2oiECAQLgEAIhAgASAQIAFKGyIBIAcgDiAHIA5KGyIHIAEgB0obOwEAIAYgA0EEaiIHaiIBIAEuAQAiAyAAIBGnQQF0ai4BACIBIAMgAUgbIg4gACANp0EBdGouAQAiAyAFIAMgBUgbIhAgDiAQSBs7AQAgDyAHaiIHIAcuAQAiByABIAcgAUobIgEgAyAFIAMgBUobIgUgASAFShs7AQAgAkEGaiECIARBAWohBCAMQn98IgxCAFINAAtBAQsLHAEAQYCABAsUPHN0ZC5ydD4AAAAA9P///wAAAAA=";var sc=448*1024,Jr=384,M2=()=>Uint8Array.from(atob(ju),i=>i.charCodeAt(0));async function $u(i=M2()){let e={state:"unavailable",filtered:0,built:0,fallback:0,bytes:0};try{let{instance:t}=await WebAssembly.instantiate(i,{}),n=t.exports;n.__wasm_call_ctors?.();let s=n.blood_alloc(sc,16)>>>0;if(!s)throw Error("grid workspace");let r=n.memory.buffer,a=s+Jr*2,o=new Int16Array(r,s,Jr);return e.bytes=r.byteLength,e.state="ready",{metrics:e,prepare:(h,u,c)=>{if(e.state!=="ready"||!(u instanceof Uint16Array)||h.byteLength+u.byteLength+c.length>sc-Jr*2){e.fallback++;return}try{let d=a+h.byteLength,m=d+u.byteLength;if(new Int16Array(r,a,h.length).set(h),new Uint16Array(r,d,u.length).set(u),n.grid(a,h.length,d,u.length,m,c.length,s,Jr)===1)return c.set(new Uint8Array(r,m,c.length)),e.built++,o}catch{e.state="disabled"}e.fallback++},cover:(h,u,c,d,m,g)=>{if(e.state!=="ready"||!(c instanceof Uint16Array)||u*4+d*2>sc-Jr*2)return;let f=a+u*4;try{new Float32Array(r,a,u).set(h.subarray(0,u));let p=new Uint16Array(r,f,d);p.set(c.subarray(0,d));let v=n.cover(a,u,f,d,m,g)>>>0;if(v<=d&&v%3===0)return v<d&&c.set(p.subarray(0,v)),e.filtered++,v}catch{e.state="disabled"}}}}catch{return{metrics:e,prepare:void 0,cover:void 0}}}async function ed(i,e,t,n){let s=i.city,r=new URLSearchParams(location.search);s.fastView=!0,s.regionScale=!0,s.habitats=n.habitats,s.groundBounds=n.ground,s.canopy=new iA(s.group,n.mix,i.studio);for(let c of Object.values(s.mats))c.defines.LC_MEADOW=1;i.post.efficientBloom=!0,i.post.usePairedBloom();let a=()=>s.breeze=!e.matches&&r.get("wind")!=="0";a(),e.addEventListener("change",a),i.motionBudget=r.get("motion")!=="0",s.streamAhead=r.get("stream")!=="0";let[o,A]=await Promise.all([s.init(()=>{}),$u()]);if(s.prepareGrid=A?.prepare,s.coverage.kernel=A?.cover,s.mats.sea=qr("sea"),n.coast){let c=await(await t("/city/shore.bin?v="+s.version)).arrayBuffer(),d=new Float32Array(c,0,6),[m,g,f,p,v,_]=d;if(v*_!==c.byteLength-24)throw Error("Invalid shore raster");let y=new gn(new Uint8Array(c,24),v,_,ei);y.minFilter=y.magFilter=Mt,y.wrapS=y.wrapT=Rn,y.needsUpdate=!0,sA.uShore.value=y,sA.uShoreBox.value.set(m,g,f,p)}let l=new Cn(26e4,26e4,1,1);l.rotateX(-Math.PI/2);{let c=l.getAttribute("position"),d=new Float32Array(c.count*4);for(let m=0;m<c.count;m++)d.set([c.getX(m),c.getY(m),c.getZ(m),0],m*4);l.setAttribute("pos4",new Et(d,4))}s.sea=new ot(l,s.mats.sea),s.sea.frustumCulled=!1,s.sea.renderOrder=9,s.group.add(s.sea),s.sea.visible=n.coast;let h=-1,u="";return document.addEventListener("click",()=>i.lightRevision++,!0),i.onFrame.push(()=>{s.sea.position.y=J.uTide.value,s.sea.visible&&(s.waterInView=!0);let c=Math.floor(i.time*20),d=i.rig.cam.view,m=d?.enabled?[d.offsetX,d.offsetY,d.width,d.height].join("/"):"";u!==m&&(u=m,i.lightRevision++),i.animateMotion=!e.matches||!!s.simulation?.(),!i.manual&&i.animateMotion&&h!==c&&i.skyReady()&&(h=c,i.lightRevision++)}),A}function td(i,e,t){let n=document.body,s=i.city;n.dataset.engine="4.10",n.dataset.prepared=String(Math.round(performance.now())),i.onPresented=()=>{if(!t()||!s.built||!(s.loadedOnce||s.frame>16&&s.stats().tiles>30))return;i.onPresented=void 0;let r=i.r.getContext(),a=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);i.waitingForBootGPU=!0,r.flush(),n.dataset.submitted=String(Math.round(performance.now()));function o(){let A=a?r.clientWaitSync(a,0,0):r.ALREADY_SIGNALED;if(A===r.TIMEOUT_EXPIRED){setTimeout(o,8);return}if(i.waitingForBootGPU=!1,a&&r.deleteSync(a),!(r.isContextLost()||!t())){if(A===r.WAIT_FAILED){window.bootFailure();return}e.hidden=!0,n.dataset.ms=performance.now().toFixed(0),n.dataset.ready="true"}}setTimeout(o,4)}}var Ks={timashevsk:{name:["Кубанская равнина","Kuban plain"],offset:180,bud:83,full:128,bloom:105,gold:288,drop:326,grass:.32,dry:.28,snow:.27},anapa:{name:["Черноморское побережье","Black Sea coast"],offset:180,bud:72,full:116,bloom:93,gold:302,drop:346,grass:.65,dry:.41,snow:0},krasnodar:{name:["Долина Кубани","Kuban valley"],offset:180,bud:77,full:122,bloom:99,gold:294,drop:335,grass:.43,dry:.22,snow:.12},khabarovsk:{name:["Средний Амур","Middle Amur"],offset:600,bud:115,full:150,bloom:134,gold:269,drop:304,grass:.05,dry:.03,snow:.79}},aA=i=>/^20[2-9]\d-\d\d-\d\d$/.test(i)&&Number.isFinite(Date.parse(i))&&new Date(i).toISOString().slice(0,10)===i;var ki=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},rA=(i,e,t,n)=>ki(i,e,n)*(1-ki(e,t,n));function oA(i,e){let t=Ks[e];if(!t||!aA(i))throw RangeError("Bad regional date");let n=1+(Date.parse("2024"+i.slice(4))-Date.UTC(2024,0,1))/864e5,a=.23+.77*(ki(t.bud,t.full,n)*(1-ki(t.gold+3,t.drop,n))),o=rA(t.bud,t.bloom+6,t.full+12,n),A=rA(t.bloom-13,t.bloom,t.bloom+16,n),l=rA(t.gold-32,t.gold,t.drop,n),h=t.grass+(1-t.grass)*ki(t.bud-26,t.full-5,n)*(1-ki(t.gold+10,t.drop+12,n))-t.dry*rA(157,226,279,n),u=t.snow*(1-ki(35,t.bud-12,n)+ki(t.drop+2,365,n)),c=[3,3,0,0,0,1,1,1,2,2,2,3][Number(i.slice(5,7))-1];return{leaf:a,spring:o,flower:A,autumn:l,grass:h,snow:u,quarter:c}}function rc(i,e,t){let n=Ks[i],s=[n.bloom+4,200,n.gold,15][e];return String(t)+new Date(Date.UTC(2024,0,s)).toISOString().slice(4,10)}var nd={tours:[{id:"route",n:"Архипо-Осиповка. Два устья",name:"Arkhipo-Osipovka. Two river mouths",stops:[{id:"panorama",n:"Архипо-Осиповка",name:"Arkhipo-Osipovka",x:-69,z:920,title:"Между двумя реками",titleEn:"Between two rivers",t:"Посмотри, как море вырезало в берегу небольшую дугу. Пляж между Вуланом и Тешебсом занимает лишь часть этой дуги. Дома уходят по долине далеко в горы.",en:"Trace the small arc of the bay. The beach between the Vulan and the Teshebs takes up just part of it. Houses trail far inland along the valley.",seconds:13,shot:"wide"},{id:"vulan",n:"Устье Вулана",name:"Vulan estuary",x:-471,z:1448,title:"Широкое русло",titleEn:"The wider channel",t:"Начни с западного края пляжа. Перед морем Вулан прижимается к склону, а на другом берегу остаётся место для дорожек и домов.",en:"Start at the western end of the beach. The Vulan hugs the hillside on its final bend, leaving room for paths and houses on the opposite bank.",seconds:13,shot:"wide"},{id:"beacon",n:"Маяк на мысе",name:"Headland light",x:-860,z:1651,title:"Ориентир на высоте",titleEn:"A mark on the headland",t:"С воды легче понять выбор места для маяка. Даже невысокую башню на краю склона видно поверх крыш. Цветовые полосы на модели условны.",en:"From the water it is easier to see why the light stands here. The slope lifts even a short tower above the roofs. The stripes are illustrative.",seconds:13,shot:"close"},{id:"museum",n:"Музей космонавтики",name:"Space Museum",x:-88,z:1190,title:"От пляжа к космосу",titleEn:"Space by the sea",t:"За первой полосой приморских улиц стоит музей космонавтики. Попробуй проследить короткий путь от его широкого корпуса к морю.",en:"Behind the first row of seafront streets stands the Space Museum. Trace the short distance from its broad building back to the beach.",seconds:12,shot:"wide"},{id:"cross",n:"Памятный крест",name:"Memorial cross",x:268,z:1029,title:"Имя на карте",titleEn:"A name on the map",t:"Крест напоминает об Архипе Осипове, в честь которого названо село. От побережья мы поднялись к месту, связанному с историей Михайловского укрепления.",en:"The cross commemorates Arkhip Osipov, who gave the village its name. We have climbed from the waterfront to a place linked with the Mikhailovskoye fort.",seconds:14,shot:"wide"},{id:"mill",n:"Мельница у укрепления",name:"Mill by the fort",x:474,z:682,title:"Крылья мельницы",titleEn:"The sails of a mill",t:"У Михайловского укрепления найди мельницу Музея хлеба и вина. Корпус повторяет положение здания на карте. Форма крыльев — деталь нашей миниатюры.",en:"Look for the mill of the Bread and Wine Museum near the fort. Its position comes from the building outline on the map. The sails are our interpretation.",seconds:14,shot:"close"},{id:"church",n:"Никольский храм",name:"St Nicholas Church",x:297,z:58,title:"В центре села",titleEn:"In the village centre",t:"Найди храм Николая Чудотворца среди жилых кварталов. Сверху видно, как длинная ось здания пересекает направление соседних улиц.",en:"Find St Nicholas Church among the houses. From above, compare the long axis of the building with the directions of the surrounding streets.",seconds:12,shot:"close"},{id:"teshebs",n:"Устье Тешебса",name:"Mouth of the Teshebs",x:404,z:1582,title:"Второй край пляжа",titleEn:"The other end of the beach",t:"Тешебс подходит к пляжу с востока. Сравни его узкое русло с широким устьем Вулана. На общей панораме эти две реки легко принять за одну.",en:"The Teshebs approaches the beach from the east. Compare its narrow channel with the wide mouth of the Vulan. From a distance they might seem to be a single stream.",seconds:15,shot:"wide"}]}]};var cs=nd.tours[0],yn=cs.stops;function id(i){let e=i.get("stop")??"1";return i.get("tour")===cs.id&&/^[1-9]\d?$/.test(e)&&+e<=yn.length?+e-1:-1}function ac(i){return yn[i].seconds*1e3}function sd({engine:i,reduced:e,q:t,visit:n,sync:s,share:r,tr:a,svg:o,warm:A}){let{rig:l,city:h}=i,u=N=>document.getElementById(N),c=u("story"),d=u("chapters"),m=u("chapterlist"),g=-1,f=!1,p=0,v=0,_=!1,y=!1,E=!1,M=!1,x=N=>String(N).padStart(2,"0"),b=N=>'<svg class="line" aria-hidden="true" viewBox="0 0 24 24"><path d="'+N+'"/></svg>',S=(N,R)=>{N.title=R,N.setAttribute("aria-label",R)};function I(){if(g<0){t.delete("tour"),t.delete("stop"),t.delete("auto");return}t.set("tour",cs.id),t.set("stop",String(g+1)),t.set("auto",f?"1":"0")}function D(){if(g<0)return;let N=innerWidth,R=innerHeight,H=N>=960||R<=510||N/R>=1.22,j=H?Math.min(.223,(c.offsetWidth+c.getBoundingClientRect().left)/N*.49):0,Z=H?0:Math.min(.175,(c.offsetHeight+13)/R*.44);l.cam.setViewOffset(N,R,-Math.round(N*j),Math.round(R*Z),N,R),i.lightRevision++}function U(){let N=u("tourplay"),R=g===yn.length-1;N.innerHTML=b(f?"M8 5v14M16 5v14":E?"M4 10a8 8 0 1 1 1 7M4 4v6h6":"M7 4v16l13-8Z");let H=f?a("Пауза","Pause"):E?a("Сначала","Replay"):a("Продолжить","Resume");N.append(H),S(N,H),N.setAttribute("aria-pressed",String(f)),u("tourprev").disabled=g===0,u("tournext").innerHTML=R?b("M4 13l5 5L20 6"):o("right"),S(u("tournext"),R?a("Завершить экскурсию","Finish tour"):a("Далее","Next stop")),u("tourfocus").hidden=!y,c.dataset.state=E?"ended":f?"playing":"paused"}function V(){if(g<0)return;let N=yn[g];u("storytitle").textContent=a(N.title,N.titleEn),u("storytext").textContent=a(N.t,N.en),u("chaptername").textContent=a(cs.n,cs.name),u("storycount").textContent=x(g+1)+" / "+yn.length,u("storyhint").textContent=a("Смахни карточку, чтобы сменить остановку","Swipe the card to change stops"),u("storylabel").textContent=a("Два устья","Two river mouths"),S(u("tourprev"),a("Назад","Previous stop")),S(u("tourclose"),a("Выйти из экскурсии","Exit tour")),S(u("tourlist"),a("Все остановки","All stops")),S(u("chapterclose"),a("Закрыть","Close")),S(u("tourlink"),a("Скопировать ссылку на остановку","Copy stop link")),S(u("tourfocus"),a("Вернуть ракурс","Recenter")),document.title=x(g+1)+" · "+u("storytitle").textContent+" — "+a(cs.n,cs.name),U(),D()}function B(N,R=f,H=!1){N<0||N>=yn.length||(d.open&&d.close(),g=N,f=R,y=E=_=M=!1,v=0,p=ac(g),l.hold=!1,document.body.classList.add("touring"),c.hidden=!1,u("storycopy").scrollTop=0,u("progressline").style.transform="scaleX(0)",n(yn[g],H),V())}function z(){g<0||(d.open&&d.close(),g=-1,f=!1,l.hold=!1,c.hidden=!0,l.cam.clearViewOffset(),i.lightRevision++,document.body.classList.remove("touring"),I())}function P(){let N=yn[g];z(),n(N,!0),(u("tourstart").hidden?u("all"):u("tourstart")).focus({preventScroll:!0})}function Q(){g<0||!f||(f=!1,v=0,l.hold=!!l.fly,U(),s())}function ee(){g<0||y||(Q(),y=!0,E=!1,l.hold=!1,U())}function G(){if(f)return Q();if(E)return B(0,!0);if(y)return B(g,!0);l.hold=!1,f=!0,v=0,U(),s()}function K(){Q(),m.replaceChildren(),yn.forEach((R,H)=>{let j=document.createElement("button"),Z=document.createElement("span");Z.textContent=x(H+1),j.dataset.stop=String(H+1),j.append(Z,a(R.title,R.titleEn)),H===g&&j.setAttribute("aria-current","step"),j.insertAdjacentHTML("beforeend",o("right")),j.onclick=()=>{B(H,!1),u("tourlist").focus({preventScroll:!0})},m.append(j)}),d.showModal();let N=m.children[g];N.focus({preventScroll:!0}),N.scrollIntoView({block:"center"})}function te(N){g+N===yn.length?P():B(g+N)}u("tourprev").onclick=()=>te(-1),u("tournext").onclick=()=>te(1),u("tourplay").onclick=G,u("tourclose").onclick=P,u("tourlink").onclick=r,u("tourfocus").onclick=()=>B(g,!1),u("tourlist").onclick=K,u("chapterclose").onclick=()=>d.close(),d.onclick=N=>{(N.target===d&&N.clientX<d.getBoundingClientRect().left||N.target===d&&N.clientX>d.getBoundingClientRect().right)&&d.close()};let he,Me=u("storycopy");Me.onpointerdown=N=>{N.isPrimary&&(he=[N.clientX,N.clientY],Me.setPointerCapture(N.pointerId))},Me.onpointercancel=()=>{he=null},Me.onpointerup=N=>{if(!he)return;let R=N.clientX-he[0],H=N.clientY-he[1];he=null,Math.abs(R)>42&&Math.abs(R)>Math.abs(H)*1.5&&(R<0?g<yn.length-1:g>0)&&te(R<0?1:-1)},Me.addEventListener("scroll",()=>{Me.scrollTop>1&&Q()}),addEventListener("keydown",N=>{if(g<0||d.open||u("drawer").open||N.target.matches("input")||!u("air").hidden||!u("move").hidden||N.ctrlKey||N.metaKey||N.altKey)return;let R={ArrowRight:()=>te(1),ArrowLeft:()=>te(-1),Escape:P," ":G}[N.key];typeof R!="function"||N.key===" "&&N.target.closest("button")||(N.stopImmediatePropagation(),N.preventDefault(),N.repeat||R())},!0);for(let N of["moveopen","atmos","places","info"])u(N).addEventListener("click",Q,!0);return addEventListener("resize",()=>{g>=0&&(D(),v=0,l.hold=!1)}),document.addEventListener("visibilitychange",()=>{document.hidden&&Q()}),e.addEventListener("change",()=>{e.matches&&g>=0&&B(g,!1,!0)}),document.fonts.ready.then(D),i.onFrame.push((N,R)=>{if(g<0||y||!f||document.hidden||!document.body.dataset.ready||l.fly||h.pending||h.inflight||h.queue.length){v=0;return}if(!_){_=!0,v=R;return}if(v&&(p-=Math.min(1500,Math.max(0,R-v))),v=R,u("progressline").style.transform="scaleX("+Math.min(1,1-p/ac(g))+")",!M&&A&&g+1<yn.length&&p<ac(g)-1400){M=!0;let H=g,j=yn[H+1];A(j.x,j.z,()=>g===H&&f&&!document.hidden)}p<=0&&(g+1<yn.length?B(g+1,!0):(E=!0,Q()))}),{go:B,paint:V,pause:Q,dismiss:z,manual:ee,write:I,get active(){return g>=0},get state(){return{i:g,playing:f,remaining:p,settled:_,dirty:y,finished:E}}}}var zi=class{p=[];n=[];c=[];g=[];tri(e,t,n,s,r,a){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],A=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],l=[o[1]*A[2]-o[2]*A[1],o[2]*A[0]-o[0]*A[2],o[0]*A[1]-o[1]*A[0]],h=Math.hypot(l[0],l[1],l[2])||1;for(let u of[e,t,n])this.p.push(...u),this.n.push(l[0]/h,l[1]/h,l[2]/h),this.c.push(...s,r),this.g.push(a)}quad(e,t,n,s,r,a=0,o=0){return this.tri(e,t,n,r,a,o),this.tri(e,n,s,r,a,o),this}box(e,t,n,s,r,a,o,A={}){let l=new ke(o),h=[l.r,l.g,l.b],{tint:u=0,glow:c=0,tx:d=0,tz:m=0,dz:g=0}=A,f=s/2,p=a/2,v=[e-f,t,n-p],_=[e+f,t,n-p],y=[e+f,t,n+p],E=[e-f,t,n+p],M=[e-f+d,t+r,n-p+m+g],x=[e+f-d,t+r,n-p+m+g],b=[e+f-d,t+r,n+p-m+g],S=[e-f+d,t+r,n+p-m+g];return this.quad(M,S,b,x,h,u,c),this.quad(v,M,x,_,h,u,c),this.quad(_,x,b,y,h,u,c),this.quad(y,b,S,E,h,u,c),this.quad(E,S,M,v,h,u,c),this}tube(e,t,n,s,r={}){for(let a=0;a<t.length-1;a++)for(let o=0;o<n;o++){let A=(h,u)=>{let c=u/n*Math.PI*2;return[e+Math.sin(c)*h[1],h[2]+Math.cos(c)*h[1]*(h[3]??1),h[0]]},l=new ke(typeof s=="string"?s:s(a,o));this.quad(A(t[a],o),A(t[a+1],o),A(t[a+1],o+1),A(t[a],o+1),[l.r,l.g,l.b],typeof r.tint=="function"?r.tint(a,o):r.tint??0,r.glow?.(a,o)??0)}return this}flat(e,t,n,s=0){let r=new ke(n),a=[r.r,r.g,r.b];for(let o=1;o<e.length-1;o++){this.tri(e[0],e[o+1],e[o],a,s,0);let A=l=>[l[0],l[1]-t,l[2]];this.tri(A(e[0]),A(e[o]),A(e[o+1]),a,s,0)}return this}fin(e,t,n=0){let s=new ke(t),r=[s.r,s.g,s.b];for(let a=1;a<e.length-1;a++)this.tri(e[0],e[a],e[a+1],r,n,0),this.tri(e[0],e[a+1],e[a],r,n,0);return this}build(){let e=new _t;return e.setAttribute("position",new ut(this.p,3)),e.setAttribute("normal",new ut(this.n,3)),e.setAttribute("col",new ut(this.c,4)),e.setAttribute("glow",new ut(this.g,1)),e.computeBoundingBox(),e}},rd=xn+`attribute vec4 col; attribute float glow; attribute vec3 iTint; attribute vec2 iState; varying vec3 vW; varying vec3 vN; varying vec4 vC; varying float vG; varying vec3 vT; varying vec2 vS;
void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); vC=col; vG=glow; vT=iTint; vS=iState; gl_Position=projectionMatrix*viewMatrix*w; }`,ad=vn+`varying vec3 vW; varying vec3 vN; varying vec4 vC; varying float vG; varying vec3 vT; varying vec2 vS; uniform float uGhost;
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
  gl_FragColor=vec4(fog(c,vW,cameraPosition),1.); }`,AA=new dt({uniforms:{...J,uGhost:{value:0}},vertexShader:rd,fragmentShader:ad}),C2=new dt({uniforms:{...J,uGhost:{value:1}},vertexShader:rd,fragmentShader:ad,transparent:!0,depthTest:!1,depthWrite:!1,blending:Oi}),S2=new dt({vertexShader:"void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"void main(){}",colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2}),Vi=class{constructor(e,t,n,s,r=32){this.geo=e;this.ghost=t;this.parent=n;this.reg=s;this.cap=r,this.mesh=null,this.tint=null,this.state=null,this.make()}geo;ghost;parent;reg;mesh;n=0;tint;state;cap;make(){let e=new _t;for(let n of["position","normal","col","glow"])e.setAttribute(n,this.geo.getAttribute(n));this.tint=new jt(new Float32Array(this.cap*3),3),this.state=new jt(new Float32Array(this.cap*2),2),e.setAttribute("iTint",this.tint),e.setAttribute("iState",this.state);let t=new ts(e,this.ghost?C2:AA,this.cap);t.frustumCulled=!1,t.renderOrder=this.ghost?40:10,t.instanceMatrix.setUsage(dn),t.userData.depth=S2,t.matrixAutoUpdate=!1,this.mesh&&(t.instanceMatrix.array.set(this.mesh.instanceMatrix.array),this.parent.remove(this.mesh),this.mesh.dispose()),this.mesh=t,this.parent.add(t),this.ghost||this.reg(t)}add(e,t,n,s){if(this.n>=this.cap){let a=this.tint.array.slice(0),o=this.state.array.slice(0);this.cap*=2,this.make(),this.tint.array.set(a),this.state.array.set(o)}e.toArray(this.mesh.instanceMatrix.array,this.n*16);let r=this.n++;this.tint.setXYZ(r,t.r,t.g,t.b),this.state.setXY(r,n,s)}flush(){let e=this.mesh;if(e.count=this.n,e.visible=this.n>0,this.n)for(let t of[e.instanceMatrix,this.tint,this.state])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0;this.n=0}};function oc(i,e,t,n,s,r=0,a=.28){let o=new ke(s),A=[o.r,o.g,o.b],l=e/2,h=6,u=[];for(let c=0;c<=h;c++){let d=c/h;u.push([t/2*Math.sqrt(1-(1-d)**2),n*(1+.28*(1-d)**2),-e/2+d*e*a])}u.push([t/2,n,l]);for(let c=0;c<u.length-1;c++){let[d,m]=[u[c],u[c+1]],g=p=>[p[0]*.8,-1.5,p[2]+(p[2]<-e/2+e*a?e*.02:0)];i.quad(d,m,g(m),g(d),A,r);let f=p=>[-p[0],p[1],p[2]];i.quad(f(m),f(d),f(g(d)),f(g(m)),A,r),i.quad(d,f(d),f(m),m,[.42,.38,.33],0)}i.quad([t/2,n,l],[-t/2,n,l],[-t*.4,-1.5,l],[t*.4,-1.5,l],A,r)}var fn="#f9f4e3",Hi="#355168",Kr="#e7ae37";var Ac=new Map;function lc(i){return Ac.has(i)||Ac.set(i,new ke(i).toArray()),Ac.get(i)}var Nn=class extends zi{turn(e,t){let n=this.p.length,s=Math.cos(e),r=Math.sin(e);t();for(let a of[this.p,this.n])for(let o=n;o<a.length;o+=3){let A=a[o],l=a[o+2];a[o]=s*A+r*l,a[o+2]=s*l-r*A}}beam(e,t,n,s,r,a,o,A,l=0){let h=this.p.length,u=Math.hypot(n-e,s-t),c=(n-e)/u,d=(s-t)/u;this.box(0,-a/2,r,u,a,o,A,{glow:l});for(let m of[this.p,this.n])for(let g=h;g<m.length;g+=3){let f=m[g],p=m[g+1];m[g]=c*f-d*p+(m===this.p?(e+n)/2:0),m[g+1]=d*f+c*p+(m===this.p?(t+s)/2:0)}}lathe(e,t,n,s,r=24){let a=(o,[A,l])=>[e+Math.sin(2*Math.PI*o/r)*l,A,t+Math.cos(2*Math.PI*o/r)*l];for(let o=0;o<r;o++)for(let A=1;A<n.length;A++){let l=n[A-1],h=n[A];this.quad(a(o,l),a(o+1,l),a(o+1,h),a(o,h),lc(s))}}};var lA={glow:8},uA={glow:1},jr="#fefbf0",uc="#a49981",Zr="#754328",hs="#304451",dA=class extends Nn{place(e,t,n,s,r){let a=this.p.length;this.turn(s,r);for(let o=a;o<this.p.length;o+=3)this.p[o]+=e,this.p[o+1]+=t,this.p[o+2]+=n}},dc="#e5edf0",I2="#9db9ca";var Zs=2*Math.PI;function T2(i,e,t,n,s,r,a=0){i.quad(e,t,n,s,lc(r),0,a)}function B2(i,e,t,n,s=1){let r=a=>Math.sign(a)*Math.pow(Math.abs(a),s);return[e*r(Math.cos(i)),n,t*r(Math.sin(i))]}function R2(i,e,t,n,s,r=0){for(let a=0;a<n;a++){let o=a*Zs/n,A=(a+1)*Zs/n;T2(i,e(o),t(o),t(A),e(A),typeof s=="function"?s(a):s,r)}}function D2(i,e,t=64){for(let n=1;n<e.length;n++){let s=([r,a,o,,,A,l])=>h=>{let u=B2(h,r,a,o,A);return u[0]+=l||0,u};R2(i,s(e[n-1]),s(e[n]),t,e[n][3],e[n][4])}}function Gi(i,e,t,n,s,r=0){let[a,o,A]=e,[l,h,u]=t;i.place(a,o,A,-Math.atan2(u-A,l-a),()=>i.beam(0,0,Math.hypot(l-a,u-A),h-o,0,n,n,s,r))}function cc(i,e,t,n,s,r,a=!0){if(i.box(e,t-.08,n,s+.32,r+.16,.21,jr),i.box(e,t,n+.09,s,r,.14,Hi,uA),a)for(let[o,A,l]of[[s/2+.16,.107,jr],[s/2,.17,Hi]])i.tube(e,[[n+A-.08,o,t+r],[n+A,o,t+r],[n+A,0,t+r]],16,l,{glow:()=>l===Hi?1:0});i.box(e,t,n+.18,.075,r+(a?s/2:0),.07,fn),i.box(e,t+r*.71,n+.18,s,.085,.075,fn),i.box(e,t-.14,n+.06,s+.53,.15,.41,jr)}function F2(i,e){e||i.box(0,-2,0,36,3,17,uc);for(let t of[-1,1])for(let n of[-1,1]){let s=[t*13,1,n*6],r=[0,31,n*2.6];e?Gi(i,[t*8,1,n*6],r,.44,fn,10):Gi(i,s,r,1.42,dc,9)}}var cA="#b45536",hA="#346466",hc="#923c23";function U2(i,e,t,n,s){if(e==="wheel"){let r=i.p.length;F2(i,t);for(let a=r;a<i.p.length;a++)i.p[a]*=.53;return}if(["church","timber","chapel"].includes(e)){let r=e==="chapel",a=e==="timber",o=a?"#ae7045":r?"#fff5dc":"#f9eee1",A=a?hA:r?cA:"#569196",l=n/23,h=s/16,u=r?.46:a?.61:Math.sqrt(l*h),c=i.p.length;t||(i.box(0,-6,0,22,6.85,13,uc),i.box(0,.85,0,21,6.7,12.7,o),i.box(0,7.55,0,22,3.8,13.4,A,{tx:.5,tz:6.68}),i.box(2,-4,0,11,12.3,15.8,o),i.box(2,8.29,0,11.44,2.7,16.3,A,{tx:5.7,tz:1}));for(let[d,m,g]of r||a?[[1,2.6,14]]:[[2,3.9,14],[-8.23,2.61,16]])if(!t)i.lathe(d,0,[[6,m],[g-.46,m],[g,m+.36]],o,12),i.lathe(d,0,[[g,m+.37],[g+.66,m*.77],[g+1.6,m*.96],[g+2.55,m*.91],[g+4,m*.39],[g+5.25,.04]],r?A:Kr,18),i.box(d,g+5,0,.19,2.62,.16,Kr),i.box(d,g+6.6,0,1.67,.17,.17,Kr);else for(let f=0;f<12;f++)i.place(d,0,0,Zs*f/12,()=>cc(i,0,g-3.26,m*.966,.89,1.6));if(t)for(let d of[0,Math.PI])i.turn(d,()=>{for(let m=-1;m<=1;m++)cc(i,(d?-2:2)+m*3,2.35,7.91,1.3,3.35);for(let m of[-8.85,-5.7,9.1])cc(i,(d?-1:1)*m,2.3,6.38,1.42,3.07);if(i.box(0,7.36,6.42,21.5,.23,.32,fn,lA),a)for(let m=0;m<18;m++)i.box(d?-2:2,1.1+m*.36,7.94,11,.05,.09,Zr)});for(let d=c;d<i.p.length;d+=3)i.p[d]*=l,i.p[d+1]*=u,i.p[d+2]*=h;return}if(e==="beacon"||e==="tower"||e==="tank"){let r=e==="beacon",a=r?13:14,o=r?Math.min(3,n*.48):1.2;if(t){for(let A=0;A<16;A++)i.turn(Zs*A/16,()=>i.box(0,a+.34,o,.073,1.2,.073,hs));i.lathe(0,0,[[a+1.43,o*1.05],[a+1.56,o*1.05]],fn);for(let A=2;A<a;A+=4)i.box(0,A,o*(1-.35*A/a),.46,.94,.13,Hi,uA);if(r)for(let A=0;A<8;A++)i.turn(A*Zs/8,()=>i.box(0,a+.67,o*.72,o*.44,1.47,.24,"#fff7c0",lA))}else{for(let A=0;A<5;A++)i.lathe(0,0,[[A?a*A/5:-3,o*(1-A*.07)],[a*(A+1)/5,o*(.93-A*.07)]],r?A%2?cA:fn:hA,16);i.lathe(0,0,[[a-1,o],[a,o*1.04],[a+.38,o*1.04]],hs),i.lathe(0,0,[[a+.38,o*.74],[a+2.4,o*.74]],Hi,16,{glow:1}),i.lathe(0,0,[[a+2.4,o*.87],[a+3.46,.01]],cA),r||i.lathe(0,0,[[a-4,1.2],[a-3,2],[a+2.39,2],[a+2.88,0]],"#82989b",16)}return}if(e==="mill"){if(!t)i.lathe(0,0,[[-3,4],[.63,4],[8,2.5]],"#b58550",12),i.lathe(0,0,[[7.9,3],[10.27,0]],hc,12),i.box(0,.1,3.76,1.3,2.26,.29,Zr);else for(let r=0;r<18;r++)i.lathe(0,0,[[r*.4+.8,4.045-r*.083],[r*.4+.86,4.045-r*.083]],Zr,12);for(let r=0;r<4;r++){let a=Zs*r/4+.68,o=(A,l)=>[A*Math.cos(a)-l*Math.sin(a),7+A*Math.sin(a)+l*Math.cos(a),4.27];if(!t)Gi(i,o(0,0),o(6,0),.24,Zr),Gi(i,o(1.37,.91),o(6,.91),.15,fn);else for(let A=0;A<=13;A++)Gi(i,o(1.37+A*.35,0),o(1.37+A*.35,1.03),.12,fn)}return}if(e==="ship"){if(t){for(let r of[-1,0,1]){let a=n*(r*.226-.046);i.box(a,9,0,1.19,16,1.25,fn),Gi(i,[a,24,0],[a+14,11,0],.83,"#d7ad64"),Gi(i,[a-9,11,0],[a,25,0],.13,Zr)}for(let r of[-1,1])for(let a=-2;a<=2;a++)i.box(-n*.36+a*2.35,19.1,r*s*.5,.14,2.6,.19,fn)}else{D2(i,[[n*.43,s*.38,-3,,,.43],[n*.48,s*.46,3.2,hc,0,.44],[n*.5,s*.5,9,hs,0,.43],[n*.5,s*.5,9.45,fn,0,.43],[0,0,9.45,"#ad7762"]],48),i.box(-n*.36,9.3,0,14,9.6,s*.78,fn),i.box(-n*.36,18.86,0,12,3,s,Hi,uA),i.box(-n*.36,21.83,0,13,.4,s+.45,fn),i.box(-n*.4,19,0,4,6,5,cA);for(let r=-1;r<=1;r++)i.box(n*(.07+r*.226),9.38,0,n*.2,1.6,s*.75,hc)}return}if(e==="dolmen"){if(!t)i.box(0,-.8,0,3.24,2.49,2.93,"#a59b85",{tx:.19,tz:.12}),i.box(0,1.65,0,3.81,.59,3.46,"#c7bca6",{tx:.2,tz:.13});else{i.tube(0,[[1.31,.27,.68],[1.53,.27,.68],[1.53,0,.68]],14,"#32332f");for(let r of[-1,1])i.box(r*1.38,-.4,1.27,.33,2,.63,"#928c80",{tx:.08,tz:.1})}return}if(["outcrop","stone","cascade"].includes(e)){let r=e==="cascade";for(let a=-4;a<=4;a++){let o=n*a/9,A=Math.sin(a)*1.25,l=3+Math.sin(a*3.67)*1.74;if(!t)i.box(o,-23,A,n*.18,23+l,s,a%2?"#998e79":"#ac9e83",{tx:.4,tz:1.6});else for(let h=0;h<4;h++)i.box(o,l-1.6*h,A+.16,n*.19,.39,s-1.2,h%2?"#bbb49e":"#8c826d",{tx:.11,tz:.09})}if(!t&&r)for(let a=-2;a<=2;a++)Gi(i,[a*.44,5.1,s*.4],[a*.63,-4,s*.83],.56,a%2?I2:dc);return}if(e==="memorial"||e==="cross"){if(t){i.box(0,2.13,.77,.93,.84,.14,hs);for(let r=0;r<5;r++)i.box(0,2.28+.132*r,.86,.61,.039,.05,Kr,lA)}else{for(let r=0;r<5;r++)i.box(0,r*.34-1.1,0,n-r*.41,1.41,s-r*.41,uc);if(i.box(0,1.55,0,1.59,2.48,1.5,jr,{tx:.27,tz:.27}),e==="cross")i.box(0,4,0,.36,5,.32,hs),i.box(0,7.18,0,3.2,.35,.32,hs);else for(let r of[-1,1])i.box(r*.92,1.6,0,.94,6.32+r,1.19,hs,{tx:.37,tz:.22})}return}if(!t)i.box(0,-4,0,n,10,s,fn),i.box(0,6,0,n+.74,.46,s+1,hA),i.box(0,1.9,s*.5,n*.87,3.36,.41,Hi,uA),i.box(0,5.3,s*.51,n*.98,.37,3,jr,lA),e==="museum"&&i.lathe(n*.35,0,[[6.4,s*.37],[8.2,s*.31],[10.41,.4]],dc,24);else for(let r=0;r<=12;r++)i.box((r/12-.5)*n*.88,.04,s*.5+.35,.24,5.19,.47,hA)}function od(i,[e,,t,n,s,r,a,o],A){i.place(t,o,n,s,()=>U2(i,e,A,r,a))}var Ad=[["church",51004602,296.54278,58.10989,-.0424,22.93326,15.94058,12.60281,.70088],["mill",132417180,473.94246,682.33938,1.03315,7.87807,7.84694,29.83714,.78003],["museum",635234845,-87.67317,1192.64869,-.64702,47.64353,37.56224,2.16619,.7316],["cross",650332640,268,1029,.14,4,4,17.01124,1],["beacon",947055475,-860,1651,.1,5,5,32.86108,1]];function ld(i,e){let t=new cn,n=new qe,s=new ke(16777215),r=[];i.scene.add(t);function a(o,A,l){function h(c){let d=new dA;A(d,c);let m=new Vi(d.build(),!1,t,g=>i.casters.push(g),1);return m.add(n,s,.5,0),m.flush(),m.mesh.frustumCulled=!0,m.mesh.computeBoundingSphere(),m.mesh.name=o+(c?"-trim":"-base"),m.mesh}let u=h(!1);r.push({main:u,limit:l,load:()=>h(!0),trim:null})}for(let o of Ad)a(o[0],(A,l)=>od(A,o,l),o[0]==="ship"?1250:580);return i.onFrame.push(()=>{let o=i.rig.cam;for(let A of r){let{main:l,limit:h}=A,u=l.boundingSphere.distanceToPoint(o.position)<h*(A.trim?.visible?1.16:1);!A.trim&&u&&i.frustum.intersectsObject(l)&&(A.trim=A.load(),i.lightRevision++),A.trim&&A.trim.visible!==u&&(A.trim.visible=u,i.lightRevision++)}}),t}var us={beacon:[-860,1651,26,29,117,178,10,"Ориентир на высоте","A mark on the headland"],museum:[-87.67317,1192.64869,15,39,190,410,5,"От пляжа к космосу","Space by the sea"],cross:[268,1029,330,36,46,70,4,"Имя на карте","A name on the map"],mill:[473.94246,682.33938,279,30,63,96,6,"Крылья мельницы","The sails of a mill"],church:[296.54278,58.10989,340,32,99,197,9,"В центре села","In the village centre"]};function cd(i){let[e,t,n,s,r,a]=us[i],o=innerWidth/innerHeight,A=o<1?a*Math.max(.77,.462/o):r*Math.max(1,1.35/o),l=o<1?-.013*A:innerHeight<600?.078*A:.052*A,h=n*Math.PI/180;return{x:e-l*Math.cos(h),z:t-l*Math.sin(h),az:n,tilt:s,dist:A}}function hd([i,e]){let t=atob(e),n=0;function s(){let a=0,o=0,A;do{if(n>=t.length||o>28)throw Error("Invalid motion data");A=t.charCodeAt(n++),a|=(A&127)<<o,o+=7}while(A&128);return a>>>1^-(a&1)}let r={};for(let[a,o]of Object.entries(i)){let A=[0,0,0],l=[0,0,0];r[a]=Array.from({length:o},()=>A.map((h,u)=>(A[u]+=l[u]+=s())/1e4))}if(n!==t.length)throw Error("Bad route length");return r}var ud=hd([{walk:656,market:244,park:763,bike:383,drive:1218,alley:683,shore:624,cat:601,launch:601},"w4PAA6q+AdqanQzcicADz78B+dibDAEBAAIAAAEBAAAAAAIBAAEBAAICAAEDAgACAQIDAAEAAAAAAAIBAAEAAAIBAAEAAAABAAIAAAEBAAAAAAIBAAEBAAICAAEDAAAAAgIAAQEBAAAAAAIBAAEAAAIBAAEBAAACAAIDAAEAAAAAAAJgAAEAAAIAAAEBAAAAAAIBAgEAAQABAAIAAAEBAAIBAAECAAAUAAIoAAEAAAAAAAIBAAEAAAIBAAECAAABAAIAAAEAAAIBAgECAQABAAIBAAECAAABAAIAAAEAAAIBAAEAAAAAAAIAAAEBAAACAAIKAAE4ANQDBMkSAAEAAAIAAQEBAgICAAEAAAIBAQECAgIAxl0urR8BAgICAQEBAgACJgIBJAHKMNgClzEALAAAAQAAAgC8Giz1SAEBAAICAAABANwJFt0SAAABAAACAAEAAAIBAAACAIQFAQIcAgECAQAAAgAAAQAAAgAAAAAAAQABAgACAQAAAsoCDKcJAQMAAP0EAgABAQACAAACAAAAAgACAQAAAAACAgAAAQACAAIAAAECAgChAQEA/QQAAAACAAEBAAAAAAAAAAECAAABAAAAAAACAgABAQEAAAAAAFYCAIIBAQAAAAABAgAAAQABAAAAAAABAgIBAQECAAADAgAAAQAAAACWAgAAvAECAAAB/AIM5gIAAQEAAAIAAAACAQABAgEAAQIAAgAAAQEAAAIApgIAABAAAAIBAAACAAIAAAABAAICAgIAAQAAAAABAAQCAAEAgwKDAQUA+QEAAAICAQABAgAAAAICAAIBAAEAAAQCAAEBAAICAAIBAQEAAo8CAgC7AQGMAQAGAAACAAABAAICAAEBAAIAAAACAAABAQACAgABAAIAAJ8BAgAPAQACAgABAQACAAABAgAAAQABAgECAQIAAAABAgAAAQBIAgDWAQEAAAAAAAIAAAEAAAIAAAEBAAACAAIAAAEAAAIAAAEAAAAAaAIATgEAAQIAAgEAAgABAAICAAEAAAIAAAEAAgAAAAIAAgEAAQIA2QIBACECRwmYAwECAgIBAAAAAAACAAABAAAAAAACAAABAAAAAAEjAAKNAQAAAAAAAAEAAAIAAAAAAAAAAAABAAACAAAAAQAAAgAAAAAABwAAAwAAAAAAAQABAgECAAIAAQAAAgAAAQAAAgAAAQAAAgABAAACOgAAEAAAAAAAAgAAAQEAAAIAAAAAAgABAQACAAAAAgAAAQAAAgAADAAAAQAAAAAAAAABAgECAQIAAAAAAgAAAQApL8YQAAECAQABAm4AALYBAAABAAAAAAEDAgIAAQAAAAADAAACAAEDAAIAAgABAQABAAD4AQABfgACAwAAAQIAAQEAAQABAwACAQAAAQIAAwEAAQABAQACAwAAtAEAAAwCAAEBAQEAAgMAAAMAGiHQBgADAAIDAQEDAgABAAIFAQFvAgCbAwECAAIBAAAAAAEAAQICAgABAAEAAAICAAABAAEAAAIAAQACFwEBFwIAAgACAgEBAAIABAEAAAICAgABAgEABAICAAABAgEAAAIAngEAAiwBAQICAAIAAgIBAQICAAAAAAQBAgICAQAAAAIBAgQCAQgBAHgCAAAAAgABAQACAAAAAgABAQACAAAAAAABAgACAQAAAAABAkUCAX0AAAABAAECAgIBAQACAAAAAgEBAQICAAAAAAEBAgICAQAAAAIBAgACAQAAAAMBAgECAQAAACABAAQCAgAAAQIBAAICAgIBAQICAOgEAAAmAQIDAgEFAAADAQIFAgEHAAABAautAY8LsKIBAQEAAgUAAQEBAgUCAAUAAQEAAgMBAQUCAgMAAQMBAuEHAvpYwgHPJAEZAAIZAQAbAgAZAAAbAQE5AtBMhgmPVAEJAAIJAAEJAAIJAAEJAAAJAQIJAgEJAAIHAAELAAIJAAEKAACEAgACFgABFAACFAABEgACFgABKAACdAABAQAAAgACAQABAgACAQEB5gICAkYAAQkAAgkAAQkAAAkAAgkAAQkAAgkAAQkAAgcAAQsAAgkAAesDAAD3AgACCwABBwACCQABCQACCwEBBwICCQABCQAACQACCQABCQACkgEAAd4CAAISAAEWAAISAAFAAABuAAIJAAELAAIHAAELAAIHAAEJAQAUAgKuAwABBwACCQABCwACBwABCwACBwABCQAACwACBwABCQACCQABCwACkwQAAXcAAgEAAQIAAAEAAgIBAQECAgIAAQEAAgIAAQEAAgIAAQEAAAEAAgAAAQYAAkoAAWAAAgkAAQkAAgkAAQcAAAsAAgkAAQkBAgcCAWoAAvoBAAEJAAIJAAEJAAAJAAIJAAEJAAIJAAEJACIElQEACwEABwIBGAACzAMBAAsCAA8AAA0BAQ8CAg0AAA0BAA0CAA8AAQ8AAgsBAA8CAA8AAJkDAQExAgKKAQAACwEADwIADwAACwEBDwICDwAACwEAEQIACwABDwAC0gEBAJIBAgAAAAAAAQEAAgIAAAAAAQABAgACAAEAAQIAAgAAAAAAAACMAQEB6AECAg8AAA0BAA0CAA8AAQ0BAg0CAA8AAA0BAA0CAA8AAQ0BAoEBAgCHBQAAOgAAAwEBAwICBQAAAwEABQIAAwABBQECAwIAAwAABQEAAwIBtgIAAiYBAAYCAAQAAAYAAQQBAgYCAAQAAAQBAAYCAAYAAQIBAggCADsAABkBAAQCAQYAAgQBAAYCAAQAg7RD0v8DsoanDd6+Q+33A4fDqA0CAgABAAACVQAB9QEAAgAAAQIAAgEAAQQAAgEAAQQAAAEAAgIAAQIAAgEC5Ag01QMA+wEAAMkDAAAFAAADAAADAAEFAAIDAgADAQAFAAADAAAFAAADAAADAABdAgAtAQAFAAABAAABAAADAAADAAABAAADAgABAQADAAEBAAIDAABgAAAMAAAKAgAKAQAIAAAMAAAGAAAMANwPRrwDAA4AABQBAQ4CAjYAAK4BAQAQAgASAAAQAQAQAgASAAESAQIOAgDJAQAAEQEAAAIAAQAAMgGcBowB0wEAAwEAAwIAAQEAAwAAAwIAAQECAwIBAwEAAQIAAwEAAwAA0wECAP0BAQAIAgIKAQEKAgAKAQAIAAAMAgAKAQAKAgAKAQAKAgIIAQH7AwAAnwICABQBABQCABIBABYCABIBAhYAARICABYBABICABQBABYCACYBABgAABACAhABARACABIBABACABABABIAABACABABAhACARQBAKoDAgAAAQACAAAFAgAHAQAEAgACAQIEAgEEAQACAAAGAgAAAQBMAgCyAgEAAQIAAgECAQIBAgEAAQAAAgIAAQEAAAIAAgEAAQICAgEBMgAAVgIAAgEABAIABAEAAgIABAEABAACBAIBAgEAAgIABgEAAgIAiwEBAG0AAAICAgEBAQACAAABAAICAAEBAAAAAAICAAEBAAACAgIBAesBAgBHAQACAAAEAgAEAQACAgAEAQICAgEEAQAEAAAEAgBHAQCHAQIAQwEADgIAFAECFAABFAIAFAEAEgIAFgEAFAIAEgEAFAAAFgICRAEB5AICAAYBAAYCAAgBAAYAAAgCAAQBAggCAQgBAAQCAAgBAAgAAEQCAI4BAQABAgACAQIAAgEAAQAAAAAAAgABAQACAgAAAQAAAgIAAQF5AACLAQIAGQEAGwIAGQEAGQIAGQEAGwACFwIBGwEAGwIAFwEAGwIAaQEANwAAFQIAEQECEwIBEwEAPQIAMwEAAADAt64GrJ4r+v7cA8vzrwbVlyuVqd0DAiYCAQkBAAsAAAcCAAkBAAkCAAsBAAcCAEABAAcAAgsCAQ0BAAsCAA8BAAkAAA8CAAsBAA0CAA0BAAsAAg0CAaQDAQAUAgAFAQAHAAAFAgAFAQAFAgAHAQIFAAEHAoojYs9KAg8AAA0CASQBAogBAAAAAAACAp8jFeZBAAICAAAAAAEAAAIAABMAAkMAAQkAAAsBAA0CALsEAACFAgAABAACAgABBgAABAEABAIAAgAABgAABAAABAACBAABBAAAmQQBAOkBAgAPAAAPAAAPAAIPAAEPAAAPAQAPArIQGJYIAA0AAQkAAg0AAHkCAOEBAdJesgO1ZAAJAutsjQTQWQAHAgAJAAIFAQEJAgAFAQALAgAFAAAHAQAJAgAYAQKQAgIBBwEAGQIAGQAAFwEAGQIAFwEAGQICFwABGQEAGQIAFwEAFwIAYgEAGAIABQAABQECAQIBAwEAAwIABQAAAQEABQIAAwEAAwICAQEBiQECACkAABABABACABIBABICAA4AAhIBARICABABABACABABABICAJsFAAD1AwEAAwICAwEBBQIAAAAAIgEAAAIAAgEAAQIAAAECAgIBAQAAiQEBAKUBAgAFAQADAgABAAAFAQIDAr4wzgayvAEABgEACgICCAABBgAARAAAVgACCAABCAAABwAAAQDccP4LnjoAAgIAAQAAAgEAAQIAAgAAAQEBAgICDwEAUwIAAAAAAAEAAAIAAAAAAAEAAAIBAAACAAEAAAIAAAEAAAIALwAAMQEAAQIAAgABAAECAQIAAgAAAQEAAgIAAAEAAQIAAgAAAQEAVgIBDgACAAEAAAIAAAEAAAIAAAAAAAEAAAIAAAABAAECAAIABwAAHwEABAIAAAEABAIAAAAAAgEBBAICAAAABAEAAAIAAgAABAEAUALLFtMB1QYCDAAADAAADAABCAACDgAACgABDAACCgAACgABDgACCAAAIQABIwACFwAAAwAADAIBCgECDAAACgABDAACDAAACgABCgACDAAAMQABXQACDgAAEAABDgACEAAADgAADgABEAACDgAAEAABDgACDgAAIwABewACEAAADAABEgICDAEAEAABEAACDAAAEgAADAABEAACEAAADQABfQACDAAADAABCgACDAAACgABDAACDAAACgCJCBkTAhABAQoCAgsAAb0DAQIKAgESAQAQAgISAQEQAgISAQESAgISAAEQAQISAgEQAQIUAgH/AgEACgICGAABHAECGAIBHAECGgIBGAECHAIBGAAAHAECGgIBGAECowECAQcBAiACAR4BAiACARwAAiABAR4CAB4BAh4CAR4BAiACARwAAu8DAQGzAQICCAEBCgICCgEB6QECAAEAAhIBARICAhIBARACAhIBARACAk4BATYCAhAAARIBABACAhIBARICAhIBARACAhIAARABAhICowg6qQcAzAECAOgBAAAGAAAEAQAGAgAEAAIEAAEGAQAEAgAGAAAEAAAEAQAGAgAEAAK7AQABNQEACQIACQAABwAADwEAVQIABAAABgACBgG3JDqrEAAIAQAIAAAEAAKhAwABgQEAAAUAAAcAAAUAAgcAAQUAAAcAAAMAAAkAAgUAAQUAAAUAAAcAtQQR3gEAJwAAOwABdQACewIADQEADQAADQABDwACCwAADwAADQAADwIBCwECDwAADQAAmAMAAAkA+wc1wwcAOQECOQABPQAANwICPQEBOQAAOQIAsAEBAkoAASECACcBAiEAAQMAACICAgcBAQcAAAcCAAUBAgUAAQkAAAUCAgcBAQcAAAUCAgcBAQcAAAUAAAcCApIEAQG+BQAAFQICGwEBHQAAHQICHQEBGwAAHQAAHQICHQEBHQAAGwICHQEBHQAABwACMAIBBQEABwAABwICBQEBBwAAIAICagEBEAAADAACEAIBEAEADAACEgIBDAEAxAEAAHYAAiQCASYBACQAAiQCASYBACYAAiQAASYCACQBACQAAiYCAdsCAQCFAgACMwIBjQIBAAEAAgAA8CI8jg8CAAAAAQAAAgEBAAICAQAAAgEAAQIAAgABAAACAQEApwECAFcAABIBARACAhAAABAAABIBABICARAAAhABABACABIAAd0BAAJnAQDHAQIAgQIA3COSAYgMAhYCARAAAhYAABIAARQBAhQCARIAAhQAARQBAhQCARgAAogBAAECAAIEAQACAgEGAAIAAAEGAQICAgECAAIGAAEAAAIGAQECArgFOsgHABoBAAACAAYAAAABAAYCAQABAgQCAAQAAAIBAAQCAAIBAAQCAUwAAgYBAAYCAAYBAAYCAAQAAAgBAQYCAgQAAAgBAAQCAAYBACUCAHsAAQkBAgUCAAkBAKEBAgA5AAACAQEEAgIEAAACAQACAgAEAQAwAgAoAAECAQIBAgACAQABAgAAAAACAQABAgEAAQICAgABAAACAQCsBQIAwAEAAAkBAQcCAgcBAAkCAAcAAAkBAAcCAAcBAQkC2Aoq3ywCAwEBagIAlAEByS7HAsoYAAsAAAkAAgkAAQsAAAcAAAsAAAkAAAsAAgcAAQsAAAkAAAkAALcBAAANAQIDAgEzAAARAAAAAAAAAOcTywGnAQEAAQIBAAECAgIAAQAAAAEBAgIaAQEQAAIIAgEGAQIGAgEIAQIGAAEGAgIGAQEIAAIGAgAGAQEIAAIGAgEGAQIGAgElAQI1AAEBAgICAQEAAAIBAgACAQEBAAICAgEAAQIBAgECAQIAAAF5AgIBAQEGAAIIAgEGAQIGAAAGAgEIAQIGAscBDeUCAAgCAAgBAAQCAQwAAh0BAFMCAAYAAAgBAAQCAAoAAAQBAAgCAAYBAAYCAAYAAAgBAAYCAAgAAAQBALkBAgAbAAABAQAAAgAAAQAAAgAAAAACAQABAgAAAAAAAQAHAgAGAAAGAQA/AgDDAQEAAAIAAAD0Bjj6AgIBAgACAAEAAAIAAQAAAgEAAAIAAQABAgECAAIAAADfAQEBJQICAAAAAgEBAQICAAABAAACAAEAAgIBAQACAAEAAAIBAAACAgEAqQECAZ8BAAIIAAAGAQEGAgIIAAAEAQEGAgIIAAEEAAIIAQAGAgEGAAIGAQAjAgHTAQACBACMHcYBlAgBBAECBgIAAgAABgABBAACBAAABAABBAACBgDz8d0E+IYFzu2pCby83gT7iAWRuagJASIAAiIAACIAACAAAZcBAgKZAQEALAAALAABLgACLgAALAAALgIBLAECLgAALgAALAAALAABMAAChQcAAE0CACcBAScAAiUAACcAAMsBAAE2AAJIAgBKAQBIAAFKAAJKAACeAgAAtgIAAQwCAgoBAAwAAAoAAQwAAgwAAAoAAAwCAQwBAgoAAAwAAAwAAS8AAi8AACsAAC0CAS0BAisAAC0A3BLYAaELAjMAATUAAD8AAj0AAUQAAkIAAZYBAAAiAQIcAgEYAAAcAAIcAAEYAAIcAAEaAAAaAAIcAAEYAAAcAAIaAAF1AAKvAQABMwAANQACMwEBNQICMwABNQAANQACGQABNAAANAACNgABNAACKAABlQEAAB8AAiMAAR0AACMAAh8AAR8AAiEBAR8CACEAAiEAAR8AACEAAh8AAZgCAAKWAQABEwAAEwACEwABEwACugIAAWQAABQAAhYAARIBABQCAhQAARQAlwMcmgMAyAEBADEAADUCADMBADEAADUCADMBADMAADMCADMBADMCADMBADUAASMCAqABAQAZAAAZAgAbAQD0AgAADgIACAEABgAABgIACAEABgAABgIABgEACAAApgMCACIBAAMCAAcBAAMAAAkCAAMBAQcAAgUCAAUBAAUAAAcCiQyBAcEGAQMAApsDAAH7AQAALwACOQEBVQICIAABIAAAIAACIgCJAUO0DQAkAQAgAAImAAEgAABcAgBcAQIFAAEFAAADAgAHAQAFAAIDAAEFAgAHAQADAAIFAAEFAAADAgBnAQBJAAIzAAExAgA1AQAzAAIzAAEBAABKAgAcAQAeAAIcAAEeAgBIAQDyAQACAgABAQIAAAEAAgAAAQACAAABAgIAAQEAAAACAgABAQIAAgEAKQAARwACMwIBMwEAMwAANQACMQABMwIANQEAMQAAMwACNQIB2AEBAI4BAADsAwACIgABBQIABQEABQAAAwACBwIBAwEABwAAAwACBQIBBQEABQD6AWT9AwCCAQAALQIBLwECKwAALwAALQIALQEALwAALQAALQIALQEBLQACLQAACgIASgEAcAAA2gEAAAQCAAgBAQYAAgQAAAgAAAQCAAYBAAYAAAYAAAYCAZwBASa6AVIACwAACwAACQAACwAADQIACQEACQAADQAACwAACQAACwAACwAACwAACwIACQEBDQACCQAAaQAAYwAABQDQEKoBxw0BBwAAAwACBwIBBwEABQACEQABTQAABQACBQABBQAABwACBQABBwAAAwACBwIBBQEABQACBwABBQAABQAAGQACmQEAYlmwAQA5AQABAAIAAgECAQABAgACAQABAgAAAQICAAEBAgACAQABAsgE4AGbKgCiAQAABAIACQEACwD0Fh6aHQIRAQENAgAPAQAPAABlAgCFAwECIQABHQIAHwEAHQIAHwEAHwAAwAECAhUBASEAABsCACEBAB0CAB8BAh8AAR0CAB8BAB0AACECAD0BAD0CAh8BAR8AAKQDAgCYAQEAGgAAFgICFgEBGgIAFgEAGADgARbdBQAYAQIYAgEUAQAYAgAYAQAWAgAYAQLUAgIBVAEACAIACAGn74sE7JYRs+WQEfbjiwTdlxHimpIRAQ0CAgkAAQ0BAAkCAg0AAQsAAgsBAQsCAAkAAg8BAQkCAg0AmxK9AokDAgsAAQsAAgkAAQsAAAkCAgsBAQkAAgsAAQkAAgsAAQkAAgsA0VW6Aa0eAbcCAQIQAAEMAgIOAQAQAgHiAQEC4gMAAAoCAQQBAgoCAAQBAQoAAgYCAAgB4QEZpAcABgAAxQIAAFUBAhICAQ4AAA4AABAAABAAAg4AARABABACAGYAAMQBAAIBAAECAAABAQATAgCdAwAAJgACJgABJgAAKAAAJAEAJgICJgABJgAAKAAAJAAAJgECKAIBJAAAKAAAPAAAWAAAIAACHAEBIAIAHgAAHgAAHgACIAABHAAAIAEAIAIAHAACIAABHgAAHgAAwAEBAGgCABUAAhcAARcAwgq7A/wDANsBAgIVAAEVAQATAgAVAAIVAQETAgAXAAARAQIIAgHCAQEAFwIAEwACFQEBEwIAFQAAFQECFQIBEwAAFQEAEwKoAhXDAwHJAQACmwEAARkAAuQBAABsAAEBAgICAQEAAAIBAAECAAIBAAECAAIBAAECAAIAAgEBAQICAAEBAAIIAAGUAwACBQAABQDmBkGoDQIBAAGyAQACBgABCgACBAABCAACCAABBAACCgABBgACYAAAugEAAQcBAgUCAQcAAgUAAQcAAgUAAQcAAgUAAQUAsCKBArgNAAEAAAcAABYAAFgAABcCABcBAUwAApQDAAARAAARAAAVAAAPAAAVAAARAAATAAERAJYr3wS0CQEPAQIPAgENAQANAgINAQEPAgILAQEPAAINAgENAQAPAgIKAQGIAgICCwEBBwAACQICCQEBCQICBwEBCwICBwEBCQAABwICCwEBrAECAsoCAQEAAgADAQIAAgEBAQIBAAEBAgABAaUCALMDAQABAAMCAAEBAgYCAQYBAAACAgQBAQAAAAICAAQBAgACAQABAAQCAAIBAgACAQQBADUCACEBAggCAQgBAAYAAAYCAggBAQYCAAgBAAgCAgYBAQYCAAgBoQEO3gIAAAEBCgACCgAACAIACgEBCgACCAIADAEABgABDAICCAEACgAA7wECASMBAgwAAAgCAAgBAQwAAggAAAgCAAwBASIAAgYCAAcBAEkAAZ0GAgICAQAAAAAEAgEAAQICAAAEAgAAAQECAAICAAACAgACAQE9AAKRAQIAAAEAAQAAAgIBAQECAgAAAQIAAgEBAAACAQIAAgEAAQABZQACWwIAAAEAAAABAQICAgEAAAAAAAIBAQECAgAAAAKRF7AD4xgAAgAARQAAZQIAAgGrAg+0CAAAAgEAAQIAAAAAAgEAAQIAAgACAQABAAEAAgIAAQAIAAAQAgEFAdsPogHACQEFAAADAAAFAAIDAAEFAAAFAAIDAAEDAAAWAAAAAAK3AQABDQAABQAAAwACBQABAwAABQAAAwACAwABBQAABQAAAwACBQABawIALQEAAAACAAABAAAAAQACAgABAAAAAAAAAAACAAABAAAAAAAAXwACbQABBAAABAAABgACBAABBgAABAAABgACIAABwAIAABYAABQAAiMAAcEBAAAYAAAaAPQFVXMBFgAAGAAAFgACFgEBFgIAGAACFgABFgAAGAAAmQEAAgoAASAAACAAAB4AAiIBAR4CACAAACAAAiAAASAAAB4AACAAAoIBAAFmAAAmAAAiAQImAgEkAAAkAAAkAAIkAAEkAAB2AACaAgACKgABdAAAgAIBAC4CAiwAAS4AACwAAC4AAi4AASwAAC4AACwAAi4AAS4AACwBAIwDAuQW/Qb6AgIOAQEQAgAMAQAQAgAOAAAMAQIQAgEMAQAQAgAOAQAOAgDQBAEAegICAQEBAwIAAQEAAwIAAQEAAQICAwDMFNkGrggAAQIAAQEAAAIAzAsBAJoBAgIDAQEBAgAFAAADAQABAgADAQIDAgEFAQABAgABAQCoAQIAsgIAAgMBAQECAAEBAAMCAAABAAMCAAEAAgMBAQACAAMBAAMCAKMNAQD9AgICAwEBBQIAAwAABQEAAwIABQEAAwICBQEBAwIABQAAswIBAJ0GAgAmAQJQAgEIAQAKAgAIAQAIAgAKAAIIAQEIAgAKAQAKAgCnAgEAZwIACAECBgIBBgAABgEABgIACAEABAICCAEBBgIABgAAFQEAbQIAAAEABAICAgEBAgIABAGcCJ8DQwAAAAACAAAAAQACAgACAACrAgAArQEBAAACAAQAAQAAAgIBAAQCAAAAAAAAAAQBAAICAAAAAAQAAAABAAICAAIAAAIAAAIBAAICAAAAAAQAAAABAAICAAIAAAIAANwCAQD8AgIAAAAAAwABAAECAQIAAQAAAQAAAQEAAAIAAwAAAAAAAQEAOgIABAAAAAAAAwEAAQIAAQAAAQAAAQEAAwIAAADsBuUCLAAAAgKBAgEBlwQAAAICAgEBAQIAAAECAgABAQICAAEBAgAAAQACAAIBAgECAekCAQBrAAIBAgECAQABAAICAgEBAQAAAgICAQEBAAIAAgEAAd4cswqfCgC3AgIAKgEAKgAAKgAAKgIAKAEALAAAKAAAKgIAKgEAKgAAKAAALAIAwgUBAF4AACAAACACACQBAB4AACIAri2TC4UIAFQBAVAAAqYFAAHeAwICPgEBjAYAArgJAAARAgEXAQIVAAEVAAITAgEXAQITAAAVAAEVAgIXAQERAAIXAAGYAwIC5AIBADkAAT0AAjkCAT0BAjkAAT0AAjkCAD0BATkAmgNvkAMAPQAAPwABjgMAAnIAAJYFAADsAQABLQECKwIAMQAAKwAALQABLwACKwAALwAALQAADgABmAQAAk0AAEkAAEsBAUkCAksAAEkAAEsAAEsAAUkAAksAAEsAAEkAAbACAAKyAgAAfwEAfwIAfQABfQACgQEAAFoAAEUAAEMAAUUAAkUAAEUAAEMAAbsBAQJNAgA3AAA7AAA5AAE5AAI3AAA7AAA3AAA7AAE3AAI5AAA5AAB1AQG9AQICKAAAKgAAJgAAKgABKgACJgAAKgAAKAABKAACJgAAEgEAEAIApwEAAT8AAjgAADwAADgAADoAAToAAjoAADoAADoAAToBAjoCADgAADwAAOUCAAELAAILAAALAAAJAAALAAELAAILAAALAAAJAQELAgILAAALAACSAgAAtgMAAS8AAiUAABUAABcAARUAAhcAABcBABUCABcAARUAAhcAABcAALwOAAD2AwABYQACYwAAXwAAYwABYQACYQEAYQIAYQAAYwABYQACXwAAwgEAAM4NAAAjAAEhAAIhAAAjAAAhAQGuAgICkQEAAPsBAAD1AQAA+QEAAfkBAAL3AQAAIQAAGQAB1QEAAtUBAADVAQEA1QECANUBAAHVAQAC1wEAANMBAADVAQAA1wEAAdMBAALVAQAAuhUAAIABAAG9AQACvwEBAL0BAgC/AQAAvQEAAb8BAAK9AQAAvwEAADQAAZQTALIcgQ+rEQB2AAHUFgACuwQAAbsEAgK7BAEBuwQAAr0EAAC5BAABvQQCArkEAQG9BAACuwQAAbsEAAK9BAAAuQQCAfsDAQLUEwABwwEAAr8BAAG/AQACwQECAaoWAQL4DAAAsQIAAbECAAK1AgABswICArECAQGzAgACswIAALECAAGuDQIC4QMBAd8EAALfBAAB3QQAAuEEAADfBAIB3wQBAt8EAAHfBAAC3QQAAeEEAALfBAIBoA8BApwYAADmGQAB/gEAAp8CAAGdAgICnQIBAZ0CAAKdAgAAnQIAAZ0CAgKdAgEBnwIAApsCAAGdAgACnwIAAZsCAgLiDwEA3AEAAZcDAMcBnwIoAJEDAgCRAwEA7gEAALwSAAD9AQIA/QEBAP8BAAD7AQAA/wECAPsBAQD/AQAA4A0CAIQDAQDbAgAA1wIAANkCAgDZAgEA2QIAANsCAADXAgIA2QIBANkCAADZAgAC2QICAdkCAQDZAgAAkhgAAIgLAgCJAgEAjQIAAIsCAACLAgIAjQIBAIkCAACNAgIAiQIBAI0CAACLAgAAiwICAI0CAQCJAgAAvQkAAKsCAgDSAgEA0gIAANQCAADSAgIA1AIBANICAAC2BAAA/gwCgRKqBsAIAgcAAQMAAAUAAgcCAd8WAQD3AgACYAABZAAAYgACYgIBYgECZAABYAAAZAACYAIBZAEAYgACYgAB7wUAAM8EAAI0AgE6AQI2AAE4AAA4ALsroAiIEQAgAgBgAQEiAAIEAAAIAgAIAQH1BQACGQAAAgIAAQEBAgACAQAAAgAAAAIBAQECAgAAAQAAAgIAAQEBsQMAAgsAAAQCAAQBAQIAAgQAAAQAAAICAQYBAgAAAAYAAAICAQIBAm8AABAAABQCARQBAhQAABQAABQAARQCAhQBABQAABQAABQCARQB+QqCAcgBAhwCAR4BAB4AAB4CABwBACACAB4BAhwCASABABwAAB4CADIBAPYBAgAOAQIKAAEOAgAMAQAIAgA3AQAIAAAMAgIKAQEKAgAKAQAdAgCZAQEABgAACgICBAEBCgIABgEACAAACAIACAEABgICCAEBBgAARQIAsQEBAAoCAAoBAAoAAgoCAQoBAAgCAAwBAAoCAAoBAggAAQwCAMoBAQCYAgLtJpABDgABAgACAQECAgIBAQACAgAAAQACAAABAgACAQECAgKkAgEAkAICAAQBAAACAAQBAAICAAIBAQICAgIBAAQCAAIBAAICAAIBAIEDAgDZAQEBAALRBBThAgAAAAAEAgACAQAAAAAEAAACAgAAAQEEAAIAAgDpAgEA6QEAAAICAAIBAAQAAAQAzx7qAaUJAAoBAAgCAAwBAggAAQoCAAoBAA0CAH8BAAIAAAQCAgQBAQICAAQBAAICozTkAYkQAFECAAAAAAAAAgAAAQABAAICAIMCAABlAAAHAAADAAAHAQAHAgADAAAHAAADAAAJAAIDAQEFAgAHAAAFANsSYtcEAF0AAE8AAAcAANcBAAAfAAAHAAAFAAAHAgAHAQAHAAAFAAAJAAIFAAEFAAAJAAAFAAClAwAAHwAAFwAAFQAAFQIAFQEAFwAAFQAAuwEAAOEBAAANAAAPAAANAAAPAAINAAGJAQAArwEAAB4CACABABwAAB4AAB4AAB4AAB4AACAAABwAAB4AAB4AABwAACAAAL4CAgCEAwEAhAEAAj4ArgZIzwgCNgABNAACOAEANAIBNAACNgCwATaJAgEyAAI2AgEyAQI0AAA2AAHAAQAC/AEAARoAAhoCABoB1jjbApwpALYBAAJ2AgEcAQIaAgEcAZaV4QuU7xfAlRfvx+EL8/wX1eIVAQwCAAwBAAwAAgoCAQwBAAoAAA4CAgoBAQwAABAAACgCAhoBARwAABgCAB4BAhgAARwC/xiGAssOACYBACQCACQAACQA6TvOBK8bAjYAAcQFAADaAgACGAABGAB4LuoDAIwEAgEOAAIQAAAQAQEOAgISAAAQAQEQAgIOAAASAAEQAQIOAgEVAAKBAQAAAQEBAgICAAAAAQAB5gUBAjYCAAcAlB+lBJQVAgcAAAUAAAUCAAcBAAcAAQUCAlUBANcIAAAcAAAeAgAaAQEeAAIcAAAaAgAeAQAcALQM/wH8BwIaAgAcAQHqAgICOgEBqQQAAosLAgBiAQFiAgJgAQBiAAFiAgJgAQFgAAJkAgBgAQFiAgJgAQBiAAFgAgKFBQEBxwECAnsBuBbZB74LAmMAAWEAAGMAAGEAAmMAAWMAAGEAAGEAArgEAAHWBQAAgAkAAH0AAnsCAX8BAHkAAH0AAn0AAX0AAHsAAnsAAX8AAHkAAH8AAuwIAAGYAgAAPQAAPwACOwABQQAAOwAAPwDMBuEBqAMANwEAOwIAOQEANwIAvgQAAMQGAQEhAgIjAQAdAgAjAQAfAgAjAQAfAgCGBgEB/gECAjEAAC8BABYCAOoBAQA7AgA3AQA7AgA3AQE5AgI3AAA7AQA3AgA5AQA5AgA3AQA7AgGwAQECNwIAPQEAPwIAPQAAPQEAPQIAPQEBPwICOwEAPwIAPQGdD/4BrQYCjwIBAbcBAABlAAJpAgFnAQBlAAIhAgGqAQEAEQACDwABEwIADwEADwACDQCdBsIFrREBRwICSQEASQAASQABRwACRwAASQAASQAARwABSQACSQDpFGqaBABfAQJbAAH+BQAANgAAFQIAFQEAFQAAjgIAANwBAgIDAQEJAAAFAAAHAgAFAQAHAAAFAAAMAgKOAQEBBwAABQAABwIABwEABQAABwClHZ4EuxsACQEBBQACBwAABQABgQICAp0BAQAVAAEXAAL5AQAALwIBBgECCgAABgABCAICCAEACAABCAACBgAACgKfCd4Bpw8CCAIBCAAClwEAAW8BAgMCAQkAAhYAAW4BAgICAAEAAQIAAgEBAQICAgEAAQIAAgEBAQAC5w6KAq8UAAACAekBAQJjAAATAgETAQITAAATAgETAQIVAAARAgECAQIuAAANAP0R+AHTFQINAQELAAK9AQAAiQEAASsAAicAACcCASkBAikAACkAAScAAikA3gG4AacXAB0AAhsBARsCAEAAAB4AAAsBAg0CAQsAAAsBAAsCAg0AAQsAAAsBAAsCpw+2AZsMAAcAAAsAAcwEAAI8AAAGAAAOAAFiAAIAAAAAAAAAAAEAAgIAAQAAAAAAAAEIAAKiBAAAEAAAEAABDAACDgAADgAAEAABDAACEAAADgAADgABDgACIwAAlQMAAAgAAAYAAQgAAggAAAYAAAgCAQYBAggAAAYAAAgAAQYAAh0AAJMBAAADAAEBAAIFAAABAAADAAEBAAIFAAABAAADAAEDAAIDAAAGAAAGAAALAAEHAAILAAAJAgAJAQExAAIvAAAHAAAFAAEHAAIFAABxAAChAQABAQACAAAAAAAAAgABAQACAAAAAAAAAgABAQACAAAAAAAADgCEAUDdBQAHAQADAAAHAgAFAQAFAAAFAgAFAQAFAAAFAgAFAQAHAAB6AAB0AgABAQADAAABAgADAQADAAABAgADAQABAAABAgAFAQAAAAAFAgAAAQAFAAABAgABAQADAAABAAAFAgAAAQADAAADAgABAQADAAA1AgAxAQALAAAFAgAAAQAAAAACAgABAQAAAAACAgABAQAAAAAAAAAuAgAgAQAFAAABAgABAQADAL4DDWMCAQAAAwEAAQIBAwECAQIAAwAAEAEBEgICAAAAAAEBAAICAAAAAAEAAAIBAAECAAIAAAAAAAHtBWLdBAI8AQCIAQAAAAIAAAEAAAAAAAIBAAECAAAAAgIAAQEAAAAAAAIAAAEBvAEAAsoBAgAAAQAAAAAAAgACAQABAAAAAgEAAQIAAAAAAgACAQABAAC8AQIAYgEBCAACBAIABQEAKQAAAQIAAQEAAwABAQICAQEAAwAAAAIA0wEBABsAAAgCAQYBAgoAAAgCAAYBAAoAAAgCAAYBAQoAAggCAAwBAKgBAAAGAgAGAQAGAAAEAgEGAQIEAAAGAgAGAQAEAAAGAgAGAQ4cGQJUAAEAAAIAAAEAAgIAAQAAAI4DIwQCAAEAAAIAAgEAAQIAAAAACQEAFQIABAAAAAEBBAICBAEAAAIABAAAAgEABAIAAAAABAEABAIBAAACBAEABAIAAAEABAIAAgAABAEAAgIAAgAAAgEBBAICAgAAAgH5A9wBgRMAlwECAQEBAgAAAAQAAAQAAQIAAgYCAAIBAAIAAQYAAgIAAAIAAFMCAW8BAgQAAAIAAAIAAQICAgIBAAQAAQAAAgQAAAIAAAIC7gZuyxICnwMAAPUBAAEBAAICAgADAQACAAEBAJUIsAHvDgADAAADAQABAgABAAAFAACHBAEAiwICAAMAAAUAAAMBAAUCAQEAAgcAlAxq3Q8ACgIABwABAQACBwEAEQIAEwABCwECDQIADQAACwAADQEBCwICDwAACQAADwGZBGS3EwAXAABUAADYAwAAEQAADwAADwAAEQAADwAADwAAEQAADwAAEQACDwABEQAADwAAsAIAAAYAAAsAAAsAAA0CAAsBAAsAAA0AAAsAAAsAAA0AAAsAAgsAAfsCAACPAQAAAgAABgAAAgAACgAARAAABwAABwAABwAACQAABwAABwAA/QMAAqEEAAEJAAAFAAAJAAAHAAAHALgKGoADAAcAAgUBAQcCAAcAAgcAAQUAAI8CAAA5AAILAcODwAOqvgHamp0MkO2/A629Ad3QngwBsgIBAAcCAgUBAQUCAAcBAgcCAQMBAAkCAgMAAQcBAAcCAgUBnYgB6wn+TQIZAAFRAQJBAgA1AAE3AAL6BQAAAAEBDQICDQABDQACCwEADwIBCwACDwABCwCIRYgC+0IADQIACQABDwECCwIAHgAB5gEAAh0BACECAWQAAqYBAAANAQALAgENAAILAAALAQENAgILAAANAQELAgJKAAAJAAEbAQIVAgAbAAAZAAEXAQIZAgAbAAEXAQIXAgAbAAEZAAIXAQC2AQIAdAABGAAC6gEBACECAR0AAh8AACEBAR0CAiEA5E3EAfEUAAUAAgMAAQMAACgAAAgAAAMAAAEAAAEAAgMAAQEAAAMAAAEAAAEAAAMAAgEAASYAq1y9Aa4dACECACMBAiMAASEAACUCAiEBASEAACUAACECAiMBASMAACMAAiECASMBAPQBAAB4AgIZAQEdAAAbAAIbAgEdAQAZAAAdAAIbAgEbAQAdAAIZAAEdAgATAQBMAAIPAAELAgAPAf4ysgLPFwAHAAAHAAAJAAIHAAEFAAAJAAAHAAAJAQCmAgIAlAIAABMAABMAABMAABUAABUAABEAABcAABEAABUAABMAAhUAAR8AACkAAAsAAA0AAAkAAA0AAAsAAA0AAAkAAA0AAAsAAAsBAA0CAIYBAAD+AwAADQACCQABDQAADQAACQAADQAACwCBfZUM0HcAEQEADQABugICAq4BAQAfAgAbAQAdAAAfAgAbAQAdAgAdAQAdAgAeAQBqAPA66gXLVQAfAQIbAAH4AQACEQABMwACNQIBNQEAMwACNQABNQACMwABNQICMwHgSsgD/x4CIwABCQECBwIBBQACBwABBQACBwAABQABBQACBwABBQHpObUD8BIADQEAKAABkgIAAhMAAAMAAOYBAAAnAAErAAIpAAApAAApAAArAgEpAQInAAArAAApAAFDAAJPAAAPAAALAAAPAAELAAIPAAANAAALAgAPAQENAAINAABKAAC+AgABDwACvgEAAN4BAAApAAApAAErAAIpAAAnAgArAQArAAEnAAIpAAArAAApAAApAAEpAAK0AQAAgAEAAB0AARkAAh0CABsBAGoAAMgBAAEnAAIrAAApAAApAAApAAErAAIpAJJH/gKRFgAdAAAHAAAFAQIHAgEHAAAFAAAHAQAHAgAFAAAHAAAFAAAJAQC6AgIAlgEAqVKdBqohABUAABUCABMBABcAABUAABMCABcBABMAARgAAswBAgAzAQAxAABLAACvAgIABQEABwAABwIABQEABwAABQAACQIBAwECCQAABQAABwIABQEABwAABwAAKgIAggIBAI4CAABuAAArAgApAQErAAIrAAArAgArAQArAKYo5gGxGwIjAAEdAAAjAAAdAAADAgALAQIJAAELAAAJAAALAAAJAAILAAEJAAALAAAJAAANAAIHAAGqAgAAhgIAAIwCAAAhAAAfAAIhAAEfAAAhAAAhAAAfAAIhAgEhAQAfAAAjAABFAAAJAAINAAEHAAANAAAJAAAJAAILAAELAAAJAAAJAAALAAALAAK8AQABsAEAAA8AABEAAA8AAg8AAQ8AABECAIABAQAQAAAfAAIjAAEfAAAfAADFAgAADQACCwABCQAACwAACQAACwAACwACCQABCQAADQAABwAACwACoAEAAboBAAAJAAAJAAALAgILAQEJAAALAAAJAAALAAAJAAILAAEJAAALAACXAgAATAACCwABCQAACwAACQAACwAACwACCQABCQAACwAACwAACQACvAECAYYCAQAVAAAVAAAXAAATAAIXAAEVAAAVAAATAAAXAAIXAAETAAAVAACdAQAAMQAAHwACIwABHQAAIwAACAAA0AIAAgMAAQMAAAcCAAMBAAUAAgUAAQUAAAMAAAUAAAUAAAUAAgMAAQUAAAUAwh6sAcUIAQMAAgEAAQMAAgUAATcCAgMBAQcAAgcAAQUAAgUAAQcAAgUAAQUAAgcAAAUAAQcAAiwCAeoBAQIHAAEFAAIFAAEHAAIFAAEFAAIHAAEHAAIDAAEHAgIHAQA1AAEzAAIeAAEDAAIDAAEBAAIDAAEDAAIBAAEDAgIDAQEDAAIBAAAeAAE8AAIDAAEDAAIBAAEDAAIBAPkm7wGGEQIDAAAFAAAFAAEFAAIFAAAFAAG4AgACPgAAGwEBHwICGwAAHQAAGwABHwACGwAAHQABGwACHQAAHQABlAIBAggCAA8AABMAAQ8AAhEAABEAAREAAhEAAA8AAREAAhEAABEBABECAREAAngAyEegBdERAQUAAgMAAAEAAQUAAgEAAAUAAAMAAQMAAgECAAUBAQMAAkEAAEsAAQUAAgUAAAcAAAcAAQcAAgUAAAUAAQkAAgMAAAkAAQUAApUCAACrAQAAAAABAQACAQAAAAABAwACAACKRaAH0gUCCAEBCgAACAIACgECswEAAYcBAgADAQADAAIFAgEDAQADAAADAgIFAQEDAAADAgAFAc8ztQV5AdcBAQDBAwICAwEBAwICBwABAQEABwICAwHcmwHYENZgAjUAADUAATIAAmAAARQAAhAAABIAARQAAhAAABQAARAAAnEAAXcAAk8AAE0AAU0A/dCBAgC2gNkV7L6BAgD92toVgQoAUP8JAFT/CQBW/QkAWP0JAF79CQBe+QkAYvsJAGb5CQBo9wkAbPUJAGzzCQB08QkAcu8JAHbvCQB86QkAfOkJAIAB5wkAggHhCQCGAeEJAIgB3wkAigHXCQCQAdcJAI4B1QkAlgHNCQCWAc0JAJgByQkAnAHDCQCeAb8JAKIBvQkAogG3CQCoAbEJAKoBrwkAqgGrCQCwAaMJALABnwkAtAGZCQC2AZcJALgBjwkAvAGJCQC8AYUJAMIB/QgAwAH5CADIAfMIAMYB7QgAygHjCADKAeEIANIB2QgAzgHTCADUAckIANYBxwgA1gG7CADaAbcIAN4BrwgA3AGpCADiAZ8IAOABlwgA5gGRCADoAYsIAOYB/wcA7AH5BwDuAe8HAOwB6QcA8gHhBwD0AdcHAPIBzQcA9gHHBwD6Ab0HAPoBtQcA+gGpBwD+AaMHAIAClwcAgAKRBwCEAoUHAIIC/QYAiALxBgCGAukGAIoC4QYAigLTBgCMAssGAI4CwQYAjgK3BgCQAqsGAJQCowYAkAKVBgCWAo8GAJYCgQYAmAL5BQCWAusFAJoC4QUAnALXBQCaAs0FAJwCvwUAoAK1BQCeAqkFAKACnwUAogKTBQCgAocFAKQC/QQAogLvBACmAuUEAKYC2QQApgLLBACmAsMEAKgCswQAqAKpBACoAp0EAKwCjwQAqAKFBACsAvkDAKoC6QMArgLhAwCqAtMDAK4CxQMArgK5AwCsAq0DAK4CoQMArgKVAwCuAoUDALAC+QIArgLvAgCuAt8CALAC1QIArgLFAgCyArkCAKwCrwIAsgKdAgCuApMCAK4ChQIAsgL5AQCsAukBALAC3wEAsALRAQCsAsMBALACtQEArAKpAQCuApsBAK4CjwEArAJ/AKwCdQCsAmUArAJZAKoCTQCqAjsAqgIzAKoCIQCoAhUApgILAKgCBgCmAhIApgIeAKQCLgCkAjgAogJIAKICVACiAmQAoAJuAJ4CfACeAooBAJwCmAEAngKmAQCYArABAJoCwAEAmgLOAQCWAtgBAJYC6AEAlALyAQCSAoQCAJICjAIAkgKeAgCOAqYCAI4CuAIAjALCAgCKAs4CAIgC3gIAigLqAgCEAvQCAIYChAMAgAKQAwCCAp4DAIACqAMA/gG2AwD6AcIDAPwBzgMA9gHcAwD4AeoDAPQB8gMA8gGABADwAY4EAPABmgQA7AGkBADqAbAEAOoBwAQA5gHIBADmAdQEAOAB4gQA4gHuBADeAfYEANwBhgUA2gGOBQDYAZwFANQBpgUA1AG0BQDQAboFAM4BygUAzgHUBQDIAd4FAMgB6AUAxgH2BQDCAf4FAMABigYAvgGUBgC6AaAGALoBqAYAtAG2BgC2AbwGALAByAYArgHSBgCsAd4GAKoB5AYApgHyBgCkAfgGAKABhAcAoAGMBwCcAZYHAJgBoAcAlgGoBwCUAbIHAJABugcAkAHEBwCKAcwHAIgB1gcAhgHcBwCCAegHAIAB7gcAfPYHAHr+BwB4iAgAdI4IAHKYCABsnAgAbKgIAGqsCABktAgAYrwIAF7ECABeyAgAWtIIAFTWCABU3ggAUOYIAE7qCABI8AgASPgIAET+CABAggkAPooJADqMCQA4lgkANJgJADCeCQAupAkALKoJACisCQAisgkAJLYJABy8CQAcvgkAGMQJABTICQASygkADtAJAAzUCQAG1AkABtwJAALcCQAB4AkAA+IJAAnmCQAH6gkAD+oJABHsCQAT8AkAF/QJABnyCQAf9gkAH/YJACP6CQAn+gkAKfwJAC/8CQAt/gkANf4JADeACgA3gAoAP4AKAD2CCgBFgAoARYAKAEmACgBLggoAT4AKAFOACgBV/gkAV/4JAF3+CQBd+gkAYfwJAGX6CQBn+AkAa/YJAGv0CQBz8gkAcfAJAHXwCQB76gkAe+oJAH/oCQCBAeIJAIUB4gkAhwHgCQCJAdgJAI8B2AkAjQHWCQCVAc4JAJUBzgkAlwHKCQCbAcQJAJ0BwAkAoQG+CQChAbgJAKcBsgkAqQGwCQCpAawJAK8BpAkArwGgCQCzAZoJALUBmAkAtwGQCQC7AYoJALsBhgkAwQH+CAC/AfoIAMcB9AgAxQHuCADJAeQIAMkB4ggA0QHaCADNAdQIANMByggA1QHICADVAbwIANkBuAgA3QGwCADbAaoIAOEBoAgA3wGYCADlAZIIAOcBjAgA5QGACADrAfoHAO0B8AcA6wHqBwDxAeIHAPMB2AcA8QHOBwD1AcgHAPkBvgcA+QG2BwD5AaoHAP0BpAcA/wGYBwD/AZIHAIMChgcAgQL+BgCHAvIGAIUC6gYAiQLiBgCJAtQGAIsCzAYAjQLCBgCNArgGAI8CrAYAkwKkBgCPApYGAJUCkAYAlQKCBgCXAvoFAJUC7AUAmQLiBQCbAtgFAJkCzgUAmwLABQCfArYFAJ0CqgUAnwKgBQChApQFAJ8CiAUAowL+BAChAvAEAKUC5gQApQLaBAClAswEAKUCxAQApwK0BACnAqoEAKcCngQAqwKQBACnAoYEAKsC+gMAqQLqAwCtAuIDAKkC1AMArQLGAwCtAroDAKsCrgMArQKiAwCtApYDAK0ChgMArwL6AgCtAvACAK0C4AIArwLWAgCtAsYCALECugIAqwKwAgCxAp4CAK0ClAIArQKGAgCxAvoBAKsC6gEArwLgAQCvAtIBAKsCxAEArwK2AQCrAqoBAK0CnAEArQKQAQCrAoABAKsCdgCrAmYAqwJaAKkCTgCpAjwAqQI0AKkCIgCnAhYApQIMAKcCBQClAhEApQIdAKMCLQCjAjcAoQJHAKECUwChAmMAnwJtAJ0CewCdAokBAJsClwEAnQKlAQCXAq8BAJkCvwEAmQLNAQCVAtcBAJUC5wEAkwLxAQCRAoMCAJECiwIAkQKdAgCNAqUCAI0CtwIAiwLBAgCJAs0CAIcC3QIAiQLpAgCDAvMCAIUCgwMA/wGPAwCBAp0DAP8BpwMA/QG1AwD5AcEDAPsBzQMA9QHbAwD3AekDAPMB8QMA8QH/AwDvAY0EAO8BmQQA6wGjBADpAa8EAOkBvwQA5QHHBADlAdMEAN8B4QQA4QHtBADdAfUEANsBhQUA2QGNBQDXAZsFANMBpQUA0wGzBQDPAbkFAM0ByQUAzQHTBQDHAd0FAMcB5wUAxQH1BQDBAf0FAL8BiQYAvQGTBgC5AZ8GALkBpwYAswG1BgC1AbsGAK8BxwYArQHRBgCrAd0GAKkB4wYApQHxBgCjAfcGAJ8BgwcAnwGLBwCbAZUHAJcBnwcAlQGnBwCTAbEHAI8BuQcAjwHDBwCJAcsHAIcB1QcAhQHbBwCBAecHAH/tBwB79QcAef0HAHeHCABzjQgAcZcIAGubCABrpwgAaasIAGOzCABhuwgAXcMIAF3HCABZ0QgAU9UIAFPdCABP5QgATekIAEfvCABH9wgAQ/0IAD+BCQA9iQkAOYsJADeVCQAzlwkAL50JAC2jCQArqQkAJ6sJACGxCQAjtQkAG7sJABu9CQAXwwkAE8cJABHJCQANzwkAC9MJAAXTCQAF2wkAAdsJAALfCQAE4QkACuUJAAjpCQAQ6QkAEusJABTvCQAY8wkAGvEJACD1CQAg9QkAJPkJACj5CQAq+wkAMPsJAC79CQA2/QkAOP8JADj/CQBA/wkAPoEKAEb/CQBG/wkASrzprwYAlpeLFLnMrwYAobOMFJMIANsBkQgA2QGTCADXAZEIANMBlQgA0wGPCADPAZUIAM0BjwgAzQGTCADHAZEIAMcBjQgAwwGRCADBAY0IAMEBjQgAuwGLCAC5AYsIALkBiQgAtQGHCACxAYUIALEBhQgAqwGBCACtAYEIAKUB/wcApwH5BwCjAfsHAJ8B9wcAnQH1BwCbAfEHAJcB7wcAlQHtBwCRAekHAJEB5QcAiwHlBwCJAd0HAIkB3QcAgQHZBwCDAdUHAH/RBwB5zQcAecsHAHfFBwBxvwcAb78HAG23BwBptQcAZ68HAGOrBwBhpQcAX6MHAFmbBwBXlwcAVZEHAFGNBwBNhQcATYMHAEf9BgBF9QYAQ/EGAD3pBgA95QYAN98GADfZBgAx0QYAL8sGAC3FBgAnvwYAJ7kGACGvBgAhqwYAG6UGABmbBgAXlQYAEY8GABGFBgALgQYACfkFAAXvBQAD6QUAAeMFAATXBQAG0wUACssFAArBBQASuQUAELEFABipBQAYowUAHpcFAB6RBQAihwUAJoEFACr1BAAq7QQAMOUEADTdBAA00QQAOMsEADzDBABAtQQAQrEEAESjBABKnQQASpUEAE6HBABS/wMAVPcDAFjtAwBa4wMAXtsDAGLNAwBixwMAaLsDAGizAwBupwMAcJ8DAHKTAwB0iQMAeoEDAHz3AgB+6QIAggHhAgCCAdkCAIgBywIAigHBAgCMAbkCAJABrQIAkgGjAgCWAZkCAJgBiwIAmgGFAgCcAfkBAKIB7QEAogHjAQCkAdkBAKoBzwEAqgHBAQCuAbsBALABqwEAsgGlAQC0AZcBALoBjQEAuAGDAQC+AXcAwAFtAMIBYwDCAVUAyAFNAMgBQQDMATcAzgErANABHwDSARcA1AELANgBAADaAQoA2gEWAN4BIADgASoA4gE4AOQBPgDmAU4A6AFWAOoBYgDsAWwA8AF2AO4BhAEA9AGMAQD0AZgBAPYBogEA+AGuAQD4AbgBAP4BxAEA/AHMAQD+AdoBAIIC4gEAhALsAQCCAvoBAIYCggIAiAKQAgCIApYCAIwCogIAjAKuAgCMArYCAJACwgIAkgLOAgCQAtQCAJQC5AIAlALoAgCWAvgCAJgC/gIAlgKKAwCcApIDAJoCoAMAngKoAwCaArADAKACvAMAoALGAwCgAtADAKAC2AMApALkAwCiAuwDAKQC9gMApgKABACmAooEAKgCkAQApgKeBACoAqQEAKgCsAQArAK4BACqAr4EAKoCzAQArALUBACqAtoEALAC5gQAqgLsBACwAvgEAKwC/gQAsAKIBQCuApIFALAClgUArgKiBQCwAqgFALACtAUArgK4BQCyAsIFALACygUAsgLSBQCuAtoFALAC4AUAsgLqBQCwAvAFALAC+AUAsAKABgCyAogGAK4CjAYAsAKYBgCuApwGALACogYAsAKsBgCuArAGAKwCugYAsAK8BgCsAsgGAK4CygYArALSBgCqAtoGAKwC3gYArALkBgCoAuwGAKoC8AYAqAL2BgCoAvwGAKYChAcApgKEBwCoApAHAKICkAcApAKYBwCiApwHAKQCogcAngKmBwCiAqoHAJwCsgcAoAKyBwCaAroHAJwCvgcAnALCBwCWAsYHAJoCyAcAlALQBwCWAtAHAJQC1gcAkgLaBwCQAtwHAJAC4AcAjgLkBwCMAuYHAIwC6gcAiALuBwCKAu4HAIQC9AcAhgL0BwCCAvgHAIIC+gcAgAL+BwD8Af4HAP4BgAgA+AGECAD6AYQIAPYBhggA9gGICADyAYoIAPABjAgA7gGMCADuAY4IAOwBjggA6AGQCADmAZAIAOQBkggA5AGSCADgAZIIAN4BlAgA3AGSCADaAZQIANgBkggA1AGWCADUAZAIANABlggAzgGQCADOAZQIAMgBkggAyAGOCADEAZIIAMIBjggAwgGOCAC8AYwIALoBjAgAugGKCAC2AYgIALIBhggAsgGGCACsAYIIAK4BgggApgGACACoAfoHAKQB/AcAoAH4BwCeAfYHAJwB8gcAmAHwBwCWAe4HAJIB6gcAkgHmBwCMAeYHAIoB3gcAigHeBwCCAdoHAIQB1gcAgAHSBwB6zgcAeswHAHjGBwBywAcAcMAHAG64BwBqtgcAaLAHAGSsBwBipgcAYKQHAFqcBwBYmAcAVpIHAFKOBwBOhgcAToQHAEj+BgBG9gYARPIGAD7qBgA+5gYAOOAGADjaBgAy0gYAMMwGAC7GBgAowAYAKLoGACKwBgAirAYAHKYGABqcBgAYlgYAEpAGABKGBgAMggYACvoFAAbwBQAE6gUAAuQFAAPYBQAF1AUACcwFAAnCBQARugUAD7IFABeqBQAXpAUAHZgFAB2SBQAhiAUAJYIFACn2BAAp7gQAL+YEADPeBAAz0gQAN8wEADvEBAA/tgQAQbIEAEOkBABJngQASZYEAE2IBABRgAQAU/gDAFfuAwBZ5AMAXdwDAGHOAwBhyAMAZ7wDAGe0AwBtqAMAb6ADAHGUAwBzigMAeYIDAHv4AgB96gIAgQHiAgCBAdoCAIcBzAIAiQHCAgCLAboCAI8BrgIAkQGkAgCVAZoCAJcBjAIAmQGGAgCbAfoBAKEB7gEAoQHkAQCjAdoBAKkB0AEAqQHCAQCtAbwBAK8BrAEAsQGmAQCzAZgBALkBjgEAtwGEAQC9AXgAvwFuAMEBZADBAVYAxwFOAMcBQgDLATgAzQEsAM8BIADRARgA0wEMANcBAADZAQkA2QEVAN0BHwDfASkA4QE3AOMBPQDlAU0A5wFVAOkBYQDrAWsA7wF1AO0BgwEA8wGLAQDzAZcBAPUBoQEA9wGtAQD3AbcBAP0BwwEA+wHLAQD9AdkBAIEC4QEAgwLrAQCBAvkBAIUCgQIAhwKPAgCHApUCAIsCoQIAiwKtAgCLArUCAI8CwQIAkQLNAgCPAtMCAJMC4wIAkwLnAgCVAvcCAJcC/QIAlQKJAwCbApEDAJkCnwMAnQKnAwCZAq8DAJ8CuwMAnwLFAwCfAs8DAJ8C1wMAowLjAwChAusDAKMC9QMApQL/AwClAokEAKcCjwQApQKdBACnAqMEAKcCrwQAqwK3BACpAr0EAKkCywQAqwLTBACpAtkEAK8C5QQAqQLrBACvAvcEAKsC/QQArwKHBQCtApEFAK8ClQUArQKhBQCvAqcFAK8CswUArQK3BQCxAsEFAK8CyQUAsQLRBQCtAtkFAK8C3wUAsQLpBQCvAu8FAK8C9wUArwL/BQCxAocGAK0CiwYArwKXBgCtApsGAK8CoQYArwKrBgCtAq8GAKsCuQYArwK7BgCrAscGAK0CyQYAqwLRBgCpAtkGAKsC3QYAqwLjBgCnAusGAKkC7wYApwL1BgCnAvsGAKUCgwcApQKDBwCnAo8HAKECjwcAowKXBwChApsHAKMCoQcAnQKlBwChAqkHAJsCsQcAnwKxBwCZArkHAJsCvQcAmwLBBwCVAsUHAJkCxwcAkwLPBwCVAs8HAJMC1QcAkQLZBwCPAtsHAI8C3wcAjQLjBwCLAuUHAIsC6QcAhwLtBwCJAu0HAIMC8wcAhQLzBwCBAvcHAIEC+QcA/wH9BwD7Af0HAP0B/wcA9wGDCAD5AYMIAPUBhQgA9QGHCADxAYkIAO8BiwgA7QGLCADtAY0IAOsBjQgA5wGPCADlAY8IAOMBkQgA4wGRCADfAQ=="]);var dd={routes:{walk:{way:132339790,metres:807.54,bankM:4.24},market:{way:132410098,metres:301.97,bankM:12.85},park:{way:132417432,metres:937.38,bankM:230.31},bike:{way:132418206,metres:471.67,bankM:27.06},drive:{way:257069423,metres:1495.82,bankM:17.86},alley:{way:1086988701,metres:836.36,bankM:19.89},shore:{way:1091007360,metres:766.56,bankM:4.28},cat:{hull:[18.5,7.6],metres:2487.08,bankM:372.06},launch:{hull:[10.4,4],metres:2041.84,bankM:178.09}}};function fd(i,e,t=!1,n=!1){let s=[];for(let r of["o","s"]){let a=e[r+"p"],o=e[r+"a"],A=e[r+"i"];if(!a||!o||!A)continue;let l=c=>[i.cx+(a[c]+a[c+4])/32,(a[c+1]+a[c+5])/32,i.cz+(a[c+2]+a[c+6])/32,a[c+3]/4],h=-1,u;for(let c=0;c+5<A.length;c+=3){let d=A[c+2],m=d*4,g=o[m],f=o[m+3];if((n?g!==17&&g!==28&&g!==29:t?g!==35||f!==0:g<30||g>32||f>=250)||A[c]!==d+1||A[c+1]!==d+3||A[c+3]!==d||A[c+5]!==d+2||o[m+1]!==0||o[m+5]!==255)continue;h!==d&&(u={kind:g,info:f,bridge:r==="s",width:o[m+2]/4,points:[l(m)]},s.push(u));let p=l(m+8),v=u.points.at(-1);if(p[3]<=v[3]){let _=Math.hypot(p[0]-v[0],p[2]-v[2]);_>0&&(p[3]=v[3]+_,u.points.push(p))}else u.points.push(p);h=d+2,c+=3}}return s.filter(r=>r.points.length>1)}var fc=[.1,.06,.05,.05,.08,.2,.46,.78,.84,.66,.58,.6,.64,.64,.7,.8,.9,.92,.76,.58,.46,.38,.28,.18];function pd(i,e){let t=Math.floor(i);return(fc[t]+(fc[(t+1)%24]-fc[t])*(i-t))*([0,6].includes(e)?.78:1)}function md(i){let e=0;return i.map(([t,n,s],r)=>(r&&(e+=Math.hypot(t-i[r-1][0],s-i[r-1][2])),[t,n,s,e]))}function On(i,e){let t=0,n=i.length-1;if(e<i[t][3]||e>i[n][3])return;for(;n>t+1;){let d=t+n>>1;i[d][3]<=e?t=d:n=d}let[s,r,a,o]=i[t],[A,l,h,u]=i[n],c=(e-o)/(u-o);return[s+(A-s)*c,r+(l-r)*c,a+(h-a)*c,u-o]}function $r(i){return i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),((i^i>>>16)>>>0)/4294967296}function gd({kind:i,info:e,width:t,points:n,bridge:s},r,a,o){let A=Math.max(1,e&15),l=(t-(i===31?1.6:i===32?2.4:2))/A,h=i===32?40:i===31?30:47,u=a*(i===30?.6:1);if(!(l<1.8))for(let c=0;c<A;c++){let d=e&16||c>=Math.floor(A/2)?1:-1,m=(c+.5-A/2)*l,g=e*131+c*37+i,f=(i===32?19:i===31?10:7)*(.9+.2*$r(g)),p=r*f*d+h*$r(g+9),v=n.at(-1)[3];for(let _=Math.floor((n[0][3]-p)/h);_*h+p<v;_++){if($r(_+g*101)>=u)continue;let E=(_+.25+.5*$r(_-g))*h+p;if(E<n[0][3]||E>=v)continue;let[M,x,b]=On(n,E),S=On(n,Math.max(n[0][3],E-1.6)),I=On(n,Math.min(v,E+1.6)),D=I[0]-S[0],U=I[2]-S[2],V=Math.hypot(D,U);V<.1||o(M-m*U/V,x,b+m*D/V,d*D,d*(I[1]-S[1]),d*U,$r(_+g*59),s)}}}var pn=Object.fromEntries(Object.entries(ud).map(([i,e])=>{let t=md(e);return[i,{id:i,points:t,length:t.at(-1)[3],...dd.routes[i]}]})),vd=(i,e)=>(i%e+e)%e;function pc(i,e,t=0,n=1.6){let s=On(i.points,e),r=On(i.points,Math.max(0,e-n)),a=On(i.points,Math.min(i.length,e+n)),o=a[0]-r[0],A=a[2]-r[2],l=Math.hypot(o,A),h=o/l,u=A/l;return{s:e,x:s[0]-t*u,y:s[1],z:s[2]+t*h,dx:h,dz:u,dy:(a[1]-r[1])/l}}var js=8.6,fA=153,ta=(pn.drive.length-fA-6)/js,mc=i=>pc(pn.drive,fA+Math.min(i,ta)*js,1.66,1.47),Jn={launch:["boats",78,146,23,14],cat:["boats",115,223,22,25],walk:["walkers",47,131,29,4],bike:["bikes",62,82,28,5.6],drive:["cars",71,76,25,9],park:["walkers",50,290,29,6],shore:["walkers",52,123,30,6]},na=["boats","walkers","bikes","cars"];function gc(i){let e=new Date(i+108e5),t=e.getUTCMonth();return{day:e.getUTCDay(),winter:t===11||t<2}}var xi={launch:[6.5,.103],cat:[4.8,.185]},vc=(i,e)=>ea(i,e),xd=(i,e,t=0,n=!1,s=0)=>N2(i,e,t,n,s);function ea(i,e){let t=pn[i],n=t.hull[0]*.23,s=d=>On(t.points,vd(d,t.length)),[r,a,o]=s(e),A=s(e-n),l=s(e+n),h=l[0]-A[0],u=l[2]-A[2],c=Math.hypot(h,u);return{x:r,y:a,z:o,s:vd(e,t.length),dx:h/c,dz:u/c}}function N2(i,e,t,n,s){let r=pn[i].hull[0]*.39,a=ea(i,e-r),o=ea(i,e+r),A=Math.min(1,Math.hypot(a.dx-o.dx,a.dz-o.dz));return xi[i][0]*(1-.62*A)*(1-t*.16-(n?.12:0)-s*.1)}function yd(){let i=new Nn,e="#fff0d3",t="#10384c",n="#1a4657";oc(i,10,3.8,1.12,t,.08,.32),i.box(0,1.09,.65,3.76,.17,8.52,e,{tz:.32}).box(0,1.26,.5,2.95,.81,4.75,"#df602e",{tz:.28}).box(0,2.06,.5,2.89,1.13,4.39,n,{glow:1,tx:.28,tz:.62}).box(0,3.19,.47,3.16,.19,4.63,e).box(0,3.38,.2,.1,1.35,.1,t).box(0,4.66,.2,.19,.16,.17,e,{glow:7});for(let s of[-1,1]){i.box(1.5*s,3.39,-1.46,.16,.16,.23,e,{glow:s>0?5:4});for(let r=-1;r<=2;r+=1)i.box(1.42*s,2,r,.085,1.18,.094,e);for(let r=-2;r<=4;r+=1.3)i.box(1.86*s,.6,r,.13,.69,.21,"#192832");i.box(s*1.78,1.26,3.6,.07,.63,.08,e),i.box(s*1.78,1.88,3.6,.07,.07,2.37,e)}return i.build()}function _d(){let i=new Nn,e="#fff9e7",t="#18a9af",n="#105272",s="#ceddda",r="#eeb04a";for(let a of[-1,1]){let o=i.p.length;oc(i,18,1.66,1.26,n,0,.26);for(let A=o;A<i.p.length;A+=3)i.p[A]+=2.77*a;i.box(2.77*a,1.23,.9,1.65,.18,16.1,t,{tz:.33}).box(a*3.47,1.4,.95,.1,.79,15.25,e).box(3.47*a,1.92,.93,.067,.067,15.23,s).box(3.47*a,2.27,.93,.077,.077,15.23,s);for(let A=-6.6;A<8.6;A+=1.36)i.box(a*3.46,1.43,A,.068,.92,.07,s);for(let A=-3;A<7.6;A+=2.53)i.box(a*3.14,1.55,A,.11,2.39,.11,e);for(let A=0;A<6;A++)for(let l=0;l<3;l++){let h=a*(.87+.82*l),u=-1.05+A*1.21;i.box(h,1.52,u,.51,.46,.54,n).box(h,1.95,u,.67,.15,.57,A%2?t:r).box(h,1.94,u+.27,.66,.68,.12,A%2?t:r),(A*3+l+(a===1?2:0))%4===0&&i.box(h,2.1,u,.41,.54,.32,["#e6633b","#26608c",e][l],{tx:.05}).box(h,2.64,u,.24,.25,.23,"#d7a076").box(h,2.84,u,.25,.085,.26,n)}i.box(a*3.18,4.14,-3,.12,.17,.22,e,{glow:a>0?5:4});for(let A=-4;A<=8;A+=2.9)i.box(a*3.61,.71,A,.18,.87,.27,"#273b48")}i.box(0,1.33,.75,6.99,.23,15.94,e,{tz:.67}).box(0,1.55,.75,6.81,.06,15.68,"#b88352",{tz:.71}).box(0,1.61,-4.2,3.54,1.06,3.77,e,{tx:.16}).box(0,2.67,-4.13,3.35,1.26,3.48,"#18516b",{glow:1,tx:.2,tz:.48}).box(0,3.93,-4.04,3.64,.2,3.89,e).box(0,4.13,-4,.15,2.18,.15,n).box(0,5.63,-4,1.19,.25,.3,e).box(0,6.31,-4,.17,.19,.17,e,{glow:7});for(let a=-1;a<=1;a++)i.box(a*2.15,3.87,2.18,2.15,.22,10.66,a===0?e:t,{tx:.14});for(let a=-1;a<=1;a++)i.box(a*1.51,2.63,-5.69,.097,1.31,.45,e);for(let a=-3;a<=3;a+=1.5)i.box(a,1.58,8.52,.07,.74,.07,s);return i.box(0,2.27,8.52,6.95,.072,.07,e),i.build()}function bd(i,e){let[t,n]=pn[e].hull,s=new _t,r=[],a=[],o=[];for(let h=0;h<=22;h++)for(let u=0;u<4;u++){let c=h*4+u;h&&!(u%2)&&r.push(c-4,c-3,c,c,c-3,c+1),a.push(0,0,0),o.push(.63,.9,.98,(1-h/22)**1.4*(u===0||u===3?.08:.69))}let A=new ut(a,3);s.setIndex(r),s.setAttribute("position",A),s.setAttribute("color",new ut(o,4));let l=new ot(s,new Fi({transparent:!0,side:Qt,vertexColors:!0,depthWrite:!1}));return l.frustumCulled=!1,l.renderOrder=35,i.add(l),(h,u,c)=>{if(l.visible=c,!!c){l.material.opacity=.78-.54*u;for(let d=0;d<=22;d++){let m=ea(e,h-t*(.36+d*.059));for(let g=0;g<4;g++){let f=n*(g<2?-1:1)*(.35+d*.032+(g===0||g===3?.28:0)+.054*Math.sin(h*.53+d*1.85+g));A.setXYZ(4*d+g,m.x-m.dz*f,m.y+.085,m.z+m.dx*f)}}A.needsUpdate=!0}}}var O2=["walk","bike","alley","park","market","shore"].map(i=>pn[i]),Q2=2*Math.PI;function k2(i,e,t){let n=i.points,s=1/0,r=0,a=0,o=0;for(let A=1;A<n.length;A++){let[l,,h,u]=n[A-1],[c,,d,m]=n[A],g=c-l,f=d-h,p=Math.max(0,Math.min(1,((e-l)*g+(t-h)*f)/(m-u)**2)),v=Math.hypot(e-l-g*p,t-h-f*p);v<s&&(s=v,r=u+p*(m-u),a=l+g*p,o=h+f*p)}return{at:r,dist:s,nx:a,nz:o}}function Ed(i,e,t){let n=On(i.points,e),s=On(i.points,Math.max(0,e-1.6)),r=On(i.points,Math.min(i.length,e+1.6)),a=Math.hypot(r[0]-s[0],r[2]-s[2])||1,o=(r[0]-s[0])/a,A=(r[2]-s[2])/a;return{x:n[0]-A*t,y:n[1],z:n[2]+o*t,dx:o,dz:A,s:e}}function z2(i,e){let t=Math.PI*e,n=i.length-2*e,s=n+t,r=s*2;function a(o){o=(o%r+r)%r;let A=o<s?1:-1,l=o%s;if(l<=n){let m=Ed(i,A>0?e+l:i.length-e-l,A*e);return m.dx*=A,m.dz*=A,m}let h=Ed(i,A>0?i.length-e:e,0),u=(l-n)/e,c=Math.cos(u)*A,d=Math.sin(u)*A;return{s:h.s,y:h.y,x:h.x+e*(d*h.dx-c*h.dz),z:h.z+e*(d*h.dz+c*h.dx),dx:c*h.dx+d*h.dz,dz:c*h.dz-d*h.dx}}return{at:a,length:r,offset:(o,A)=>k2(i,o,A).at-e}}var xc=[.1,.05,.03,.02,.025,.06,.16,.29,.45,.53,.65,.72,.83,.85,.8,.82,.9,1,1,.91,.76,.55,.35,.19];function Md(i,e,t,n){let s=(i%24+24)%24,r=Math.floor(s),a=xc[r]+(xc[(r+1)%24]-xc[r])*(s-r);return Math.min(1,a*((e===0||e===6)&&s>9&&s<20?1.19:1)*(n?t?.12:.69:1)*(t&&s<7?.38:1))}function wd(){let i=[];for(let[e,t]of O2.entries()){let n=t.id==="bike",s=z2(t,n?.49:.33),r=n?3.55:1.23+.18*Math.sin(e*3.4),a=Math.floor(s.length/(n?44:t.id==="walk"?7.5:12)),o=Array.from({length:a},(A,l)=>{let h=(l*43+e*71+17)%113/113;return{offset:(l+.24*Math.sin(l*84.84+e))*s.length/a,seed:h,threshold:(l*.61803399+e*.17+.21)%1,phase:h*Q2}});i.push({id:t.id,bike:n,route:s,speed:r,slots:o,base:!1})}return i}function Cd(i,e){let t=e.bp,n=e.bi,s=new Map;if(!t||!n)return()=>{};let r=a=>Math.max(0,Math.min(31,Math.floor((a+8e3)/500)));for(let a=0;a<n.length;a+=3){let o=n[a]*4,A=n[a+1]*4,l=n[a+2]*4,h=r(Math.min(t[o],t[A],t[l])),u=r(Math.max(t[o],t[A],t[l])),c=r(Math.min(t[o+2],t[A+2],t[l+2])),d=r(Math.max(t[o+2],t[A+2],t[l+2]));for(let m=h;m<=u;m++)for(let g=c;g<=d;g++){let f=m+g*32;s.has(f)||s.set(f,[]),s.get(f).push(a)}}return(a,o)=>{let A=(a-i.cx)*16,l=(o-i.cz)*16;for(let h of s.get(r(A)+32*r(l))||[]){let u=4*n[h],c=4*n[h+1],d=4*n[h+2],m=A-t[u],g=l-t[u+2],f=t[c]-t[u],p=t[c+2]-t[u+2],v=t[d]-t[u],_=t[d+2]-t[u+2],y=f*_-p*v;if(!y)continue;let E=(m*_-g*v)/y,M=(g*f-m*p)/y;if(E>=-1e-6&&M>=-1e-6&&E+M<=1.000001)return(t[u+1]+E*(t[c+1]-t[u+1])+M*(t[d+1]-t[u+1]))/16}}}function Sd(i,e,t){let{op:n,oa:s,oi:r}=e;if(!n||!r)return;let a=[],o=[],A=[],l=n.length/4;function h(u){let c=t(i.cx+n[u]/16,i.cz+n[u+2]/16);c!==void 0&&(n[u+1]=Math.round(c*16)+1)}for(let u=0;u<r.length;u+=3){let c=r[u+2],d=4*c;if(s[d]!==17&&s[d]!==28||r[u]!==c+1||r[u+1]!==c+3||r[u+3]!==c||r[u+4]!==c+3||r[u+5]!==c+2||s[d+1]!==0||s[d+5]!==255){A.push(r[u],r[u+1],r[u+2]);continue}let m=Math.ceil(Math.hypot(n[d+8]-n[d],n[d+10]-n[d+2])/48);for(let f=d;f<d+16;f+=4)h(f);let g=c;for(let f=1;f<m;f++){let p=l+a.length/4;for(let v of[d,d+4]){let _=x=>Math.round(n[v+x]+(n[v+8+x]-n[v+x])*f/m),y=_(0),E=_(2),M=t(i.cx+y/16,i.cz+E/16);a.push(y,M===void 0?_(1):Math.round(M*16)+1,E,_(3)),o.push(s[v],s[v+1],s[v+2],s[v+3])}A.push(g+1,p+1,g,g,p+1,p),g=p}A.push(g+1,c+3,g,g,c+3,c+2),u+=3}a.length&&(e.op=new Int16Array(n.length+a.length),e.op.set(n),e.op.set(a,n.length),e.oa=new Uint8Array(s.length+o.length),e.oa.set(s),e.oa.set(o,s.length),e.oi=l+a.length/4>65535?new Uint32Array(A):new Uint16Array(A))}var _c=i=>i.split(" ").map(e=>new ke("#"+e)),Id=_c("e75932 198e96 e5ac25 b04564 347eb6 f8ecda 7e9e45 a26040 455a7a"),V2=_c("263148 394a5f 46403d 536582"),H2=_c("eac19a c98760 d9a07b f3c99e"),Td=new ke("#ffffff"),G2=new ke("#323239"),yc=Math.PI*2;function W2(i){let e=new Nn,t=["#362920","#5b3826","#332c29","#99552b"][i];return e.box(0,-.07,0,.33,.32,.256,"#fff",{tint:1,tx:.035}).box(0,.239,0,.34,.28,.223,"#fff",{tint:1,tx:-.06}).box(0,.508,-.012,.29,.068,.206,"#fff",{tint:.83,tx:.077}).box(0,.54,-.015,.113,.108,.107,"#db9577"),e.lathe(0,-.035,[[.61,.064],[.68,.112],[.788,.116],[.84,.077]],["#eac19a","#c98760","#d9a07b","#f3c99e"][i],8),e.lathe(0,-.019,[[.75,.12],[.838,.119],[.868,.068],[.88,0]],t,8),i===1&&e.box(0,.59,.08,.19,.205,.08,t),i===2&&e.box(0,.815,-.05,.249,.075,.3,"#f9bf40",{tx:.048,tz:.088}),(i===0||i===2)&&e.box(0,.065,.167,.274,.36,.15,"#354554",{tx:.049}).box(0,.13,.245,.199,.085,.025,"#988058"),e.build()}function Y2(){let i=new Nn;return i.turn(Math.PI/2,()=>{for(let e=0;e<16;e++){let t=e*yc/16,n=(e+1)*yc/16;i.beam(.325*Math.cos(t),.325*Math.sin(t),.325*Math.cos(n),.325*Math.sin(n),0,.044,.042,"#202834"),e%2===0&&i.beam(0,0,.31*Math.cos(t),.31*Math.sin(t),0,.014,.017,"#abb8bf")}i.box(.28,-.022,0,.042,.044,.049,"#ffc251")}),i.build()}function X2(){let i=new Nn;return i.turn(Math.PI/2,()=>{for(let[e,t,n,s]of[[-.54,.345,-.15,.84],[-.54,.345,0,.35],[0,.35,-.15,.84],[-.15,.84,.38,.8],[0,.35,.38,.8],[.54,.345,.33,.95]])i.beam(e,t,n,s,0,.056,.055,"#cc5533")}),i.box(0,.84,.15,.154,.064,.26,"#262631").box(0,.92,-.337,.58,.045,.045,"#263039").box(0,.74,-.45,.07,.07,.09,"#f7f6ce",{glow:2}).box(0,.68,.39,.066,.059,.069,"#f63722",{glow:3}),i.build()}function Bd(i,e,t,n,s,r){let a=t-i,o=n-e,A=Math.max(.001,Math.hypot(a,o)),l=r*Math.sqrt(Math.max(0,s*s-A*A*.25))/A;return[(i+t)*.5-o*l,(e+n)*.5+a*l]}function Rd(i){let e=new cn,t=[];i.scene.add(e);let n=(v,_)=>{let y=new Vi(v,!1,e,()=>{},_);return t.push(y),y},s=[0,1,2,3].map(v=>n(W2(v),55)),r=n(X2(),64),a=n(Y2(),128),o=n(new zi().box(0,-.5,0,1,1,1,"#fff",{tint:1}).build(),2200),A=new ts(new Cr(1,10).rotateX(-Math.PI/2),new Fi({color:"#101829",transparent:!0,opacity:.47,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),180);A.frustumCulled=!1,A.count=0,e.add(A);let l=0,h=new qe,u=new qe,c=new qe,d=new qe;function m(v,_,y,E,M,x=0,b=1,S=1,I=1){let D=Math.cos(x),U=Math.sin(x);u.set(b,0,0,y,0,S*D,-I*U,E,0,S*U,I*D,M,0,0,0,1),v.add(c.multiplyMatrices(h,u),_,.5,0)}function g(v,_,y,E,M,x,b){m(o,b,v,(_+E)*.5,(y+M)*.5,Math.atan2(M-y,E-_),x,Math.hypot(E-_,M-y)+.025,x)}function f(v,_,y,E,M,x,b){let S=Math.floor(x*4),I=Id[Math.floor(x*Id.length)],D=V2[S],U=E?1:.92+.14*x;h.makeRotationY(Math.atan2(-v.dx,-v.dz)),E&&h.multiply(d.makeRotationX(y)),h.scale({x:U,y:U,z:U}).setPosition(v.x,_+.035,v.z);let V=M*yc/(E?4.7:1.42*U)+b,B=E?.918:.889+.021*Math.cos(2*V),z=E?.124:0;if(m(s[S],I,0,B,z,E?-.52:-.055),E){m(r,Td,0,0,0);for(let P of[-.54,.54])m(a,Td,0,.347,P,-M/.347)}for(let P of[-1,1]){let Q=V+(P<0?Math.PI:0),ee=Math.sin(Q),G=Math.max(0,Math.cos(Q)),K=E?.383+.176*Math.cos(Q):.096+.148*G,te=E?.035-.176*ee:-.336*ee+.07*G,[he,Me]=Bd(B,z,K,te,.447,1),N=P*(E?.134:.093);g(N,B,z,he,Me,.135,D),g(N,he,Me,K,te,.105,D),m(o,G2,N,K-.043,te-.045,0,.123,.091,.235);let R=B+(E?.395:.455),H=E?-.115:-.027,j=E?.948:R-.555+.07*ee*ee,Z=E?-.34:.225*ee-.086,[Ae,Ye]=Bd(R,H,j,Z,.306,-1);g(.211*P,R,H,Ae,Ye,.111,I),g(.211*P,Ae,Ye,j,Z,.09,I),m(o,H2[S],.211*P,j,Z,0,.086,.093,.092)}l<180&&(u.makeRotationX(E?0:y).scale({x:E?.4:.36,y:1,z:E?1:.48}),A.setMatrixAt(l++,c.multiplyMatrices(h,u)))}function p(){for(let v of t)v.flush();A.count=l,A.visible=l>0,A.visible&&(A.instanceMatrix.needsUpdate=!0),l=0}return{draw:f,flush:p}}function bc(i){let e=new zi,t=i?5.7:4.4;e.box(0,.1,0,1.66,.35,t-.5,"#27282a").box(0,.31,0,1.86,.59,t,"#fff",{tint:1,tx:.05,tz:.12}).box(0,.9,.09,1.77,i?1.09:.6,i?5.22:2.99,"#293b4d",{tx:.16,tz:i?.26:.85,dz:.12}).box(0,i?1.99:1.5,.21,1.61,.12,i?4.96:2.14,"#fff",{tint:1}),i&&e.box(0,.88,1.13,1.83,1.19,3.32,"#fff",{tint:1});for(let s of[-1,1]){for(let r of[-1,1])e.box(.86*s,0,r*(t/2-.87),.21,.56,.63,"#181e26");e.box(.63*s,.56,-t/2,.41,.19,.09,"#fff",{glow:2}).box(.69*s,.54,t/2,.37,.24,.1,"#d33928",{glow:3})}return e.build()}var ds=(i,e)=>Math.floor(i/1e3)+"_"+Math.floor(-e/1e3),Ec="edece6 b9c4cb 2c3742 c84c39 fffdf9 728593 437188 454543 e6bd56 a8adb0".split(" ").map(i=>new ke("#"+i)),q2=new ke("#ffab25"),J2=new ke("#d83729");function Dd(i,e,t,n,s){let{rig:r,city:a}=i,o=new cn,A=[],l=new Map,h=new Map,u=new Set,c=Object.fromEntries(na.map(ae=>[ae,!0])),d=new Dt,m=new k,g=new qe,f=new qe,p=(ae,oe)=>{let Be=new Vi(ae,!1,o,de=>i.casters.push(de),oe);return A.push(Be),Be},v=p(bc(!1),390),_=p(bc(!0),94),y={launch:p(yd(),1),cat:p(_d(),1)},E=Object.fromEntries(Object.keys(y).map(ae=>[ae,bd(o,ae)])),M=new ke("#ffffff"),x=Rd(i),b=wd(),S=new Set;i.scene.add(o);for(let ae of b){ae.key=ae.bike?"bikes":"walkers",ae.distance=0;for(let oe=0;oe<ae.route.length;oe++){let Be=ae.route.at(oe);S.add(ds(Be.x,Be.z))}}for(let[ae,,oe]of pn.drive.points)S.add(ds(ae,oe));a.onGroundTile=(ae,oe)=>{let Be=fd(ae,oe);for(let F of Be){let et=F.points,[it,tt,ce]=et[et.length>>1],pe=0;for(let[Ie,Ve,T]of et)pe=Math.max(pe,(Ie-it)**2+(Ve-tt)**2+(T-ce)**2);F.bounds=[it,tt,ce,Math.sqrt(pe)+F.width+5]}l.set(ae,Be);let de=ae.tx+"_"+ae.ty;if(S.has(de)){let F=Cd(ae,oe);Sd(ae,oe,F),h.set(de,F)}};let I=(ae,oe)=>h.get(ds(ae,oe))?.(ae,oe),D=(ae,oe,Be,de)=>(d.center.set(ae,oe,Be),d.radius=de,i.frustum.intersectsSphere(d)),U={value:0},V={value:0};for(let ae of["overlay","structure","farov"]){let oe=a.mats[ae];oe.uniforms.uMotionTime=U,oe.uniforms.uCarRadius=V,oe.uniforms.uCarCenter={value:r.focus},oe.fragmentShader=`uniform float uMotionTime,uCarRadius;uniform vec3 uCarCenter;
`+oe.fragmentShader.replaceAll("uTime*spd","uMotionTime*spd").replace("if(uTrafficOn>.5&&m>=30","if(uTrafficOn>.5&&distance(vW.xz,uCarCenter.xz)>=uCarRadius&&m>=30")}let B={drive:0};for(let ae in xi)B[ae]=xi[ae][1]*pn[ae].length;let z=ae=>xd(ae,B[ae],i.night,gc(e.snapshot.ms).winter,e.snapshot.wet),P="",Q=!1,ee=n.has("paused")?n.get("paused")==="1":t.matches,G=[1,2,4].includes(+n.get("pace"))?+n.get("pace"):1,K={},te=!1,he=null,Me,N="",R=!0,H=()=>m,j=()=>{R=!0,i.lightRevision++,s()};function Z(){P&&(Q&&r.snap({...r.pose}),r.follow=null,r.goal.x=r.pose.x,r.goal.z=r.pose.z,P="",Q=!1,he=null,r.minDist=20,j())}r.onFollowLost=Z;function Ae(){let ae=pc(pn.drive,fA+B.drive*js,0,26);return Math.atan2(ae.dx,-ae.dz)*180/Math.PI-3}let Ye=r.focusHeight;r.focusHeight=ae=>P&&Math.hypot(ae.x-m.x,ae.z-m.z)<30?m.y:Ye?.(ae);function ve(ae,oe){let Be=ae.distance+oe.offset,de=ae.route.at(Be);return de.y=ae.base?de.y:I(de.x,de.z)??a.height(de.x,de.z),de}function $e(){let ae=P,oe,Be;if(ae in xi)oe=vc(ae,B[ae]),Be=ae==="cat"?2.4:1.55,he={speed:z(ae)};else if(ae==="drive")oe=mc(B.drive),oe.y=I(oe.x,oe.z)??oe.y,Be=1,he={speed:js,gap:(ta-B.drive)*js};else{let de=b.find(F=>F.id===P);oe=ve(de,de.slots[0]),Be=1,he={speed:de.v??de.speed}}m.set(oe.x,oe.y+Be,oe.z)}function Ge(ae){if(!Object.hasOwn(Jn,ae))return;te=ae==="drive",r.follow=null,P=ae,Q=!0,c[Jn[ae][0]]=!0;let oe=P;if(oe in xi)B[oe]=xi[oe][1]*pn[oe].length;else if(ae==="drive")B.drive=0;else{let Be=b.find(de=>de.id===ae);Be.distance={walk:83,bike:52,park:41,shore:146}[ae]-Be.slots[0].offset}return $e(),r.minDist=20,j(),Ne()}function Ne(){let[,ae,oe,Be,de]=Jn[P],F=innerWidth/innerHeight,et=Math.max(ae,de/(.35*Math.max(.3,F)));return{x:m.x,z:m.z,dist:et,az:te?Ae():oe,tilt:Be}}function Ze(ae,oe,Be,de,F=.066,et=1){g.makeRotationY(Math.atan2(-de.dx*et,-de.dz*et)).multiply(f.makeRotationX(Math.atan2((de.dy||0)*et,Math.hypot(de.dx,de.dz)))).setPosition(de.x,de.y+F,de.z),ae.add(g,oe,Be,0)}function wt(ae,oe,Be,de,F,et,it,tt){(ae-r.focus.x)**2+(Be-r.focus.z)**2>=V.value**2||P==="drive"&&Math.hypot(Be-m.z,ae-m.x)<12||v.n+_.n>=(i.tier==="mini"?260:460)||!D(ae,oe,Be,4)||(tt||(oe=I(ae,Be)??oe),Ze(it>.91?_:v,Ec[Math.floor(it*Ec.length)],it,{x:ae,y:oe,z:Be,dx:de,dy:F,dz:et}))}function Lt(ae,oe){let Be=0,de=0;for(let F of[...b].sort((et,it)=>+(it.id===P)-+(et.id===P))){let et=F.id===P;if(!c[F.key]||i.mpp>.54&&!et)continue;let it=Md(J.uHour.value,ae,F.bike,oe)*Math.max(0,1-e.snapshot.wet*.45-e.snapshot.snow*(F.bike?1:.35));for(let tt of F.slots){let ce=et&&tt===F.slots[0];if(!ce&&(tt.threshold>it||Be>=(i.tier==="mini"?58:110)))continue;let pe=ve(F,tt);if(!u.has(ds(pe.x,pe.z))||!D(pe.x,pe.y+1,pe.z,2))continue;let Ie=F.bike?.54:.27,Ve=F.base?0:(I(pe.x+Ie*pe.dx,pe.z+Ie*pe.dz)??pe.y)-(I(pe.x-Ie*pe.dx,pe.z-Ie*pe.dz)??pe.y);x.draw(pe,pe.y+(F.base?.025:.063),Math.atan2(Ve,2*Ie),F.bike,F.distance+tt.offset,ce?.055:tt.seed,tt.phase),Be++,F.bike&&de++}}x.flush(),K.people=Be-de,K.bikes=de}function mt(ae){for(let oe in xi)c[Jn[oe][0]]&&(B[oe]+=ae*z(oe));P==="drive"&&(B.drive=Math.min(ta,B.drive+ae),B.drive===ta&&Z()),c.cars&&(U.value+=ae);for(let oe of b)if(c[oe.key]){let Be=(oe.distance+oe.slots[0].offset)%(oe.route.length/2);oe.v=oe.bike?1.14+(oe.speed-1.14)*Math.min(1,Math.max(0,Math.min(Be,pn.bike.length-Be)-1)/5):oe.speed,oe.distance+=ae*oe.v}}let Ct=!1;return i.beforeCamera=(ae,oe)=>{let Be=i.tier==="mini",de=document.body.dataset.ready==="true"&&!ee&&!document.hidden&&!Q&&na.some(it=>c[it]),F=Me==null?0:Math.min(.38,(oe-Me)/1e3);(Me==null||!de)&&(Me=oe);let et=!P&&i.mpp>.94;i.animateMotion=de,Ct=de&&oe-Me>=(et?Be?260:130:Be?65:29)&&i.skyReady(),Ct&&(mt(F*G),Me=oe),P&&($e(),!Q&&r.follow===H&&(r.focusY=m.y,te&&(r.pose.az=r.goal.az=Ae())))},i.onFrame.push((ae,oe)=>{let{winter:Be,day:de}=gc(e.snapshot.ms),F=J.uHour.value,et=pd(F,de)*(Be?.87:1)*(1-.24*e.snapshot.snow-.1*e.snapshot.wet),it=i.tier==="mini";Xr.set(m.x,m.y,m.z,P&&!Q?P==="drive"?2.8:1.55:0);let tt=[r.pose.x,r.pose.z,r.pose.az,r.pose.tilt,r.pose.dist,r.focus.y,i.canvas.width,i.canvas.height,a.built,a.pending,i.tier,F,Be,de,e.snapshot.wet,e.snapshot.snow].join("/");if(!R&&!Q&&N===tt&&(!Ct||i.mpp>3.7&&!P))return;R=!1,N=tt,Ct&&(i.lightRevision++,P&&(i.sDirty=!0)),u.clear();let ce=i.mpp<.72;V.value=ce?it?500:760:0,J.uTraffic.value=et,J.uTrafficOn.value=c.cars?1:0;for(let[pe,Ie]of l){if(pe.state!==2){l.delete(pe),h.delete(pe.tx+"_"+pe.ty);continue}if(!(!pe.objs[0]?.visible&&!(P&&pe.tx+"_"+pe.ty===ds(m.x,m.z)))&&(u.add(pe.tx+"_"+pe.ty),ce&&c.cars&&Math.abs(pe.cx-r.focus.x)<V.value+525&&Math.abs(pe.cz-r.focus.z)<V.value+525))for(let Ve of Ie)D(...Ve.bounds)&&gd(Ve,U.value,et,wt)}if(Q&&!r.fly&&(u.has(ds(m.x,m.z))||P in xi)&&!a.pending&&(Q=!1,r.focusY=m.y,r.startFollow(H),Me=oe,j()),P==="drive"&&u.has(ds(m.x,m.z))){let pe=mc(B.drive);pe.y=I(pe.x,pe.z)??pe.y,Ze(v,q2,.2,pe,.078)}K.boats=0;for(let pe of Object.keys(y)){let Ie=vc(pe,B[pe]),Ve=pn[pe].hull[0],T=c.boats&&D(Ie.x,Ie.y+1,Ie.z,Ve);E[pe](Ie.s,i.night,T&&i.mpp<1.6),T&&(Ze(y[pe],pe==="cat"?Ec[6]:J2,.48,Ie,0),K.boats++)}Lt(de,Be),Object.assign(K,{cars:v.n+_.n,density:et,winter:Be,clock:U.value});for(let pe of A)pe.flush()}),t.addEventListener("change",()=>{ee=t.matches,j()}),{manual(){te=!1},state:c,view:Ge,framing:Ne,stop:Z,stats:K,aim:m,times:B,get trip(){return he},get active(){return P},get waiting(){return Q},get paused(){return ee},get pace(){return G},toggle(ae){c[ae]=!c[ae],P&&Jn[P][0]===ae?Z():j()},speed(ae){G=ae,j()},pause(){ee=!ee,Me=void 0,j()}}}var Rt=i=>document.querySelector(i),pA=i=>[...document.querySelectorAll(i)],$s=(i,e)=>document.documentElement.lang==="ru"?i:e,K2={boats:["Суда","Boats"],trains:["Поезда","Trains"],cars:["Машины","Cars"],walkers:["Пешком","Walkers"],bikes:["Вело","Bikes"],drive:["По дороге","On the road"],walk:["Прогулка","Walk"],bike:["Велосипед","Cycling"],park:["Улицы","Streets"],shore:["У реки","Riverside"],launch:["Катер","Motorboat"],cat:["Катамаран","Catamaran"],train:["Электричка","Electric train"],motion:["Движение","Motion"],pause:["Пауза","Pause"],resume:["Продолжить","Resume"],layers:["Слои","Layers"],sim:["Симуляция","Simulation"],follow:["Следовать за объектом","Follow a subject"],stop:["Выйти из слежения","Stop following"],speed:["Скорость","Speed"],close:["Закрыть","Close"],reset:["Вернуться к объекту","Centre on subject"],more:["Сменить маршрут","Change route"]},Vt=i=>$s(...K2[i]),Z2={boats:"M12 3v3M6 11V6h12v5M3 13l9-4 9 4-3 5M3 13l3 5M12 9v8M2 20q2 2 5 0t5 0 5 0 5 0",trains:"M5 15V6q0-3 3-3h8q3 0 3 3v9q0 3-3 3H8q-3 0-3-3Zm0-5h14m-7-7v7m-4 4h.3m7.4 0h.3m-8 4-3 3m11-3 3 3M8 20h8",cars:"M4 17v3m16-3v3M5 10l2-5h10l2 5M3 10h18v7H3zm3 3h2m8 0h2",walkers:"M15 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M5 13l2-4 5-1 3 4 4 1m-7-5-2 6 5 2 1 5m-6-7-1 4-4 3",bikes:"M8.8 16a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0Zm13.5 0a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0ZM5 16l5-8h6l-4 8H5m7 0L8 5H6m13 11L15 4h-3",pause:"M9 5v14m6-14v14",resume:"M7 4l12 8-12 8Z",close:"M6 6l12 12M6 18 18 6",arrow:"m9 6 6 6-6 6",down:"m6 9 6 6 6-6",reset:"M8 4H4v4m12-4h4v4M8 20H4v-4m12 4h4v-4M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"},ii=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(i==="pause"?3:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+Z2[i]+'"/></svg>';function fs(i,e){i.setAttribute("aria-label",e),i.title=e}function Fd(i,e,t,n,s,r,a){let o=Rt("#move"),A=Rt("#moveopen"),l=Rt("#ridebar");o.innerHTML='<div class="row"><strong id="movetitle"></strong><button id="movex">'+ii("close")+'</button></div><div id="playback"><button id="freeze"></button>'+[1,2,4].map(p=>'<button data-pace="'+p+'">'+p+"×</button>").join("")+'</div><div id="layerlist"></div><h3 id="choices"></h3><div id="rides"></div><p id="movecopy"></p>',l.innerHTML='<button id="ridepause"></button><button id="ridemenu"><strong></strong><span></span></button><button id="refocus">'+ii("reset")+'</button><button id="exitride">'+ii("close")+"</button>";for(let p of na){let v=document.createElement("button");v.dataset.layer=p,v.innerHTML=ii(p)+"<span></span>",v.onclick=()=>h.toggle(p),Rt("#layerlist").append(v)}for(let[p,[v]]of Object.entries(Jn)){let _=document.createElement("button");_.dataset.ride=p,_.innerHTML=ii(v)+"<span></span>"+ii("arrow"),_.onclick=()=>d(p),Rt("#rides").append(_)}let h=Dd(i,e,t,n,f);function u(){o.hidden=!0,A.setAttribute("aria-expanded","false"),document.body.classList.remove("moving-menu")}function c(){e.hide(),o.hidden=!1,o.scrollTop=0,A.setAttribute("aria-expanded","true"),document.body.classList.add("moving-menu")}function d(p,v=!1){u(),e.hide();let _=h.view(p);s(_,v)}function m(){if(!h.active)return;let p=Rt("#ridemenu span"),v=h.trip,_=h.waiting?$s("Переход…","Moving…"):h.paused?Vt("pause"):v.halt?$s("Стоянка","Stopped")+" · "+Math.ceil(v.dwell)+$s(" с"," s"):Math.round(3.6*v.speed)+$s(" км/ч"," km/h");h.pace>1&&(_+=" · "+h.pace+"×");let y=Vt("sim")+" · "+_;p.textContent!==y&&(p.textContent=y)}function g(){let p=h.active,v=h.paused?"resume":"pause";A.hidden=!1,A.innerHTML=ii("walkers")+"<span>"+Vt("motion")+"</span>"+ii("down"),fs(A,Vt("motion")+" · "+Vt("sim")),Rt("#movetitle").innerHTML=Vt("motion")+" <small>"+Vt("sim")+"</small>",Rt("#choices").textContent=Vt("follow"),Rt("#movecopy").textContent=$s("Движение по линиям карты смоделировано. Расписание не учитывается. Перетащи карту, чтобы выйти.","Simulated traffic on mapped routes. No live timetable. Drag the map to stop following.");for(let _ of pA("[data-layer]"))_.querySelector("span").textContent=Vt(_.dataset.layer),_.setAttribute("aria-pressed",String(h.state[_.dataset.layer]));for(let _ of pA("[data-ride]"))_.querySelector("span").textContent=Vt(_.dataset.ride),_.setAttribute("aria-pressed",String(p===_.dataset.ride));for(let _ of pA("[data-pace]"))_.setAttribute("aria-pressed",String(h.pace===+_.dataset.pace)),fs(_,Vt("speed")+" "+_.textContent);Rt("#freeze").innerHTML=ii(v)+Vt(v),Rt("#ridepause").innerHTML=ii(v),fs(Rt("#ridepause"),Vt(v)),fs(Rt("#movex"),Vt("close")),fs(Rt("#exitride"),Vt("stop")),fs(Rt("#refocus"),Vt("reset")),fs(Rt("#ridemenu"),Vt("more")),o.setAttribute("aria-label",Vt("motion")),l.hidden=!p,document.body.classList.toggle("riding",!!p),p&&(Rt("#ridemenu strong").textContent=Vt(p),m())}function f(){h.active?n.set("ride",h.active):n.delete("ride"),h.active||h.paused!==t.matches?n.set("paused",h.paused?"1":"0"):n.delete("paused"),h.pace!==1?n.set("pace",h.pace):n.delete("pace"),g(),a()}for(let p of pA("[data-pace]"))p.onclick=()=>h.speed(+p.dataset.pace);return Rt("#freeze").onclick=Rt("#ridepause").onclick=()=>h.pause(),Rt("#movex").onclick=()=>{u(),A.focus({preventScroll:!0})},Rt("#exitride").onclick=()=>{h.stop(),r()},Rt("#refocus").onclick=()=>{let p=h.framing();i.rig.snap(p),i.rig.focusY=h.aim.y,i.rig.update(0)},Rt("#ridemenu").onclick=A.onclick=()=>{o.hidden?c():u()},document.addEventListener("pointerdown",p=>{!o.hidden&&!p.target.closest("#move,#moveopen,#ridemenu,#lang")&&u()}),document.addEventListener("keydown",p=>{p.key==="Escape"&&(o.hidden?h.active&&!e.open()&&!document.querySelector("#drawer").open&&(h.stop(),r()):u())}),i.onFrame.push(m),g(),{sim:h,start:d,hide:u,paint:g,get open(){return!o.hidden}}}var Ud=document.baseURI;function j2(){if(typeof Te<"u")return Te;let i=globalThis.process,e=i?.getBuiltinModule?.("node:fs"),t=i?.getBuiltinModule?.("node:url");if(!e||!t)throw new Error("The city file could not be read: this needs Node 20.19 or newer, or a Vite build.");let n=$2(),s=t.fileURLToPath(new URL(`../cities/${n}/city.json`,Ud));if(!e.existsSync(s))throw new Error(`No city "${n}": ${s} is missing. Set CITY to a folder under cities/.`);return ev(JSON.parse(e.readFileSync(s,"utf8")),n)}function $2(){if(typeof Te<"u")return Te.id;let i=globalThis.process,e=i?.env?.CITY;if(!e)try{let t=i?.getBuiltinModule?.("node:fs"),n=i?.getBuiltinModule?.("node:url");e=/^\s*CITY\s*=\s*['"]?([a-z0-9-]+)/m.exec(t.readFileSync(n.fileURLToPath(new URL("../.env",Ud)),"utf8"))?.[1]}catch{}if(e||="timashevsk",!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e))throw new Error(`CITY must be lowercase letters, digits and hyphens, not "${e}"`);return e}function ev(i,e){let t=o=>{throw new Error(`cities/${e}/city.json: ${o}`)};(!i||typeof i!="object")&&t("must hold one JSON object"),i.v!==1&&t(`"v" is ${JSON.stringify(i.v)}; this engine reads version 1`),i.id!==e&&t(`"id" is ${JSON.stringify(i.id)} but the folder is "${e}"`);for(let o of["name","title","region","description","tz"])(typeof i[o]!="string"||!i[o])&&t(`"${o}" is required`);let n=(o,A,l)=>typeof o=="number"&&o>=A&&o<=l;(!n(i.center?.lat,-90,90)||!n(i.center?.lon,-180,180))&&t('"center" needs lat and lon');let s=i.bounds??{};(!n(s.south,-90,90)||!n(s.north,-90,90)||!n(s.west,-180,180)||!n(s.east,-180,180)||s.south>=s.north||s.west>=s.east)&&t('"bounds" needs south < north and west < east'),(i.center.lat<s.south||i.center.lat>s.north||i.center.lon<s.west||i.center.lon>s.east)&&t('"center" must lie inside "bounds"');try{new Intl.DateTimeFormat("en",{timeZone:i.tz})}catch{t(`"tz" is not a time zone name: ${i.tz}`)}(!i.view?.open||!["x","z","dist","az","tilt"].every(o=>typeof i.view.open[o]=="number"))&&t('"view.open" needs x, z, dist, az and tilt');let r=o=>{try{return typeof o=="string"&&new URL(o).protocol==="https:"}catch{return!1}};i.units!==void 0&&i.units!=="us"&&i.units!=="metric"&&t('"units" is "us" or "metric"'),i.by!==void 0&&(typeof i.by?.name!="string"||!i.by.name||i.by.url!==void 0&&!r(i.by.url))&&t('"by" needs a name, and its "url" must be an https address'),i.home!==void 0&&!r(i.home)&&t('"home" must be an https address'),i.repo!==void 0&&!r(i.repo)&&t('"repo" must be an https address');let a=i.newsletter;return a!==void 0&&(!r(a?.action)||typeof a.label!="string"||!a.label||a.tag!==void 0&&!/^[a-z0-9-]+$/.test(a.tag)||a.credit!==void 0&&!(Array.isArray(a.credit)&&typeof a.credit[0]=="string"&&r(a.credit[1])))&&t('"newsletter" needs an https "action" and a "label"; "tag" is lowercase letters, digits and hyphens; "credit" is [text, https address]'),i.credit!==void 0&&typeof i.credit!="boolean"&&t('"credit" is true or false'),i.seasons!==void 0&&!["north","south","evergreen"].includes(i.seasons)&&t('"seasons" is "north", "south" or "evergreen"'),i}var In=j2();var Ld=In.center,$t=Math.PI/180;function er(i,e=Ld.lat,t=Ld.lon){let n=i/864e5-10957.5,s=(357.529+.98560028*n)*$t,r=280.459+.98564736*n,a=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*$t,o=(23.439-36e-8*n)*$t,A=((18.697374558+24.06570982441908*n)*15+t)*$t,l=(p,v)=>{let _=A-p,y=e*$t,E=Math.asin(Math.sin(y)*Math.sin(v)+Math.cos(y)*Math.cos(v)*Math.cos(_)),M=Math.atan2(-Math.sin(_),Math.tan(v)*Math.cos(y)-Math.sin(y)*Math.cos(_));return{alt:E/$t,az:(M/$t%360+360)%360}},h=(p,v)=>[Math.atan2(Math.sin(p)*Math.cos(o)-Math.tan(v)*Math.sin(o),Math.cos(p)),Math.asin(Math.sin(v)*Math.cos(o)+Math.cos(v)*Math.sin(o)*Math.sin(p))],u=218.316+13.176396*n,c=(134.963+13.064993*n)*$t,d=(93.272+13.22935*n)*$t,m=(u+6.289*Math.sin(c))*$t,g=5.128*Math.sin(d)*$t,f=(m-a)/(2*Math.PI)%1;return f<0&&(f+=1),{sun:l(...h(a,0)),moon:l(...h(m,g)),phase:f,illum:(1-Math.cos(f*2*Math.PI))/2}}var Pd=(i,e,t)=>t.set(Math.cos(i*$t)*Math.sin(e*$t),Math.sin(i*$t),-Math.cos(i*$t)*Math.cos(e*$t)),yi=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},mA=[{a:-20,sun:[0,0,0],sky:[.014,.021,.042],gnd:[.016,.014,.016],hor:[.02,.026,.046],zen:[.004,.008,.02]},{a:-11,sun:[0,0,0],sky:[.024,.035,.07],gnd:[.024,.023,.032],hor:[.06,.064,.115],zen:[.012,.022,.058]},{a:-5,sun:[.1,.055,.07],sky:[.085,.115,.215],gnd:[.05,.043,.055],hor:[.46,.27,.25],zen:[.05,.09,.22]},{a:-.5,sun:[2.1,.86,.36],sky:[.12,.165,.3],gnd:[.12,.085,.075],hor:[.95,.5,.3],zen:[.11,.2,.44]},{a:4,sun:[4.2,2.05,.92],sky:[.185,.235,.295],gnd:[.185,.135,.1],hor:[.98,.7,.49],zen:[.22,.36,.58]},{a:12,sun:[3.5,2.45,1.55],sky:[.31,.37,.46],gnd:[.22,.19,.17],hor:[.9,.8,.68],zen:[.28,.47,.7]},{a:28,sun:[2.95,2.48,1.92],sky:[.38,.46,.56],gnd:[.27,.245,.215],hor:[.8,.85,.88],zen:[.28,.51,.77]},{a:60,sun:[2.7,2.46,2.1],sky:[.45,.55,.66],gnd:[.3,.28,.25],hor:[.78,.86,.92],zen:[.26,.5,.78]}];function Nd(i,e,t){let{sun:n,moon:s,illum:r,phase:a}=er(i),o=n.alt,A=0;for(;A<mA.length-2&&mA[A+1].a<o;)A++;let l=mA[A],h=mA[A+1],u=Math.min(1,Math.max(0,(o-l.a)/(h.a-l.a))),c=z=>l[z].map((P,Q)=>P+(h[z][Q]-P)*u),d=Math.min(1,e.cloud??.25),m=yi(.55,1,d),g=Math.max(m,Math.min(1,(e.precipMmH??0)*.35)),f=c("sun"),p=c("sky"),v=c("gnd"),_=c("hor"),y=c("zen"),E=yi(-4,10,o),M=z=>z[0]*.3+z[1]*.59+z[2]*.11,x=(z,P,Q=1)=>{let ee=M(z);return z.map((G,K)=>(G+(ee*[.96,1,1.05][K]-G)*P)*Q)};Pd(Math.max(o,3.2),n.az,J.uSunDir.value);let b=1-g*.86;J.uSunCol.value.fromArray(x(f,g*.8,b));let S=1+g*.5*E;J.uSkyCol.value.fromArray(x(p,g*.75,S)),J.uGndCol.value.fromArray(x(v,g*.6,1+g*.25)),J.uHorizon.value.fromArray(x(_,g*.85,1-g*.2)),J.uZenith.value.fromArray(x(y,g*.85,1+g*.2*E));let I=.34*yi(9,1,o)*yi(-12,-4,o),D=x(_,g*.8+.1,.92-g*.12).map((z,P)=>z*(.72-I)+y[P]*(.28+I));J.uFogCol.value.fromArray(D);let U=e.visibilityM??16e3;J.uHaze.value=Math.min(.9,yi(9e3,400,U)*.85+(e.wx==="fog"?.15:0)),J.uFogDen.value=16e-6+yi(12e3,500,U)*22e-5+g*8e-6,Pd(s.alt,s.az,J.uMoonDir.value),J.uMoon.value=yi(-2,12,s.alt)*r*(1-g*.9)*(1-E);let V=yi(3.5,-3.5,o+(g>.6?-2.5:0));J.uLamps.value=V,J.uNight.value=yi(0,-10,o),J.uCloud.value=d,J.uLeaf.value=t.leaf,J.uAutumn.value=t.autumn,J.uSpring.value=t.spring,J.uGrass.value=t.grass,J.uSnow.value=t.snow,J.uWet.value=t.wet,J.uWave.value=Math.min(1,(e.windMps??3)/13);let B=((e.windDir??230)+180)*$t;return J.uWind.value.set(Math.sin(B),-Math.cos(B)),{alt:o,night:J.uNight.value,sunAlt:o,phase:a}}var gA=In.id,ps=(i,e)=>document.documentElement.lang==="en"?e:i,Mc=[["Весна","Spring"],["Лето","Summer"],["Осень","Autumn"],["Зима","Winter"]],Od=new URLSearchParams(location.search);function Qd(i){let e=Od.get("date"),t=["spring","summer","autumn","winter"].indexOf(Od.get("season"));return aA(e)?e:t<0?i:rc(gA,t,+i.slice(0,4))}function kd(i,e=!1){let t=document.createElement("section");t.className="lc-calendar"+(e?" lc-paper":""),t.id="seasonCalendar",t.innerHTML='<div class="lc-site"><strong></strong><input type="date" min="2020-01-01" max="2099-12-31"></div><div class="lc-months"></div><small></small>';let n=document.createElement("style");n.textContent=`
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
 `,document.head.append(n),(e?document.querySelector("#presets,#modes"):document.querySelector("#weatherInfo")).after(t);let s,r=t.querySelector("input"),a=Mc.map((o,A)=>{let l=document.createElement("button");return l.type="button",l.dataset.season=["spring","summer","autumn","winter"][A],l.style.setProperty("--swatch",["#97c759","#418956","#db8a34","#99b9d1"][A]),l.onclick=()=>i(rc(gA,A,+s.slice(0,4))),t.querySelector(".lc-months").append(l),l});return r.onchange=()=>{aA(r.value)?i(r.value):r.value=s},(o,A,l)=>{s=o,r.value=o,r.setAttribute("aria-label",ps("Дата сцены","Scene date")),t.querySelector("strong").textContent=ps(...Ks[gA].name),a.forEach((u,c)=>{u.textContent=ps(...Mc[c]),u.setAttribute("aria-pressed",String(c===A.quarter))});let h=ps(...Mc[A.quarter]);return t.querySelector("small").textContent=ps("Сезонная модель · ","Season model · ")+ps("Сезон меняет дату, свет и листву.","Choosing a season changes date, light and foliage.")+(l?ps(" Выбор отключит «Сейчас»."," Selecting a date leaves Now mode."):""),Object.assign(t.dataset,{date:o,region:gA,quarter:A.quarter,leaf:A.leaf,grass:A.grass,flower:A.flower,autumn:A.autumn,snow:A.snow}),h+" · "+o.slice(8)+"."+o.slice(5,7)}}var zd=[[479.27,336.98,2],[473.69,372.23,2],[469.81,408.01,2],[463.41,443.35,2],[454.05,478.12,2],[443.89,512.64,2],[432.92,546.93,2],[420.58,580.67,2],[404.39,612.81,2],[386.4,643.94,2],[364.53,672.54,2],[343.64,701.84,2],[325.73,732.76,2],[315.34,767.2,2],[307.48,802.29,2],[301.97,837.87,2],[292.25,872.16,2],[275.3,903.86,2],[256.67,934.67,2],[240,966.58,2],[223.33,998.48,2],[-253.16,-1731.69,2],[-242.14,-1697.42,2],[-231.11,-1663.15,2],[-220.09,-1628.88,2],[-208.57,-1594.78,2],[-193.4,-1562.16,2],[-175.63,-1530.86,2],[-157.26,-1499.9,2],[-138.7,-1469.05,2],[-120.14,-1438.21,2],[-101.68,-1407.3,2],[-83.74,-1376.09,2],[-65.76,-1344.9,2],[-47.64,-1313.79,2],[-29.08,-1282.95,2],[-10.51,-1252.11,2],[8.06,-1221.27,2],[26.66,-1190.45,2],[45.34,-1159.67,2],[64.02,-1128.89,2],[82.69,-1098.12,2],[101.37,-1067.34,2],[120.04,-1036.56,2],[-347.02,-817.82,2],[-334.12,-851.25,2],[-317.51,-883.18,2],[-300.24,-914.77,2],[-282.97,-946.35,2],[-265.7,-977.94,2],[-248.43,-1009.53,2],[271.3,-1788,2],[263.92,-1752.77,2],[256.55,-1717.53,2],[249.17,-1682.29,2],[241.46,-1647.13,2],[233.43,-1612.04,2],[225.4,-1576.94,2],[216.39,-1542.1,2],[206.59,-1507.46,2],[196.79,-1472.82,2],[179.67,-1442.1,2],[156.3,-1414.71,2],[132.93,-1387.33,2],[98.26,-1418.48,2],[79.43,-1448.99,2],[63.77,-1481.27,2],[57.17,-1516.61,2],[48.57,-1551.56,2],[48.21,-1587.13,2],[51.53,-1622.98,2],[55.21,-1658.79,2],[53.65,-1693.84,2],[790.43,-1872.71,2],[764.27,-1847.97,2],[738.36,-1822.98,2],[712.88,-1797.55,2],[687.39,-1772.12,2],[661.91,-1746.69,2],[636.43,-1721.26,2],[610.95,-1695.84,2],[585.46,-1670.41,2],[559.91,-1645.05,2],[533.93,-1620.13,2],[507.94,-1595.22,2],[482.53,-1569.72,2],[457.34,-1544.01,2],[432.14,-1518.29,2],[406.94,-1492.58,2],[381.75,-1466.87,2],[356.55,-1441.16,2],[332.45,-1414.77,2],[327.06,-1379.35,2],[316.32,-1344.99,2],[302.27,-1311.95,2],[282.35,-1282.02,2],[259.69,-1254.04,2],[236.94,-1226.14,2],[215.67,-1197.14,2],[195.48,-1167.38,2],[177.74,-1136.06,2],[163.26,-1103.39,2],[163.03,-1067.61,2],[153.54,-1035.34,2],[-144.41,913.08,2],[-109.55,922.07,2],[-74.69,931.06,2],[-39.84,940.05,2],[-4.98,949.04,2],[29.88,958.03,2],[-169.38,1380.63,2],[-168.98,1344.63,2],[-168.41,1308.63,2],[-167.84,1272.64,2],[-167.27,1236.64,2],[-166.7,1200.65,2],[-166.14,1164.65,2],[-165.57,1128.66,2],[552.52,-596.33,2],[583.65,-578.52,2],[599.2,-547.26,2],[601.76,-515.9,2],[587.57,-482.82,2],[576.11,-448.69,2],[565.88,-414.23,2],[558.28,-379.04,2],[550.67,-343.85,2],[539.22,-309.74,2],[527.53,-275.69,2],[514.93,-241.98,2],[501.36,-208.64,2],[487.78,-175.29,2],[474.21,-141.95,2],[461.18,-108.41,2],[449.99,-74.19,2],[438.81,-39.97,2],[427.62,-5.75,2],[416.46,28.47,2],[405.77,62.85,2],[395.08,97.23,2],[384.4,131.6,2],[45.71,-219.52,2],[46.6,-255.47,2],[46.58,-291.47,2],[31.88,-319.64,2],[32.35,-355.64,2],[32.81,-391.64,2],[32.7,-427.62,2],[31.11,-463.59,2],[29.52,-499.55,2],[29.95,-535.54,2],[30.6,-571.54,2],[37.85,-606.51,2],[30.59,-641.48,2],[21.12,-676.21,2],[473.88,-469.45,2],[464.72,-434.64,2],[455.56,-399.82,2],[446.41,-365.01,2],[437.25,-330.19,2],[428.08,-295.38,2],[418.89,-260.57,2],[409.7,-225.76,2],[400.51,-190.96,2],[391.02,-156.23,2],[380.28,-121.88,2],[368.8,-87.76,2],[357.33,-53.64,2],[345.85,-19.52,2],[335.56,14.96,2],[326.31,49.75,2],[317.06,84.54,2],[307.8,119.33,2],[-507.32,800.36,2],[-471.4,802.75,2],[-435.53,805.68,2],[-399.74,809.57,2],[-363.99,813.8,2],[-328.3,818.5,2],[-292.6,823.19,2],[-256.91,827.89,2],[-221.03,830.4,2],[-185.06,831.88,2],[-149.09,833.36,2],[512.34,33.2,2],[545.22,18.79,2],[575.76,-.22,2],[684.42,-57.45,2],[648.94,-63.57,2],[613.52,-69.95,2],[578.41,-77.94,2],[543.31,-85.93,2],[509.68,-98.78,2],[441.88,-122.86,2],[407.38,-133.16,2],[372.87,-143.4,2],[338.32,-153.53,2],[303.75,-163.57,2],[268.98,-172.88,2],[234.2,-182.19,2],[199.42,-191.49,2],[-464.7,-401.4,2],[-433.05,-384.24,2],[-400.47,-369.01,2],[-367.43,-354.7,2],[-334.4,-340.4,2],[-301.34,-326.13,2],[-268.28,-311.9,2],[-235.21,-297.67,2],[-202.14,-283.43,2],[-21.57,131.48,2],[-56.36,122.26,2],[-91.16,113.01,2],[-125.95,103.76,2],[-160.74,94.51,2],[-195.53,85.26,2],[-117.91,375.57,2],[-151.91,363.73,2],[-185.91,351.89,2],[-219.9,340.05,2],[-253.9,328.22,2],[-559.07,427.16,2],[-524.27,436.39,2],[-489.48,445.61,2],[-454.68,454.84,2],[-419.88,464.06,2],[-385.08,473.29,2],[-350.28,482.51,2],[-568.58,359.37,2],[-533.05,365.14,2],[-497.51,370.91,2],[-462.08,377.22,2],[-426.85,384.63,2],[-391.62,392.04,2],[-356.36,399.33,2],[-321.1,406.58,2],[-542.47,190.56,2],[-508.06,201.13,2],[-473.49,211.19,2],[-438.83,220.9,2],[-404.16,230.6,2],[-369.49,240.31,2],[-334.95,250.42,2],[-301.02,262.43,2],[-158,-467.04,2],[-190.32,-482.89,2],[-222.65,-498.74,2],[-254.97,-514.59,2],[-287.3,-530.44,2],[-319.73,-546.05,2],[-352.42,-561.1,2],[-385.97,-574.05,2],[-359.85,-1164.32,2],[-324.07,-1160.34,2],[-288.29,-1156.35,2],[-252.51,-1152.36,2],[-219.07,-1157.31,2],[-185.29,-1167.8,2],[-152.01,-1180.97,2],[-130.18,-1209.11,2],[-109.46,-1238.56,2],[-88.75,-1268,2],[-68.03,-1297.44,2],[561.11,-1202.01,2],[525.58,-1196.19,2],[490.05,-1190.36,2],[802.04,592.39,2],[809.64,627.47,2],[802.09,662.28,2],[1378.84,32.15,2],[1389.93,-2.1,2],[1401.03,-36.35,2],[1412.12,-70.59,2],[1417.37,-105.94,2],[1427.01,-140.35,2],[1438.99,-174.3,2],[1450.98,-208.25,2],[1473.18,-230.15,2],[1474.29,-264.72,2],[1465.64,-299.02,2],[1476.22,-333.41,2],[1489.24,-366.97,2],[1502.26,-400.54,2],[1073.36,310.78,2],[1108.9,315.24,2],[1210.71,347.09,2],[1246.5,343.24,2],[1282.32,339.66,2],[1318.09,336.26,2],[1353.59,330.27,2],[1186.59,323.11,2],[1190.15,288.33,2],[1194.41,252.58,2],[1200.45,217.1,2],[1212.45,183.28,2],[-688.69,544.37,2],[-717.57,564.7,2],[-727.37,598.8,2],[-729.32,634.74,2],[-727.28,670.57,2],[-721.94,706.14,2],[-714.71,741.4,2],[-705.74,776.27,2],[-696.76,811.13,2],[-682.79,844.25,2],[-668.17,877.15,2],[-653.56,910.05,2],[-641.72,943.84,2],[-634.56,979.12,2],[-627.39,1014.4,2],[-620.35,1049.7,2],[-613.99,1085.14,2],[-607.63,1120.57,2],[-601.27,1156,2],[-593.66,1191.19,2],[-587.21,1226.56,2],[526.94,343.06,2],[561.44,353.33,2],[595.99,363.44,2],[630.63,373.25,2],[665.67,381.29,2],[701.61,381.97,2],[737.26,377.27,2],[772.78,371.46,2],[808.19,364.93,2],[843.59,358.4,2],[1046.98,436.98,2],[1011.81,429.3,2],[976,425.97,2],[940.11,423.17,2],[904.22,420.37,2],[869.86,412.09,2],[834.25,412.15,2],[800.11,402.04,2],[195.54,1315.68,2],[204.69,1280.86,2],[213.98,1246.08,2],[223.27,1211.3,2],[232.56,1176.52,2],[242.17,1141.83,2],[251.82,1107.14,2],[205.86,1069.97,2],[239.27,1083.38,2],[258.9,1049.24,2],[226.62,1033.29,2],[-472.23,-197.05,2],[-459.66,-230.75,2],[-450.26,-265.46,2],[-441.99,-300.5,2],[-433.39,-335.46,2],[265.6,-13.08,2],[258.23,22.06,2],[258.31,57.84,2],[275.22,89.38,2],[326.72,139.19,2],[359.63,153.1,2],[394.39,162.26,2],[427.03,175.62,2],[440.37,207.87,2],[448.23,243,2],[456.09,278.13,2],[470.68,310.82,2],[-184.22,-264.19,2],[-188.94,-228.5,2],[-193.65,-192.81,2],[-197.79,-157.05,2],[-201.59,-121.25,2],[-205.39,-85.45,2],[-209.26,-49.66,2],[-212.59,-13.82,2],[-215.72,22.05,2],[-218.93,57.9,2],[-222.24,93.75,2],[-227.45,129.32,2],[-236.17,164.24,2],[-245.35,199.05,2],[-254.9,233.76,2],[-264.45,268.47,2],[-273.19,303.39,2],[-282.88,338.04,2],[-293.63,372.4,2],[-312.44,441.9,2],[-322.1,476.58,2],[-334.11,510.47,2],[-369.75,348.8,2],[-359.41,314.32,2],[-349.65,279.67,2],[-331.76,209.94,2],[-323.49,174.9,2],[-315.16,139.88,2],[-304.73,105.43,2],[-553.02,517.76,2],[-559.36,482.32,2],[-565.68,446.88,2],[-578.83,339.95,2],[-577.59,303.97,2],[-576.35,267.99,2],[-573.68,232.09,2],[-549.95,165.63,2],[-545.57,129.91,2],[-406.8,309.24,2],[-441.67,300.32,2],[-476.57,291.47,2],[-511.51,282.81,2],[-546.45,274.14,2],[-195.05,193.38,2],[-160.47,203.39,2],[-125.89,213.41,2],[-91.31,223.42,2],[-56.73,233.44,2],[-147.02,425.38,2],[-180.9,413.22,2],[-214.78,401.06,2],[-248.67,388.9,2],[-298.83,535.57,2],[-262.83,535.32,2],[-234.04,524.95,2],[255.35,78.96,2],[230.86,104.51,2],[220.73,139.06,2],[210.6,173.61,2],[200.48,208.15,2],[190.35,242.7,2],[180.22,277.24,2],[169.81,311.71,2],[159.25,346.12,2],[148.69,380.54,2],[138.29,415,2],[127.95,449.49,2],[117.61,483.97,2],[107.09,518.4,2],[95.57,552.5,2],[84.05,586.61,2],[59.5,609.81,2],[26.33,623.8,2],[-249.08,-102.17,2],[-282.59,-115.31,2],[-316.27,-128.04,2],[-350.24,-139.92,2],[-384.34,-151.48,2],[-418.43,-163.04,2],[-451.98,-176.01,2],[-519.53,36.84,2],[-484.29,44.2,2],[-450.15,54.88,2],[-416.19,66.64,2],[-381.78,77.21,2],[-346.83,81.83,2],[-311.55,74.63,2],[11.86,639.09,2],[44.09,655.13,2],[76.32,671.17,2],[108.55,687.22,2],[140.71,703.4,2],[172.37,720.53,2],[204.03,737.66,2],[235.7,754.79,2],[267.72,771.22,2],[469.88,668.73,2],[435.97,656.65,2],[368.1,632.6,2],[334.11,620.73,2],[300.8,607.2,2],[268.15,592.03,2],[236.68,574.62,2],[205.63,556.4,2],[173.7,539.96,2],[140.41,526.26,2],[18.81,798.28,2],[51.88,812.5,2],[86.41,822.7,2],[120.05,835.5,2],[153.63,848.48,2],[187.77,859.78,2],[222.56,868.96,2],[256.93,879.61,2],[741.5,-382.67,2],[706.5,-389.46,2],[671.73,-398.76,2],[636.91,-407.91,2],[602.04,-416.85,2],[536.37,-444.53,2],[505.44,-462.96,2],[446.19,-502.34,2],[414.42,-519.26,2],[139.38,-1005,2],[159.2,-974.96,2],[179.2,-945.02,2],[202.8,-917.92,2],[227.55,-891.78,2],[250.45,-864.06,2],[272.14,-835.32,2],[293.83,-806.59,2],[310.14,-774.57,2],[319.65,-740.07,2],[326.97,-704.82,2],[335.2,-669.84,2],[348.12,-636.24,2],[364.01,-603.94,2],[380.03,-571.7,2],[394.47,-538.74,2],[1382.58,56.24,2],[1416.75,67.56,2],[1451.41,77.25,2],[1486.89,83.29,2],[1522.4,89.22,2],[1557.91,95.15,2],[1593.51,100.43,2],[1629.21,105.13,2],[1664.9,109.83,2],[1700.59,114.53,2],[1736.28,119.23,2],[1771.97,123.93,2],[1807.67,128.63,2],[1843.36,133.32,2],[1879.05,138.02,2],[1914.76,142.62,2],[1950.49,146.99,2],[1986.27,150.99,2],[2022.04,155,2],[2057.85,158.74,2],[2093.69,162.03,2],[2129.5,165.74,2],[2165.24,170.03,2],[2200.98,174.35,2],[2236.72,178.66,2],[1207.06,376.08,2],[1218.22,410.26,2],[1231.28,443.79,2],[1246.59,476.37,2],[1263.45,508.15,2],[1276.16,541.36,2],[1278.03,577.08,2],[1277.2,608.4,2],[1300.86,635.54,2],[1324.51,662.67,2],[1348.17,689.81,2],[843.65,686.63,2],[877.09,699.16,2],[910.9,711.29,2],[1227.59,746.4,2],[1198.6,725.35,2],[1170.68,728.51,2],[1143.28,751.87,2],[1114.4,773.26,2],[1084.48,793.28,2],[1056.73,815.63,2],[692.32,614.93,2],[726.74,623.09,2],[759.05,634.65,2],[789.35,615.58,2],[-360.55,672.49,2],[-365.41,708.16,2],[-370.27,743.83,2],[-375.13,779.5,2],[-381.48,851.16,2],[-383.25,887.12,2],[-385.03,923.07,2],[-386.8,959.03,2],[-387.33,994.99,2],[-386.01,1030.97,2],[-384.67,1066.94,2],[-381.42,1102.79,2],[-377.88,1138.61,2],[252.15,324.44,2],[241.17,358.73,2],[229.94,392.93,2],[218.6,427.1,2],[207.98,461.47,2],[199.2,496.39,2],[-169.33,949.19,2],[-205.33,948.59,2],[-241.32,947.99,2],[457.23,1380.39,2],[482.45,1354.7,2],[507.67,1329.01,2],[532.89,1303.32,2],[558.11,1277.62,2],[583.64,1252.25,2],[609.33,1227.03,2],[635.03,1201.81,2],[660.72,1176.6,2],[675.23,1145.6,2],[678.41,1109.74,2],[665.51,1076.85,2],[641.8,1050.25,2],[613.17,1028.43,2],[584.54,1006.61,2],[-85.78,-684.46,2],[-106.7,-656.89,2],[-114.76,-621.83,2],[-121.97,-586.56,2],[-129.19,-551.29,2],[-136.4,-516.02,2],[-151.2,-445.58,2],[-157.76,-410.18,2],[-164.32,-374.79,2],[-170.88,-339.39,2],[-177.43,-303.99,2],[-1636.19,-1169.53,2],[-1639.67,-1133.7,2],[-1637.19,-1098.75,2],[-1615.91,-1069.72,2],[-1594.75,-1040.59,2],[-1571.82,-1012.9,2],[-1542.23,-992.5,2],[374.83,169.5,2],[366.1,204.42,2],[357.37,239.35,2],[348.64,274.28,2],[339.91,309.2,2],[331.05,344.09,2],[320.04,378.36,2],[309.03,412.64,2],[301.23,447.43,2],[290.35,481.74,2],[50.04,241.99,2],[-448.79,554.81,2],[-453.06,590.55,2],[-457.62,621.03,2],[-635.88,552.09,2],[-630.12,587.62,2],[-608.8,636.48,2],[-593.66,669.14,2],[-571.83,697.59,2],[510.3,718.92,2],[535.92,695.87,2],[568.35,680.88,2],[600.19,664.13,2],[627.39,640.87,2],[657.22,622.17,2],[-16.88,233.39,2],[18.77,238.4,2],[119.78,-214.67,2],[85.36,-225.24,2],[149.98,-205.73,2],[217.99,-971.35,2],[243.66,-996.41,2],[267.81,-1023.11,2],[289.91,-1051.52,2],[312.62,-1079.31,2],[343.85,-1092.92,2],[379.2,-1086.62,2],[-27.13,-682.36,2],[-62.24,-687.85,2],[-89.96,-1017.14,2],[-56.15,-1004.93,2],[-20.71,-999.65,2],[10.1,-985.11,2],[36.48,-960.62,2],[64.55,-962.51,2],[85.9,-991.49,2],[107.37,-1020.38,2],[947.74,707.65,2],[958.52,673.3,2],[966.25,638.22,2],[974.04,603.14,2],[988.49,570.33,2],[1005.31,538.5,2],[1022.13,506.68,2],[1038.95,474.85,2],[1072.19,410.98,2],[1087.7,378.53,2],[1100.76,344.98,2],[407.2,1365.24,2],[1380.17,562.76,2],[1345.72,573.19,2],[1310.44,573.81,2],[601.09,-1620.26,2],[-1090.16,1609.56,2],[-1123.15,1598.18,2],[-705.7,1655.29,2],[-738.94,1644.43,2],[-769.7,1627.67,2],[-800.15,1608.97,2],[240.93,442.97,2],[273.9,457.23,2],[-137.7,-261.82,2],[-103.17,-251.65,2],[-68.63,-241.49,2],[-34.1,-231.32,2],[.44,-221.15,2],[790.87,562.34,2],[814.47,535.15,2],[838.07,507.97,2],[861.18,480.39,2],[882.42,451.33,2],[889.82,403.6,2],[890.21,367.6,2],[785.26,117.4,2],[794.52,92.5,2],[621.53,237.92,2],[655.47,249.91,2],[689.42,261.9,2],[723.36,273.89,2],[757.52,285.25,2],[791.93,295.81,2],[826.93,302.11,2],[861.65,293.4,2],[745.04,533.11,2],[763.12,501.98,2],[777.63,469.06,2],[791.94,436.03,2],[935.43,328.86,2],[924.91,294.44,2],[913.36,260.34,2],[901.7,226.28,2],[895.61,191.51,2],[915.71,162.16,2],[937.91,133.82,2],[954.61,102.54,2],[959.77,66.98,2],[968.91,32.29,2],[971.83,-3.21,2],[502.85,-768.92,2],[469.23,-770.55,2],[434.97,-781.54,2],[406.41,-801.45,2],[386.81,-831.32,2],[380.8,-866.41,2],[257.4,-942.76,2],[275.84,-911.84,2],[307.13,-897.12,2],[340.89,-884.63,2],[401.13,-1070.6,2],[379.04,-1043.77,2],[359.16,-1014.04,2],[341.13,-982.89,2],[323.72,-951.39,2],[309.96,-918.12,2],[407.38,474.36,2],[374.75,459.17,2],[341.74,444.81,2],[312.79,624.89,2],[298.11,657.76,2],[283.35,690.6,2],[268.1,723.21,2],[-474.91,1366.23,2],[-465.71,1400.49,2],[-462.41,1435.67,2],[-495.85,1432.25,2],[-530.21,1421.66,2],[-555.64,1399.06,2],[-569.67,1366.59,2],[-573.93,1330.95,2],[-576.49,1295.04,2],[-583,1260.47,2],[1049.91,1096.21,2],[1025.77,1070.34,2],[1007.23,1039.7,2],[980.52,1015.58,2],[952.92,992.46,2],[925.32,969.34,2],[896.56,947.69,2],[867.79,926.06,2],[832.26,921.4,2],[799.43,908.73,2],[768.08,892.08,2],[734.43,889.52,2],[705.72,867.87,2],[678.19,844.76,2],[651.44,820.67,2],[621.74,813.48,2],[608.8,847.07,2],[596.3,880.82,2],[585.01,915.01,2],[573.72,949.19,2],[562.42,983.37,2],[1023.83,839.98,2],[992.06,823.08,2],[959.46,807.81,2],[927.68,791.24,2],[-870.41,1478.66,2],[-906.08,1473.85,2],[-935.16,1464.03,2],[-930.26,1428.36,2],[-925.32,1392.77,2],[-892.4,1407.33,2],[-859.48,1421.89,2],[-826.55,1436.45,2],[-792.15,1446.74,2],[-757.29,1455.73,2],[-744.81,1486.14,2],[-748.39,1521.96,2],[-751.98,1557.78,2],[-755.57,1593.6,2],[-255.21,-58.82,2],[-289.88,-68.51,2],[-324.6,-78.03,2],[-358.16,-90.87,2],[-387.27,-111.99,2],[-421.68,-122.46,2],[-456.17,-132.76,2],[-1054.54,-644.71,2],[-1019.75,-635.54,2],[-985.08,-625.82,2],[-950.42,-616.1,2],[-915.76,-606.38,2],[-881.09,-596.66,2],[-846.68,-586.11,2],[-812.41,-575.1,2],[-778.13,-564.09,2],[-747.97,-563.85,2],[-729.77,-594.91,2],[-14.28,200.21,2],[-10.24,164.45,2],[-26.74,96.19,2],[-42.17,63.66,2],[-50.32,29.68,2],[-46.36,-6.11,2],[-42.4,-41.89,2],[200.2,-1077.49,2],[228.4,-1099.85,2],[257.6,-1120.91,2],[99.14,383.12,2],[63.66,377,2],[28.18,370.89,2],[10.6,593.59,2],[-22.4,579.2,2],[-52.35,559.83,2],[-77.95,534.77,2],[589.52,-209.32,2],[588.78,-173.87,2],[573.92,-141.52,2],[556.54,-109.99,2],[530.3,-43.47,2],[491.37,39.76,2],[456.79,39.01,2],[388.88,15.16,2],[355.34,2.09,2],[321.16,-9.05,2],[637.65,-236.97,2],[640.8,-272.84,2],[643.94,-308.7,2],[647.09,-344.56,2],[650.23,-380.42,2],[713.58,526.16,2],[691.3,499.93,2],[676.93,466.92,2],[667.49,432.78,2],[663.69,-222.56,2],[560.41,-235.29,2],[496.84,-268.9,2],[463.95,-283.54,2],[397.12,-310.14,2],[363.06,-321.8,2],[771.51,338.48,2],[-18.9,-1929.83,2],[-39.6,-1900.38,2],[-60.31,-1870.93,2],[-81.02,-1841.48,2],[-103.81,-1813.67,2],[-123.4,-1783.7,2],[-140.61,-1752.08,2],[-157.81,-1720.46,2],[-174.6,-1688.61,2],[-191.1,-1656.62,2],[-144.78,-1645.36,2],[-110.37,-1634.78,2],[-97.05,-1609.16,2],[-65.45,-1592.53,2],[477.24,-967.44,2],[491.43,-934.42,2],[500.1,-899.59,2],[505.23,-864.2,2],[501.88,-828.36,2],[500.51,-792.66,2],[382.97,-888.8,2],[393.82,-923.12,2],[404.91,-957.36,2],[417.17,-991.2,2],[-409.96,-479.39,2],[-377.16,-464.94,2],[-343.37,-452.56,2],[-309.15,-441.37,2],[-274.46,-432.02,2],[-134.35,-471.25,2],[-99.52,-462.13,2],[-86.47,-434.65,2],[-84.72,-402.93,2],[-49.6,-395.02,2],[-37.55,-367.57,2],[-35.52,-331.63,2],[-4.86,-319.3,2],[-380.48,-619.39,2],[-359.82,-648.87,2],[-334.67,-674.57,2],[-302.89,-689.06,2],[-267.51,-692.43,2],[-231.74,-695.53,2],[-195.79,-694.34,2],[-176.86,-671.1,2],[-144.32,-658.79,2],[1249.81,167.63,2],[1257.56,202.13,2],[1262.82,237.74,2],[1268.07,273.36,2],[1273.31,308.97,2],[1327.92,40.54,2],[1362.59,50.2,2],[782.25,-1800.45,2],[808.76,-1776.09,2],[835.25,-1751.72,2],[854.4,-1721.23,2],[873.55,-1690.75,2],[888.94,-1660.12,2],[1872.43,-1546.39,2],[1855.47,-1514.64,2],[1840.29,-1482,2],[1825.28,-1449.28,2],[1810.33,-1416.53,2],[1795.57,-1383.69,2],[1783.34,-1350.25,2],[1777.88,-1315.12,2],[1764.08,-1281.87,2],[1527.83,-703.98,2],[1495.82,-720.45,2],[1463.44,-736.17,2],[1430.75,-751.24,2],[1749.16,-1253.67,2],[1738.66,-1219.32,2],[1725.66,-1185.93,2],[1707.39,-1154.97,2],[1688.72,-1124.2,2],[1677.26,-1090.07,2],[1665.8,-1055.95,2],[1654.37,-1021.81,2],[1642.21,-987.96,2],[1627.44,-955.13,2],[1612.28,-922.47,2],[1598.55,-889.2,2],[1587.57,-854.97,2],[1577.82,-820.31,2],[1568.05,-785.66,2],[1556.13,-751.69,2],[1544.2,-717.73,2],[1513.24,-652.9,2],[1496.39,-621.09,2],[1479.55,-589.27,2],[1462.73,-557.44,2],[1446.99,-525.06,2],[1431.25,-492.69,2],[1415.51,-460.31,2],[-51.07,-1412.81,2],[-17.3,-1421.17,2],[26.86,-1558.24,2],[-516.03,641.9,2],[-480.22,645.4,2],[-444.49,649.77,2],[-408.83,654.71,2],[-337.32,662.59,2],[-301.36,664.24,2],[-265.4,665.89,2],[-229.44,667.53,2],[-193.47,669.18,2],[-157.51,670.83,2],[-121.55,672.48,2],[-526.91,688.46,2],[-525.79,724.43,2],[-523.81,760.38,2],[-517.21,831.92,2],[-515.99,867.9,2],[-512.35,903.68,2],[-505.7,939.02,2],[-497.33,974.03,2],[-556.76,1144.37,2],[-557.56,733.88,2],[-366.67,1293.21,2],[-365.53,1329.2,2],[-364.38,1365.18,2],[-352.4,1394.88,2],[-316.42,1394.9,2],[-280.44,1393.71,2],[-244.44,1393.01,2],[-208.45,1392.34,2],[-136.46,1391.57,2],[-100.46,1391.51,2],[-64.58,1394.35,2],[-28.79,1398.28,2],[6.95,1402.53,2],[42.7,1406.78,2],[62.57,1428.89,2],[96.36,1441.03,2],[130.34,1452.92,2],[164.32,1464.8,2],[198.3,1476.69,2],[232.35,1488.37,2],[266.4,1500.05,2],[300.46,1511.73,2],[-525.92,1347.51,2],[-159.36,986.96,2],[-150.34,879.49,2],[-137.25,808.69,2],[-130.03,773.43,2],[-122.81,738.16,2],[-115.59,702.89,2],[-333.75,1212.69,2],[-297.76,1212.52,2],[-197.69,1290.28,2],[-198.28,1254.28,2],[-435.83,534.81,2],[-194,892.66,2],[-310.91,1119.41,2],[-284.89,1144.29,2],[-274.44,1293.9,2],[-259.92,1322.06,2],[-268.66,936.54,2],[-282.98,911.66,2],[-318.63,908.62,2],[-189.33,1107.13,2],[-221.52,1101.54,2],[-227.99,1130.05,2],[-226.67,1166.02,2],[-213.4,1198.57,2],[-477.23,532.23,2],[-311.78,1261.78,2],[-282.06,1248.61,2],[-282.33,1176.61,2],[-232.08,1373.7,2],[-306.73,1319,2],[-232.54,1290.94,2],[-100.19,1346.59,2],[-136.18,1347.01,2],[-51.28,1348.31,2],[-45.87,1312.75,2],[-38.24,1277.57,2],[-30.59,1242.4,2],[-22.94,1207.22,2],[-15.29,1172.04,2],[-7.64,1136.86,2],[.01,1101.68,2],[-306.11,1346.98,2],[-270.13,1347.89,2],[-234.17,1349.63,2],[-616.35,610.94,2],[-583.11,624.76,2],[-549.87,638.59,2],[176.61,1156.1,2],[210.9,1167.05,2],[177.93,1338.52,2],[164.86,1372.06,2],[151.78,1405.6,2],[119.73,1401.27,2],[85.04,1391.66,2],[431.67,1158.21,2],[460.06,1180.34,2],[481.4,1198.47,2],[507.29,1223.49,2],[534.07,1247.39,2],[589.72,1292.51,2],[615.05,1318.09,2],[-503.41,-57.5,2],[-495.95,-92.72,2],[-488.49,-127.94,2],[-470.42,-154.71,2],[76.59,249.4,2],[77.55,214.97,2],[79.97,179.48,2],[91.02,145.34,2],[104.14,111.83,2],[118.21,78.89,2],[124.61,43.46,2],[133.57,8.69,2],[145.95,-25.05,2],[165.06,-52.18,2],[175.22,-86.22,2],[187.28,-120.14,2],[199.35,-154.06,2],[-492.71,-369.92,2],[-498.48,-334.39,2],[-508.75,-299.9,2],[-522.28,-266.68,2],[-533.45,-232.69,2],[-531.65,-196.74,2],[-532.6,-160.85,2],[-534.19,-124.91,2],[-534.85,-88.92,2],[-536.18,-52.94,2],[-538.07,-16.99,2],[-513.98,495.57,2],[-32.95,-114.93,2],[-37.66,-79.24,2],[-79.84,-126.95,2],[-84.55,-91.26,2],[197.97,911.6,2],[580.08,790.93,2],[229.52,-269.94,2],[224.46,-234.3,2],[1024.54,781.05,2],[992.38,765.08,2],[956.66,768,2],[557.81,784.98,2],[526.18,767.84,2],[-483.73,159.58,2],[-470.04,133.82,2],[-435.05,142.28,2],[-400.06,150.73,2],[-365.41,160.5,2],[-5.64,-169.64,2],[-41.04,-176.18,2],[-55.12,-156.56,2],[-20.26,-147.55,2],[814.69,873.29,2],[843.08,851.16,2],[871.26,828.76,2],[899.44,806.36,2],[-28.83,465.53,2],[188.52,82.65,2],[155.04,74.55,2],[-150.81,-155.12,2],[-115.75,-146.99,2],[-10.83,-121.47,2],[23.42,-125.82,2],[209.01,1353.6,2],[243.52,1363.62,2],[278.79,1370.82,2],[447.42,1398.61,2],[470.18,1426.43,2],[495.57,1451.46,2],[392.48,1410.89,2],[396.89,1446.55,2],[402.05,1482.18,2],[407.31,1517.8,2],[415.08,1552.8,2],[419.55,1588.52,2],[145.15,641.79,2],[110.91,630.66,2],[646.36,-89.93,2],[662.18,-122.27,2],[675.96,-155.52,2],[676.45,-191.01,2],[447.8,186.06,2],[482.66,178.58,2],[518.65,178.57,2],[554.58,176.29,2],[494.37,86.72,2],[541.75,140.26,2],[562.34,110.73,2],[591.66,105.23,2],[566.41,62.65,2],[592.73,38.08,2],[619.05,13.52,2],[635.47,39.54,2],[608.95,63.88,2],[155.6,1149.56,2],[124.89,1134.03,2],[90.84,1122.54,2],[56.06,1113.24,2],[21.24,1104.09,2],[572.24,24.91,2],[308.3,1032.64,2],[339.37,1050.79,2],[370.36,1069.1,2],[374.86,1097.58,2],[395.55,1114.7,2],[-478.4,1021.45,2],[-462.96,1053.91,2],[-445.58,1085.43,2],[-428.39,1117.06,2],[-411.71,1148.96,2],[-396.74,1181.69,2],[-382.54,1214.77,2],[-368.35,1247.85,2],[-337.95,1313.07,2],[-296.59,1371.74,2],[1230.61,-5.81,2],[1194.89,-1.85,2],[1158.89,-1.53,2],[1018.5,986.13,2],[1042.55,959.34,2],[1065.42,931.56,2],[1083.8,901.02,2],[1114.21,885.81,2],[1142.92,867.68,2],[1167.94,842.39,2],[1193.17,817.72,2],[1215.58,789.81,2],[1241.28,764.61,2],[655.15,-1119.25,2],[619.38,-1116.12,2],[583.91,-1115.17,2],[551.36,-1100.38,2],[515.9,-1094.82,2],[481.08,-1087.67,2],[447.81,-1074.05,2],[694.54,-542.24,2],[660.03,-532.13,2],[624.69,-525.42,2],[262.56,-1395.97,2],[291.25,-1375.41,2],[101.63,-1295.29,2],[137.43,-1298.01,2],[172.2,-1307.23,2],[182.03,-1336.61,2],[208.81,-1358.74,2],[236.05,-1376.68,2],[44.04,-1333.94,2],[71.36,-1310.8,2],[-611.89,-1567.52,2],[-616.29,-1603.08,2],[-601.37,-1635.27,2],[-593.85,-1670.33,2],[-577.93,-1701.58,2],[-551.35,-1714.57,2],[-522.55,-1693.11,2],[-111.9,-1708.08,2],[-81.09,-1710.13,2],[-69.65,-1743.65,2],[-81.92,-1098.18,2],[-52.51,-1118.95,2],[-25.31,-1142.28,2],[-.24,-1168.11,2],[-424.64,-1356.31,2],[-388.72,-1356.46,2],[-353.13,-1361.14,2],[-317.75,-1356.2,2],[-282.43,-1349.33,2],[-12.3,-1088.02,2],[-31.59,-1118.41,2],[-435.17,-1398.08,2],[-432.63,-1433.59,2],[-422.38,-1468.1,2],[-412.1,-1502.6,2],[-400.61,-1536.71,2],[-385.37,-1569.31,2],[-366.42,-1599.81,2],[-353.84,-1632.94,2],[-335.98,-1659.05,2],[-307.79,-1636.66,2],[-279.88,-1613.98,2],[-251.1,-1592.36,2],[-221.42,-1572.12,2],[60.22,-942.31,2],[92.17,-928.99,2],[127.43,-921.83,2],[162.98,-919.61,2],[-147.53,-1310.67,2],[-115.74,-1324.88,2],[-87.38,-1347.06,2],[740.66,-446.03,2],[727.68,-413.35,2],[753.71,-57.12,2],[766.49,-24.24,2],[808.86,230.92,2],[801.01,265.98,2],[942.46,207,2],[988.72,138.81,2],[1008.8,166.57,2],[1007.28,201.8,2],[984.12,228.66,2],[992.4,258.06,2],[964.05,261.27,2],[706.5,1134.07,2],[734.34,1118.65,2],[766.17,1130.32,2],[789.92,1103.46,2],[813.22,1076.02,2],[836.52,1048.58,2],[859.83,1021.14,2],[855.71,992.71,2],[828.25,969.53,2],[800.03,947.19,2],[772.93,923.49,2],[413.92,1130.94,2],[430.78,1099.14,2],[447.65,1067.33,2],[464.51,1035.53,2],[476.28,1001.87,2],[483.65,966.79,2],[497.5,933.56,2],[511.73,900.5,2],[526.75,867.78,2],[541.76,835.06,2],[-655.09,502.62,2],[-671.47,476.09,2],[-698.04,451.87,2],[-708.62,418.59,2],[-714.98,383.16,2],[-723.65,348.23,2],[-732.59,313.36,2],[-737.19,277.69,2],[-728.55,244.9,2],[-708.66,214.89,2],[-708.09,190.52,2],[-726.45,171.26,2],[-705.83,143.3,2],[-680.3,117.94,2],[-657.58,90.15,2],[-648.26,55.5,2],[-619.83,44.02,2],[-588.1,29.05,2],[-558.04,9.51,2],[-327.77,10.9,2],[-321.69,-24.58,2],[-344.8,-206.5,2],[-379.06,-217.57,2],[-412.29,-230.88,2],[-340.2,-230.73,2],[-308.41,-214.16,2],[-274.86,-201.54,2],[-239.55,-195.92,2],[-334.4,-282.77,2],[-324.41,-317.36,2],[-55.85,-636.36,2],[-49.32,-671.38,2],[-10.55,-613,2],[119.88,-655.79,2],[89.56,-673.67,2],[55.24,-683.57,2],[-239.14,-649.11,2],[-252.23,-616.19,2],[-265.42,-582.72,2],[-281.55,-552.02,2],[-286.86,-659.92,2],[-499.47,-179.18,2],[-283.3,71.59,2],[-247.46,74.07,2],[582.11,344.33,2],[615.87,111.8,2],[-698.4,307.73,2],[-678.1,334.64,2],[-671.23,369.98,2],[-664.36,405.32,2],[-657.49,440.66,2],[-650.63,476,2],[859.24,765.28,2],[846.94,736.91,2],[834.54,706.02,2],[806.17,684.94,2],[701.25,77.97,2],[694.4,113.31,2],[687.55,148.66,2],[854.52,115.77,2],[823.74,51.12,2],[825.87,15.19,2],[846.2,91.55,2],[882.2,90.99,2],[894.73,66.52,2],[923.4,-8.4,2],[887.45,-6.66,2],[851.48,-5.15,2],[783.64,8.07,2],[767.61,40.3,2],[125.77,274.34,2],[160.14,285,2],[194.79,294.78,2],[229.33,304.9,2],[296.05,330.76,2],[365.87,347.46,2],[399.98,358.69,2],[433.83,370.95,2],[300.88,1105.78,2],[334.87,1117.63,2],[369.17,1128.52,2],[119.46,744.94,2],[106.34,778.46,2],[80.04,845.49,2],[66.85,878.98,2],[53.65,912.48,2],[-258.83,997.01,2],[-222.83,997.36,2],[-186.84,997.7,2],[-164.48,1032.28,2],[-165.45,1068.27,2],[-165.04,1104.16,2],[-26.07,1120.21,2],[-32.79,1155.58,2],[-39.51,1190.95,2],[-46.24,1226.31,2],[-328.22,1356.56,2],[-98.71,670.74,2],[-64.56,659.68,2],[-30.94,646.81,2],[-149.19,1211.34,2],[-149.72,1247.34,2],[434.73,973.18,2],[402.29,957.58,2],[457.78,1609.22,2],[480.13,1633.11,2],[734.31,1065.68,2],[702.21,1049.37,2],[677.88,1023.01,2],[659.95,995.11,2],[661.56,961.41,2],[691.03,941.05,2],[721.14,921.33,2],[330.35,1422.55,2],[336.21,1387.33,2],[346.64,1352.88,2],[356.48,1318.25,2],[368.23,1284.23,2],[382.66,1251.32,2],[398.7,1219.09,2],[416.39,1187.75,2],[-24.55,732.79,2],[9.64,775.11,2],[-3.64,751.82,2],[-27.71,762.73,2],[-94,572.85,2],[9.09,706.68,2],[1063.26,1046.6,2],[1087.11,1019.63,2],[-347.76,-796.47,2],[-325.56,-769.03,2],[-296.05,-759.31,2],[-265.66,-777.18,2],[-195.57,-827.15,2],[-201.57,-866.08,2],[-304.66,-798.28,2],[-235.39,-801.16,2],[-171.36,-833.91,2],[-142.03,-854.37,2],[-114.76,-876.73,2],[-223.44,-833.67,2],[-113.46,-989.78,2],[-111.29,-954.06,2],[-106.63,-918.54,2],[-105.96,-854.93,2],[-70.79,-859.65,2],[-35.64,-861.23,2],[-124.62,-841.75,2],[-112.09,-811.14,2],[-114.72,-775.44,2],[-95.97,-760.02,2],[-86.92,-793.78,2],[-78.55,-828.78,2],[-369.73,-770.85,2],[-401.95,-786.91,2],[-427.66,-808.67,2],[-429.91,-843.95,2],[-437.55,-878.98,2],[-446.95,-913.71,2],[-448.16,-949.66,2],[-453.52,-985.19,2],[-463.63,-1019.69,2],[-469.2,-1054.8,2],[-447.33,-1079.72,2],[-431.4,-1110.47,2],[-426.58,-1145.92,2],[-439.46,-1178.81,2],[-435.62,-1213.98,2],[-430.78,-1249.57,2],[-432.1,-1285.5,2],[-433.32,-1321.48,2],[-397.9,-1252.53,2],[-389.6,-1218.09,2],[-393.83,-1182.35,2],[68.57,-892.88,2],[46.5,-874.04,2],[11.09,-869.74,2],[-1.93,-887.05,2],[-378.41,-1148.16,2],[-373.3,-1113.27,2],[297.42,101.05,2],[567.47,649.97,2],[588,620.6,2],[611.51,594.34,2],[-1017.31,-679.37,2],[-983.25,-676.88,2],[-729.22,-758.83,2],[-733.39,-723.07,2],[-739.51,-687.64,2],[-748.13,-652.74,2],[-775.55,-688.69,2],[-808.02,-704.09,2],[-841.27,-717.89,2],[-708.04,-759.71,2],[-712.84,-724.03,2],[-674.82,-613.32,2],[-664.03,-647.44,2],[-669.1,-678.86,2],[-699.12,-696.82,2],[-1678.72,-1298.58,2],[-1659.65,-1268.51,2],[-1661.22,-1233.54,2],[-1672.42,-1199.36,2],[-1683.49,-1165.11,2],[-1684.35,-1131.23,2],[-1677.38,-1096.17,2],[-1662.75,-1063.9,2],[-1647.19,-1031.44,2],[-1629.92,-999.86,2],[-1611.28,-969.07,2],[-1593.86,-937.59,2],[-1566.72,-914.8,2],[-1539.94,-890.74,2],[-1520.74,-863.42,2],[-1485.4,-856.65,2],[-1452.2,-843.25,2],[-1436.24,-811.47,2],[-1407.54,-792.6,2],[-1371.67,-789.66,2],[-1336.27,-783.3,2],[-1301.58,-773.72,2],[-1267.83,-761.22,2],[-1234.95,-746.82,2],[-1199.36,-743.68,2],[-1164.41,-751.08,2],[-1128.5,-753.4,2],[-1093.31,-747.19,2],[-1059.71,-734.3,2],[-1025.53,-723.62,2],[-990.03,-722.81,2],[-876.25,-747.43,2],[-891.77,-779.77,2],[-906.63,-812.04,2],[-907.96,-847.9,2],[-910.29,-883.66,2],[-922.78,-917.04,2],[-941.28,-947.92,2],[-975.39,-956.37,2],[-989.21,-931.28,2],[-958.19,-930.96,2],[-1478.92,-959.61,2],[-1445.54,-967.77,2],[-1411.3,-956.96,2],[-1377.02,-946.26,2],[-1348.35,-924.68,2],[-1321.73,-900.46,2],[-908.22,-568.62,2],[-938.51,-549.36,2],[-965.95,-526.37,2],[-969.45,-497.01,2],[-1218.79,-810.02,2],[-1214.67,-845.58,2],[-1239.78,-862.32,2],[-1274.99,-863.78,2],[-1306.64,-868.64,2],[184.71,-1234.32,2],[152.66,-1237,2],[127.34,-1211.59,2],[35.93,-1209.88,2],[58.69,-1182.22,2],[88.12,-1192.2,2],[-960.2,-667.58,2],[-925.52,-658.67,2],[-893.52,-645.7,2],[363.1,-1697.39,2],[340.46,-1669.95,2],[312.17,-1647.83,2],[289.64,-1619.95,2],[269.25,-1590.32,2],[249.19,-1560.45,2],[92.78,1171.68,2],[71.92,1189.81,2],[36.75,1182.12,2],[-749.07,1625.02,2],[-690.34,1620.13,2],[-660.35,1601.59,2],[-648.3,1568.33,2],[-636.36,1535.23,2],[-338.44,1048.82,2],[-302.45,1049.11,2],[-282.72,1030.9,2],[500.24,244.04,2],[675.01,906.98,2],[706.82,890.12,2],[835.9,-83.54,2],[871.7,-87.38,2],[907.56,-90.57,2],[932.04,-107.03,2],[-181.41,-1044.57,2],[-193.34,-1078.44,2],[-206.19,-1112.07,2],[-227.76,-1180.54,2],[-235.15,-1215.77,2],[-242.54,-1251.01,2],[-249.42,-1286.33,2],[-254.34,-1321.99,2],[-257.66,-1357.76,2],[-259.23,-1393.72,2],[-255.17,-1429.11,2],[-244.25,-1463.4,2],[-231.99,-1497.23,2],[-217.34,-1530.12,2],[447.97,-1217.64,2],[427.44,-1241.45,2],[391.95,-1242.23,2],[367.76,-1218.33,2],[364.4,-1182.48,2],[348.44,-1157.73,2],[315,-1171.05,2],[282.8,-1187.01,2],[251.31,-1204.45,2],[966.66,908.37,2],[939.79,884.42,2],[911.97,861.59,2],[-234.69,-171.7,2],[-266.85,-147.93,2],[-353.47,-175.07,2],[-387.82,-185.85,2],[-405.89,-207.32,2],[-314.76,-164.92,2],[-214.71,495.11,2],[-181.3,481.72,2],[-150.3,465.66,2],[-96.36,356.59,2],[-80.4,324.32,2],[-62.34,293.23,2],[-46.05,261.13,2],[916.66,-388.98,2],[906.22,-354.53,2],[895.79,-320.07,2],[885.35,-285.62,2],[874.91,-251.16,2],[864.48,-216.71,2],[854.04,-182.26,2],[843.75,-147.76,2],[833.81,-113.16,2],[814.76,-43.8,2],[816.69,-8.8,2],[1382.81,336.37,2],[1396,369.8,2],[1408.86,403.42,2],[1422.51,436.73,2],[1436.8,469.77,2],[1449.72,503.34,2],[1461.4,537.4,2],[750.88,233.77,2],[762.33,199.65,2],[773.78,165.52,2],[819.05,127.59,2],[890.68,123.64,2],[914.58,98.52,2],[1399.32,-426.95,2],[1383.67,-394.53,2],[1368.02,-362.11,2],[1351.55,-330.12,2],[1333.89,-298.74,2],[1318.35,-266.29,2],[1304.59,-233.1,2],[1293.88,-198.72,2],[1283.29,-164.32,2],[1271.78,-130.23,2],[1259.11,-96.53,2],[1246.45,-62.83,2],[1242.69,-27.09,2],[1069.3,89.49,2],[1089.9,81.14,2],[1083.21,45.77,2],[1064.77,24.79,2],[1031.45,37.77,2],[926.01,81.15,2],[931.24,45.53,2],[936.48,9.91,2],[1013.45,55.78,2],[1043.34,75.1,2],[1372.02,516.45,2],[1357.43,483.54,2],[1344.4,449.99,2],[1331.66,416.31,2],[1319.42,382.46,2],[751.54,668.29,2],[715.73,670.32,2],[681.37,680.95,2],[651.76,700.58,2],[1421.09,558.98,2],[542.97,1072.11,2],[562.86,1043.63,2],[775.8,1047.8,2],[746.16,1027.44,2],[719.33,1003.84,2],[728.46,971.19,2],[747.36,941.25,2],[42.31,-1734.85,2],[73.36,-1747.87,2],[97.5,-1773.27,2],[108.34,-1806.48,2],[129.51,-1834.06,2],[130.62,-1869.65,2],[-429.84,-1785.36,2],[-442.92,-1753.12,2],[-464.6,-1724.39,2],[-486.1,-1695.52,2],[-506.12,-1665.6,2],[-524.94,-1634.94,2],[-535.85,-1600.98,2],[-539.59,-1565.17,2],[-543.81,-1529.42,2],[-548.19,-1493.69,2],[-552.58,-1457.96,2],[-562.72,-1423.46,2],[-574.64,-1389.49,2],[-586.14,-1355.38,2],[-597.13,-1321.1,2],[-605.1,-1286.05,2],[-607.94,-1250.16,2],[-610.78,-1214.27,2],[-612.9,-1178.35,2],[-614.23,-1142.37,2],[-614.78,-1106.38,2],[-611.09,-1070.66,2],[-597.35,-1037.41,2],[-583.17,-1004.32,2],[-568.97,-971.24,2],[-554.77,-938.16,2],[-540.57,-905.08,2],[-526.37,-872,2],[-511.05,-839.51,2],[-491.43,-809.34,2],[-471.8,-779.16,2],[-452.4,-748.83,2],[-433.63,-718.15,2],[-420.03,-685.06,2],[-412.13,-649.94,2],[-405.72,-614.53,2],[-400.77,-543.07,2],[-406.08,-507.6,2],[-446.35,-448.01,2],[521.77,-760.69,2],[535.93,-729.2,2],[532.91,-693.32,2],[526.44,-658.19,2],[514.54,-624.21,2],[498.53,-592.08,2],[492.45,-558.45,2],[483.53,-524.61,2],[-72.53,-913.27,2],[-41.73,-898.98,2],[-23.36,-1752.81,2],[-53.67,-1772.22,2],[-70.35,-1800.47,2],[-712.47,-510.87,2],[-682.05,-529.59,2],[-649.24,-529.57,2],[-628.22,-558.57,2],[-601.51,-581.49,2],[-605.54,-1547.52,2],[-573.83,-1534.26,2],[237.61,-1530.85,2],[-59.06,-1540.45,2],[-52.5,-1506.28,2],[-40.96,-1472.23,2],[-22.22,-1441.85,2],[-1522.99,-980.52,2],[-1467.37,-935.01,2],[-1440.2,-911.4,2],[-1413.03,-887.78,2],[-1385.45,-864.78,2],[-1352.88,-849.46,2],[-1320.3,-834.14,2],[-1286.77,-821.07,2],[-1253.11,-808.3,2],[-1182.97,-793.3,2],[-1147.4,-787.74,2],[-1111.9,-781.81,2],[-1076.76,-774.08,2],[-1043.29,-761.16,2],[-1011.6,-744.17,2],[-950.24,-706.83,2],[-917.18,-692.57,2],[-883.5,-680.05,2],[-848.91,-670.08,2],[-814.32,-660.11,2],[-779.73,-650.15,2],[-713.77,-621.85,2],[-650.4,-587.66,2],[-590.61,-605.46,2],[-556.41,-609.55,2],[-522.54,-597.52,2],[-488.32,-594.05,2],[-457.16,-611.75,2],[-426.47,-630.58,2],[119.12,-1337.7,2],[77.6,-1279.57,2],[55.11,-1251.46,2],[447.6,-1245.41,2],[457.29,-1279.51,2],[474.1,-1310.66,2],[-282.8,26.5,2],[-274.05,-8.42,2],[-87.28,-61.02,2],[-123.01,-65.38,2],[-158.76,-69.61,2],[-353.36,-33.86,2],[-388.82,-40.02,2],[-567.54,44.72,2],[-574.05,79.59,2],[-597.02,106.2,2],[-624.21,129.78,2],[-651.72,153,2],[-679.23,176.22,2],[826.3,588.75,2],[861.46,596.48,2],[897.3,599.8,2],[933.15,603.04,2],[1002.49,595.05,2],[1037.79,602.11,2],[1073.09,609.18,2],[1107.73,618.82,2],[1139.7,634.87,2],[1126.94,446.19,2],[1126.24,410.33,2],[1130.18,374.55,2],[1133.07,338.74,2],[1177.61,610.49,2],[1186.32,575.56,2],[1176.77,541.4,2],[1159.16,510.31,2],[1138.06,481.52,2],[683.98,568.03,2],[693.2,533.24,2],[617.95,722.54,2],[582.57,715.97,2],[990.53,727.13,2],[1026.35,730.73,2],[1060.7,722.55,2],[1091.23,703.91,2],[1115.69,677.49,2],[768.72,64.28,2],[804.69,62.82,2],[541.85,1031.41,2],[524.3,1100.99,2],[507.69,1132.93,2],[489.23,1163.84,2],[905.42,775.84,2],[836.54,778.53,2],[807.4,799.67,2],[778.26,820.82,2],[747.02,837.1,2],[612.22,953.35,2],[1003.39,881.43,2],[956.17,935.75,2],[-74.21,481.44,2],[-49.29,455.63,2],[-22.61,432.3,2],[-6.98,400.38,2],[22.81,335.49,2],[38.81,303.56,2],[62.38,276.43,2],[62.57,1399.19,2],[81.13,1368.68,2],[-7.47,1064.09,2],[-42.02,1054.04,2],[-75.46,1041.59,2],[25.61,459.15,2],[-270.19,958.41,2],[-291.8,978.87,2],[-327.8,979.45,2],[-363.79,980.04,2],[-435.74,978.31,2],[-471.71,976.71,2],[341.35,1172.56,2],[325.65,992.59,2],[348.25,964.67,2],[376.2,941.98,2],[403.78,918.84,2],[425.89,891.21,2],[443.24,859.67,2],[460.6,828.13,2],[477.95,796.59,2],[495.3,765.04,2],[490.06,696.94,2],[495.41,629.43,2],[507.38,595.48,2],[519.36,561.53,2],[530.14,527.19,2],[540.81,492.81,2],[551.49,458.43,2],[562.74,424.23,2],[574.54,390.22,2],[593.2,320.85,2],[600.51,285.6,2],[615.13,215.1,2],[622.44,179.85,2],[629.75,144.6,2],[638.15,109.66,2],[650.44,75.82,2],[719.99,66.44,2],[1385.13,144.72,2],[1395.1,110.13,2],[708.99,449.66,2],[163.41,879.96,2],[1153.84,322.79,2],[-821.54,1610.88,2],[-802.32,1637.92,2],[-773.08,1666.21,2],[-827.92,1669.92,2],[-797.49,1681.78,2],[-735.07,1699.21,2],[-762.32,1714.73,2],[-797.77,1708.59,2],[-832.78,1700.21,2],[-867.8,1691.83,2],[770.08,1617.24,2],[584.87,1802.53,2],[595.03,1634.63,2],[554.23,1785.44,2],[502.62,1662.62,2],[531.44,1657.4,2],[561.7,1648.94,2],[610.03,1610.61,2],[645.77,1614.71,2],[681.07,1614.65,2],[715.54,1610.81,2],[780.96,1597.88,2],[808.61,1575.47,2],[831.4,1547.94,2],[843.72,1515.88,2],[847.85,1480.84,2],[856.67,1446.31,2],[876.14,1417.31,2],[891.92,1386.71,2],[519.15,1680.54,2],[516.85,1713.3,2],[546.83,1724.77,2],[562.25,1752.08,2],[582.21,1766.66,2],[608.1,1774.97,2],[636.62,1790.88,2],[662.16,1776.45,2],[690.51,1783.68,2],[723.15,1798.88,2],[757.12,1804.24,2],[767.59,1834.96,2],[796.32,1842.8,2],[828.7,1850.43,2],[844.32,1864.08,2],[-540.77,87.49,2],[-533.78,52.18,2],[-638.55,516.64,2],[-603.16,537.09,2],[452.57,1232.56,2],[433.29,1262.97,2],[414.02,1293.37,2],[402.06,1327.05,2],[308.3,1388.5,2],[295.73,1422.24,2],[1418.31,40.26,2],[1411.37,20.3,2],[-206.01,1363.83,2],[-231.66,1419.49,2],[-253.34,1292.77,2],[-183.99,1223.86,2],[-234.03,1328.06,2],[-255.98,1259.53,2],[-355.49,1188.5,2],[-335.34,1257.01,2],[-353.59,1226.51,2],[-69.18,1096.4,2],[-103.72,1086.24,2],[294.94,168.14,2],[285.54,202.9,2],[276.14,237.65,2],[266.75,272.4,2],[173.97,590.58,2],[162.5,624.7,2],[-1301.21,1493.14,2],[-1310.82,1527.83,2],[-1307.83,1563.58,2],[365.49,-178.34,2],[80.57,971.57,2],[115.34,980.9,2],[150.11,990.23,2],[184.88,999.56,2],[21.51,1004.36,2],[11.21,1038.86,2],[411.21,1039.82,2],[436.4,1016.07,2],[376.51,1018.65,2],[406.17,998.48,2],[355.69,1025.7,2],[346.51,998.72,2],[373.89,988.38,2],[1084.98,970.2,2],[240.75,1435.68,2],[200.71,1418.29,2],[-661.85,1544.55,2],[-667.91,1579.67,2],[-727.83,1613.49,2],[396.26,-476.81,2],[386.64,-442.12,2],[377.02,-407.43,2],[367.4,-372.74,2],[347.86,-303.44,2],[337.77,-268.89,2],[327.67,-234.33,2],[317.95,-199.67,2],[298.6,-130.32,2],[288.83,-95.67,2],[279.07,-61.02,2],[223.6,-37.43,2],[189.17,-47.97,2],[-297.25,-733.97,2],[-598.65,-1464.82,2],[-622.26,-1439.04,2],[-623.32,-1404.38,2],[914.24,-218.99,2],[942.8,-220.36,2],[951.3,-255.34,2],[-1584.92,1220.39,2],[-850.79,1596.49,2],[-886.53,1592.14,2],[-922.26,1587.79,2],[-952.26,1572.31,2],[-980.82,1550.85,2],[-1011.31,1531.71,2],[-1041.82,1512.61,2],[-1074.3,1498.49,2],[-1109.06,1489.26,2],[-1143.4,1478.46,2],[-1177.74,1467.67,2],[-1030.14,1480.78,2],[-1027.69,1445.23,2],[-604.92,1299.63,2],[-616.17,1333.83,2],[-624.48,1368.72,2],[-624.9,1404.65,2],[-623.19,1440.61,2],[-620.97,1476.54,2],[578.16,1347.58,2],[553.78,1373.95,2],[606.5,1361.26,2],[582.99,1388.3,2],[560.29,1415.84,2],[292.01,511.55,2],[273.23,543.83,2],[-399.87,-1800.17,2],[160.54,-1483.72,2],[143.83,-1514.78,2],[339.84,-563.97,2],[334.18,-528.41,2],[318.8,-506.49,2],[290.37,-517.66,2],[296.56,-553.12,2],[302.75,-588.59,2],[2041.95,121.58,2],[2006.7,114.71,2],[1971.02,109.89,2],[1939.38,122.31,2],[-381.6,522.64,2],[-417.57,523.97,2],[-525.51,527.32,2],[-160.93,-37.9,2],[-179.16,-3.45,2],[-131.21,-11.66,2],[-95.51,-7,2],[-451.59,-422.11,2],[-450.19,-565.08,2],[-456.28,-529.84,2],[-473.71,-498.34,2],[-491.14,-466.84,2],[-519.83,-464.43,2],[-552.1,-480.38,2],[-569.28,-501.34,2],[-552.93,-533.41,2],[-305.11,-590.33,2],[-251.89,-1617.93,2],[-280.38,-1639.93,2],[-308.87,-1661.94,2],[-996.15,1653.43,2],[-980.61,1612.47,2],[-979.52,1578.82,2],[-143.54,1074.39,2],[147.5,1195.9,2],[133.23,1228.95,2],[121.05,1262.83,2],[108.96,1296.74,2],[96.86,1330.65,2],[905.72,1344.5,2],[907.85,1311.86,2],[916.72,1285.66,2],[923.74,1252.87,2],[923.58,1219.4,2],[931.02,1189.21,2],[938.77,1160.65,2],[934.1,1130.3,2],[931.2,1106.09,2],[933.87,1068.54,2],[930.02,1043.67,2],[926.42,1020.93,2],[954.28,1023.06,2],[1254.15,23.17,2],[1289.61,25.18,2],[1310.32,28.93,2],[1204.85,77.78,2],[1229.14,51.42,2],[1230.03,29.56,2],[1173.23,119.74,2],[1160.63,153.46,2],[1149.18,187.59,2],[1135.88,221,2],[1117.5,251.92,2],[1093.2,278.27,2],[1030.4,311.6,2],[995.37,319.88,2],[960.33,328.16,2],[889.98,343.43,2],[829.58,338.18,2],[786.81,355.2,2],[-368.37,1271.3,2],[-390.85,1245.51,2],[-407.55,1213.62,2],[-435.13,1149.1,2],[-467.76,1091.43,2],[-483.89,1060.03,2],[-502.92,1029.47,2],[-521.37,998.69,2],[-535.69,966.75,2],[-555.67,937.01,2],[-569.21,903.65,2],[-582.74,870.29,2],[-596.28,836.93,2],[-609.81,803.57,2],[-620.5,769.32,2],[-628.43,734.2,2],[-642.27,701.13,2],[-650.04,666.66,2],[-646.11,631.47,2],[-1153.17,-140.45,2],[-1124.1,-119.22,2],[-914.74,-30.32,2],[-901.26,3.06,2],[-874.64,19.13,2],[-846.08,41.04,2],[-817.52,62.96,2],[358.09,-239.84,2],[369.26,-274.06,2],[374.15,-301.74,2],[-791.62,81.09,2],[-766.12,106.5,2],[981.14,487.6,2],[-516.69,-10.39,2],[1229.82,622.84,2],[1264.2,804.92,2],[1290.6,829.07,2],[260.05,1079.89,2],[182.77,1103.77,2],[71.67,1166.02,2],[-722.1,1461.15,2],[-713.02,1495.99,2],[-726.7,1526.28,2],[-730.19,1562.05,2],[-337.95,-1047.91,2],[-302.12,-1044.46,2],[-266.28,-1041,2],[-230.44,-1037.59,2],[-158.6,-1033.17,2],[-122.61,-1032.29,2],[-146.46,-966.14,2],[-162.42,-933.97,2],[-177.36,-901.22,2],[16.37,-1459.95,2],[-110.78,1110.7,2],[427.27,-1041.4,2],[436.22,-1000.3,2],[-1348.34,-753.61,2],[-1326.62,-725.11,2],[-1311.12,-694.79,2],[-1290.48,-665.97,2],[-1307.22,-642.2,2],[-1311.7,-606.62,2],[-1335.89,-581.6,2],[-1350.06,-549.96,2],[-1350.15,-515.06,2],[-1359.15,-481.18,2],[-1373.93,-438.32,2],[-1388.11,-406.98,2],[-1381.86,-371.88,2],[-1373.89,-338.49,2],[-1378.95,-306.45,2],[-1380.26,-271.41,2],[-1382.62,-235.58,2],[-1388.09,-201.18,2],[16.86,-204.85,2],[48.44,-160.58,2],[52.92,-196.3,2],[296.54278,58.10989,2,20.602809999999998],[473.94246,682.33938,2,37.837140000000005],[-87.67317,1192.64869,2,10.16619],[268,1029,2,25.01124],[-860,1651,2,40.86108]];function Vd(i){let e=[],t=[],s=new Uint8Array(2097152);for(let[A,l,h,u]of zd){let c=u||i.city.height(A,l);e.push(A,c+[5.3,7.8,4.2,3.8][h],l),t.push(h);let d=(A+3072)/6-.5,m=(l+3072)/6-.5;for(let g=Math.floor(m)-4;g<=m+4;g++)for(let f=Math.floor(d)-4;f<=d+4;f++){if(f<0||g<0||f>=1024||g>=1024)continue;let p=2*(g*1024+f)+(h===1?1:0),v=Math.exp(-((f-d)**2+(g-m)**2)*(h===1?.37:.64));s[p]=Math.max(s[p],Math.round(v*(h===3?170:255)))}}let r=new gn(s,1024,1024,Pn);r.minFilter=r.magFilter=Mt,r.needsUpdate=!0,J.uAccents.value=r;let a=new _t;a.setAttribute("position",new ut(e,3)),a.setAttribute("kind",new ut(t,1));let o=new mi(a,new dt({uniforms:{...J},transparent:!0,depthWrite:!1,blending:ss,vertexShader:`attribute float kind;uniform float uPx,uHaze;varying float type,fade;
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
 }`}));o.renderOrder=33,i.scene.add(o),i.onFrame.push(()=>{o.visible=J.uLamps.value>.012,o.visible&&i.post.reflOn&&i.city.waterInView&&i.city.lights.push(o)})}var vA=["mini","low","medium","high"],tr={high:{dpr:2,maxPx:42e5,minScale:.72,ao:!0,refl:!0,samples:4,shadow:4096,city:1,budget:64e7,drops:9e3,dof:1},medium:{dpr:2,maxPx:3e6,minScale:.7,ao:!0,refl:!0,samples:4,shadow:2048,city:.72,budget:32e7,drops:6e3,dof:1},low:{dpr:1.5,maxPx:21e5,minScale:.65,ao:!1,refl:!1,samples:2,shadow:2048,city:.5,budget:16e7,drops:3500,dof:.8},mini:{dpr:1.5,maxPx:15e5,minScale:.55,ao:!1,refl:!1,samples:0,shadow:1536,city:.36,budget:8e7,drops:1800,dof:0}},nv=()=>matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820;function wc(i){let e=i.toLowerCase(),t=navigator.deviceMemory??8,n=navigator.hardwareConcurrency??4;return/swiftshader|llvmpipe|softpipe|basic render|software/.test(e)?"software":nv()?/adreno \(tm\) (7[3-9]|8)|apple gpu|immortalis|xclipse/.test(e)&&t>=6?"low":"mini":/rtx|gtx|radeon (rx|pro)|geforce|quadro|\barc\b.*[ab]\d{3}|apple m\d/.test(e)?/mx\d{3}|gt \d{3}|gtx (7|9)\d0m/.test(e)?"medium":"high":/intel.*(hd graphics|uhd)|mali|adreno|videocore/.test(e)||n<=4||t<=4?"low":"medium"}var xA=class{constructor(e){this.en=e;let n=new Yn,s=new Cn(1,1);n.index=s.index,n.setAttribute("position",s.getAttribute("position"));let r=327,a=Float32Array.from({length:4*2800},()=>(r=16807*r%2147483647)/2147483647);n.setAttribute("seed",new jt(a,4)),this.fm=new dt({transparent:!0,depthWrite:!1,uniforms:{...J,uRain:{value:0},uSnowF:{value:0},uC:{value:new k},uR:{value:1e3},uRt:{value:new k},uUp:{value:new k}},vertexShader:xn+"attribute vec4 seed; uniform float uRain,uSnowF,uR; uniform vec2 uWind; uniform vec3 uC,uRt,uUp; varying vec2 vU; varying float vA; varying float vS; void main(){ float isS=step(seed.w,uSnowF/max(uSnowF+uRain,.001)); float amt=max(uRain,uSnowF); vS=isS; float sp=mix(.55,.11,isS); float t=fract(seed.y-uTime*sp*(.85+.3*seed.w)); vec3 p=vec3(seed.x-.5,t,seed.z-.5); p.xz+=uWind*(1.-t)*mix(.10,.16,isS); p.x+=isS*sin(uTime*.9+seed.w*40.)*.012; vec3 base=floor(uC/(2.*uR))*0.; p.xz=fract(p.xz+.5-uC.xz/(2.*uR))-.5; p*=vec3(2.*uR,uR*.9,2.*uR); vec3 w=p+vec3(uC.x,uC.y-12.,uC.z); vec3 dir=normalize(mix(vec3(uWind.x*.18,-1.,uWind.y*.18),uUp*-1.,isS)); vec3 side=normalize(cross(dir,normalize(cameraPosition-w))); float L=mix(uR*.030,uR*.0034,isS),W=mix(uR*.0007,uR*.0034,isS); vec3 v=w+dir*position.y*L+side*position.x*W; vU=position.xy*2.; vA=step(seed.x*.999+.0005,amt)*smoothstep(0.,.08,t)*(1.-smoothstep(.85,1.,t)); gl_Position=projectionMatrix*viewMatrix*vec4(v,1.); }",fragmentShader:vn+"varying vec2 vU; varying float vA,vS; void main(){ float a=mix(1.-abs(vU.x),(1.-smoothstep(.1,1.,length(vU))),vS)*vA; vec3 c=mix(vec3(.72,.78,.86),vec3(.96,.97,1.),vS)*(uSkyCol*1.5+uSunCol*.12+vec3(1.,.8,.6)*uLamps*.10); gl_FragColor=vec4(c,a*mix(.34,.85,vS)); }"}),this.fall=new ot(n,this.fm),this.fall.frustumCulled=!1,this.fall.renderOrder=70,e.scene.add(this.fall),this.fall.visible=!1}en;fall;fm;update(e,t){let n=this.en.rig,s=this.fm.uniforms;this.fall.visible=e+t>.01,s.uRain.value=e,s.uSnowF.value=t,s.uC.value.copy(n.focus),s.uR.value=Math.max(n.pose.dist*.31,100),s.uUp.value.setFromMatrixColumn(n.cam.matrixWorld,1),this.fall.geometry.instanceCount=Math.min(2800,tr[this.en.tier].drops)}};var Hd="https://api.open-meteo.com/v1/forecast?latitude=44.3703184&longitude=38.533611&elevation=12&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m,cloud_cover,precipitation,visibility,snow_depth&wind_speed_unit=ms&timeformat=unixtime",iv=Number(new URL(Hd).searchParams.get("elevation")),sv=["now","day","sunset","night","manual"],Gd=i=>sv.includes(i)?i:"now",rv=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Moscow",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),nr=i=>rv.format(i),Wd=(i,e)=>Number.isFinite(i)&&i<=e+3e4&&e-i<27e5,ms=(i,e,t,n)=>Number.isFinite(i)?Math.max(e,Math.min(i,t)):n;function av(i){return Number.isInteger(i)?i===0?"clear":i===1||i===2?"cloudy":i===3?"overcast":i===45||i===48?"fog":[95,96,99].includes(i)?"storm":[71,73,75,77,85,86].includes(i)?"snow":[51,53,55,56,57].includes(i)?"drizzle":[61,63,65,66,67,80,81,82].includes(i)?"rain":"unknown":"unknown"}function ov(i,e){let t=i?.current,n=t?.time*1e3;if(i.utc_offset_seconds!==0||!Number.isInteger(t?.time)||!Wd(n,e)||!Number.isFinite(t.temperature_2m)||Math.abs(t.temperature_2m)>80||!Number.isFinite(i.latitude)||!Number.isFinite(i.longitude)||Math.abs(i.latitude-44.3703184)>.1||Math.abs(i.longitude-38.533611)>.14)throw Error("weather response");if(!Number.isFinite(t.cloud_cover)||!Number.isFinite(t.wind_speed_10m)||!Number.isFinite(t.weather_code)||i.current_units?.wind_speed_10m&&i.current_units.wind_speed_10m!=="m/s")throw Error("incomplete model");let s=i.current_units,r={weather_code:"wmo code",time:"unixtime",interval:"seconds",temperature_2m:"°C",cloud_cover:"%",precipitation:"mm",wind_speed_10m:"m/s",wind_direction_10m:"°",visibility:"m",snow_depth:"m"};if(![t.wind_direction_10m,t.precipitation,t.snow_depth,t.visibility].every(Number.isFinite)||t.visibility<0||t.snow_depth<0||t.precipitation<0||t.wind_direction_10m<0||t.wind_direction_10m>360||!s||Object.entries(r).some(([A,l])=>s[A]!==l)||!Number.isFinite(i.elevation)||Math.abs(i.elevation-iv)>2||t.cloud_cover<0||t.cloud_cover>100||t.wind_speed_10m<0||t.wind_speed_10m>100||!Number.isInteger(t.weather_code)||t.interval<60||t.interval>3600||!Number.isFinite(t.interval))throw Error("invalid model");let a=av(t.weather_code);if(a==="unknown")throw Error("invalid weather code");let o=ms(t.precipitation,0,180,0)*3600/ms(t.interval,60,3600,900);return{t:n,grid:[i.latitude,i.longitude,i.elevation],tempC:t.temperature_2m,wx:a,cloud:ms(t.cloud_cover,0,100,30)/100,visibilityM:ms(t.visibility,10,12e4,a==="fog"?900:18e3),windMps:ms(t.wind_speed_10m,0,80,3),windDir:ms(t.wind_direction_10m,0,360,230),snowDepthM:ms(t.snow_depth,0,6,0),precipMm:t.precipitation,interval:t.interval,precipMmH:o,snowMmH:a==="snow"?o:0}}function Yd(i,{load:e=fetch,now:t=Date.now}={}){let n=null,s=null,r=0,a=!1,o=!1;function A(){return Wd(n?.t,t())?n:null}function l(){o=!1,s&&(s.abort(),s=null,r=0)}async function h(){if(!o||s||t()<r)return;let u=new AbortController;s=u,r=t()+6e5,a=!1;let c=setTimeout(()=>{s===u&&(s=null,u.abort(),n=null,a=!0,i())},8e3);try{let d=await e(Hd,{signal:u.signal,credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store"});if(!d.ok)throw Error("HTTP");let m=ov(await d.json(),t());s===u&&!u.signal.aborted&&(n=m,a=!1)}catch{s===u&&(a=!0,n=null)}finally{clearTimeout(c),s===u&&(s=null,i())}}return{clear(){l(),n=null,a=!1,r=0},start(){return o=!0,h()},poll:h,stop:l,value:A,failed:()=>a||!!(n&&!A()),retry(){if(!s)return r=0,h()}}}var gs=6e4,Xd=180*gs,Cc=i=>new Date(i+Xd).toISOString().slice(0,10),Av=i=>Math.floor((i+Xd)/gs)%1440,_A=i=>Date.parse(i+"T00:00:00+03:00"),lv="2026-06-18";function Sc(i){return/^20[2-9][0-9]-\d\d-\d\d$/.test(i)&&Number.isFinite(_A(i))&&Cc(_A(i))===i}var yA;function Ic(i){if(yA?.day===i)return yA;let e=_A(i);function t(n,s,r){let a=n*3600,o=s*3600;for(;o-a>1;){let A=Math.floor((a+o)/2);er(e+A*1e3).sun.alt>=-.833===r?o=A:a=A}return Math.round(o/60)}return yA={day:i,start:e,rise:t(0,12,!0),set:t(12,24,!1)},yA}function qd(i,e){let t=Gd(i.get("light")||"day"),n=i.get("date"),s=i.get("time"),r=Sc(n)?n:["day","sunset","night"].includes(t)?lv:Cc(e),a=/^([01]\d|2[0-3]):[0-5]\d$/.test(s)?Number(s.slice(0,2))*60+Number(s.slice(3)):720;return{mode:t,day:r,minutes:a,weather:Object.hasOwn(Jd,i.get("weather"))?i.get("weather"):"auto"}}var Jd={auto:null,clear:{cloud:.025,visibilityM:42e3,windMps:1.6},cloudy:{cloud:.84,visibilityM:18e3,windMps:6},fog:{cloud:.91,visibilityM:450,windMps:1},rain:{cloud:.99,visibilityM:3800,windMps:9,precipMmH:5.5},snow:{cloud:.94,visibilityM:2500,windMps:4,precipMmH:2,snowMmH:2,snowDepthM:.095}};function Kd(i,e,t){let n=i.mode==="now",s=n?Cc(e):i.day,{start:r,rise:a,set:o}=Ic(s),A=n?Av(e):i.mode==="sunset"?o-16:i.mode==="night"?1350:i.mode==="day"?805:i.minutes,l=n?e:r+gs*A,h=n&&i.weather==="auto"&&!!t,u=i.weather!=="auto",c=h?t:u?{...Jd[i.weather],wx:i.weather,windDir:288}:{cloud:n?.27:i.mode==="day"?.065:.23,windDir:275,visibilityM:n?21e3:4e4,windMps:n?3:2.6},d=Math.max(0,(c.precipMmH||0)-(c.snowMmH||0));return{ms:l,day:s,m:A,real:n,live:h,sample:u,w:c,rise:a,set:o,wet:Math.min(.94,Math.sqrt(d)*.51+(c.wx==="fog"?.32:0)),snow:Math.min(.95,Math.sqrt((c.snowDepthM||0)*6)),rain:d}}function Zd(i,e){i.set("light",e.mode),e.mode!=="now"?i.set("date",e.day):i.delete("date"),e.mode==="manual"?i.set("time",nr(_A(e.day)+e.minutes*gs)):i.delete("time"),e.weather==="auto"?i.delete("weather"):i.set("weather",e.weather)}var xt=i=>document.querySelector(i),bA=i=>[...document.querySelectorAll(i)],Ft=(i,e)=>document.documentElement.lang==="ru"?i:e,cv={now:["Сейчас","Now"],day:["День","Day"],sunset:["Закат","Sunset"],night:["Ночь","Night"],manual:["Вручную","Custom"],auto:["Авто","Auto"],clear:["Ясно","Clear"],cloudy:["Облачно","Cloudy"],overcast:["Пасмурно","Overcast"],fog:["Туман","Fog"],rain:["Дождь","Rain"],drizzle:["Морось","Drizzle"],snow:["Снег","Snow"],storm:["Гроза","Storm"],no:["Без данных","No data"],loading:["Обновление…","Updating…"],title:["Время и погода","Time & weather"],close:["Закрыть","Close"],play:["Смотреть закат","Play sunset"],pause:["Пауза","Pause"],date:["Дата в Архипо-Осиповке","Date in Arkhipo-Osipovka"],time:["Местное время в Архипо-Осиповке","Local time in Arkhipo-Osipovka"]},en=i=>Ft(...cv[i]),jd={sun:"M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",moon:"M20 15a9 9 0 0 1-11-11A9 9 0 1 0 20 15Z",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 11.6.1A4 4 0 1 1 18 17Z",rain:"M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11.6.1A4 4 0 1 1 18 14ZM8 17l-2 4m7-4-2 4m7-4-2 4",close:"M6 6l12 12M6 18 18 6",snow:"M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3"},EA=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},MA=(i,e)=>{i.title=e,i.setAttribute("aria-label",e)},$d=(i,e)=>i.setAttribute("aria-pressed",String(e)),ef=(i,e)=>nr(Ic(i).start+gs*e),Tc=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+i+'"/></svg>';function tf(i,e,t,n){let s=t.searchParams,r=qd(s,Date.now());r.day=Qd(r.day),s.has("season")&&!s.has("light")&&(r.mode="day");let a=kd(P=>{r.day=P,r.weather="auto",(r.mode==="now"||r.mode==="manual")&&(r.mode="day"),V(),B()},!0),o=xt("#atmos"),A=xt("#air"),l=xt("#hours"),h=xt("#date"),u=xt("#play"),c=Yd(D),d=()=>!A.hidden,m=!1,g=!1,f=null,p="",v="",_=0,y,E=0,M=0,x=0,b="living-city.arkhipo-osipovka.weather";try{m=localStorage.getItem(b)==="on"}catch{}let S=()=>r.mode==="now"&&r.weather==="auto"&&m&&navigator.onLine&&!document.hidden;Vd(i),J.uTrafficOn.value=0,J.uTide.value=0;function I(){let{w:P,ms:Q,m:ee,wet:G,snow:K,rain:te}=y,he=er(Q).sun,Me=[Math.floor(Q/gs),P.t,P.wx,P.cloud,P.windMps,P.windDir,P.visibilityM,te,K,P.snowMmH,y.live,r.weather,r.mode,e.matches].join();if(v===Me)return he;v=Me;let N=oA(y.day,In.id);J.uFlower.value=N.flower;let R=y.real||y.sample?K:N.snow,{alt:H,night:j}=Nd(Q,P,{...N,snow:R,wet:G}),Z=EA(-8,-2,H)*(1-EA(2,12,H))*(1-EA(.4,.92,P.cloud));return J.uHour.value=ee/60,J.uLamps.value=Math.max(J.uLamps.value,.38*Z),J.uSunCol.value.multiplyScalar(1-.09*Z),J.uHorizon.value.x+=.09*Z,J.uFogCol.value.x+=.18*Z,J.uHaze.value+=.085*Z,J.uGndCol.value.x+=.105*Z,J.uHaze.value+=.018+.056*Z,J.uFogDen.value+=79e-6+37e-6*Z,J.uSkyCol.value.z+=.033*j,J.uSkyCol.value.y+=.037*j,J.uSkyCol.value.x+=.013*j,J.uSkyCol.value.z*=1+.04*Z+.36*j,J.uHorizon.value.y+=.085*Z,J.uSkyCol.value.y+=.092*Z,J.uFogCol.value.y+=.083*Z,J.uFogCol.value.x+=.1*Z,J.uGndCol.value.y+=.042*Z,J.uSkyCol.value.x+=.165*Z,J.uSkyCol.value.x+=.006*j,J.uSkyCol.value.y+=.012*j,J.uSkyCol.value.z+=.021*j,J.uFogDen.value=Math.min(41e-5,J.uFogDen.value*(.66+.2*Z+.34*J.uHaze.value)),J.uHaze.value=Math.min(.64,J.uHaze.value),J.uHorizon.value.x+=.16*Z,J.uFogCol.value.z+=.047*j,J.uSkyCol.value.x+=.012*j,J.uSkyCol.value.z+=.022*j,i.night=j,i.soft=.62*EA(12,1,H),i.exposure=1+.57*Z+.7*j,i.lightRevision++,i.sDirty=!0,E=e.matches?0:Math.min(.83,Math.sqrt(te)*.56),M=e.matches?0:Math.min(.86,Math.sqrt(P.snowMmH||0)*.62),!f&&E+M>.01&&(f=new xA(i)),f?.update(E,M),s.has("inspect")&&Object.assign(o.dataset,{alt:H,az:he.az,lamps:J.uLamps.value,wet:G,snow:R,wind:P.windMps,cloud:P.cloud,night:j,ms:Q,model:y.live?P.t:"",drops:E+M}),he}function D(){let P=Date.now();y=Kd(r,P,S()?c.value():null);let{w:Q,real:ee,ms:G,m:K,live:te,sample:he,rise:Me,set:N,day:R}=y,H=I(),j=nr(G),Z=document.documentElement.lang,Ae=[Z,R,j,r.mode,r.weather,te,Q.t,m,navigator.onLine,c.failed(),g].join();if(p===Ae)return;p=Ae,a(R,{...oA(R,In.id),snow:J.uSnow.value},ee),o.hidden=!1,o.dataset.mode=r.mode,o.dataset.weather=te?"model":he||!ee?"preset":"fallback",document.body.dataset.night=String(H.alt<-4);let Ye=new Intl.NumberFormat(Z,{maximumFractionDigits:1}).format,ve=Q.wx==="snow"?"snow":["rain","drizzle","storm"].includes(Q.wx)?"rain":Q.cloud>.58?"cloud":H.alt<0?"moon":"sun";xt("#symbol").innerHTML=Tc(jd[ve]),xt("#clock").textContent=xt("#local").textContent=j,xt("#clock").dateTime=j;let $e=Ft("МСК","MSK");xt("#msk").textContent=$e;let Ge=g?Ft("Закат ▸","Sunset ▸"):te?Ye(Q.tempC)+" °C · "+en(Q.wx):he?en(Q.wx)+" · "+Ft("сцена","scene"):ee?m?c.failed()||!navigator.onLine?en("no"):en("loading"):Ft("Сейчас · МСК","Now · MSK"):en(r.mode)+" · "+Ft("сцена","scene");xt("#skytext").textContent=Ge,xt("#smallmode").textContent=g?"▶ "+en("sunset"):te?Ye(Math.round(Q.tempC))+" °C":en(he?Q.wx:r.mode),xt("#prettydate").textContent=new Intl.DateTimeFormat(Z==="ru"?"ru-RU":"en-GB",{timeZone:"Europe/Moscow",day:"numeric",month:"short",year:"numeric"}).format(G).replace(/ г\.$/,""),xt("#west").textContent=Ft("Вид на запад","Look west"),o.dataset.playing=String(g),MA(o,en("title")+" · "+j+" "+$e+" · "+Ge),xt("#airtitle").textContent=en("title"),MA(xt("#airclose"),en("close")),xt("#airclose").innerHTML=Tc(jd.close);for(let Ze of bA("[data-light]"))Ze.textContent=en(Ze.dataset.light),$d(Ze,Ze.dataset.light===r.mode);for(let Ze of bA("[data-wx]"))Ze.textContent=en(Ze.dataset.wx),$d(Ze,Ze.dataset.wx===r.weather);xt("#conditions").textContent=Ft("Погода","Weather"),l.value=K,l.setAttribute("aria-valuetext",j),MA(l,en("time")),MA(h,en("date")),h.lang=Z,h.value!==R&&(h.value=R),xt("#rise").textContent=Ft("Восход ","Sunrise ")+ef(R,Me),xt("#set").textContent=Ft("Заход ","Sunset ")+ef(R,N),l.style.setProperty("--rise",Me/14.4+"%"),l.style.setProperty("--set",N/14.4+"%"),u.innerHTML=Tc(g?"M8 5v14m8-14v14":"M8 5l11 7-11 7Z")+en(g?"pause":"play");let Ne=te?Ft("Модель для района Архипо-Осиповки","Arkhipo-Osipovka area model")+" · "+nr(Q.t)+" "+$e+" · "+Ye(Q.tempC)+" °C · "+en(Q.wx)+" · "+Ye(Q.windMps)+Ft(" м/с"," m/s"):he?Ft("Погода задана вручную. Для данных модели выбери «Сейчас» и «Авто».","Weather is simulated. Choose Now and Auto for model data."):ee?m?!navigator.onLine||c.failed()?Ft("Нет свежих данных. Свет следует местному времени. Погода условная.","No fresh data. Lighting uses local time. Weather is simulated."):Ft("Запрашиваем модель для центра Архипо-Осиповки…","Requesting Arkhipo-Osipovka model…"):Ft("Свет по местному времени. Погода условная. Можно подключить модель для центра Архипо-Осиповки.","Light follows local time. Weather is simulated. You can connect the Arkhipo-Osipovka model."):Ft("Свет по выбранной дате. Погода условная. Для данных модели выбери «Сейчас».","Simulated weather for the selected date. Choose Now to use model data.");xt("#wstatus").textContent=Ne,xt("#source").textContent=te?"Open-Meteo · "+Ft("модель","model"):"Open-Meteo ↗",xt("#watch").classList.toggle("live",te),xt("#play").setAttribute("aria-pressed",String(g)),xt("#connect").textContent=m?Ft("Отключить модель","Disable model"):Ft("Включить погоду","Enable weather"),xt("#wxRetry").textContent=Ft("Повторить","Retry"),xt("#connect").hidden=!(ee&&!he),xt("#wxRetry").hidden=!(ee&&!he&&m&&c.failed()&&navigator.onLine)}function U(){s.delete("season"),Zd(s,r);try{history.replaceState(null,"",t.href)}catch{}}function V(){g=!1,S()?c.start():c.stop(),U(),D()}document.addEventListener("keydown",P=>{P.key==="Escape"&&d()&&(P.preventDefault(),B(),o.focus({preventScroll:!0}))}),document.addEventListener("pointerdown",P=>{d()&&!A.contains(P.target)&&!o.contains(P.target)&&!P.target.closest("#lang")&&B()});function B(){A.hidden=!0,o.setAttribute("aria-expanded","false"),document.body.classList.remove("showair")}o.onclick=()=>{if(d()){B();return}n(),A.hidden=!1,o.setAttribute("aria-expanded","true"),document.body.classList.add("showair"),A.scrollTop=0,D()},xt("#airclose").onclick=()=>{B(),o.focus({preventScroll:!0})};for(let P of bA("[data-light]"))P.onclick=()=>{r.day=y.day,r.mode=P.dataset.light,r.mode==="now"&&(r.weather="auto"),V()};for(let P of bA("[data-wx]"))P.onclick=()=>{r.weather=P.dataset.wx,V()};l.oninput=()=>{Object.assign(r,{mode:"manual",minutes:Number(l.value),day:y.day}),V()},h.onchange=()=>{if(!Sc(h.value)){h.value=y.day;return}r.mode==="now"&&(r.mode="manual",r.minutes=y.m),r.day=h.value,V()},u.onclick=()=>{if(g){V();return}Object.assign(r,{mode:"manual",day:y.day,minutes:y.set-35}),c.stop(),g=!0,_=performance.now(),U(),D(),B()},xt("#connect").onclick=()=>{m=!m;try{localStorage.setItem(b,m?"on":"off")}catch{}m||c.clear(),V()},xt("#wxRetry").onclick=()=>{S()&&(c.retry(),D())};function z(){document.hidden&&g&&(g=!1,U()),S()?c.start():c.stop(),D()}return document.addEventListener("visibilitychange",z),addEventListener("offline",()=>{c.clear(),D()}),addEventListener("online",z),addEventListener("pagehide",()=>c.stop()),addEventListener("pageshow",z),e.addEventListener("change",D),setInterval(()=>{document.hidden||(S()&&c.poll(),D())},1e3),i.onFrame.push(()=>{let P=performance.now();if(i.animateSky=g||E+M>.01,!!i.skyReady()){if(g){let Q=Math.min(75,Math.floor((P-_)/270)),ee=y.set-35+Q;ee!==r.minutes&&(r.minutes=ee,Q===75&&(g=!1),D(),U())}f&&E+M>.01&&!document.hidden&&(f.update(E,M),P-x>=(i.tier==="mini"?95:45)&&(x=P,i.lightRevision++))}}),z(),{hide:B,open:d,refresh:D,state:r,get snapshot(){return y}}}var wA=class{anchor;age=0;update(e,t,n,s,r){if(!e){this.anchor=void 0,this.age=0;return}let a=this.anchor;return(!a||r||++this.age>=12||Math.abs(t-a.az)>=12||Math.abs(s-a.count)>3||n-a.built>6||n<a.built)&&(this.age=0,this.anchor={az:t,built:n,count:s}),this.anchor}};function nf(i,e,t,n,s){let r=Math.min(Math.max(420,i*.44),14e3)*Math.max(1,n*.62),a=e*Math.PI/180,o=Math.cos(a),A=Math.sin(a),l={radius:r,shift:o*r*.3};if(!s||i>=900)return l;let h=Math.tan(t*Math.PI/360),u=i*h/(A+h*o),c=i*h/Math.max(.001,A-h*o),d=(c-u)*.5,m=c*A*n,g=Math.hypot((c+u)*.5,m)*1.13+16,f=Math.min(1,Math.max(0,(i-620)/280)),p=Math.min(r,Math.max(52,g)),v=p+(r-p)*f*f*(3-2*f),_=Math.min(1,Math.max(0,(v/r-.65)/.35)),y=_*_*(3-2*_);return{radius:v,shift:Math.min(d,v*.58)*(1-y)+y*l.shift}}function sf(i,e){return Math.min(55e-6,2*i/e*.36/(6*i+3990))}function rf(i,e){let t=i.packs.map(()=>({size:0,ranges:[],full:!1}));for(let[h,u,c]of Object.values(i.index))t[h].size=Math.max(t[h].size,u+c);let n=(h,u,c)=>h.find(d=>d.start<=u&&c<=d.end),s=new Map,r=!0;function a(h){let u=new Map;for(let{kind:c,tx:d,ty:m}of h){let g=i.index[c+"/"+d+"_"+m+".bin"];if(!g)continue;let[f,p,v]=g;n(t[f].ranges,p,p+v)||(u.has(f)||u.set(f,[]),u.get(f).push({start:p,end:p+v}))}for(let[c,d]of u){let m=[],{ranges:g}=t[c];d.sort((f,p)=>f.start-p.start);for(let f of d){let p=m.at(-1);p&&f.start-p.end<=10*1024&&!g.some(v=>v.start>=p.end&&v.end<=f.start)?p.end=f.end:m.push(f)}u.set(c,m)}if(s=u,r&&u.size&&(r=!1,u.size<=5))for(let[c,d]of u){if(d.length!==1)continue;let{start:m,end:g}=d[0];o(c,m,g).pending.catch(()=>{})}}function o(h,u,c){let d=t[h],m=d.size,g=n(d.ranges,u,c);if(g)return g;let f={start:u,end:c};return d.ranges.push(f),f.pending=(async()=>{let p=u>0||c<m;if(p&&d.probe&&!d.ranged){let _=d.probe;try{let y=await _.pending;if(y.byteLength===m)return f.start=0,f.end=m,y}catch{}if(d.full)return o(h,0,m).pending.then(y=>y.slice(u,c))}p&&!d.probe&&(d.probe=f);let v=await e(i.packs[h],p?{headers:{Range:"bytes="+u+"-"+(c-1)}}:{});if(v.status===200){let _=await v.arrayBuffer();if(_.byteLength!==m)throw Error("Truncated pack");return f.start=0,f.end=m,d.ranges=[f],_}if(p&&v.status===206&&v.headers.get("Content-Range")==="bytes "+u+"-"+(c-1)+"/"+m){let _=await v.arrayBuffer();if(_.byteLength===c-u)return d.ranged=!0,_}throw Error("Invalid pack response "+v.status)})().catch(p=>{if(d.ranges=d.ranges.filter(v=>v!==f),u===0&&c===m)throw p;return d.full=!0,o(h,0,m).pending.then(v=>v.slice(u,c))}),f}async function A(h,u=!1){let c=h.split("?")[0].split("/city/").pop(),d=i.index[c];if(!d)throw Error("Unknown tile "+c);let[m,g,f]=d,p=t[m],v=n(p.ranges,g,g+f);if(!v){if(u){!p.full&&!p.ranges.some(E=>E.start<g+f&&g<E.end)&&await o(m,g,g+f).pending;return}let y=n(s.get(m)||[],g,g+f);v=!p.full&&y?o(m,y.start,y.end):o(m,0,p.size)}return(await v.pending).slice(g-v.start,g-v.start+f)}function l(h){t[h]&&o(h,0,t[h].size).pending.catch(()=>{})}return{bytes:A,plan:a,join:l}}var{bytes:Bc,plan:hv,join:uv}=rf(MAP_FILES,async(i,e)=>{let t=window.__lcStart;if(t?.path===i&&!e.headers){delete window.__lcStart;let n=await t.response;if(n?.status===200)return n}return fetch(new URL(i,document.baseURI),e)});window.__lcStart?.path===MAP_FILES.packs[1]&&uv(1);function af(i){return new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")))}async function Qn(i){return af(await Bc(i))}Qn.plan=hv;Qn.warm=async(i,e,t)=>{let n=Math.floor(i/1e3),s=Math.floor(-e/1e3);for(let r of["g","b"]){let a=r+"/"+n+"_"+s+".bin",o=MAP_FILES.index[a];if(!(!t()||!o||o[2]>245760))try{await Bc("/city/"+a,!0)}catch{}}};var dv="const fetch = async b => ("+af.toString()+`)(b);
var m=(o,s,e,r)=>{let n=new Int16Array(e*r);for(let t=0;t<r;t++){let a=s+t*2*e,c=a+e,i=0;for(let u=0,y=t;u<e;u++,y+=r){let f=o[a+u]|o[c+u]<<8;i=i+(f>>>1^-(f&1))|0,n[y]=i}}return n},A=(o,s,e,r)=>{let n=new Uint8Array(e*r);for(let t=0;t<r;t++){let a=0,c=s+t*e;for(let i=0,u=t;i<e;i++,u+=r)a=a+o[c++]&255,n[u]=a}return n},U=(o,s,e)=>{let r=new Uint16Array(e),n=0;for(let t=0;t<e;t++){let a=o[s+t]|o[s+e+t]<<8;n=n+(a>>>1^-(a&1))&65535,r[t]=n}return r},b=(o,s,e)=>{let r=new Uint32Array(e),n=0;for(let t=0;t<e;t++){let a=(o[s+t]|o[s+e+t]<<8|o[s+2*e+t]<<16|o[s+3*e+t]<<24)>>>0;n=n+(a>>>1^-(a&1))|0,r[t]=n}return r};function l(o){let s=new DataView(o);if(s.getUint32(0)!==1279415346)throw new Error("unknown tile format");let e=s.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(o,8,e))),n=new Uint8Array(o),t=8+e,a={};for(let[c,[i,u,y,f]]of Object.entries(r.s))a[c]=y==="i2"?m(n,t+i,u/f,f):y==="u1"?A(n,t+i,u/f,f):y==="u2"?U(n,t+i,u):b(n,t+i,u);return delete r.s,{head:r,s:a}}var d=postMessage;onmessage=async o=>{let{id:s,url:e}=o.data;try{let r=await fetch(e);if(!r.ok)throw new Error(String(r.status));let{head:n,s:t}=l(await r.arrayBuffer()),a=0,c=Object.values(t).map(i=>(a+=i.byteLength,i.buffer));d({id:s,head:n,s:t,bytes:a},c)}catch(r){d({id:s,error:String(r)})}};
`,fv=URL.createObjectURL(new Blob([dv],{type:"text/javascript"})),CA=class extends Worker{constructor(){super(fv,{type:"module"})}async postMessage({id:e,url:t}){try{let n=await Bc(t);super.postMessage({id:e,url:n},[n])}catch(n){this.dispatchEvent(new MessageEvent("message",{data:{id:e,error:String(n)}}))}}};var SA=class{kernel;xy=new Float32Array(0);vp=new qe;matrix=new qe;width=0;height=0;start(e,t,n){this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.width=t,this.height=n}get bytes(){return this.xy.byteLength}compact(e,t,n,s=4){let r=t.index,a=r.array,o=Math.min(a.length,t.drawRange.count);if(o<1800||t.drawRange.start!==0)return!1;let A=this.matrix.multiplyMatrices(this.vp,n).elements,l=this.width,h=this.height,u=2*(e.length/s);this.xy.length<u&&(this.xy=new Float32Array(2**Math.ceil(Math.log2(u))));let c=this.xy;for(let g=0,f=0;g<e.length;g+=s,f+=2){let p=Math.max(-32767,e[g]),v=Math.max(-32767,e[g+1]),_=Math.max(-32767,e[g+2]),y=A[3]*p+A[7]*v+A[11]*_+32767*A[15];if(y<32767){c[f]=c[f+1]=NaN;continue}let E=.5/y;c[f]=l*(.5+E*(A[0]*p+A[4]*v+A[8]*_+32767*A[12]))-.5,c[f+1]=h*(.5+E*(A[1]*p+A[5]*v+A[9]*_+32767*A[13]))-.5}let d=this.kernel?.(c,u,a,o,l,h),m=d??0;if(d===void 0)for(let g=0;g<o;g+=3){let f=a[g]*2,p=a[g+1]*2,v=a[g+2]*2,_=c[f],y=c[f+1],E=c[p],M=c[v],x=c[p+1],b=c[v+1],S=Math.max(0,Math.ceil(Math.min(_,E,M)-.125)),I=Math.min(l-1,Math.floor(Math.max(_,E,M)+.125));if(S>I)continue;let D=Math.max(0,Math.ceil(Math.min(y,x,b)-.125)),U=Math.min(h-1,Math.floor(Math.max(y,x,b)+.125));if(!(D>U)){if(S===I&&U===D){let V=(E-_)*(U-y)-(x-y)*(S-_),B=(M-E)*(U-x)-(b-x)*(S-E),z=(_-M)*(U-b)-(y-b)*(S-M),P=.125*(Math.max(_,E,M)-Math.min(_,E,M)+Math.max(y,b,x)-Math.min(y,b,x))+.04;if(Math.min(V,B,z)<-P&&Math.max(V,B,z)>P)continue}a[m++]=a[g],a[m++]=a[g+1],a[m++]=a[g+2]}}return m===o?!1:(t.setDrawRange(0,m),m&&(r.clearUpdateRanges(),r.addUpdateRange(0,m),r.needsUpdate=!0),!0)}};function pv(i,e){let t=i+32e3,n=32e3-e;if(t<0||n<0||t>=64e3||n>=64e3)return 0;let s=t%16e3,r=n%16e3;return s<32||r<32||s>15968||r>15968?0:1<<(t/16e3|0)+4*(n/16e3|0)}function mv(i,e,t){i.userData.sampleBytes=e.byteLength,i.userData.sample=(n,s)=>{n.compact(e,i,s)&&t()}}function Rc(i,e){return pv(i[e*4],i[e*4+2])}function of(i,e,t,n=0){let s=i.index.array;if(s.length<2400)return;let r=i.getAttribute("pos4").array,a=new Uint8Array(s.length/3),o=new Uint8Array(a.length),A=new Uint8Array(64);A.fill(1);let l=Array.from({length:64},()=>new Ot),h=new k,u=f=>Math.max(0,Math.min(7,(f+32e3)/8e3|0)),c=0;for(let f=0;f<s.length;f+=3){let p=Rc(r,s[f])&Rc(r,s[f+1])&Rc(r,s[f+2]);if(a[f/3]=p?31-Math.clz32(p):16,c|=p,t===void 0)continue;let v=s[f]*4,_=u(r[v])+u(r[v+2])*8;o[f/3]=_;for(let y=f;y<f+3;y++){let E=s[y]*4;l[_].expandByPoint(h.set(t+r[E]/16,r[E+1]/16,n+r[E+2]/16))}}if(!c&&t===void 0)return;for(let f of l)f.isEmpty()||f.expandByVector(h.set(4,160,4));let d=s.slice(),m=new Et(d,1).setUsage(dn);i.setIndex(m),i.userData.extra=d.byteLength+a.byteLength+o.byteLength+A.byteLength,e&&(i.userData.fullCaster=s.length);let g=0;t===void 0&&mv(i,r,()=>{g=-1}),i.userData.maskRange=(f,p)=>{f&=c;let v=f!==g;for(let E=0;E<64;E++){let M=+(!p||l[E].isEmpty()||p.intersectsBox(l[E]));M!==A[E]&&(A[E]=M,v=!0)}if(!v)return;g=f;let _=0,y=s.length;for(let E=0;E<a.length;E++){let M=!A[o[E]]||f&1<<a[E],x=M?y-=3:_,b=E*3;d[x]=s[b],d[x+1]=s[b+1],d[x+2]=s[b+2],M||(_+=3)}i.setDrawRange(0,_),m.clearUpdateRanges(),!e&&_&&m.addUpdateRange(0,_),m.needsUpdate=!0}}function Af(i,e){let t=0,{min:n,max:s}=i;for(let r of e.planes){let{x:a,y:o,z:A}=r.normal;t=Math.max(t,-(r.constant+a*(a<0?n.x:s.x)+o*(o<0?n.y:s.y)+A*(A<0?n.z:s.z)))}return t}function lf(i,e,t){let n=Af(i,e);if(n<=0||n>120)return 1/0;let s=Af(i,t)-n;return s>.08&&s<80&&n<=2.5*s?n/s:1/0}var gv=new Float64Array(24),vv=new Float64Array(24);function cf(i,e){if(!e)return!0;let[t,n,s,r,a,o]=e,A=gv,l=vv,h=8;A[0]=t,A[1]=s,A[2]=r,A[3]=s,A[4]=r,A[5]=o,A[6]=t,A[7]=o;for(let u of i.planes){let{x:c,y:d,z:m}=u.normal,g=u.constant+d*(d<0?n:a)+.01,f=A[h-2],p=A[h-1],v=c*f+m*p+g,_=0;for(let E=0;E<h;E+=2){let M=A[E],x=A[E+1],b=c*M+m*x+g;if(v<0!=b<0){let S=v/(v-b);l[_++]=f+S*(M-f),l[_++]=p+S*(x-p)}b>=0&&(l[_++]=M,l[_++]=x),f=M,p=x,v=b}if(!_)return!1;h=_;let y=A;A=l,l=y}return!0}var IA=class{batch=new mi(new _t,tA);last=[];next=[];buffer=new Et(new Float32Array(3*256),3).setUsage(dn);constructor(e){this.batch.renderOrder=30,this.batch.visible=!1,this.batch.frustumCulled=!1,this.batch.name="street lights",this.batch.geometry.setAttribute("position",this.buffer),e.add(this.batch)}add(e){this.next.push(e)}finish(){let e=this.next;if(this.batch.visible=e.length>0,e.length!==this.last.length||e.some((t,n)=>t!==this.last[n])){let t=e.reduce((s,r)=>s+r.geometry.attributes.position.count,0);t>this.buffer.count&&(this.batch.geometry.dispose(),this.buffer=new Et(new Float32Array(3*Vr.ceilPowerOfTwo(t)),3).setUsage(dn),this.batch.geometry.setAttribute("position",this.buffer));let n=0;for(let s of e){let r=s.geometry.attributes.position.array,a=s.position.x,o=s.position.z;for(let A=0;A<r.length;A+=4)this.buffer.setXYZ(n++,a+r[A]/16,r[A+1]/16,o+r[A+2]/16)}this.batch.geometry.setDrawRange(0,n),n&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,n*3),this.buffer.needsUpdate=!0),this.next=this.last,this.last=e}this.next.length=0}get bytes(){return this.buffer.array.byteLength}};function Dc(i){let e=[];for(let s of i)for(let r=0;r<s.length;r+=4)e.push({v:s,i:r,at:(r+2)/s.length});e.sort((s,r)=>s.at-r.at);let t=new Int16Array(e.length*4),n=new Float64Array(e.length);for(let s=0;s<e.length;s++){let r=e[s];n[s]=r.at;for(let a=0;a<4;a++)t[4*s+a]=r.v[r.i+a]}return{data:t,count:s=>{let r=0,a=n.length;for(;r<a;){let o=r+a>>>1;n[o]<=s?r=o+1:a=o}return r}}}function hf(i,e,t){let{data:n,count:s}=Dc(i),r=()=>new jt(new Int16Array(n.length),4,!0).setUsage(dn),a=r(),o=r(),A=new Ot,l=new k,h=new Dt;for(let v=0;v<n.length;v+=4)A.expandByPoint(l.set(n[v]/16,n[v+1]/16,n[v+2]/16));let u=A.getBoundingSphere(new Dt);u.radius+=46;function c(v){let _=new Yn;_.setAttribute("inst",v),_.instanceCount=0,_.boundingSphere=u;let y=new ot(_,ls);return y.position.set(e,0,t),y.matrixAutoUpdate=!1,y.updateMatrix(),y.updateMatrixWorld(!0),y.visible=!1,y.renderOrder=8,y.userData.n=n.length/4,y.userData.depth=eA,y}let d=c(a),m=c(o);d.geometry.userData.extra=n.byteLength*3,m.userData.shadowOnly=!0;let g=0;m.userData.clipShadow=v=>{m.geometry.instanceCount=p(o,v)};function f(v,_,y,E){g=s(_);let M=d.geometry;M.getAttribute("position")!==v&&(M.setAttribute("position",v),m.geometry.setAttribute("position",v)),M.instanceCount=E?p(a,y):0,d.visible=M.instanceCount>0}function p(v,_){let y=v.array,E=0,M=!1;for(let x=0;x<g*4;x+=4){let b=n[x+3]*.1;if(h.center.set(e+n[x]/16,n[x+1]/16+.52*b,t+n[x+2]/16),h.radius=1.15*b+1,!!_.intersectsSphere(h))for(let S=x;S<x+4;S++,E++)y[E]!==n[S]&&(y[E]=n[S],M=!0)}return M&&(v.clearUpdateRanges(),v.addUpdateRange(0,E),v.needsUpdate=!0),E/4}return{main:d,shadow:m,select:f}}function TA(i,e,t,n,s,r,a,o=!0){if(t.length<2700)return;let A=new Uint8Array(t.length/3),l=Array.from({length:64},()=>new Ot),h=a?.(e,t,A);if(h)for(let v=0;v<64;v++){let _=v*6;h[_]>h[_+3]||(l[v].min.set(h[_]/16+n,h[_+1]/16,h[_+2]/16+s),l[v].max.set(h[_+3]/16+n,h[_+4]/16,h[_+5]/16+s))}else{let v=new k;for(let _=0;_<t.length;_+=3){let y=t[_]*4,E=Math.max(0,Math.min(7,(e[y]+8e3)/2e3|0))+Math.max(0,Math.min(7,(e[y+2]+8e3)/2e3|0))*8;A[_/3]=E;for(let M=_;M<_+3;M++){let x=t[M]*4;l[E].expandByPoint(v.set(e[x]/16+n,e[x+1]/16,e[x+2]/16+s))}}}let u=r?62:2;for(let v of l)v.isEmpty()||v.expandByScalar(u);let c=t.slice(),d=new Et(c,1).setUsage(dn);i.setIndex(d);let m=new Uint8Array(64);m.fill(1),i.userData.extra=A.byteLength+c.byteLength+m.byteLength;let g=!0,f=!1,p=!1;if(o){let v=new Int16Array(e.length/4*3);for(let _=0,y=0;_<e.length;_+=4)v[y++]=e[_],v[y++]=e[_+1],v[y++]=e[_+2];i.userData.sampleBytes=v.byteLength,i.userData.sample=(_,y)=>{_.compact(v,i,y,3)&&(p=!0)}}i.userData.nearIndex=(v,_,y=!1)=>{if(!_&&g&&!p&&!f)return;let E=Number(p||f!==y),M=!0;f=y;for(let S=0;S<64;S++){let I=l[S],D=!_||I.isEmpty()||v.intersectsBox(I);D||(M=!1),m[S]!==Number(D)&&(E++,m[S]=Number(D))}if(!E)return;p=!1,g=M;let x=0;if(M)c.set(t),x=t.length;else for(let S=0;S<A.length;S++)if(m[A[S]]){let I=S*3;c[x++]=t[I],c[x++]=t[I+1],c[x++]=t[I+2]}i.setDrawRange(0,x);let b=f&&!M;if(i.userData.fullCaster=b?t.length:0,b){for(let S=0;S<A.length;S++)if(!m[A[S]]){let I=S*3;c[x++]=t[I],c[x++]=t[I+1],c[x++]=t[I+2]}}x>0&&(d.clearUpdateRanges(),d.addUpdateRange(0,x),d.needsUpdate=!0)}}var uf=[["land","#99b278"],["park","#77a964"],["wood","#396e53"],["grass","#b4b96e"],["pitch","#93b070"],["cemetery","#a9b68c"],["golf","#a6ba7d"],["beach","#e6d8b4"],["wetland","#a5ad84"],["rock","#b3ada2"],["residential","#a2b48a"],["commercial","#d4cabb"],["industrial","#b1aa9c"],["campus","#d2cfb4"],["railyard","#ae9f90"],["construction","#cdb997"],["parking","#b9b4aa"],["plaza","#d9cbb3"],["aerodrome","#b9bd96"],["apron","#bdb9b0"],["pier","#b39f84"],["seawall","#d3ac75"],["track","#bd996c"],["playground","#cdb58b"],["scrub","#8eac68"],["reserve","#9fb07c"],["pool","#6fb7c4"],["sidewalk","#c3bbac"],["footpath","#d6cbb4"],["service","#a19b90"],["street","#86837f"],["avenue","#7a7774"],["highway","#6f6d6b"],["runway","#6e6f72"],["taxiway","#8a8987"],["rail","#776c61"],["breakwater","#9c948a"],["water","#4f7f8e"],["deckside","#b2aca2"],["busway","#a0685a"],["concourse","#c8c0b0"],["vine","#d9ac68"],["yard","#749957"],["path","#cbb898"],["beds","#745835"]],xv=uf.map(([,i])=>{let e=new ke(i);return new k(e.r,e.g,e.b)}),wS=Object.fromEntries(uf.map(([i],e)=>[i,e])),yv=xn+`
attribute vec4 pos4; attribute vec4 attr; varying vec3 vW; varying float vAlong; varying float vMat; varying float vW8; varying float vInfo; varying float vAcross; varying vec2 vL;
void main(){ vec4 A=floor(attr*255.+.5); vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vL=pos4.xz*2047.9375; vMat=A.x; vAcross=A.y/127.5-1.; vW8=A.z*.25; vInfo=A.w; vAlong=pos4.w*8191.75; gl_Position=projectionMatrix*viewMatrix*w; }`,_v=vn+`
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
}`;function ir(i){let e=i.startsWith("far"),t=i==="overlay"||i==="faroverlay",n=new dt({uniforms:{...J,uPal:{value:xv},uMode:{value:e?2:0},uMaskLo:{value:0},uFarO:{value:new We}},vertexShader:yv,fragmentShader:_v,side:i==="structure"||i==="base"||i==="far"?Qt:$n});return t?(n.depthWrite=!1,n.polygonOffset=!0,n.polygonOffsetFactor=-1.5,n.polygonOffsetUnits=-6):i==="structure"?(n.polygonOffset=!0,n.polygonOffsetFactor=-1,n.polygonOffsetUnits=-1600):(n.polygonOffset=!0,n.polygonOffsetFactor=1,n.polygonOffsetUnits=4),n}var df=`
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
`;var bv=xn+`
attribute vec4 pos4; attribute vec4 attr; attribute vec4 yr4; uniform float uYear; varying vec3 vW; varying vec3 vP; varying float vH; varying vec4 vA; varying vec2 vL;
// yr4 holds the year a building was built, low byte then high; a tile without it reads as zero, which always shows
void main(){ vec4 w=modelMatrix*vec4(pos4.xyz,1.); vW=w.xyz; vP=pos4.xyz*2047.9375; vL=vP.xz; vH=pos4.w*4095.875; vA=floor(attr*255.+.5); gl_Position=projectionMatrix*viewMatrix*w;
  if(floor(yr4.x*255.+.5)+floor(yr4.y*255.+.5)*256.>uYear) gl_Position=vec4(2.,2.,2.,1.); }`,Ev=vn+`
varying vec3 vW; varying vec3 vP; varying float vH; varying vec4 vA; varying vec2 vL; uniform float uMode,uMaskLo;
${df}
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
}`;function Fc(i){return new dt({uniforms:{...J,uMode:{value:i?2:0},uMaskLo:{value:0}},vertexShader:bv,fragmentShader:Ev,side:Qt})}var ia=new dt({uniforms:{uYear:J.uYear},vertexShader:"attribute vec4 pos4; attribute vec4 yr4; uniform float uYear; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(pos4.xyz,1.); if(floor(yr4.x*255.+.5)+floor(yr4.y*255.+.5)*256.>uYear) gl_Position=vec4(2.,2.,2.,1.); }",fragmentShader:"void main(){}",side:Qt,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:2});var Mv=(i,e,t,n)=>{let s=new Int16Array(t*n);for(let r=0;r<n;r++){let a=e+r*2*t,o=a+t,A=0;for(let l=0,h=r;l<t;l++,h+=n){let u=i[a+l]|i[o+l]<<8;A=A+(u>>>1^-(u&1))|0,s[h]=A}}return s};function ff(i,e,t){let n=new Uint8Array(i);if(new DataView(i).getUint32(0)!==1279412274)return new Int16Array(i);let s=Mv(n,4,e*t,1);for(let r=0;r<t;r++){let a=0;for(let o=r*e,A=o+e;o<A;o++)a=a+s[o]|0,s[o]=a}return s}var sr=32767/16;function rr(i){return i.onUpload(function(){this.array=null}),i}function _i(i,e,t,n){let s=new _t;return s.setAttribute("pos4",rr(new Et(i,4,!0))),s.setAttribute("attr",rr(new Et(e,4,!0))),s.setIndex(rr(new Et(t,1))),s.boundingSphere=new Dt(new k(0,185/sr,0),n/sr),s}var BA=class{prepareGrid;groundBounds;onTilePlan;onGroundTile;onBuildingTile;group=new cn;heightData;meta;version="";have={};tiles=new Map;onBootQueue;wakeBoot;async waitForBatch(){await new Promise(e=>{let t,n=()=>{clearTimeout(t),this.wakeBoot=void 0,e()};!this.ready.length&&this.inflight&&(this.wakeBoot=n),t=setTimeout(n,this.wakeBoot?24:0)})}queue=[];inflight=0;ready=[];gradientMs=0;fastView=!1;lamps;canopy;breeze=!1;optimized=!1;streamAhead=!1;priorView=new Fn;priorFrame=-1;detailRange=0;regionScale=!1;habitats;evictions=0;coverage=new SA;candidates=[];filterSamples(e,t,n,s=1/0){if(this.yearOn||s<=0)return;let r=performance.now()+s,a=this.coverage;a.start(e,t,n);let o=this.candidates;o.length=0;for(let A of this.tiles.values())A.state===2&&A.kind==="m"&&A.objs[0]?.visible&&o.push(A);o.sort((A,l)=>l.wantT-A.wantT);for(let A of o){if(performance.now()>=r)break;for(let l of A.objs)l.visible&&l.geometry.userData.sample?.(a,l.matrixWorld)}o.length=0}cacheStats(){let e=0,t=0,n=0,s=0,r=0;for(let o of this.tiles.values()){if(o.fails&&r++,o.state!==2)continue;let A=o.bytes+(o.extra??0);o.kind==="f"||o.kind==="l"?n+=A:this.frame-o.used<2?t+=A:s+=A,e++}let a=(this.coverage?.bytes??0)+(this.canopy?.bytes??0)+(this.lamps?.bytes??0);return{ready:e,active:t,far:n,other:s,pools:a,total:t+n+s+a,failed:r,evicted:this.evictions,farEvicted:this.farEvicted,farBudget:this.farBudget}}reflectInland=!1;mats={base:ir("base"),overlay:ir("overlay"),structure:ir("structure"),far:ir("far"),farov:ir("faroverlay"),bld:Fc(!1),bldFar:Fc(!0),water:qr("inland"),waterFar:qr("far")};treeGeo=[ic(1),ic(0)];exploring=!1;quality=1;showTrees=!0;frame=0;built=0;loadedOnce=!1;pending=0;casters=[];lights=[];budget=26e7;workers=[];jobs=new Map;jid=0;startPool(){if(!this.workers.length)for(let e=0;e<Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-1));e++){let t=new CA(new URL("./tile.worker.ts",document.baseURI),{type:"module"});t.onmessage=n=>{let s=this.jobs.get(n.data.id);this.jobs.delete(n.data.id),n.data.error?s?.no(n.data.error):s?.ok(n.data)},this.workers.push(t)}}decode(e){return this.startPool(),new Promise((t,n)=>{let s=++this.jid;this.jobs.set(s,{ok:t,no:n}),this.workers[s%this.workers.length].postMessage({id:s,url:new URL(e,location.href).href})})}async init(e){let t=Qn("/city/meta.json",{cache:"no-cache"});this.startPool(),this.meta=await(await t).json(),this.version=this.meta.v??this.meta.built;for(let[A,l]of Object.entries(this.meta.tiles))this.have[A]=new Set(l.map(([h,u])=>`${h}_${u}`));e("terrain");let n=this.meta,s=ff(await(await Qn("/city/height.bin?v="+this.version)).arrayBuffer(),n.gw,n.gh);this.heightData=s;let r=new Uint16Array(n.gw*n.gh);for(let A=0;A<n.gh;A++)for(let l=0;l<n.gw;l++){let h=s[A*n.gw+l]/16;r[(n.gh-1-A)*n.gw+l]=es.toHalfFloat(h)}let a=new gn(r,n.gw,n.gh,ei,an);if(a.minFilter=a.magFilter=Mt,a.needsUpdate=!0,this.canopy&&n.gw*n.gh<=1048576){let A=new Uint16Array(r.length*2),l=n.gw,h=n.gh,u=performance.now(),c=this.heightData,d=es.toHalfFloat;if(this.fastView&&c.every(g=>g>=-2048&&g<=2048))for(let g=0;g<h;g++)for(let f=0;f<l;f++){let p=g*l+f,v=(h-1-g)*l+f;A[p*2]=d((c[f?v-1:v]-c[f+1<l?v+1:v])/16),A[p*2+1]=d((c[g?v+l:v]-c[g+1<h?v-l:v])/16)}else{let g=f=>es.fromHalfFloat(r[f]);for(let f=0;f<h;f++)for(let p=0;p<l;p++){let v=f*l+p;A[v*2]=d(g(p?v-1:v)-g(p+1<l?v+1:v)),A[v*2+1]=d(g(f?v-l:v)-g(f+1<h?v+l:v))}}this.gradientMs=performance.now()-u;let m=new gn(A,l,h,Pn,an);m.minFilter=m.magFilter=Mt,m.needsUpdate=!0;for(let g of[this.mats.base,this.mats.overlay,this.mats.structure,this.mats.far,this.mats.farov])g.uniforms.uGradient={value:m},g.defines.LC_GRADIENT=1}J.uHeight.value=a;let o=-(n.gn0+(n.gh-1)*n.cell);J.uHeightBox.value.set(n.gx0-n.cell/2,o-n.cell/2,n.gw*n.cell,n.gh*n.cell)}height(e,t){let n=this.meta,s=Math.min(Math.max((e-n.gx0)/n.cell,0),n.gw-1.001),r=Math.min(Math.max((-t-n.gn0)/n.cell,0),n.gh-1.001),a=s|0,o=r|0,A=s-a,l=r-o,h=this.heightData,u=o*n.gw+a;return((h[u]*(1-A)+h[u+1]*A)*(1-l)+(h[u+n.gw]*(1-A)+h[u+n.gw+1]*A)*l)/16}cells=new Map;cell(e,t){let n=e+"_"+t,s=this.cells.get(n);if(s)return s;let r=this.meta,a=Math.round(1e3/r.cell),o=e*a-Math.round(r.gx0/r.cell),A=t*a-Math.round(r.gn0/r.cell);if(o<0||A<0||o+a>=r.gw||A+a>=r.gh)return null;let l=1/0,h=-1/0;for(let d=0;d<=a;d++)for(let m=0;m<=a;m++){let g=this.heightData[(A+d)*r.gw+o+m]/16;l=Math.min(l,g),h=Math.max(h,g)}let u=e*1e3,c=-t*1e3;return s=new Ot(new k(u-135,l-65,c-1135),new k(u+1135,h+105,c+135)),this.cells.set(n,s),s}uncovered(e,t,n,s,r){for(let a=0;a<16;a++){if(s&1<<a)continue;let o=4*e+a%4,A=4*t+(a>>2);if(n&&!this.have.m.has(o+"_"+A))continue;let l=this.cell(o,A);if(l&&r.intersectsBox(l))return!0}return!1}waterInView=!0;build(e,t){let{head:n,s}=t;e.bytes=t.bytes,(e.kind==="b"||e.kind==="m"||e.kind==="l")&&this.onBuildingTile?.(e,s);let r=(A,l,h=!1)=>{A.position.set(e.cx,0,e.cz),A.scale.setScalar(sr),A.renderOrder=l,A.matrixAutoUpdate=!1,A.updateMatrix(),A.visible=!1,h&&(A.userData.cast=!0,A.userData.depth=ia),this.group.add(A),e.objs.push(A),A.updateMatrixWorld(!0)},a=(A,l)=>{this.fastView&&this.regionScale&&of(A.geometry,l==="bmask",e.cx,e.cz),A.onBeforeRender=(h,u,c,d,m)=>{m.uniforms?.uMaskLo&&(m.uniforms.uMaskLo.value=e[l]??0,m.uniformsNeedUpdate=!0)}},o=e.kind==="f"||e.kind==="l"?2900:740;if(e.kind==="g"){if(this.onGroundTile?.(e,s),s.bp){let A=_i(s.bp,s.ba,s.bi,o);this.optimized&&TA(A,s.bp,s.bi,e.cx,e.cz,!1,this.prepareGrid,!1),r(new ot(A,this.mats.base),0)}if(s.wp&&(r(new ot(_i(s.wp,s.wa,s.wi,o),this.mats.water),4),e.wet=Math.abs(this.height(e.cx,e.cz)-2)<6||this.reflectInland),s.op){let A=_i(s.op,s.oa,s.oi,o);(this.optimized||this.meta.mats?.includes("yard"))&&TA(A,s.op,s.oi,e.cx,e.cz,!1,this.prepareGrid,!1),r(new ot(A,this.mats.overlay),1)}s.sp&&r(new ot(_i(s.sp,s.sa,s.si,o+500),this.mats.structure),6,!0)}else if(e.kind==="f"){if(s.bp){let A=new ot(_i(s.bp,s.ba,s.bi,o),this.mats.far);a(A,"gmask"),r(A,0)}if(s.wp){let A=new ot(_i(s.wp,s.wa,s.wi,o),this.mats.waterFar);a(A,"gmask"),r(A,4)}if(s.op){let A=new ot(_i(s.op,s.oa,s.oi,o),this.mats.farov);a(A,"gmask"),r(A,1)}}else if(e.kind==="b"||e.kind==="m"){let A=new ot(_i(s.p,s.a,s.i,o+200),this.mats.bld);r(A,this.optimized?-2:7,!0),(this.optimized||s.houses||s.blocks)&&TA(A.geometry,s.p,s.i,e.cx,e.cz,!0,this.prepareGrid,e.kind==="m"&&this.fastView&&this.quality<.4),e.kind==="b"&&(e.info=s.info.slice(),e.names=n.names),e.bmesh=A,e.dated=!1,this.yearOn&&this.dated(e)}else if(e.kind==="l"){let A=new ot(_i(s.p,s.a,s.i,o),this.mats.bldFar);a(A,"bmask"),r(A,7,!0),e.bmesh=A,e.dated=!1,this.yearOn&&this.dated(e)}else if(e.kind==="t"){if(s.t){let A=s.t.length>16e3?8:s.t.length>2e3?4:1,l=Array.from({length:A*A},()=>new Array),h=d=>Math.max(0,Math.min(A-1,Math.floor((d/16e3+.5)*A))),u=this.habitats?.[e.tx+"_"+e.ty],c=u?atob(u):"";for(let d=0;d<s.t.length;d+=4){let m=s.hab?.[d/4]??c.charCodeAt(d>>4)>>(d>>1&6)&3,g=s.t[d],f=s.t[d+2],p=this.canopy?Zu(g+e.cx*16,f+e.cz*16,m,this.canopy.palette):0;l[h(g)+h(f)*A].push(g,s.t[d+1],f,s.t[d+3]+512*p+(this.canopy&&m===2?4096:0))}if(this.canopy&&s.t.length)e.grove=this.fastView?Yu(l):Dc(l);else if(this.optimized&&s.t.length){let d=hf(l,e.cx,e.cz);d.main.userData.select=d.select,this.group.add(d.main,d.shadow),e.objs.push(d.main,d.shadow)}else for(let d of l){if(!d.length)continue;let m=new Ot,g=new k;for(let v=0;v<d.length;v+=4)m.expandByPoint(g.set(d[v]/16,d[v+1]/16,d[v+2]/16));let f=new Yn;f.setAttribute("position",this.treeGeo[0].getAttribute("position")),f.setAttribute("inst",rr(new jt(new Int16Array(d),4,!0))),f.instanceCount=d.length/4,f.boundingSphere=m.getBoundingSphere(new Dt),f.boundingSphere.radius+=23;let p=new ot(f,ls);p.position.set(e.cx,0,e.cz),p.renderOrder=8,p.visible=!1,p.matrixAutoUpdate=!1,p.updateMatrix(),p.userData.cast=!0,p.userData.depth=eA,p.userData.n=d.length/4,this.group.add(p),e.objs.push(p),p.updateMatrixWorld(!0)}}if(s.l){let A=new _t;A.setAttribute("position",this.fastView?new Et(s.l,4,!0):rr(new Et(s.l,4,!0))),A.boundingSphere=new Dt(new k(0,20/sr,0),o/sr);let l=new mi(A,tA);l.position.set(e.cx,0,e.cz),l.scale.setScalar(sr),l.renderOrder=30,l.visible=!1,l.matrixAutoUpdate=!1,l.updateMatrix(),l.userData.lamp=!0,this.group.add(l),e.objs.push(l),l.updateMatrixWorld(!0)}}this.optimized&&(e.extra=(e.grove?.bytes??e.grove?.data.byteLength??0)+e.objs.reduce((A,l)=>A+(l.geometry.userData.extra??0)+(l.geometry.userData.sampleBytes??0),0))}get(e,t,n){let s=`${t}_${n}`;if(!this.have[e]?.has(s))return null;let r=e+s,a=this.tiles.get(r);if(!a){let o=e==="f"||e==="l"?4e3:1e3;a={key:r,kind:e,tx:t,ty:n,cx:t*o+o/2,cz:-(n*o+o/2),state:0,objs:[],used:0,bytes:0,wantT:0,fails:0},this.tiles.set(r,a)}return a}want(e,t){e&&(e.used=this.frame,e.wantT=t,e.state===0&&(e.state=1,this.queue.push(e)))}pump(){if(this.queue.length>1&&this.queue.sort((e,t)=>e.wantT-t.wantT),this.queue.length>10&&(this.queue=this.queue.filter(e=>this.frame-e.used<8?!0:(e.state=0,!1))),this.inflight<10&&this.queue.length&&this.onTilePlan?.(this.queue),this.onBootQueue&&this.queue.length){let e=this.onBootQueue;this.onBootQueue=void 0,e(new Set(this.queue.map(t=>t.kind)))}for(;this.inflight<10&&this.queue.length;){let e=this.queue.shift();if(this.frame-e.used>90){e.state=0;continue}this.inflight++,this.decode(`/city/${e.kind}/${e.tx}_${e.ty}.bin?v=${this.version}`).then(t=>this.ready.push(()=>{this.build(e,t),e.state=2,this.built++})).catch(()=>{e.fails++,setTimeout(()=>{e.state=0},Math.min(3e4,1e3*2**e.fails))}).finally(()=>{this.inflight--,(!this.inflight||this.ready.length>=4)&&this.wakeBoot?.()})}}show(e,t){if(e&&e.state===2)for(let n of e.objs)n.visible=t}update(e,t,n,s=5){this.frame++,this.loadedOnce&&this.optimized&&(s=Math.min(s,2.4));let r=performance.now()+s;for(;this.ready.length&&performance.now()<r;)this.ready.shift()();let a=Math.tan(e.fov*Math.PI/360)*2,o=this.quality,A=new Dt,l=this.meta.mats?.includes("yard"),h=e.position.distanceTo(n),u=(this.optimized||l&&h<1450)&&!this.yearOn,c=this.fastView&&o<.4&&!this.yearOn,d=u&&(!this.optimized||(J.uSunDir.value.y>.36||J.uSunDir.value.y<0)&&o<.7),m=this.regionScale&&o<.7,g=Math.max(m?3e3:8300,3300*o/a),f=(l||m)&&o<.7?1250+o*1400:Math.max(3350,2100*o/a),p=Math.max(m?5400:10800,6400*o/a),v=Math.min(p,Math.max(this.detailRange,Math.min(10100,e.position.distanceTo(n)*1.16),2700*o/a)),_=1e3*o/a,y=!1;for(let R of this.tiles.values())if(R.state===2)for(let H of R.objs)H.visible=!1;let E=new Map,M=new Map,x=new Map,b=new Map;this.casters.length=0,this.lights.length=0;let S=e.position,I=0;this.canopy?.begin(o,this.breeze);let D=this.meta.gx0/1e3,U=D+(this.meta.gw-1)*this.meta.cell/1e3,V=this.meta.gn0/1e3,B=V+(this.meta.gh-1)*this.meta.cell/1e3,z=this.streamAhead&&this.loadedOnce&&h<1450&&!this.exploring&&!this.yearOn,P=z&&this.priorFrame===this.frame-1&&!this.inflight&&!this.queue.length&&!this.ready.length,Q=1/0,ee=0,G=0,K=0,te=Math.ceil(Math.min(p,S.distanceTo(n)*2.2)/1e3)+1,he=Math.floor(n.x/1e3),Me=Math.floor(-n.z/1e3),N=Math.min(te,20);for(let R=Math.max(V,Me-N);R<=Math.min(B-1,Me+N);R++)for(let H=Math.max(D,he-N);H<=Math.min(U-1,he+N);H++){let j=H*1e3+500,Z=-(R*1e3+500),Ae=Math.max(1,Math.hypot(S.x-j,S.y,S.z-Z)-500);if(Ae>p)continue;A.center.set(j,185,Z),A.radius=800;let Ye=this.cell(H,R),ve=Ye?t.intersectsBox(Ye):t.intersectsSphere(A);if(A.radius=940,!(ve||this.exploring&&t.intersectsSphere(A))){if(P&&Ye){let de=lf(Ye,t,this.priorView);if(de<Q){let F=H+"_"+R;(Ae<g&&this.have.g.has(F)&&!this.tiles.get("g"+F)?.state||this.have.m.has(F)&&!this.tiles.get((Ae<f&&this.have.b.has(F)?"b":"m")+F)?.state||Ae<v&&this.showTrees&&this.have.t.has(F)&&!this.tiles.get("t"+F)?.state)&&(Q=de,ee=H,G=R,K=Ae)}}continue}let Ge=`${Math.floor(H/4)}_${Math.floor(R/4)}`,Ne=2**((R%4+4)%4*4+(H%4+4)%4),Ze=Ae+(ve?0:1e5),wt=this.optimized&&!this.exploring&&o<.7&&h>1750?this.groundBounds?.[H+"_"+R]:void 0,Lt=wt?.[6]&&J.uSunDir.value.y<.36;if(wt&&!Lt&&!cf(t,wt))x.set(Ge,(x.get(Ge)??0)|Ne),E.set(Ge,(E.get(Ge)??0)|Ne);else if(Ae<g){let de=this.get("g",H,R);if(de)if(x.set(Ge,(x.get(Ge)??0)|Ne),this.want(de,Ze),de.state===2){if(ve){if(this.show(de,!0),l||this.optimized)for(let F of de.objs)F.geometry.userData.nearIndex?.(t,u);de.wet&&(y=!0)}E.set(Ge,(E.get(Ge)??0)+Ne)}else ve&&I++}let mt=Ae<f,Ct=mt?this.get("b",H,R):null,ae=this.get("m",H,R);(Ct||ae)&&b.set(Ge,(b.get(Ge)??0)|Ne),this.want(Ct,Ze+50);let oe=null;if(Ct&&Ct.state===2)oe=Ct;else{if((!Ct||Ct.fails||ae?.state===2)&&this.want(ae,Ze+20),ae&&ae.state===2)oe=ae;else if(mt===!1){let de=this.tiles.get(`b${H}_${R}`);de?.state===2&&(oe=de)}ve&&(mt?Ct:ae&&!oe)&&I++}if(oe){oe.used=this.frame,M.set(Ge,(M.get(Ge)??0)+Ne);for(let de of oe.objs)de.visible=ve,de.geometry.userData.nearIndex?.(t,d||c,c&&!d),this.casters.push(de)}let Be=this.tiles.get(`g${H}_${R}`);if(Be?.state===2&&Ae<g)for(let de of Be.objs)de.userData.cast&&this.casters.push(de);if(Ae<v&&this.showTrees){let de=this.get("t",H,R);if(this.want(de,Ze+400),ve&&de&&de.state!==2&&I++,de?.state===2){let F=this.treeGeo[Ae<Math.min(_,1050)&&h<1900?0:1].getAttribute("position"),et=Math.min(1,Math.max(.14,1.68-1.23*Ae/v)),it=this.optimized?Vr.smoothstep(h,1450,2150):+(h>1800),tt=et*(.58+.42*Math.min(1,o))*(l&&o<.7?1-.22*it:1);de.used=this.frame;let ce=de.grove;ce?.cells&&this.canopy?this.canopy.collectGrove(ce,j,Z,tt,Ae<v*.6,ve,t,S,J.uRes.value.y/a*(.56+.6*o)):ce&&this.canopy&&this.canopy.collect(ce.data,j,Z,ce.count(tt),Ae<v*.6,ve,t,S,J.uRes.value.y/a*(.56+.6*o));for(let pe of de.objs)if(pe.userData.lamp)pe.visible=ve&&J.uLamps.value>.02,this.fastView&&o<.4&&pe.visible&&(pe.visible=!1,t.intersectsObject(pe)&&(this.lamps??=new IA(this.group),this.lamps.add(pe))),J.uLamps.value>.02&&this.lights.push(pe);else if(pe.userData.shadowOnly)Ae<v*.6&&this.casters.push(pe);else if(pe.userData.select)pe.userData.select(F,tt,t,ve);else{pe.visible=ve;let Ie=pe.geometry;Ie.getAttribute("position")!==F&&Ie.setAttribute("position",F),Ie.instanceCount=Math.round(pe.userData.n*tt),Ae<v*.6&&this.casters.push(pe)}}}}for(let R of["f","l"])for(let H of this.have[R]??[]){let[j,Z]=H.split("_").map(Number),Ae=j*4e3+2e3,Ye=-(Z*4e3+2e3);A.center.set(Ae,185,Ye),A.radius=3e3;let ve=(R==="f"?E:M).get(H)??0;if(!t.intersectsSphere(A))continue;let $e=this.loadedOnce?ve:(R==="f"?x:b).get(H)??0;if(!this.uncovered(j,Z,R==="l",$e,t))continue;let Ge=Math.hypot(S.x-Ae,S.y,S.z-Ye),Ne=this.get(R,j,Z);if(this.want(Ne,Ge*.5+(R==="l"?3e3:0)),Ne.gmask=Ne.bmask=ve,Ne.state===2&&ve<65535)for(let Ze of Ne.objs)Ze.geometry.userData.maskRange?.(this.yearOn?0:ve,c?t:void 0),Ze.visible=!0,R==="l"&&Ge<p*1.6&&this.casters.push(Ze),this.reflectInland&&Ze.material===this.mats.waterFar&&(y=!0);else Ne.state!==2&&I++}if(!this.regionScale&&this.loadedOnce&&this.exploring&&o>=.7&&this.queue.length===0&&this.inflight<3)for(let R of["f","l"]){let H=0;for(let j of this.have[R]){let[Z,Ae]=j.split("_").map(Number),Ye=this.get(R,Z,Ae);Ye.state===0&&H++<2?this.want(Ye,9e5):Ye.state!==0&&(Ye.used=this.frame)}}z&&(this.priorView.copy(t),this.priorFrame=this.frame),Q<1/0&&!I&&!this.queue.length&&(K<g&&this.want(this.get("g",ee,G),1e6),this.want(K<f&&this.get("b",ee,G)||this.get("m",ee,G),1000001),K<v&&this.showTrees&&this.want(this.get("t",ee,G),1000002)),this.canopy?.end(),this.lamps?.finish(),this.waterInView=y,this.pending=I+this.ready.length,!this.loadedOnce&&I===0&&this.frame>5&&(this.loadedOnce=!0),this.pump(),this.frame%8===0&&this.evict(),Js.uKeep.value=1}evict(){let e=[...this.tiles.values()].filter(c=>c.state===2&&c.kind!=="f"&&c.kind!=="l").sort((c,d)=>c.used-d.used),t=e.reduce((c,d)=>c+d.bytes+(d.extra??0),0),n=this.budget*Math.min(1,this.quality)-(this.canopy?.bytes??0)-(this.lamps?.bytes??0),s=Math.max(0,n*.85),r=Math.min(s*.32,18e6),a=e.reduce((c,d)=>c+(this.frame-d.used>48?d.bytes+(d.extra??0):0),0),o=t>n,A=6;for(let c of e){if(this.frame-c.used<(o?12:49)||!o&&a<=r||o&&t<=s||!A)break;c.objs.some(m=>m.visible||this.casters.includes(m))||(A--,a-=c.bytes+(c.extra??0),t-=c.bytes+(c.extra??0),this.release(c))}if(!this.optimized)return;let l=[...this.tiles.values()].filter(c=>c.state===2&&(c.kind==="f"||c.kind==="l")),h=l.reduce((c,d)=>c+d.bytes+(d.extra??0),0);if(h<=this.farBudget)return;let u=4;for(let c of l.sort((d,m)=>d.used-m.used)){if(h<=this.farBudget*.88||!u||this.frame-c.used<24)break;c.objs.some(d=>d.visible||this.casters.includes(d))||(h-=c.bytes+(c.extra??0),u--,this.farEvicted++,this.release(c))}}farEvicted=0;get farBudget(){return Math.max(4*1024*1024,Math.round(this.budget*this.quality*.14))}release(e){this.evictions++;for(let t of e.objs)this.group.remove(t),t.geometry.dispose();e.objs=[],e.grove=void 0,e.state=0,e.info=void 0,e.names=void 0,e.bmesh=void 0,e.plots=void 0,e.blocks=void 0,e.extra=e.bytes=0}yearOn=!1;yearMeta;yearHas=new Set;async yearSpan(){if(this.yearMeta===void 0){try{let e=await Qn("/city/years/meta.json",{priority:"low"});this.yearMeta=e.ok?await e.json():null}catch{this.yearMeta=null}for(let[e,t]of Object.entries(this.yearMeta?.tiles??{}))for(let n of t)this.yearHas.add(e+n)}return this.yearMeta?{from:this.yearMeta.from,to:this.yearMeta.to}:null}async showYear(e){if(!(e!=null&&!await this.yearSpan())&&(J.uYear.value=e??9999,!(e==null||this.yearOn))){this.yearOn=!0;for(let t of this.tiles.values())t.bmesh&&this.dated(t)}}async dated(e){let t=e.bmesh,n=`${e.tx}_${e.ty}`;if(!(!t||e.dated||!this.yearHas.has(e.kind+n))){e.dated=!0;try{let s=await Qn(`/city/years/${e.kind}/${n}.bin?v=${this.yearMeta.v}`);if(!s.ok)return;let r=new Uint16Array(await s.arrayBuffer()),a=t.geometry.getAttribute("pos4")?.count??0,o=new Uint8Array(a*4),A=0;for(let l=0;l+1<r.length&&A<a;l+=2){let h=r[l+1],u=Math.min(a,A+r[l]);if(h)for(;A<u;A++)o[A*4]=h&255,o[A*4+1]=h>>8;else A=u}e.bmesh===t&&t.geometry.setAttribute("yr4",rr(new Et(o,4,!0)))}catch{e.dated=!1}}}pick(e){let t=null,n=1/0,s=null,r=1/0,a=e.origin,o=e.direction;for(let A of this.tiles.values()){if(!A.info||A.state!==2||this.frame-A.used>5)continue;let l=new Dt(new k(A.cx,60,A.cz),820);if(!e.intersectsSphere(l))continue;let h=A.info;for(let u=0;u<h.length;u+=7){let c=A.cx+h[u]/4,d=A.cz-h[u+1]/4,m=A.cx+h[u+2]/4,g=A.cz-h[u+3]/4,f=h[u+4]/4,p=h[u+5]/4,v=m-c>250||g-d>250||d-g>250,_=0,y=v?r:n,E=(c-a.x)/o.x,M=(m-a.x)/o.x;if(_=Math.max(_,Math.min(E,M)),y=Math.min(y,Math.max(E,M)),E=(g-a.z)/o.z,M=(d-a.z)/o.z,_=Math.max(_,Math.min(E,M)),y=Math.min(y,Math.max(E,M)),E=(f-a.y)/o.y,M=(p-a.y)/o.y,_=Math.max(_,Math.min(E,M)),y=Math.min(y,Math.max(E,M)),v){_<=y&&_<r&&(r=_,s={id:`${A.key}:${u/7}`,name:A.names?.[h[u+6]]??"",x:(c+m)/2,z:(g+d)/2,base:f,top:p,box:[c,g,m,d],point:a.clone().addScaledVector(o,_)});continue}_<=y&&_<n&&(n=_,t={id:`${A.key}:${u/7}`,name:A.names?.[h[u+6]]??"",x:(c+m)/2,z:(g+d)/2,base:f,top:p,box:[c,g,m,d],point:a.clone().addScaledVector(o,_)})}}return t??s}ground(e,t=new k){if(e.direction.y>-.01)return null;let n=0,s=0;for(let r=0;r<130;r++){t.copy(e.origin).addScaledVector(e.direction,s);let a=t.y-this.height(t.x,t.z);if(a<=0)break;n=s,s+=Math.max(3,a/(1.1-e.direction.y))}for(let r=0;r<15;r++){let a=(n+s)/2;t.copy(e.origin).addScaledVector(e.direction,a),t.y>this.height(t.x,t.z)?n=a:s=a}return t}stats(){let e=0,t=0;for(let n of this.tiles.values())n.state===2&&(e++,t+=n.bytes);return{tiles:e,mb:Math.round(t/1e6),queue:this.queue.length,pending:this.pending}}};var Tn=(i,e,t)=>Math.min(t,Math.max(e,i)),wv=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,RA=class{constructor(e,t,n){this.el=e;this.groundAt=t;this.h=n;e.addEventListener("pointerdown",r=>{if(e.setPointerCapture(r.pointerId),this.ptr.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.moved=0,this.vel.x=this.vel.z=0,this.ptr.size===1)this.mode=r.button===2||r.ctrlKey||r.metaKey||r.altKey||r.shiftKey||r.button===1?"rot":"pan",this.grab=this.rayGround(r.clientX,r.clientY);else{this.mode=null;let[a,o]=[...this.ptr.values()];this.pinch=Math.hypot(a.x-o.x,a.y-o.y),this.pinchAng=Math.atan2(o.y-a.y,o.x-a.x)}}),e.addEventListener("pointermove",r=>{let a=this.ptr.get(r.pointerId);if(!a)return;let o=r.clientX-a.x,A=r.clientY-a.y;if(this.moved+=Math.abs(o)+Math.abs(A),this.ptr.size===2){a.x=r.clientX,a.y=r.clientY;let[l,h]=[...this.ptr.values()],u=Math.hypot(l.x-h.x,l.y-h.y),c=Math.atan2(h.y-l.y,h.x-l.x);this.user(),this.pinch>0&&(this.goal.dist=Tn(this.goal.dist*(this.pinch/Math.max(u,1)),this.minDist,6400));let d=c-this.pinchAng;d>Math.PI&&(d-=2*Math.PI),d<-Math.PI&&(d+=2*Math.PI),this.goal.az-=d*180/Math.PI,this.goal.tilt=Tn(this.goal.tilt+A*.06,12,89),this.pinch=u,this.pinchAng=c;return}if(!(this.moved<4)){if(a.x=r.clientX,a.y=r.clientY,this.mode==="rot")this.user(!0),this.goal.az-=o*.28,this.goal.tilt=Tn(this.goal.tilt+A*.2,12,89);else if(this.mode==="pan"){this.user();let l=this.rayGround(r.clientX,r.clientY);if(l&&this.grab){let h=this.grab.x-l.x,u=this.grab.z-l.z;this.goal.x+=h,this.goal.z+=u,this.pose.x+=h,this.pose.z+=u,this.vel.x=this.vel.x*.6+h*.4,this.vel.z=this.vel.z*.6+u*.4,this.place()}else this.grab=l}}});let s=r=>{if(this.ptr.delete(r.pointerId)&&this.mode==="pan"&&this.moved>4&&(this.goal.x+=this.vel.x*7,this.goal.z+=this.vel.z*7),this.mode=null,this.ptr.size===1){let[a]=this.ptr.values();this.mode="pan",this.grab=this.rayGround(a.x,a.y)}};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault(),this.user(!0);let a=Math.exp(Tn(r.deltaY*(r.deltaMode?18:1),-240,240)*(r.ctrlKey?.006:.0016)),o=Tn(this.goal.dist*a,this.minDist,6400),A=o/this.goal.dist;if(!this.follow){let l=this.rayGround(r.clientX,r.clientY);l&&l.distanceTo(this.focus)<this.goal.dist*1.5&&(this.goal.x+=(l.x-this.goal.x)*(1-A),this.goal.z+=(l.z-this.goal.z)*(1-A))}this.goal.dist=o},{passive:!1}),addEventListener("keydown",r=>{r.target.closest?.("input,textarea")||!r.metaKey&&!r.ctrlKey&&this.keys.add(r.key.toLowerCase())}),addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),addEventListener("blur",()=>this.keys.clear())}el;groundAt;h;cam=new Zt(20,1,10,2e5);hold=!1;minDist=220;pose={x:900,z:-300,dist:6400,az:318,tilt:42};goal={...this.pose};focus=new k;focusY=10;fixedFocusY=null;focusHeight;follow=null;onUser=null;onFollowLost=null;fly=null;ptr=new Map;mode=null;grab=null;pinch=0;pinchAng=0;vel={x:0,z:0};moved=0;keys=new Set;drift=0;followBlend=0;get wasDrag(){return this.moved>6}user(e=!1){this.fly=null,this.drift=0,!e&&this.follow&&(this.follow=null,this.onFollowLost?.()),this.onUser?.()}ray(e,t){let n=this.el.getBoundingClientRect(),s=new We((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),r=new Dr;return r.setFromCamera(s,this.cam),r.ray}rayGround(e,t){return this.groundAt(this.ray(e,t),new k)}flyTo(e,t){let n={...this.pose},s={...this.goal,...e};s.az=n.az+((s.az-n.az)%360+540)%360-180;let r=Math.hypot(s.x-n.x,s.z-n.z),a=Math.max(0,r*1.1-Math.max(n.dist,s.dist))*.8;this.follow=null,this.fly={a:n,b:s,t:0,T:t??Tn(.9+Math.log10(1+r/400)*.9,.9,4),hop:a},this.goal={...s}}startFollow(e){this.follow=e,this.fly=null,this.followBlend=0}snap(e){Object.assign(this.pose,e),Object.assign(this.goal,e),this.fly=null,this.vel.x=this.vel.z=0}place(){let e=this.pose,t=e.tilt*Math.PI/180,n=e.az*Math.PI/180;e.x=Tn(e.x,-3610,3610),e.z=Tn(e.z,-3610,3610),this.focus.set(e.x,this.focusY,e.z),this.cam.position.set(e.x-Math.sin(n)*Math.cos(t)*e.dist,Math.max(this.focusY+Math.sin(t)*e.dist,this.h(e.x-Math.sin(n)*Math.cos(t)*e.dist,e.z+Math.cos(n)*Math.cos(t)*e.dist)+Tn(e.dist*.16,8,26)),e.z+Math.cos(n)*Math.cos(t)*e.dist),this.cam.up.set(0,1,0),this.cam.lookAt(this.focus),this.cam.near=Math.max(8,e.dist*.12),this.cam.far=Math.max(16e3,e.dist*(e.tilt<25?9:5)+12e3),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(!0)}update(e){let t=this.goal,n=this.pose;if(this.keys.size){let r=d=>this.keys.has(d),a=t.dist*.42*e,o=t.az*Math.PI/180,A=(r("arrowup")||r("w")?1:0)-(r("arrowdown")||r("s")?1:0),l=(r("arrowright")||r("d")?1:0)-(r("arrowleft")||r("a")?1:0);(A||l)&&(this.user(),t.x+=(Math.sin(o)*A+Math.cos(o)*l)*a,t.z+=(-Math.cos(o)*A+Math.sin(o)*l)*a);let h=(r("q")?1:0)-(r("e")?1:0);h&&(this.user(!0),t.az+=h*55*e);let u=(r("r")?1:0)-(r("f")?1:0);u&&(this.user(!0),t.tilt=Tn(t.tilt+u*34*e,12,89));let c=(r("-")||r("_")?1:0)-(r("=")||r("+")?1:0);c&&(this.user(!0),t.dist=Tn(t.dist*Math.exp(c*e*1.4),this.minDist,6400))}if(this.drift&&(t.az+=this.drift*e),this.fly&&this.hold){this.place();return}if(this.fly){let r=this.fly;r.t=Math.min(1,r.t+e/r.T);let a=wv(r.t),o=(A,l)=>A+(l-A)*a;n.x=o(r.a.x,r.b.x),n.z=o(r.a.z,r.b.z),n.az=o(r.a.az,r.b.az),n.tilt=o(r.a.tilt,r.b.tilt),n.dist=Math.exp(o(Math.log(r.a.dist),Math.log(r.b.dist)))+Math.sin(r.t*Math.PI)**2*r.hop,r.t>=1?this.fly=null:Object.assign(t,r.b)}else{if(this.follow){let o=this.follow();o?(t.x=o.x,t.z=o.z,this.followBlend=Math.min(1,this.followBlend+e*.7)):(this.follow=null,this.onFollowLost?.())}t.x=Tn(t.x,-3610,3610),t.z=Tn(t.z,-3610,3610);let r=1-Math.exp(-e*9),a=this.follow||this.mode==="pan"?1:1-Math.exp(-e*6);n.x+=(t.x-n.x)*a,n.z+=(t.z-n.z)*a,n.dist*=Math.exp((Math.log(t.dist)-Math.log(n.dist))*r),n.az+=(t.az-n.az)*r,n.tilt+=(t.tilt-n.tilt)*r}let s=this.fixedFocusY??this.follow?.()?.y??this.focusHeight?.(n)??Math.max(0,this.h(n.x,n.z));this.focusY+=(s-this.focusY)*(1-Math.exp(-e*4)),this.place()}resize(e,t){this.cam.aspect=e/t,this.place()}};var DA=class{last=0;cpu=0;slack=0;strikes=0;hold=0;limit=0;start(e){let t=e-this.last;if(this.last=e,t<=0||t>500||!this.cpu)return this.slack=0,this.strikes=this.hold=0,this.limit=0;let n=Math.max(0,t-this.cpu);return this.slack=this.slack?.75*this.slack+.25*n:n,this.cpu>=t*.52||this.cpu>12||t<19?++this.strikes>=2&&(this.hold=8):this.strikes=0,this.hold?(this.hold--,this.limit=0):this.limit=this.cpu>=t*.52||t<19||this.cpu>12?0:Math.max(0,Math.min(3.2,(this.slack-12)*.064,8-this.cpu*.5))}finish(e){this.cpu=e}};var FA=class{last;stamp=0;moving=!1;debt=0;severe=0;active=!1;reset(){this.last=void 0,this.severe=this.debt=0,this.active=this.moving=!1}update(e,t,n,s){if(!s||n<=.72)return this.reset(),1;let r=this.last,a=t-this.stamp,o=Math.max(1,e.dist),A=this.active?5e-4:.04,l=!!r&&(Math.abs(e.az-r.az)>A||Math.abs(e.tilt-r.tilt)>A||Math.abs(e.dist-r.dist)>o*.001||Math.abs(e.x-r.x)+Math.abs(e.z-r.z)>o*5e-4);return this.last={...e},this.stamp=t,!l||a<=0||a>900?(this.severe=this.debt=0,this.moving=this.active=!1,1):(this.moving&&(this.severe=Math.min(10,Math.max(0,this.severe+(a>55?2:a<33?-1:0))),a>27?this.debt=Math.min(8,this.debt+2):a<19&&(this.debt=Math.max(0,this.debt-1)),this.debt>=4?this.active=!0:this.debt||(this.active=!1)),this.moving=!0,this.active?(this.severe>=6?.62:.72)/n:1)}};var Cv="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",UA=class{constructor(e){this.r=e;this.quad.frustumCulled=!1,this.scene.add(this.quad)}r;quad=new ot(new Cn(2,2));scene=new pi;cam=new Ni(-1,1,1,-1,0,1);rt;refl;ao;ao2;ldr;mips=[];ups=[];edges=null;edgeK=0;edgeFailed=!1;mEdge=null;ldr2=null;efficientBloom=!1;compact=!1;sceneWidth=1;sceneHeight=1;crop=new ft(1,1,1,1);aoOn=!0;bloomOn=!0;reflOn=!0;dof=1;dofMax=1;samples=4;sharp=.5;w=1;h=1;ow=1;oh=1;mDown=this.mat(`uniform sampler2D t; uniform vec2 px; uniform float first; uniform vec4 crop; varying vec2 vUv;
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
      gl_FragColor=vec4((c+(n+s+e+w)*k)/(1.+4.*k),1.); }`,{t:null,px:new We,sharp:.5,windowUV:new ft(1,1,1,1)});bootMaterials(){return[this.mGrade,this.mFinal,this.mDown,this.mUp,...this.aoOn?[this.mAo,this.mBlur]:[]]}mat(e,t){return new dt({vertexShader:Cv,fragmentShader:e,uniforms:Object.fromEntries(Object.entries(t).map(([n,s])=>[n,{value:s}])),depthTest:!1,depthWrite:!1,toneMapped:!1})}size(e,t,n,s){this.w=e,this.h=t,this.ow=n,this.oh=s;for(let A of[this.rt,this.refl,this.ao,this.ao2,this.ldr,this.ldr2,...this.mips,...this.ups])A?.dispose();this.ldr2=null;let r=(A,l,h={})=>new Xt(Math.max(1,A|0),Math.max(1,l|0),{type:an,depthBuffer:!1,...h});this.rt=r(e,t,{depthBuffer:!0,samples:this.samples}),this.rt.depthTexture=new wn(e,t,un),this.refl=r(e/2,t/2,{depthBuffer:!0}),this.refl.texture.minFilter=this.refl.texture.magFilter=Mt,this.ao=r(e/2,t/2,{type:qt}),this.ao2=r(e/2,t/2,{type:qt}),this.ldr=r(e,t,{type:qt}),this.mips=[],this.ups=[];let a=e/2,o=t/2;for(let A=0;A<6&&a>8&&o>8;A++,a/=2,o/=2)this.mips.push(r(a,o)),this.ups.push(r(a,o))}dropEdges(){this.ldr2?.dispose(),this.ldr2=null}drawEdges(e,t,n,s){let r=!this.mEdge;this.mEdge??=this.mat(`precision highp float; uniform sampler2D t; uniform highp sampler2D d; uniform vec2 px,tf; uniform vec3 line,back; uniform float near,far,foc,k,keep,time; varying vec2 vUv;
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
        gl_FragColor=vec4(mix(c,min(w,vec3(1.)),clamp(k*1.7-n*.7,0.,1.)),1.); }`,{t:null,d:null,px:new We,tf:new We,line:new k,back:new k,near:1,far:2,foc:1,k:0,keep:0,time:0}),this.ldr2??=new Xt(this.w,this.h,{type:qt,depthBuffer:!1});let a=this.mEdge.uniforms,o=Math.tan(e.fov*Math.PI/360);if(a.t.value=this.ldr.texture,a.d.value=this.rt.depthTexture,a.px.value.set(1/this.w,1/this.h),a.tf.value.set(o*e.aspect,o),a.line.value.fromArray(t.line),a.back.value.fromArray(t.back),a.keep.value=t.keep,a.near.value=e.near,a.far.value=e.far,a.foc.value=s,a.k.value=this.edgeK,a.time.value=n%1e3,this.pass(this.mEdge,this.ldr2),r){let A=this.r.properties.get(this.mEdge)?.currentProgram?.diagnostics;if(A&&!A.runnable)throw new Error("shader did not compile")}return this.ldr2}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}render(e,t,n,s=this.w,r=this.h){this.sceneWidth=s,this.sceneHeight=r,this.rt.viewport.set(0,0,s,r),this.crop.set(s/this.w,r/this.h,(s-.5)/this.w,(r-.5)/this.h);let a=this.r;a.setRenderTarget(this.rt),a.clear(),a.render(e,t);let o=this.rt.depthTexture;if(this.aoOn){let p=this.mAo.uniforms;p.d.value=o,p.px.value.set(1/this.w,1/this.h),p.ip.value.copy(t.projectionMatrixInverse),p.rad.value=Math.min(90,10+n.dist*.0035),this.pass(this.mAo,this.ao),p=this.mBlur.uniforms,p.t.value=this.ao.texture,p.d.value=o,p.px.value.set(2/this.w,2/this.h),p.near.value=t.near,p.far.value=t.far,this.pass(this.mBlur,this.ao2)}let A=this.rt,l=this.compact&&n.night<.01?Math.min(3,this.mips.length):this.mips.length,h=this.efficientBloom&&this.compact&&l>1&&!this.dofMax?1:0;this.mips.forEach((p,v)=>{if(v<h||v>=l)return;let _=this.mDown.uniforms;_.t.value=A.texture,_.px.value.set(1/A.width,1/A.height),_.first.value=v===h?1:0,this.pass(this.mDown,p),A=p});let u=this.mips[l-1];for(let p=l-2;p>=h;p--){let v=this.mUp.uniforms;v.t.value=u.texture,v.b.value=this.mips[p].texture,v.px.value.set(1/u.width,1/u.height),this.pass(this.mUp,this.ups[p]),u=this.ups[p]}let c=this.mGrade.uniforms;c.t.value=this.rt.texture,c.d.value=o,c.a.value=this.ao2.texture,c.b.value=u.texture,c.m1.value=this.mips[h].texture,c.m2.value=(this.mips[1]??this.mips[0]).texture,c.bloom.value=this.bloomOn?(.012+.03*n.night)*this.mips.length/(l-h):0,c.aoK.value=this.aoOn?1-.4*n.night:0,c.night.value=n.night,c.soft.value=Math.max(n.night,n.soft),c.dof.value=this.dof*this.dofMax,c.time.value=n.time,c.expo.value=n.expo,c.near.value=t.near,c.far.value=t.far,c.foc.value=n.dist,c.flash.value=n.flash;let d=this.gradeAtSceneSize&&this.compact&&s<this.w&&!this.edgeK;this.ldr.viewport.set(0,0,d?s:this.w,d?r:this.h);let m=this.mFinal.uniforms.windowUV.value;d?m.copy(this.crop):m.set(1,1,1,1),this.pass(this.mGrade,this.ldr);let g=this.ldr;if(this.edgeK>0&&this.edges)try{g=this.drawEdges(t,this.edges,n.time,n.dist)}catch(p){console.warn("edge stage off:",p),this.edges=null,this.edgeK=0,this.edgeFailed=!0}let f=this.mFinal.uniforms;f.t.value=g.texture,f.px.value.set(1/this.w,1/this.h),f.sharp.value=s<this.w?.75:this.sharp,this.pass(this.mFinal,null)}};var LA={default:{id:"default",edges:null,overlay:!1,mono:!1},wireframe:{id:"wireframe",edges:{line:[.2,1,.42],back:[0,.016,.006],keep:.22},overlay:!0,mono:!0}},Uc={in:.7,out:.45};var Lc=class extends Error{},PA=class{constructor(e,t=!1,n=!1,s=!1){this.canvas=e;this.studio=s;this.city.optimized=n,this.r=new Zo({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),this.r.autoClear=!1,this.r.outputColorSpace=$i,this.r.toneMapping=Un,this.r.info.autoReset=!1,this.r.sortObjects=!0;let r=this.r.getContext(),a=r.getExtension("WEBGL_debug_renderer_info");if(this.gpu=String(r.getParameter(a?a.UNMASKED_RENDERER_WEBGL:r.RENDERER)??""),wc(this.gpu)==="software"&&!t)throw this.r.dispose(),new Lc(this.gpu);this.post=new UA(this.r),this.post.setStudio(s),n&&(this.city.onBootQueue=A=>{let l=this.city.mats,h=[];(A.has("m")||A.has("b"))&&h.push(l.bld,ia),A.has("g")&&h.push(l.base,l.overlay),A.has("f")&&h.push(l.far,l.farov),A.has("l")&&h.push(l.bldFar);let u=this.city.sea,c=[o.material,...this.post.bootMaterials()];u?.visible&&c.push(u.material);let d=new pi;d.add(new ot(new _t,h),new ot(o.geometry,c)),this.r.compile(d,this.rig.cam,this.scene),this.r.getContext().flush()});for(let A of[...Object.values(this.city.mats),ls,AA])s?A.defines.LC_STUDIO=1:delete A.defines.LC_STUDIO,A.needsUpdate=!0;J.uNoise.value=Wu(),this.rig=new RA(e,(A,l)=>this.city.ground(A,l),(A,l)=>this.city.heightData?this.city.height(A,l):5),this.scene.add(this.city.group),this.scene.matrixAutoUpdate=!1;let o=new ot(new Cn(2,2),new dt({uniforms:{...J,ip:{value:new qe}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; uniform mat4 ip; void main(){ vec4 a=ip*vec4(position.xy,1.,1.); vD=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:"precision highp float; varying vec3 vD; uniform vec3 uHorizon,uZenith,uFogCol,uSunDir,uSunCol,uMoonDir; uniform float uNight,uMoon,uCloud; float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);} void main(){ vec3 d=normalize(vD); vec3 c=mix(uFogCol,mix(uHorizon,uZenith,1.-exp(-max(d.y,0.)*4.)),smoothstep(-.02,.10,d.y)); float s=max(dot(d,uSunDir),0.); c+=uSunCol*(pow(s,1800.)*8.+pow(s,24.)*.12)*(1.-uCloud*.8); vec3 q=floor(d*420.); float st=step(.9975,h(q)); c+=st*uNight*(1.-uCloud)*.5*smoothstep(0.,.2,d.y); c+=vec3(.8,.85,1.)*smoothstep(.99985,.9999,dot(d,uMoonDir))*uNight*2.*uMoon; gl_FragColor=vec4(c,1.); }"}));o.frustumCulled=!1,o.renderOrder=n?99:-100,o.material.depthTest=n,o.onBeforeRender=(A,l,h)=>{o.material.uniforms.ip.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse)},this.scene.add(o),addEventListener("resize",()=>this.resize()),new ResizeObserver(()=>this.resize()).observe(e.parentElement)}canvas;studio;r;scene=new pi;city=new BA;rig;post;motionBudget=!1;panorama=!1;orbitShadow=new wA;submit=new DA;shadowAz=NaN;coarseShadow=!1;travelBudget=new FA;shadowFrustum=new Fn;sCam=new Ni(-1,1,1,-1,1,2);sRT;sScene=new pi;onFrame=[];casters=[];fps=60;frameMs=16;night=0;soft=0;exposure=1;time=0;tier="high";gpu="";scale=1;auto=!0;slow=0;fast=0;ceiling=3;settle=0;rCam=new Zt;get quality(){return this.tier}flash=0;paused=!1;frustum=new Fn;mode="default";onMode=[];modeK=0;modeTick=this.onFrame.push(e=>this.fadeMode(e));setMode(e){try{let n=LA[e];if(!n)throw new Error("unknown mode "+e);n.edges&&(this.post.edges=n.edges,this.post.edgeFailed=!1),this.mode=e}catch(n){console.warn("display mode:",n),this.mode="default"}let t=LA[this.mode];for(let n of this.onMode)try{n(t)}catch{}return t}fadeMode(e){if(this.post.edgeFailed){this.post.edgeFailed=!1,this.modeK=0,this.mode!=="default"&&this.setMode("default");return}let t=LA[this.mode].edges?1:0;this.modeK!==t&&(this.modeK=t?Math.min(1,this.modeK+e/Uc.in):Math.max(0,this.modeK-e/Uc.out),this.post.edgeK=this.modeK,this.modeK===0&&this.post.dropEdges())}setShadow(e){this.sRT?.dispose(),this.sRT=new Xt(e,e,{depthBuffer:!0});let t=new wn(e,e,un);t.compareFunction=zr,t.minFilter=t.magFilter=Mt,this.sRT.depthTexture=t,J.uShadowMap.value=t,J.uShadowTexel.value=1/e,this.r.setRenderTarget(this.sRT),this.r.clear(),this.r.setRenderTarget(null)}setQuality(e){this.auto=e==="auto";let t=e==="auto"?wc(this.gpu):e;this.ceiling=3,this.apply(t==="software"?"mini":t)}apply(e){let t=tr[e];if(this.tier=e,this.city.optimized){let n=e==="mini",s=J.uNoise.value;this.post.compact=n;for(let c of[ls,AA]){let d=Number(this.studio&&n);c.defines.LC_MINI!==d&&(c.defines.LC_MINI=d,c.needsUpdate=!0)}let r=n?1:e==="low"?2:8;s.anisotropy!==r&&(s.anisotropy=r,s.needsUpdate=!0);let{base:a,overlay:o,bld:A,far:l,farov:h,bldFar:u}=this.city.mats;for(let c of[a,o,A,l,h,u]){let d={LC_MINI:Number(n),LC_EARLY:Number(!t.refl&&[a,o,A].includes(c))};(c.defines.LC_MINI!==d.LC_MINI||c.defines.LC_EARLY!==d.LC_EARLY)&&(Object.assign(c.defines,d),c.needsUpdate=!0)}}this.post.aoOn=t.ao,this.post.reflOn=t.refl,this.post.dofMax=t.dof,this.city.quality=t.city,this.city.budget=t.budget,Js.uA2C.value=t.samples?1:0,this.sRT?.width!==t.shadow&&this.setShadow(t.shadow),this.scale=1,this.slow=this.fast=0,this.settle=performance.now()+2500,this.sDirty=!0,this.resize()}pxBudget=null;resize(){this.travelBudget.reset(),this.lastDraw="";let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),s=tr[this.tier],r=Math.min(devicePixelRatio,s.dpr),a=Math.round(t*r),o=Math.round(n*r),A=Math.min(1,Math.sqrt((this.pxBudget??s.maxPx)/(a*o)))*this.scale,l=Math.max(2,Math.round(a*A)),h=Math.max(2,Math.round(o*A));this.post.samples=s.samples>2&&l*h>33e5?2:s.samples,this.r.setPixelRatio(r),this.r.setSize(t,n,!1),this.post.sharp=A<.99?.75:.4,this.post.size(l,h,a,o),this.rig.resize(t,n),J.uPx.value=2*Math.tan(this.rig.cam.fov*Math.PI/360)/h,J.uRes.value.set(l,h),J.uReflTex.value=this.post.refl.texture}diag(){return`${this.gpu.replace(/^ANGLE \((.*)\)$/,"$1").replace(/ \(0x[0-9A-Fa-f]+\)/g,"").replace(/Direct3D11 vs_\S+ ps_\S+,?\s*/,"D3D11 ").slice(0,90)} · ${this.tier}${this.auto?" (auto)":""} · ${this.post.w}×${this.post.h} → ${this.post.ow}×${this.post.oh} · ${Math.round(this.fps)} fps`}get mpp(){return this.rig.pose.dist*2*Math.tan(this.rig.cam.fov*Math.PI/360)/this.canvas.clientHeight}sDirty=!0;sKey="";sAge=0;rTick=0;shadow(){let e=(J.uSunCol.value.x+J.uSunCol.value.y)*.5>.06;if(J.uShadowOn.value=e?1:0,!e){this.sDirty=!1;return}let t=this.rig.pose,n=J.uSunDir.value,s=this.orbitShadow.update(this.panorama&&this.coarseShadow&&this.tier==="mini"&&this.city.fastView&&t.dist>1200,t.az,this.city.built,this.city.casters.length,this.sDirty),r=s?.az??(this.coarseShadow&&Math.abs(t.az-this.shadowAz)<6?this.shadowAz:t.az),a=`${Math.round(t.x/(t.dist*.02))},${Math.round(t.z/(t.dist*.02))},${Math.round(Math.log(t.dist)*30)},${this.coarseShadow?r:Math.round(t.az/3)},${Math.round(t.tilt/3)},${n.x.toFixed(3)},${n.y.toFixed(3)},${s?.count??this.city.casters.length},${s?.built??this.city.built}`+(this.studio?[n.z.toFixed(3),this.rig.focus.y.toFixed(1),this.rig.cam.aspect,this.rig.cam.fov].join("/"):"");if(a+this.coarseShadow===this.sKey&&!this.sDirty&&++this.sAge<24)return;this.sKey=a+this.coarseShadow,this.shadowAz=r,this.sDirty=!1,this.sAge=0;let{radius:o,shift:A}=nf(t.dist,t.tilt,this.rig.cam.fov,this.rig.cam.aspect,this.studio),l=this.sCam,h=this.rig.focus,u=this.studio?h.y:0;J.uShadowOffset.value=sf(o,this.sRT.width);let c=t.az*Math.PI/180,d=A,m=h.x+Math.sin(c)*d,g=h.z-Math.cos(c)*d;l.left=l.bottom=-o,l.right=l.top=o,l.near=10,l.far=o*6+4e3,l.position.set(m+n.x*(o*3+1e3),u+n.y*(o*3+1e3),g+n.z*(o*3+1e3)),l.up.set(0,1,0),l.lookAt(m,u,g),l.updateMatrixWorld(!0),l.updateProjectionMatrix();let f=2*o/this.sRT.width,p=new k(0,0,0).applyMatrix4(l.matrixWorldInverse),v=p.x-Math.round(p.x/f)*f,_=p.y-Math.round(p.y/f)*f,y=new k().setFromMatrixColumn(l.matrixWorld,0),E=new k().setFromMatrixColumn(l.matrixWorld,1);if(l.position.addScaledVector(y,v).addScaledVector(E,_),l.updateMatrixWorld(!0),J.uShadowMat.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),J.uShadowWorld.value=f,this.city.optimized){let b=this.shadowFrustum.setFromProjectionMatrix(J.uShadowMat.value);for(let S of this.city.casters)S.userData.clipShadow?.(b)}let M=[...this.city.casters,...this.casters.filter(b=>b.visible)];this.city.canopy?.shadows(this.shadowFrustum,M,this.coarseShadow);let x=[];if(this.city.fastView)for(let b of M){let S=b.geometry;S?.userData.fullCaster&&(x.push([S,S.drawRange.count]),S.setDrawRange(0,S.userData.fullCaster))}try{this.drawList(M,l,this.sRT,!0)}finally{for(let[b,S]of x)b.setDrawRange(0,S)}}drawList(e,t,n,s){let r=[];for(let a of e)r.push([a,a.material,a.visible]),s&&(a.material=a.userData.depth??ia),a.visible=!0;this.sScene.children=e,this.sScene.matrixWorldAutoUpdate=!1,this.r.setRenderTarget(n),this.r.clear(),this.r.render(this.sScene,t),this.sScene.children=[];for(let[a,o,A]of r)a.material=o,a.visible=A}reflect(){let e=this.post.reflOn&&this.rig.pose.dist<3e4&&this.city.waterInView;if(J.uReflOn.value=e?1:0,!e)return;let t=this.rig.cam,n=this.rCam,s=J.uTide.value;n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorld.set(1,0,0,0,0,-1,0,2*s,0,0,1,0,0,0,0,1).multiply(t.matrixWorld),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.set(1,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,1).multiply(t.projectionMatrix),n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let r=new Set,a=[...this.city.casters,...this.city.lights,...this.casters.filter(l=>l.visible)].filter(l=>!l.userData.n&&!r.has(l)&&r.add(l)),o=this.r.getClearColor(new ke),A=this.r.getClearAlpha();this.r.setClearColor(0,0),J.uRefl.value=1,this.drawList(a,n,this.post.refl,!1),J.uRefl.value=0,this.r.setClearColor(o,A)}lightRevision=0;animateSky=!1;animateMotion=!1;skyFence=null;skyReady(){if(!this.skyFence)return!0;let e=this.r.getContext();return e.clientWaitSync(this.skyFence,0,0)===e.TIMEOUT_EXPIRED?!1:(e.deleteSync(this.skyFence),this.skyFence=null,!0)}windTick=-1;waitUntil=0;priorAz=NaN;sampleFilter=!0;lastDraw="";beforeCamera;frame(e,t){let n=performance.now();this.time+=e,J.uTime.value=this.time%3600,this.r.info.reset(),this.beforeCamera?.(e,t),this.rig.update(e);let s=this.rig.cam;this.frustum.setFromProjectionMatrix(new qe().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),J.uFocusDist.value=this.rig.pose.dist,this.city.update(s,this.frustum,this.rig.focus);for(let f of this.onFrame)f(e,t);if(this.city.fastView&&!this.manual&&!this.city.loadedOnce&&(this.waitUntil||(this.waitUntil=t+800),t<this.waitUntil))return;let r=this.rig.pose,a=this.post,o=this.motionBudget&&this.city.optimized&&!this.manual&&this.tier==="mini"&&!a.aoOn&&!a.reflOn&&!a.dofMax&&!a.edgeK&&!this.pxBudget&&Math.min(a.w,a.h)>=240,A=this.travelBudget.update(r,t,this.scale,o);this.coarseShadow=A<1;let l=this.submit.start(n),h=A+"|"+[r.x,r.z,r.dist,r.az,r.tilt,this.rig.focus.y].map(f=>f.toFixed(3)).join(",")+[this.lightRevision,this.city.built,this.city.pending,s.aspect,this.canvas.width,this.canvas.height,this.scale,this.tier].join("/"),u=this.city.breeze&&r.dist<420&&!this.manual&&this.city.canopy?.main.some(f=>f.level<2&&f.mesh.visible);if(this.lastDraw===h&&!this.sDirty&&!(u&&Math.floor(this.time*15)!==this.windTick&&this.skyReady()))return;this.windTick=Math.floor(this.time*15),this.lastDraw=h,this.shadow(),this.reflect();let c=Math.round(a.w*A),d=Math.round(a.h*A),m=Number.isFinite(this.priorAz)&&Math.abs(this.priorAz-r.az)>1e-5;this.priorAz=r.az,this.sampleFilter&&this.city.fastView&&this.tier==="mini"&&!a.samples&&!a.reflOn&&!this.manual&&r.dist>1200&&m&&(A<1||c*d<36e4||this.frameMs>45)&&this.city.filterSamples(s,c,d,l);let g=J.uPx.value;A<1&&(J.uPx.value=g*a.h/d,J.uRes.value.set(c,d));try{a.render(this.scene,s,{night:this.night,soft:this.soft,dist:this.rig.pose.dist,time:t/1e3,expo:this.exposure,flash:this.flash},c,d)}finally{A<1&&(J.uPx.value=g,J.uRes.value.set(a.w,a.h))}if(this.submit.finish(performance.now()-n),this.onPresented?.(),(u||this.animateSky||this.animateMotion)&&!this.skyFence){let f=this.r.getContext();this.skyFence=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0)}}onPresented;waitingForBootGPU=!1;manual=!1;start(){let e=performance.now(),t=0,n=0,s=()=>{if(requestAnimationFrame(s),document.hidden||this.manual||this.waitingForBootGPU){e=performance.now(),t=n=0;return}let r=performance.now(),a=r-e;e=r;let o=Math.min(.34,a/1e3);t+=a,n++,t>500&&(this.fps=n*1e3/t,this.frameMs=t/n,t=0,n=0,(this.rig.drift||this.rig.pose.dist!==this.rig.goal.dist)&&this.adapt(r)),this.frame(o,r)};s()}cap=1;capUntil=0;raisedAt=0;dire=0;adapt(e){if(!this.auto||e<this.settle||this.city.pending>6)return;let t=tr[this.tier],n=vA.indexOf(this.tier);this.frameMs>20?(this.slow+=this.frameMs>45?2:1,this.fast=0):this.frameMs<17.6?(this.fast++,this.slow=Math.max(0,this.slow-1)):(this.slow=Math.max(0,this.slow-1),this.fast=0),e>this.capUntil&&(this.cap=1),this.slow>=5?(this.slow=0,e-this.raisedAt<9e3&&(this.cap=this.scale-.1,this.capUntil=e+18e4),this.scale>t.minScale+.01?(this.scale=Math.max(t.minScale,this.scale-.1),this.settle=e+1500,this.resize()):n>0&&this.frameMs>36&&++this.dire>=3&&(this.dire=0,this.ceiling=n-1,this.apply(vA[n-1]))):this.fast>=24&&(this.fast=0,this.dire=0,this.scale<Math.min(1,this.cap)-.01?(this.scale=Math.min(1,this.scale+.1),this.raisedAt=e,this.settle=e+1500,this.resize()):this.scale>=.99&&n<this.ceiling&&this.apply(vA[n+1]))}};var Pc=[{id:"panorama",n:"Архипо-Осиповка",name:"Arkhipo-Osipovka",x:-69,z:920,dist:3340,az:12,tilt:38,icon:"city",alias:"архипка архипо осиповка arkhipka arkhipo osipovka",t:"Посмотри, как море вырезало в берегу небольшую дугу. Пляж между Вуланом и Тешебсом занимает лишь часть этой дуги. Дома уходят по долине далеко в горы.",en:"Trace the small arc of the bay. The beach between the Vulan and the Teshebs takes up just part of it. Houses trail far inland along the valley.",group:["Панорама","Panorama"],anchor:null,phone:{x:-69,z:920,az:12,tilt:42,dist:4910}},{id:"vulan",n:"Устье Вулана",name:"Vulan estuary",x:-471,z:1448,dist:1130,az:33,tilt:46,icon:"river",alias:"вулан река пляж river beach",t:"Начни с западного края пляжа. Перед морем Вулан прижимается к склону, а на другом берегу остаётся место для дорожек и домов.",en:"Start at the western end of the beach. The Vulan hugs the hillside on its final bend, leaving room for paths and houses on the opposite bank.",group:["Ландшафт","Landscape"],anchor:[-471,1448],phone:{x:-471,z:1448,az:33,tilt:50,dist:1540}},{id:"beacon",n:"Маяк на мысе",name:"Headland light",x:-860,z:1651,dist:758,az:28,tilt:37,icon:"anchor",alias:"маяк мыс lighthouse",t:"С воды легче понять выбор места для маяка. Даже невысокую башню на краю склона видно поверх крыш. Цветовые полосы на модели условны.",en:"From the water it is easier to see why the light stands here. The slope lifts even a short tower above the roofs. The stripes are illustrative.",group:["Ориентиры","Landmarks"],anchor:[-860,1651],phone:{x:-860,z:1651,az:28,tilt:41,dist:1210}},{id:"museum",n:"Музей космонавтики",name:"Space Museum",x:-88,z:1190,dist:585,az:34,tilt:39,icon:"museum",alias:"космос музей космонавтика space",t:"За первой полосой приморских улиц стоит музей космонавтики. Попробуй проследить короткий путь от его широкого корпуса к морю.",en:"Behind the first row of seafront streets stands the Space Museum. Trace the short distance from its broad building back to the beach.",group:["Ориентиры","Landmarks"],anchor:[-88,1190],phone:{x:-88,z:1190,az:34,tilt:43,dist:895}},{id:"cross",n:"Памятный крест",name:"Memorial cross",x:268,z:1029,dist:493,az:327,tilt:40,icon:"pin",alias:"архип осипов памятник крест osipov",t:"Крест напоминает об Архипе Осипове, в честь которого названо село. От побережья мы поднялись к месту, связанному с историей Михайловского укрепления.",en:"The cross commemorates Arkhip Osipov, who gave the village its name. We have climbed from the waterfront to a place linked with the Mikhailovskoye fort.",group:["Ориентиры","Landmarks"],anchor:[268,1029],phone:{x:268,z:1029,az:327,tilt:44,dist:803}},{id:"mill",n:"Мельница у укрепления",name:"Mill by the fort",x:474,z:682,dist:512,az:316,tilt:38,icon:"museum",alias:"михайловское укрепление музей хлеба вина windmill bread wine mill fort",t:"У Михайловского укрепления найди мельницу Музея хлеба и вина. Корпус повторяет положение здания на карте. Форма крыльев — деталь нашей миниатюры.",en:"Look for the mill of the Bread and Wine Museum near the fort. Its position comes from the building outline on the map. The sails are our interpretation.",group:["Ориентиры","Landmarks"],anchor:[474,682],phone:{x:474,z:682,az:316,tilt:42,dist:726}},{id:"church",n:"Никольский храм",name:"St Nicholas Church",x:297,z:58,dist:688,az:329,tilt:35,icon:"church",alias:"святого николая чудотворца церковь church st nicholas",t:"Найди храм Николая Чудотворца среди жилых кварталов. Сверху видно, как длинная ось здания пересекает направление соседних улиц.",en:"Find St Nicholas Church among the houses. From above, compare the long axis of the building with the directions of the surrounding streets.",group:["Ориентиры","Landmarks"],anchor:[297,58],phone:{x:297,z:58,az:329,tilt:39,dist:1030}},{id:"teshebs",n:"Устье Тешебса",name:"Mouth of the Teshebs",x:404,z:1582,dist:1350,az:307,tilt:44,icon:"river",alias:"тешебс море река ежик teshebs",t:"Тешебс подходит к пляжу с востока. Сравни его узкое русло с широким устьем Вулана. На общей панораме эти две реки легко принять за одну.",en:"The Teshebs approaches the beach from the east. Compare its narrow channel with the wide mouth of the Vulan. From a distance they might seem to be a single stream.",group:["Ландшафт","Landscape"],anchor:[404,1582],phone:{x:404,z:1582,az:307,tilt:48,dist:1850}}];var Nc=Object.fromEntries(Pc.map(i=>[i.n,i.name]));Object.assign(Nc,{"Чёрное море":"Black Sea","Азовское море":"Sea of Azov",Курджипс:"Kurdzhips",Дооб:"Doob",Тешебс:"Teshebs",Вулан:"Vulan","Ахтанизовский лиман":"Akhtanizovsky Lagoon"});var pf=Object.fromEntries(Pc.map(i=>[i.n,i.alias||""])),Iv=Object.fromEntries([..."абвгдеёжзийклмнопрстуфхцчшщъыьэюя"].map((i,e)=>[i,["a","b","v","g","d","e","yo","zh","z","i","y","k","l","m","n","o","p","r","s","t","u","f","kh","ts","ch","sh","shch","","y","","e","yu","ya"][e]]));function NA(i){return i.replace(/[а-яёë]+/gi,e=>{let t=[...e.toLowerCase().replaceAll("ë","ё")],n=e.length>1&&e.toUpperCase()===e;return t.map((s,r)=>{let a=s==="е"&&(!r||"аеёиоуыэюяьъ".includes(t[r-1]))?"ye":Iv[s];return n?a.toUpperCase():e[r]!==e[r].toLowerCase()?a.charAt(0).toUpperCase()+a.slice(1):a}).join("")})}var mf={__proto__:null,улица:"Street",переулок:"Lane",шоссе:"Highway",бульвар:"Boulevard",площадь:"Square",проспект:"Avenue",проезд:"Drive",набережная:"Embankment",тупик:"Cul-de-sac",микрорайон:"District",остров:"Island",парк:"Park",сквер:"Park",район:"District",мост:"Bridge",озеро:"Lake",лиман:"Liman",протока:"Channel",бухта:"Bay",мыс:"Cape",залив:"Bay"};function Tv(i){if(Object.hasOwn(Nc,i))return Nc[i];let e=i.trim().split(/\s+/);if(e.length>1){let t=mf[e[0].toLowerCase()],n=mf[e.at(-1).toLowerCase()];if(t||n)return NA((t?e.slice(1):e.slice(0,-1)).join(" "))+" "+(t||n)}return NA(i)}var OA=i=>i.toLowerCase().replace(/[ёë]/g,"е").replace(/['’ʼъь]/g,"").replace(/[^a-zа-я0-9]+/g," ").trim();function Oc(i){let e=Tv(i.n),t=[i.n,e,NA(i.n),NA(OA(i.n)),Object.hasOwn(pf,i.n)?pf[i.n]:""].map(OA);return{...i,en:e,key:t[0],search:t.join(" ")}}function gf(i,e,t=10){let n=OA(e),s=n.split(" "),r=new Set,a=[];for(let o of i){if(r.has(o.key)||!s.every(u=>o.search.includes(u)))continue;let A=new Set(o.search.split(" ")),l=o.key===n||OA(o.en)===n?0:s.every(u=>A.has(u))?1:s.every(u=>[...A].some(c=>c.startsWith(u)))?2:3;o.id&&(l-=5),{panorama:["архипо-осиповка","arkhipo-osipovka"],vulan:["устье вулана","vulan estuary"],beacon:["маяк на мысе","headland light"],museum:["музей космонавтики","space museum"],cross:["памятный крест","memorial cross"],mill:["мельница у укрепления","mill by the fort"],church:["никольский храм","st nicholas church"],teshebs:["устье тешебса","mouth of the teshebs"]}[o.id]?.includes(n)&&(l=-12),r.add(o.key),a.push({item:o,rank:l})}return a.sort((o,A)=>o.rank-A.rank).slice(0,t).map(o=>o.item)}var vf="living-city.arkhipo-osipovka.language";var An=[{id:"panorama",n:"Архипо-Осиповка",name:"Arkhipo-Osipovka",x:-69,z:920,dist:3340,az:12,tilt:38,icon:"city",alias:"архипка архипо осиповка arkhipka arkhipo osipovka",t:"Посмотри, как море вырезало в берегу небольшую дугу. Пляж между Вуланом и Тешебсом занимает лишь часть этой дуги. Дома уходят по долине далеко в горы.",en:"Trace the small arc of the bay. The beach between the Vulan and the Teshebs takes up just part of it. Houses trail far inland along the valley.",group:["Панорама","Panorama"],anchor:null,phone:{x:-69,z:920,az:12,tilt:42,dist:4910}},{id:"vulan",n:"Устье Вулана",name:"Vulan estuary",x:-471,z:1448,dist:1130,az:33,tilt:46,icon:"river",alias:"вулан река пляж river beach",t:"Начни с западного края пляжа. Перед морем Вулан прижимается к склону, а на другом берегу остаётся место для дорожек и домов.",en:"Start at the western end of the beach. The Vulan hugs the hillside on its final bend, leaving room for paths and houses on the opposite bank.",group:["Ландшафт","Landscape"],anchor:[-471,1448],phone:{x:-471,z:1448,az:33,tilt:50,dist:1540}},{id:"beacon",n:"Маяк на мысе",name:"Headland light",x:-860,z:1651,dist:758,az:28,tilt:37,icon:"anchor",alias:"маяк мыс lighthouse",t:"С воды легче понять выбор места для маяка. Даже невысокую башню на краю склона видно поверх крыш. Цветовые полосы на модели условны.",en:"From the water it is easier to see why the light stands here. The slope lifts even a short tower above the roofs. The stripes are illustrative.",group:["Ориентиры","Landmarks"],anchor:[-860,1651],phone:{x:-860,z:1651,az:28,tilt:41,dist:1210}},{id:"museum",n:"Музей космонавтики",name:"Space Museum",x:-88,z:1190,dist:585,az:34,tilt:39,icon:"museum",alias:"космос музей космонавтика space",t:"За первой полосой приморских улиц стоит музей космонавтики. Попробуй проследить короткий путь от его широкого корпуса к морю.",en:"Behind the first row of seafront streets stands the Space Museum. Trace the short distance from its broad building back to the beach.",group:["Ориентиры","Landmarks"],anchor:[-88,1190],phone:{x:-88,z:1190,az:34,tilt:43,dist:895}},{id:"cross",n:"Памятный крест",name:"Memorial cross",x:268,z:1029,dist:493,az:327,tilt:40,icon:"pin",alias:"архип осипов памятник крест osipov",t:"Крест напоминает об Архипе Осипове, в честь которого названо село. От побережья мы поднялись к месту, связанному с историей Михайловского укрепления.",en:"The cross commemorates Arkhip Osipov, who gave the village its name. We have climbed from the waterfront to a place linked with the Mikhailovskoye fort.",group:["Ориентиры","Landmarks"],anchor:[268,1029],phone:{x:268,z:1029,az:327,tilt:44,dist:803}},{id:"mill",n:"Мельница у укрепления",name:"Mill by the fort",x:474,z:682,dist:512,az:316,tilt:38,icon:"museum",alias:"михайловское укрепление музей хлеба вина windmill bread wine mill fort",t:"У Михайловского укрепления найди мельницу Музея хлеба и вина. Корпус повторяет положение здания на карте. Форма крыльев — деталь нашей миниатюры.",en:"Look for the mill of the Bread and Wine Museum near the fort. Its position comes from the building outline on the map. The sails are our interpretation.",group:["Ориентиры","Landmarks"],anchor:[474,682],phone:{x:474,z:682,az:316,tilt:42,dist:726}},{id:"church",n:"Никольский храм",name:"St Nicholas Church",x:297,z:58,dist:688,az:329,tilt:35,icon:"church",alias:"святого николая чудотворца церковь church st nicholas",t:"Найди храм Николая Чудотворца среди жилых кварталов. Сверху видно, как длинная ось здания пересекает направление соседних улиц.",en:"Find St Nicholas Church among the houses. From above, compare the long axis of the building with the directions of the surrounding streets.",group:["Ориентиры","Landmarks"],anchor:[297,58],phone:{x:297,z:58,az:329,tilt:39,dist:1030}},{id:"teshebs",n:"Устье Тешебса",name:"Mouth of the Teshebs",x:404,z:1582,dist:1350,az:307,tilt:44,icon:"river",alias:"тешебс море река ежик teshebs",t:"Тешебс подходит к пляжу с востока. Сравни его узкое русло с широким устьем Вулана. На общей панораме эти две реки легко принять за одну.",en:"The Teshebs approaches the beach from the east. Compare its narrow channel with the wide mouth of the Vulan. From a distance they might seem to be a single stream.",group:["Ландшафт","Landscape"],anchor:[404,1582],phone:{x:404,z:1582,az:307,tilt:48,dist:1850}}];var QA=Fe;Ks[In.id]=QA.climate;document.body.dataset.engine="4.10";document.body.dataset.region=QA.zone;var ze=i=>document.querySelector(i),aa=document.documentElement,xf=ze("#map"),Rv=ze("#boot"),kn=ze("#drawer"),ri=ze("#query"),bi=5;document.body.dataset.stage=bi;var sa=new URL(location.href),Ut=sa.searchParams,Wi=matchMedia("(prefers-reduced-motion: reduce)"),Dv=()=>aa.lang==="ru",je=(i,e)=>Dv()?i:e,yf={dome:"M2 19h20M3 16a9 9 0 0 1 18 0ZM6 16v3m12-3v3",stadium:"M2 8q10-8 20 0v9q-10 7-20 0zM2 8q10 8 20 0M5 10v8m14-8v8M9 12v8m6-8v8",wheel:"M6 22l6-12 6 12M12 2a8 8 0 1 1-0.01 0M12 2v8m-8 0h16",torch:"M11 22 8 11h8l-3 11zM8 9Q5 6 11 2q-1 5 5 3l-1 4Z",house:"M3 11 12 3 21 11M5 10v11h14V10M10 21v-7h4v7",tour:"M5 5a2 2 0 1 1 4 0 2 2 0 1 1-4 0M9 5h6a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h10m-3-3 3 3-3 3",focus:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0",church:"M12 2v5M10 4h4M7 12l5-5 5 5v9H7zM10 21v-5h4v5M7 13l-4 3v5h18v-5l-4-3",dunes:"M2 17c6-1 7-10 12-10 3 0 5 5 8 6M2 20h20M12 12c3 0 4 3 9 4",sun:"M6 13a6 6 0 0 1 12 0M12 2v2M4 5l2 2M20 5l-2 2M2 16q3-2 6 0t6 0 7 0M4 20h16",promenade:"M4 21V10a8 8 0 1 1 16 0v11M8 21V10a4 4 0 1 1 8 0v11M2 21h7M15 21h7",anchor:"M12 9v12M8 11h8M3 15c2 8 16 8 18 0M3 15l4 2m14-2-4 2M15 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0",museum:"M2 9h20L12 3 2 9M4 20h16M6 11v7m6-7v7m6-7v7",compass:'<path d="M12 2 17 20 12 16 7 20Z" fill="#db7245" stroke="none"/><path d="M12 3 12 16 7 20Z" fill="#143630" stroke="none"/>',plus:"M5 12h14M12 5v14",minus:"M5 12h14",up:"M5 15l7-7 7 7",down:"M5 9l7 7 7-7",right:"M9 5l7 7-7 7",x:"M6 6l12 12M18 6 6 18",info:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6m0-10v.6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",list:"M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1",link:"M10 14l4-4M7 12l-2 2a4 4 0 0 0 6 6l2-2m4-6 2-2a4 4 0 0 0-6-6l-2 2",label:"M3 4h9l9 9-8 8-10-10ZM7 8h.1",mountain:"M2 19 10 5 18 19ZM13 10l3-3 6 12h-4M7 11l3 2 2-3",river:"M2 7q3-3 6 0t6 0 7 0M2 12q3-3 6 0t6 0 7 0M2 17q3-3 6 0t6 0 7 0",tree:"M12 2 5 12h3l-5 6h18l-5-6h3ZM12 18v4",gorge:"M2 3h6l2 6-4 5 2 7H2m20-18h-6l-2 8 4 4-2 6h6",bridge:"M2 15h20M6 19V5m12 14V5M2 12l4-5q6 9 12 0l4 5M10 12v3m4-3v3",city:"M2 20h20M4 20V9h6V4h10v16M7 13h.1M7 16h.1M13 8h.1M17 8h.1M13 12h.1M17 12h.1M13 16h.1M17 16h.1",train:"M6 21l3-4m9 4-3-4M5 6q0-3 3-3h8q3 0 3 3v9q0 2-2 2H7q-2 0-2-2ZM5 11h14M12 3v8M9 14h.1M15 14h.1",pin:"M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0"};function ra(i="pin"){return'<svg class="line" aria-hidden="true" viewBox="0 0 24 24">'+(i==="compass"?yf.compass:'<path d="'+yf[i]+'"/>')+"</svg>"}for(let i of document.querySelectorAll("[data-icon]"))i.insertAdjacentHTML("afterbegin",ra(i.dataset.icon));var _f={prev:["Предыдущий вид","Previous view"],next:["Следующий вид","Next view"],home:["К первому виду","Return to first view"],lang:["Переключить на английский","Switch to Russian"],places:["Поиск места","Search places"],info:["О карте","About the map"],close:["Закрыть","Close"],north:["Повернуть на север","Face north"],in:["Приблизить","Zoom in"],out:["Отдалить","Zoom out"],tiltUp:["Посмотреть сверху","Look down"],tiltDown:["Опустить камеру","Lower camera"],link:["Скопировать ссылку на вид","Copy view link"],labels:["Подписи на карте","Map labels"],map:["Трёхмерная карта. Стрелки для перемещения, Q и E для поворота, R и F для наклона.","3D map. Arrow keys to pan, Q and E to rotate, R and F to tilt."]},si=(i,e)=>'<a target="_blank" rel="noopener noreferrer" href="'+i+'">'+e+"</a>";function bf(){for(let i of document.querySelectorAll("[data-ru]"))i.textContent=i.dataset[aa.lang];for(let[i,e]of Object.entries(_f)){let t=ze("#"+i);t.title=je(...e),t.setAttribute("aria-label",t.title)}ri.placeholder=je("Место или улица","Place or street"),ri.setAttribute("aria-label",ri.placeholder),ze("#lang").textContent=je("EN","RU"),ze("#osm").textContent=je("© Участники OpenStreetMap","© OpenStreetMap contributors"),ze("#explain").innerHTML=[je("Карта Архипо-Осиповки. Автор — ","A map of Arkhipo-Osipovka by ")+si(In.by.url,je("Алан Кодзаев","Alan Kodzaev"))+". "+je("Создана на основе ","Based on ")+si("https://github.com/RealMithrandir/living-boston","Living Boston")+" · "+si("https://world.pja.fyi/","Living World"),je("Перетаскивай карту мышью или пальцем. Колесо и щипок меняют масштаб. Правой кнопкой или двумя пальцами можно повернуть и наклонить вид. Компас возвращает север вверх.","Drag with the mouse or one finger to pan. Scroll or pinch to zoom. Right-drag or use two fingers to rotate and tilt. Tap the compass to face north."),je("Клавиши со стрелками перемещают карту. Q и E поворачивают камеру, R и F меняют наклон. Для поиска нажми /, для возврата к обзору — Home.","Pan with arrow keys. Use Q and E to turn, R and F to tilt, / to search and Home for the opening view."),je("Карта охватывает 8 × 8 км. Берега, дороги и застройка следуют карте OpenStreetMap.","The map covers 8 × 8 km. Banks, roads and buildings follow OpenStreetMap."),je("Шаг модели поверхности около 30 м. Крыши и кроны могут влиять на рельеф. Границы и глубина водоёмов условны.","Surface samples are about 30 m apart. Roofs and tree cover can affect the terrain. Water margins and levels are approximate."),je("Это художественная карта. Она не предназначена для навигации.","This illustrated map is for exploration only. Do not use it for navigation."),je("Вид «Ближе» показывает детали. Облик зданий, рисунок фасадов и световые эффекты стилизованы.","Closer reveals architectural details. Building shapes, façade patterns and lighting are stylised."),je("В экскурсии нажми на номер, чтобы открыть список остановок. Листай карточку влево и вправо или пользуйся стрелками. Нажатие на паузу останавливает перелёт. Перетаскивание карты даёт осмотреться.","In the tour, tap the stop number to open the list. Swipe the card or use the arrow keys. Pause holds the flight. Drag the map to look around."),je("Переключай 8 видов стрелками над заголовком или открой список «Все места».","Use the arrows above the title to switch between 8 views, or open All places."),je("Берега, улицы и здания","Shorelines, streets and buildings")+" · "+si("https://www.openstreetmap.org/copyright",je("© Участники OpenStreetMap","© OpenStreetMap contributors"))+" · "+si("https://opendatacommons.org/licenses/odbl/1-0/","ODbL 1.0")+" · "+si("https://download.geofabrik.de/russia/south-fed-district.html","Geofabrik")+" · 29.12.2026.",je("Рельеф","Terrain")+" · "+si("https://registry.opendata.aws/copernicus-dem/","Copernicus DEM GLO-30")+" · 30.12.2026. Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.",je("Часы показывают время Архипо-Осиповки (МСК). Восход и заход рассчитаны для открытого горизонта. Ночная подсветка улиц, мостов и зданий условная.","The clock uses Arkhipo-Osipovka time (MSK). Sunrise and sunset assume a clear horizon. Street, building and bridge lights are illustrative."),je("В режиме «Сейчас» можно подключить погоду для центра Архипо-Осиповки. Модель обновляется по запросу карты каждые 10 минут. Через 45 минут данные устаревают. Без связи сохраняется местное время, погода условная.","In Now mode you can enable modelled weather for Arkhipo-Osipovka. The map checks every 10 minutes and discards data after 45 minutes. Offline, the local clock continues with simulated weather."),si("https://open-meteo.com/",je("Погода от Open-Meteo","Weather by Open-Meteo"))+" · "+si("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")+" · "+je("Эффекты осадков и ветра смоделированы.","Wind and precipitation effects are simulated."),je("Движение смоделировано. Дороги взяты из OpenStreetMap, маршруты судов условны.","Movement is simulated. Roads come from OpenStreetMap and boat routes are illustrative."),si("https://arhipka-museum.ru/",je("О местах экскурсии","Further reading in Russian"))].filter((i,e)=>!(bi<5&&e===7||bi<4&&e===6||bi<3&&e===14)).map(i=>"<p>"+i+"</p>").join("")}bf();async function Fv(){let i=new PA(xf,!0,!0,!0),{city:e,rig:t}=i;i.setQuality(["mini","low","medium","high"].includes(Ut.get("quality"))?Ut.get("quality"):"auto"),i.panorama=new URLSearchParams(location.search).get("panorama")!=="0",e.detailRange=6550,e.onTilePlan=Qn.plan,t.minDist=142,e.reflectInland=!0;let[,n]=await Promise.all([ed(i,Wi,Qn,{...QA,ground:Re,habitats:De}),Qn("/city/places.json").then(R=>R.json())]),s,r=bi<5?-1:id(Ut),a=Ut.get("auto")!=="0",o=tf(i,Wi,sa,()=>kn.close()),A=ld(i,o),l=[...n.poi,...n.places,...n.streets.map(([R,H,j])=>({n:R,x:H,y:j}))].filter(R=>Math.abs(R.x)<3610&&Math.abs(R.y)<3610),h=An.map(Oc).concat(l.map(R=>Oc({...R,z:-R.y}))),u=R=>An.find(H=>H.id===R),c=u(Ut.get("view"))||An[0],d=!1,m=!0,g=c.id==="panorama"&&Ut.get("facing")==="west",f=!1,p=R=>f&&Math.hypot(R.x-c.x,R.z-c.z)<500?us[c.id][6]:0;t.focusHeight=R=>e.height(R.x,R.z)+p(R);let v=R=>{if(f&&R.id===c.id){let ve=cd(R.id);if(s?.active&&innerWidth>=innerHeight){let[$e,Ge]=us[R.id],Ne=innerHeight<=510?1.31:innerWidth/innerHeight<1.45?1.33:1.16;return{...ve,x:$e,z:Ge,dist:ve.dist*Ne}}return ve}if(g&&R.id==="panorama")return innerWidth<innerHeight?{...R.phone,az:270}:{...In.view.open,az:270};let{x:H,z:j,az:Z=340,tilt:Ae=41,dist:Ye=890}=R;return innerWidth<innerHeight&&R.phone?{...innerHeight<=690&&R.compact?R.compact:R.phone}:innerHeight<=510&&R.landscape?{...R.landscape}:{x:H,z:j,dist:Ye,az:Z,tilt:Ae}},_=R=>je(R.n,R.name||R.en);function y(){s?.write(),Ut.has("ride")&&f&&(f=!1,D()),f?Ut.set("detail","1"):Ut.delete("detail"),c.id?Ut.set("view",c.id):Ut.delete("view"),Ut.set("lang",aa.lang),g?Ut.set("facing","west"):Ut.delete("facing");try{history.replaceState(null,"",sa.href)}catch{}}function E(R,H=!1){H||Wi.matches?(t.snap(R),t.focusY=e.height(t.pose.x,t.pose.z)+p(R),t.update(0)):t.flyTo(R,s?.active?Math.min(3.9,1.65+Math.abs(Math.log(R.dist/t.pose.dist))*.36+Math.hypot(R.x-t.pose.x,R.z-t.pose.z)/2100):1.05)}let M=Fd(i,o,Wi,Ut,(R,H)=>{s?.dismiss(),y(),d=!0,document.body.classList.add("free-explore"),E(R,H),(H||Wi.matches)&&(t.focusY=x.aim.y,t.update(0))},()=>{d=!0,D()},()=>{d&&(ze("#overview").hidden=!1),y()}),{sim:x}=M;function b(R,H=!1,j=!1,Z=!1,Ae=!1){Ae||s?.dismiss(),M.hide(),x.stop(),document.body.classList.remove("free-explore"),t.minDist=142,f=bi>=4&&Z&&Object.hasOwn(us,R.id),t.minDist=f?22:142,g=j&&R.id==="panorama",o.hide(),kn.open&&kn.close(),d=!1,c=R,y(),D(),E(v(R),H)}function S(){ze("#tourentry").hidden=bi<5||!!ri.value.trim();let R=ze("#results");R.replaceChildren(),kn.scrollTop=0;let H=ri.value.trim()?gf(h,ri.value,40):An;for(let j of H){let Z=document.createElement("button");Z.type="button",j.id&&(Z.dataset.view=j.id),Z.innerHTML=ra(j.icon),Z.append(_(j)),Z.insertAdjacentHTML("beforeend",ra("right")),j.id===c.id&&j.id&&(Z.className="selected"),Z.onclick=()=>b(u(j.id)||j),R.append(Z)}if(!H.length){let j=document.createElement("p");j.textContent=je("Место не найдено","No results"),R.append(j)}}function I(R){s?.pause(),M.hide(),o.hide();let H=R!=="about";ze("#heading").textContent=H?je("Места","Places"):je(..._f.info),ze("#menu").hidden=!H,ze("#about").hidden=H,ri.value="",S(),kn.showModal(),(R==="search"?ri:ze("#close")).focus({preventScroll:!0}),kn.scrollTop=0}function D(){ze("#tourstart").hidden=bi<5||c.id!=="panorama"||g;let R=An.indexOf(c);ze("#steps").hidden=R<0,ze("#position").textContent=String(R+1).padStart(2,"0")+" / "+An.length,document.title=c.id==="panorama"?je("Живая Архипо-Осиповка","Living Arkhipo-Osipovka"):_(c)+" · "+je(In.name,In.nameEn),ze("#where").textContent=g?je("Вид на запад","Looking west"):_(c),ze("#category").textContent=c.group?je(...c.group):"OpenStreetMap",ze("#description").textContent=c.t?je(c.t,c.en):(e.meta.lat0-c.z/e.meta.mLat).toFixed(5)+"° "+je("с. ш.","N")+"   ·   "+(e.meta.lon0+c.x/e.meta.mLon).toFixed(5)+"° "+je("в. д.","E"),ze("#overview").hidden=c.id==="panorama"&&!d&&!g,ze("#link").hidden=!c.id,g&&(ze("#description").textContent=je(c.t,c.en));let H=ze("#detail");H.hidden=bi<4||!Object.hasOwn(us,c.id),document.body.classList.toggle("has-detail",!H.hidden),H.textContent=f?je("Дальше","Wider"):je("Ближе","Closer"),H.setAttribute("aria-pressed",String(f)),f&&(ze("#category").textContent=je("Условная модель","Illustrative model"),ze("#description").textContent=je(...us[c.id].slice(7))),ee(),G()}for(let[R,H]of[["prev",-1],["next",1]])ze("#"+R).onclick=()=>b(An[(An.indexOf(c)+H+An.length)%An.length]);ze("#detail").onclick=()=>b(c,!1,!1,!f),ze("#close").onclick=()=>kn.close(),kn.onclick=R=>{let H=kn.getBoundingClientRect();R.target===kn&&(R.clientX<H.left||R.clientX>H.right||R.clientY<H.top||R.clientY>H.bottom)&&kn.close()},ri.oninput=S,ri.onkeydown=R=>{R.key==="Enter"&&(R.preventDefault(),ze("#results button")?.click())},ze("#places").onclick=()=>I("search"),ze("#all").onclick=()=>I("list"),ze("#info").onclick=()=>I("about"),ze("#lang").onclick=()=>{aa.lang=je("en","ru");try{localStorage.setItem(vf,aa.lang)}catch{}bf(),o.refresh(),M.paint(),y(),D(),s.paint()};let U=()=>b(An[0]);ze("#overview").onclick=U,ze("#home").onclick=U;let V;ze("#link").onclick=async()=>{let R=!1;try{await navigator.clipboard.writeText(sa.href),R=!0}catch{}let H=ze("#toast");H.hidden=!1,H.textContent=R?je("Ссылка на вид скопирована","View link copied"):sa.href,clearTimeout(V),V=setTimeout(()=>H.hidden=!0,3200)},ze("#labels").onclick=()=>{ze("#labels").setAttribute("aria-pressed",String(m=!m)),G()};let B=()=>{s?.manual(),d=!0,ze("#overview").hidden=!1};t.onUser=()=>{x.manual(),x.waiting&&!t.fly&&x.stop(),B()};let z=R=>{x.manual(),B(),x.active?Object.assign(t.goal,R):E({...t.goal,...R})};ze("#north").onclick=()=>z({az:0}),ze("#in").onclick=()=>z({dist:Math.max(t.minDist,t.goal.dist*.72)}),ze("#out").onclick=()=>z({dist:Math.min(6400,t.goal.dist/.72)}),ze("#tiltUp").onclick=()=>z({tilt:Math.min(89,t.goal.tilt+12)}),ze("#tiltDown").onclick=()=>z({tilt:Math.max(14,t.goal.tilt-12)}),addEventListener("keydown",R=>{kn.open||R.target.matches("input")||(R.key==="/"&&(R.preventDefault(),I("search")),R.key==="Home"&&U())}),addEventListener("resize",()=>{x.active?E(x.framing(),!0):d||E(v(c),!0),ee(),G()});let P=An.filter(R=>R.anchor).map(R=>{let H=document.createElement("button");return H.className="pin",H.dataset.pin=R.id,H.onclick=()=>b(R),ze("#pins").append(H),{v:R,el:H}}),Q=new k;function ee(){for(let R of P){let H=R.el;H.innerHTML=ra(R.v.icon),H.append(_(R.v)),H.hidden=!1,H.classList.toggle("active",R.v.id===c.id||c.id==="panorama"&&R.v.id==="waterfront"),R.w=H.offsetWidth,R.h=H.offsetHeight}}function G(){if(s?.active||f||!m||x.active){for(let Ae of P)Ae.el.hidden||(Ae.el.hidden=!0);return}let R=innerWidth,H=innerHeight,j=ze("#tools").getBoundingClientRect(),Z=["#moveopen","#home","nav","#tools","#caption","footer","#atmos"].map(Ae=>ze(Ae).getBoundingClientRect()).filter(Ae=>Ae.width);for(let Ae of[...P].sort((Ye,ve)=>+(ve.v.id===c.id)-+(Ye.v.id===c.id))){let{el:Ye,v:ve}=Ae,[$e,Ge]=ve.anchor;Q.set($e,e.height($e,Ge)+1,Ge).project(t.cam);let Ne=R*(Q.x+1)/2,Ze=H*(1-Q.y)/2,wt=c.id==="panorama"&&!d,Lt=t.pose.dist<1030&&c.id&&c.id!==ve.id&&!d,mt=j&&Ze+4>=j.top-9&&Ze-Ae.h-23<=j.bottom+9?j.left-12:R-10,Ct=Ne-Ae.w/2,ae=Math.min(Ae.w/2-9,Math.max(-Ae.w/2+9,Ct-Math.max(10,Math.min(Ct,mt-Ae.w))));Ye.style.setProperty("--pin",Math.round(Ae.w/2+ae)+"px");let oe=Math.round(Ne-Ae.w/2-ae),Be=Math.round(Ze-Ae.h-23),de=oe+Ae.w,F=Be+Ae.h+26;Ye.hidden=f||c.id===ve.id||Lt||!m||wt&&!An.slice(1).map(et=>et.id).includes(ve.id)||Math.abs(Q.z)>1||oe<8||de>R-8||Be<8||F>H-9||Z.some(et=>oe<et.right+9&&de>et.left-9&&Be<et.bottom+9&&F>et.top-9),Ye.hidden||(Ye.style.transform="translate("+oe+"px,"+Be+"px)",Z.push({left:oe,top:Be,right:de,bottom:F}))}}ze("#west").onclick=()=>b(An[0],!1,!0),s=sd({engine:i,reduced:Wi,q:Ut,visit:(R,H)=>b(u(R.id),H,R.shot==="west",R.shot==="close",!0),sync:y,share:ze("#link").onclick,tr:je,svg:ra,warm:Qn.warm}),ze("#tourstart").onclick=ze("#tourentry").onclick=()=>{s.go(0,!Wi.matches),ze("#tourplay").focus({preventScroll:!0})};let K=Ut.get("ride");r>=0&&!Object.hasOwn(Jn,K)?(Ut.delete("ride"),s.go(r,a&&!Wi.matches,!0)):b(c,!0,g,!K&&Ut.get("detail")==="1"),Object.hasOwn(Jn,K)?M.start(K,!0):K&&(Ut.delete("ride"),y()),document.fonts.ready.then(()=>{ee(),G()}),xf.addEventListener("webglcontextlost",()=>window.bootFailure(!0));let te=new qe,he=performance.now();do{if(t.update(.1),i.frustum.setFromProjectionMatrix(te.multiplyMatrices(t.cam.projectionMatrix,t.cam.matrixWorldInverse)),e.update(t.cam,i.frustum,t.focus,8),e.loadedOnce&&e.pending===0&&e.inflight===0&&e.queue.length===0)break;await e.waitForBatch()}while(performance.now()-he<3200);Ut.has("inspect")&&(window.__locality={tour:s,buildings:A,engine:i,sim:x,travel:M,air:o,U:J,city:e,rig:t,select:b,views:An,index:h,pose:v,get current(){return c}});let Me=ze("#scale"),N="";i.onFrame.push(()=>{let R=t.pose.dist,H=[t.pose.x,t.pose.z,t.pose.az,t.pose.tilt,t.pose.dist,t.focus.y,innerWidth,innerHeight,document.body.className,d].join("/");N!==H&&(N=H,ze("#north svg").style.transform="rotate("+-t.pose.az+"deg)",G());let j=[1,2,5,10,20,50,100,200,500,1e3,2e3,5e3].filter(Ae=>Ae/i.mpp<115).at(-1)||1,Z=j>=1e3?j/1e3+je(" км"," km"):j+je(" м"," m");Me.textContent!==Z&&(Me.innerHTML="<span>"+Z+"</span>"),Me.style.width=j/i.mpp+"px"}),await new Promise(R=>requestAnimationFrame(R)),new URLSearchParams(location.search).has("inspect")&&(window.__locality={...window.__locality||{},engine:i,rig:t,city:e,U:J,profile:QA}),td(i,Rv,()=>document.body.dataset.ready!=="lost"),i.start(),setTimeout(()=>{document.body.dataset.ready||window.bootFailure()},45e3)}Fv().catch(i=>{console.error(i),window.bootFailure()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
