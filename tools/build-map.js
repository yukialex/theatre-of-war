const path='';
const topo=require(path+'topojson-client'),d3=require(path+'d3-geo'),turf=require(path+'@turf/turf');
const w=require(path+'world-atlas/countries-50m.json');
const C={};for(const f of topo.feature(w,w.objects.countries).features)C[f.properties.name]=f;
// [id,name,owner,ipc,factory,units,parts]  part: "Country" or ["Country",[w,s,e,n]]
const R='Russia',CN='China',ID='Indonesia',US='United States of America';
const TER=[
['eus','Eastern USA','US',12,1,'i3 t1 f1 b1 x2',[[US,[-90,24,-66,50]]]],
['cus','Central USA','US',8,0,'i2 t1',[[US,[-110,24,-90,50]]]],
['wus','Western USA','US',10,1,'i3 f1 x2',[[US,[-125,24,-110,50]]]],
['ala','Alaska','US',1,0,'i1',[[US,[-180,51,-129,72]]]],
['hwi','Hawaii','US',1,0,'i2 f1 x1',[[US,[-161,18,-154,23]]]],
['grl','Greenland','US',0,0,'',['Greenland']],
['mex','Mexico','US',2,0,'',['Mexico']],
['cam','Central America','US',1,0,'i1',['Guatemala','Belize','Honduras','El Salvador','Nicaragua','Costa Rica','Panama']],
['wid','West Indies','US',1,0,'i1',['Cuba','Haiti','Dominican Rep.','Jamaica','Puerto Rico','Bahamas']],
['bra','Brazil','US',3,0,'i1',['Brazil']],
['cch','Central China','US',2,0,'i4',[[CN,[98,29,112,36]],[CN,[106,21,112,29]]]],
['yun','Yunnan','US',1,0,'i2',[[CN,[98,20,106,29]]]],
['nch','North China','US',1,0,'i3',[[CN,[98,36,117,50]]]],
['sin','Sinkiang','US',1,0,'i1',[[CN,[73,34,98,50]]]],
['uk','United Kingdom','UK',8,1,'i3 t1 f2 b1 x2',['United Kingdom','Isle of Man']],
['ice','Iceland','UK',1,0,'i1',['Iceland']],
['eca','Eastern Canada','UK',2,1,'i1 x1',[['Canada',[-102,41,-52,84]]]],
['wca','Western Canada','UK',1,0,'i1',[['Canada',[-141,41,-102,84]]]],
['win','Western India','UK',2,0,'i2',['Pakistan',['India',[60,5,80,37]]]],
['ein','Eastern India','UK',3,1,'i4 t1 f1',[['India',[80,5,98,37]],'Bangladesh','Nepal','Bhutan','Sri Lanka']],
['per','Persia','UK',2,0,'i1',['Iran']],
['irq','Iraq & Levant','UK',2,0,'i2',['Iraq','Syria','Lebanon','Jordan','Israel','Palestine','Kuwait']],
['egy','Egypt','UK',2,0,'i3 t2 f1',['Egypt']],
['sud','Sudan','UK',1,0,'i1',['Sudan','S. Sudan']],
['iea','Ethiopia & Somaliland','UK',1,0,'i1',['Ethiopia','Eritrea','Somalia','Somaliland','Djibouti']],
['bea','Kenya & Tanganyika','UK',1,0,'i1',['Kenya','Uganda','Tanzania']],
['rho','Rhodesia','UK',1,0,'i1',['Zambia','Zimbabwe','Malawi','Botswana']],
['saf','South Africa','UK',2,0,'i1',['South Africa','Namibia','Lesotho','eSwatini']],
['mad','Madagascar','UK',1,0,'i1',['Madagascar']],
['fea','French Equatorial Africa','UK',1,0,'i1',['Chad','Central African Rep.','Congo','Gabon','Cameroon','Eq. Guinea']],
['con','Belgian Congo','UK',1,0,'i1',['Dem. Rep. Congo','Rwanda','Burundi']],
['gol','Gold Coast & Nigeria','UK',1,0,'i1',['Ghana','Nigeria','Sierra Leone','Gambia','Liberia','Guinea-Bissau']],
['was','Western Australia','UK',1,0,'i1',[['Australia',[110,-45,129,-9]]]],
['eas','Eastern Australia','UK',2,1,'i2 x1',[['Australia',[129,-45,155,-9]]]],
['nzl','New Zealand','UK',1,0,'i1',['New Zealand']],
['ngu','New Guinea','UK',1,0,'i1',['Papua New Guinea',[ID,[135,-11,141.1,1]]]],
['sol','Solomon Islands','UK',1,0,'i1',['Solomon Is.']],
['mos','Moscow','SU',8,1,'i8 t3 f2',[[R,[27,52,45,61]]]],
['arc','Archangel','SU',1,0,'i3 t1',[[R,[27,61,60,82]]]],
['vol','Volga','SU',2,0,'i2',[[R,[45,52,60,61]]]],
['stg','Stalingrad','SU',3,0,'i4 t2',[[R,[27,47,60,52]]]],
['cau','Caucasus','SU',4,0,'i3 t1 f1',[[R,[27,40,60,47]],'Georgia','Armenia','Azerbaijan']],
['ura','Urals','SU',3,1,'i2',[[R,[60,45,75,82]]]],
['wsi','Novosibirsk','SU',1,0,'i1',[[R,[75,45,95,82]]]],
['csi','Central Siberia','SU',1,0,'i1',[[R,[95,45,120,82]]]],
['yak','Yakutsk','SU',1,0,'i1',[[R,[120,55,150,82]]]],
['sfe','Soviet Far East','SU',1,0,'i3',[[R,[120,40,150,55]]]],
['kam','Kamchatka','SU',1,0,'i1',[[R,[150,40,180,82]],[R,[-180,60,-168,72]]]],
['kaz','Kazakhstan','SU',2,0,'i1',['Kazakhstan']],
['cas','Central Asia','SU',1,0,'i1',['Uzbekistan','Turkmenistan','Kyrgyzstan','Tajikistan']],
['ger','Germany','GE',10,1,'i8 t4 f3 b1',['Germany','Austria','Czechia','Slovakia','Denmark','Liechtenstein',[R,[19,54,23,56]]]],
['fra','France & Low Countries','GE',6,0,'i4 t2 f1',['France','Belgium','Netherlands','Luxembourg']],
['ita','Italy','GE',4,1,'i4 t1 f1',['Italy','San Marino','Vatican','Malta']],
['pol','Poland','GE',2,0,'i3 t2',['Poland']],
['bal','Baltic States','GE',1,0,'i2 t1',['Estonia','Latvia','Lithuania']],
['bel','Belorussia','GE',1,0,'i3 t2',['Belarus']],
['ukr','Ukraine','GE',3,0,'i4 t3 f1',['Ukraine','Moldova']],
['nor','Norway','GE',2,0,'i2',['Norway']],
['fin','Finland','GE',1,0,'i3',['Finland']],
['yug','Yugoslavia','GE',2,0,'i1',['Slovenia','Croatia','Bosnia and Herz.','Serbia','Montenegro','Kosovo','Macedonia','Albania']],
['gre','Greece & Bulgaria','GE',2,0,'i2',['Greece','Bulgaria']],
['hun','Hungary & Romania','GE',3,0,'i2 t1',['Hungary','Romania']],
['lib','Libya','GE',1,0,'i2 t2',['Libya']],
['alg','Algeria & Tunisia','GE',1,0,'i1',['Algeria','Tunisia']],
['mor','Morocco','GE',1,0,'i1',['Morocco']],
['fwa','French West Africa','GE',1,0,'i1',['Mauritania','Mali','Senegal','Guinea',"Côte d'Ivoire",'Burkina Faso','Niger','Benin','Togo']],
['jpn','Japan','JP',8,1,'i6 f3 b1 x3',['Japan']],
['kor','Korea','JP',2,0,'i2',['North Korea','South Korea']],
['man','Manchuria','JP',3,1,'i5 t1 f1',[[CN,[117,40,136,54]]]],
['cco','Coastal China','JP',3,0,'i4 t1 f1',[[CN,[112,21,123,36]],[CN,[117,36,123,40]],[CN,[106,17,112,21]],'Hong Kong','Macao']],
['for','Formosa','JP',1,0,'i1 f1',['Taiwan']],
['phi','Philippines','JP',2,0,'i2 x1',['Philippines']],
['ich','French Indochina','JP',2,0,'i2 f1',['Vietnam','Laos','Cambodia']],
['sia','Siam','JP',1,0,'i1',['Thailand']],
['bur','Burma','JP',1,0,'i2 t1',['Myanmar']],
['mal','Malaya','JP',2,0,'i2 x1',[['Malaysia',[99,0,105,8]],'Singapore']],
['bor','Borneo','JP',2,0,'i1',[[ID,[108.5,-5,119.5,6]],['Malaysia',[109,0,120,8]],'Brunei']],
['jav','Java & Sumatra','JP',3,0,'i2',[[ID,[94,-11,108.5,6]],[ID,[108.5,-11,116,-5]]]],
['cel','Celebes & Moluccas','JP',1,0,'i1',[[ID,[119.5,-11,135,6]],[ID,[116,-11,119.5,-5]],'Timor-Leste']],
['car','Caroline Islands','JP',1,0,'i1 x1',['Palau','Micronesia']],
['msh','Marshall Islands','JP',1,0,'i1',['Marshall Is.']],
['gua','Guam & Marianas','JP',1,0,'i1',['Guam','N. Mariana Is.']],
];
const SEA=`eus-uk eca-uk eca-grl grl-ice ice-uk uk-nor uk-fra eus-wid eus-mor eus-bra wid-bra wid-cam bra-fwa bra-saf uk-mor fra-alg ita-lib ita-alg gre-egy gre-irq ger-nor ger-fin fin-bal saf-mad mad-bea iea-win ein-jav mal-jav jav-bor jav-was bor-cel cel-ngu ngu-eas mal-bor phi-bor phi-for for-cco for-jpn jpn-kor jpn-sfe jpn-kam kam-ala ala-wus wus-hwi hwi-msh hwi-gua msh-car car-phi car-gua gua-jpn car-ngu sol-ngu sol-eas sol-msh nzl-eas nzl-sol ich-phi cco-kor cco-jpn ice-nor eca-eus wca-ala cam-wus egy-iea irq-per`;
const box=(b)=>turf.bboxPolygon(b);
const feats={};
for(const [id,,,,,,parts] of TER){
  const ps=[];for(const p of parts){const [cn,b]=typeof p==='string'?[p,null]:p;const f=C[cn];if(!f)throw cn;
    if(!b)ps.push(f);else{const x=turf.intersect(turf.featureCollection([f,box(b)]));if(x)ps.push(x);else console.error('empty',id,cn)}}
  let u=ps.length>1?turf.union(turf.featureCollection(ps)):ps[0];feats[id]=u;
}
// adjacency
const ids=Object.keys(feats),bb={};ids.forEach(i=>bb[i]=turf.bbox(feats[i]));
const land=[];
for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const a=bb[ids[i]],b=bb[ids[j]];
  if(a[0]>b[2]+.01||b[0]>a[2]+.01||a[1]>b[3]+.01||b[1]>a[3]+.01)continue;
  if(turf.booleanIntersects(feats[ids[i]],feats[ids[j]]))land.push(ids[i]+'-'+ids[j]);}
