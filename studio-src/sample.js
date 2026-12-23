const piece=(id,type,x,y,w,d,h,extra={})=>({id,type,x,y,w,d,h,...extra});
const oak={kind:"Laminate",label:"Natural oak",finish:"wood",color:"#d2ae80",texture:"warm",grain:"vertical"};
const walnut={...oak,label:"Smoked walnut",texture:"dark",color:"#966446"};
const sage={kind:"Laminate",label:"Sage mist",finish:"matte",color:"#80917b"};
const ivory={...sage,color:"#eee3cc",label:"Warm ivory"};
const rooms=[
 {name:"Kitchen",id:"kitchen",width:5000,depth:4200,height:2900,openings:[{edge:3,kind:'window',offset:1350,width:1750}],items:[
 ...['drawers','sink','base','oven','drawers'].map((type,i)=>piece(i+1,type,240+780*i,0,780,645,900,{materialRef:walnut})),
 ...['wall','wall','wall','glassWall','wall'].map((type,i)=>piece(i+6,type,240+780*i,0,780,365,1010,{mountHeight:1560,materialRef:i===3?walnut:ivory})),
 piece(11,"pantry",4140,0,740,645,2570,{materialRef:walnut,doors:2}),
 piece(12,"island",1240,1780,2320,945,920,{materialRef:sage,doors:4}),
 piece(13,"pendantLight",1540,2060,330,330,925,{mountHeight:1975}),
 piece(14,"pendantLight",2900,2060,330,330,925,{mountHeight:1975}),
 piece(15,"chair",1480,2830,520,495,840,{facing:2,materialRef:oak}),
 piece(16,"chair",2680,2830,520,495,840,{facing:2,materialRef:oak}),
 piece(17,"hob",2670,85,610,470,45,{mountHeight:900})]},
 {name:"Bedroom",id:"bedroom",width:5100,depth:4650,height:2900,openings:[{edge:1,kind:"window",offset:1050,width:2100}],items:[
 piece(1,'wardrobe',80,0,2260,610,2680,{doors:4,materialRef:walnut,parts:{loft:ivory}}),
 piece(2,'queen',2880,0,1700,2130,1100),piece(3,'nightstand',2390,0,460,450,520,{materialRef:oak}),
 piece(4,'lamp',2440,42,310,310,560,{mountHeight:520}),piece(5,'mirrorDresser',0,1290,490,1220,2050,{facing:1,materialRef:oak}),
 piece(6,'armchair',4060,2900,920,920,850,{facing:2,color:'#87927c'})]},
 {name:"Living room",id:"living",width:5600,depth:4900,height:3000,openings:[{edge:3,kind:'window',offset:1550,width:2200}],items:[
 piece(1,'sofa',1170,210,2930,1030,880,{color:"#b88252"}),piece(2,'coffee',1730,1720,1650,750,410,{materialRef:walnut}),
 piece(3,'armchair',280,1570,910,970,930,{facing:1,color:"#8c9c87"}),piece(4,'lamp',4350,270,500,500,1790),
 piece(5,'tv',5160,1490,440,2200,510,{facing:3,materialRef:oak}),piece(6,'wallTv',5510,1800,90,1580,910,{facing:3,mountHeight:1000}),
 piece(7,'crockery',0,4270,2200,570,1580,{facing:2,materialRef:walnut})]}];