// neutrals
const used=new Set();for(const t of TER)for(const p of t[6])used.add(typeof p==='string'?p:p[0]);
const partial=new Set([R,CN,ID,US,'Canada','India','Australia','Malaysia']);
const neutral=Object.keys(C).filter(n=>!used.has(n)&&n!=='Antarctica'&&n!=='Fr. S. Antarctic Lands').map(n=>C[n]);
// China leftover (Tibet) neutral
const tib=turf.intersect(turf.featureCollection([C[CN],box([73,26,98,34])]));if(tib)neutral.push(tib);
const W=2000;
const proj=d3.geoNaturalEarth1().rotate([-15,0]);
proj.fitWidth(W,{type:'Sphere'});
const yt=proj([15,83])[1],yb=proj([15,-50])[1];
const H=Math.ceil(yb-yt);proj.translate([proj.translate()[0],proj.translate()[1]-yt]);
const P2=d3.geoPath(proj).digits(0);
const simp=f=>{const g=f.geometry;let ps=g.type==='Polygon'?[g.coordinates]:g.coordinates;
  const ar=ps.map(c=>turf.area(turf.polygon(c))/1e6),mx=Math.max(...ar);
  ps=ps.filter((c,i)=>ar[i]>=Math.min(1500,mx*0.5));
  return turf.rewind(turf.simplify(turf.multiPolygon(ps),{tolerance:0.12,highQuality:false}),{reverse:true})};
const out={w:W,h:H,t:[],land,sea:SEA.split(/\s+/)};
for(const [id,n,o,ipc,f,u] of TER){const ft=feats[id];
  // label: largest polygon's point
  let polys=ft.geometry.type==='Polygon'?[ft.geometry.coordinates]:ft.geometry.coordinates;
  polys=polys.map(c=>turf.polygon(c)).sort((a,b)=>turf.area(b)-turf.area(a));
  let c=turf.centerOfMass(polys[0]);if(!turf.booleanPointInPolygon(c,polys[0]))c=turf.pointOnFeature(polys[0]);
  const [x,y]=proj(c.geometry.coordinates);const area=turf.area(ft)/1e6;
  out.t.push({id,n,o,ipc,f,u,d:P2(simp(ft)),x:Math.round(x),y:Math.round(y),sm:area<60000?1:0});}
out.neutral=neutral.map(f=>P2(simp(f))).join('');
out.grat=P2(d3.geoGraticule().step([20,20])());
out.outline=P2({type:'Sphere'});
require('fs').writeFileSync(require('path').join(__dirname,'..','map.json'),JSON.stringify(out));
console.log('territories',out.t.length,'land links',land.length,'H',H,'bytes',JSON.stringify(out).length);
const deg={};land.forEach(l=>l.split('-').forEach(i=>deg[i]=(deg[i]||0)+1));
console.log(TER.map(t=>t[0]+':'+(deg[t[0]]||0)).join(' '));
