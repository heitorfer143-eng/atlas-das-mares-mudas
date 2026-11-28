/* Direção de arte e mundo desenhado para O Atlas das Marés Mudas */
(()=>{
  const canvas=document.getElementById("world"),ctx=canvas.getContext("2d");
  const W=800,H=500,T=25,DPR=1.5;
  canvas.width=W*DPR;canvas.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.imageSmoothingEnabled=true;
  const scene=document.createElement("canvas");scene.width=W;scene.height=H;
  const bg=scene.getContext("2d");let stateRef=null,lastTheme="";
  const themes={
    port:{ground:"#b89a70",shade:"#61766d",accent:"#e4bd79",sky:"#ccd6cb"},
    forest:{ground:"#274c3d",shade:"#192e2a",accent:"#c6d79d",sky:"#516b53"},
    archive:{ground:"#344e50",shade:"#1b3139",accent:"#c1a776",sky:"#8da7a1"},
    night:{ground:"#303c5d",shade:"#151e3c",accent:"#eccd91",sky:"#616584"}
  };
  const trees={forest:[[1,1],[5,2],[10,1],[15,2],[21,1],[27,2],[2,7],[8,6],[13,8],[19,6],[25,7],[30,8],[1,12],[7,11],[13,14],[20,12],[27,13],[30,16]],port:[[1,2],[8,7],[20,2],[28,9],[5,10]]};
  const buildings=[[2,4,3,2],[12,3,3,2],[22,5,3,2]];
  const archBlocks=[[1,1,2,2],[6,1,2,2],[12,1,2,2],[19,1,2,2],[26,1,2,2],[1,8,2,2],[30,8,2,2],[1,15,2,2],[30,15,2,2]];
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function seeded(x,y){let n=(x*374761393+y*668265263)|0;n=(n^(n>>>13))*1274126177;return((n^(n>>>16))>>>0)/4294967295}
  function gradient(g,x,y,w,h,stops){const a=g.createLinearGradient(x,y,x+w,y+h);stops.forEach(s=>a.addColorStop(s[0],s[1]));return a}
  function oval(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill()}
  function line(g,points,color,width=2){g.strokeStyle=color;g.lineWidth=width;g.lineCap="round";g.lineJoin="round";g.beginPath();points.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}
  function polygon(g,points,color){g.fillStyle=color;g.beginPath();points.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
  function texture(g,area,count,palette,seed=1){for(let i=0;i<count;i++){const r=seeded(i+seed,seed*7+i),x=area.x+r*area.w,y=area.y+seeded(i*3+9,seed)*area.h,s=1+seeded(i+4,seed*2)*3;g.globalAlpha=.12+seeded(i+5,seed)*.22;g.fillStyle=palette[i%palette.length];g.beginPath();g.ellipse(x,y,s*1.5,s*.65,seeded(i+1,seed)*2,0,Math.PI*2);g.fill()}g.globalAlpha=1}
  function drawGround(theme){
    const p=themes[theme]||themes.port;
    bg.fillStyle=gradient(bg,0,0,W,H,[[0,p.sky],[.62,p.ground],[1,p.shade]]);bg.fillRect(0,0,W,H);
    if(theme==="port"){
      bg.fillStyle=gradient(bg,0,354,0,146,[[0,"#40686c"],[.45,"#214c5a"],[1,"#142e42"]]);bg.fillRect(0,352,W,148);
      polygon(bg,[[0,340],[170,332],[295,348],[440,338],[590,351],[800,336],[800,378],[0,370]],"#a88d69");
      texture(bg,{x:0,y:375,w:800,h:125},150,["#83aaa1","#96afa5","#122f43","#d2b785"],19);
      bg.fillStyle=gradient(bg,0,387,0,85,[[0,"#68543f"],[.12,"#9b7951"],[.32,"#685039"],[.35,"#554431"],[1,"#403d36"]]);bg.fillRect(0,385,W,115);
      for(let y=398;y<500;y+=25){line(bg,[[0,y],[800,y+1]],"#c5a67555",1);for(let x=(y%2?10:36);x<800;x+=94)line(bg,[[x,y],[x-5,y+23]],"#382f2858",1)}
      for(let x=10;x<800;x+=118){oval(bg,x,393,3,4,"#d5bc8d");line(bg,[[x,392],[x,500]],"#241f1b55",1)}
      // Cais antigo e caminho de pedra.
      polygon(bg,[[320,298],[365,298],[365,414],[320,414]],"#9b7b55");
      line(bg,[[327,302],[327,407]],"#ddba7f",2);line(bg,[[355,302],[355,407]],"#725a40",2);
      for(let y=310;y<414;y+=21)line(bg,[[320,y],[365,y+2]],"#493b31",1.5);
      polygon(bg,[[302,315],[385,315],[375,329],[310,329]],"#c1a171");
      bg.fillStyle="#e3bf73";oval(bg,167,98,125,110,"#d8c59c22");
      texture(bg,{x:0,y:40,w:800,h:290},420,["#f5e0b2","#566c5e","#f3c980","#415c53"],6);
      // Trilha costeira.
      line(bg,[[0,282],[115,267],[228,292],[329,281],[452,301],[586,276],[800,294]],"#c7b08a",15);
      line(bg,[[0,280],[118,264],[226,289],[330,278],[454,298],[588,273],[800,291]],"#dfca9f",7);
      drawHouses();
    }else if(theme==="forest"){
      // Mata em profundidade, clareiras e raízes no caminho.
      bg.fillStyle=gradient(bg,0,0,W,H,[[0,"#597452"],[.52,"#355742"],[1,"#1b342f"]]);bg.fillRect(0,0,W,H);
      for(let i=0;i<19;i++){let x=(i*131+57)%850-20,y=(i*73+26)%190-34;oval(bg,x,y,68+(i%4)*9,35+(i%3)*8,["#8d9c62","#708658","#b2a76a","#456b4b"][i%4])}
      polygon(bg,[[0,500],[85,424],[198,384],[282,300],[385,271],[476,302],[568,274],[664,333],[800,354],[800,500]],"#233c34");
      polygon(bg,[[0,500],[65,436],[185,396],[282,323],[388,292],[477,320],[565,294],[653,351],[800,369],[800,500]],gradient(bg,0,280,700,180,[[0,"#66704a"],[.52,"#ac9a63"],[1,"#385546"]]));
      line(bg,[[28,500],[131,421],[234,387],[333,328],[412,321],[514,348],[602,327],[722,385]],"#e0c58b",48);
      line(bg,[[28,500],[131,421],[234,387],[333,328],[412,321],[514,348],[602,327],[722,385]],"#bbab78",34);
      texture(bg,{x:0,y:260,w:800,h:240},270,["#b7c88a","#788751","#d5c894"],41);
      for(let i=0;i<17;i++){let x=(i*89+13)%800,y=295+(i*57)%190;oval(bg,x,y,13,8,"#aab773");oval(bg,x+4,y-2,6,3,"#e4d69a")}
      bg.globalAlpha=.14;bg.fillStyle=gradient(bg,0,0,W,H,[[0,"#e4d89c"],[1,"transparent"]]);bg.fillRect(0,0,W,H);bg.globalAlpha=1;
    }else if(theme==="archive"){
      bg.fillStyle=gradient(bg,0,0,W,H,[[0,"#849a91"],[.45,"#526965"],[1,"#203b40"]]);bg.fillRect(0,0,W,H);
      for(let y=0;y<H;y+=50){for(let x=0;x<W;x+=50){let v=seeded(x,y);bg.fillStyle=v>.5?"#a29a7d":"#747d6b";bg.globalAlpha=.11;bg.fillRect(x,y,48,48);bg.globalAlpha=1}}
      polygon(bg,[[0,321],[120,308],[246,326],[371,303],[526,320],[685,299],[800,319],[800,500],[0,500]],"#31484a");
      line(bg,[[0,352],[150,345],[300,361],[453,337],[600,356],[800,342]],"#aa9c76",16);
      for(const [x,y,w,h]of archBlocks){const px=x*T,py=y*T;bg.fillStyle="#172f39";bg.fillRect(px-5,py-4,w*T+10,h*T+5);bg.fillStyle=gradient(bg,px,py,w*T,0,[[0,"#63776e"],[.5,"#b19c70"],[1,"#46564e"]]);bg.fillRect(px,py,w*T,h*T);bg.fillStyle="#30474c";bg.fillRect(px+7,py+8,w*T-14,h*T-8);bg.fillStyle="#203941";bg.fillRect(px+13,py+15,w*T-26,h*T-15);line(bg,[[px+4,py+7],[px+w*T-4,py+7]],"#d1bb82",2)}
      for(let i=0;i<8;i++){let x=45+i*104,y=285+(i%3)*32;oval(bg,x,y,17,8,"#a1aaa0");oval(bg,x-6,y-4,4,2,"#e2cd91")}
      texture(bg,{x:0,y:300,w:800,h:200},260,["#b4a67e","#85a59b","#253e41"],62);
    }else{
      bg.fillStyle=gradient(bg,0,0,W,H,[[0,"#454c76"],[.62,"#293451"],[1,"#121e3b"]]);bg.fillRect(0,0,W,H);
      // Reflexo estelar e passarelas sobre o vazio.
      for(let i=0;i<130;i++){const x=seeded(i,83)*W,y=seeded(i*5,29)*310,r=.6+seeded(i,18)*1.5;oval(bg,x,y,r,r,"#f7ddac"+(i%2?"9c":"6e"))}
      for(let r=0;r<5;r++){bg.strokeStyle=["#a7b6d044","#d6c4853d","#96a8ce3a"][r%3];bg.lineWidth=1;bg.beginPath();bg.ellipse(403,222,160+r*45,44+r*16,-.14,0,Math.PI*2);bg.stroke()}
      polygon(bg,[[0,394],[124,373],[261,382],[393,346],[532,360],[680,341],[800,357],[800,500],[0,500]],"#222e50");
      line(bg,[[0,409],[124,388],[261,397],[393,361],[532,375],[680,356],[800,372]],"#cebd91",22);
      line(bg,[[0,406],[124,385],[261,394],[393,358],[532,372],[680,353],[800,369]],"#f0dba7",6);
      texture(bg,{x:0,y:360,w:800,h:140},150,["#b4b9d2","#e5d99c","#4c638c"],103);
      // Farol distante flutuando no alto da costa.
      drawLighthouse();
    }
    // Bordas suaves como uma pintura emoldurada.
    const vignette=bg.createRadialGradient(400,240,190,400,250,510);vignette.addColorStop(0,"transparent");vignette.addColorStop(1,"#121d27a8");bg.fillStyle=vignette;bg.fillRect(0,0,W,H);
  }
  function drawHouses(){
    const palette=[["#8e6345","#c28b58","#ddbb7d"],["#79604a","#ab7951","#cfad75"],["#76534b","#ae725b","#d9ad79"]];
    buildings.forEach((b,i)=>{const x=b[0]*T+2,y=b[1]*T-4,[wall,roof,trim]=palette[i];
      oval(bg,x+41,y+70,53,11,"#182d2a55");
      bg.fillStyle="#4c473e";bg.fillRect(x+10,y+28,61,42);
      bg.fillStyle=gradient(bg,x,y+26,0,47,[[0,wall],[1,"#574b3e"]]);bg.fillRect(x+14,y+29,54,39);
      polygon(bg,[[x,y+31],[x+17,y+4],[x+63,y+4],[x+84,y+31],[x+69,y+39],[x+15,y+39]],gradient(bg,x,y,84,42,[[0,trim],[.4,roof],[1,"#67483c"]]));
      polygon(bg,[[x+15,y+28],[x+21,y+11],[x+60,y+11],[x+69,y+29]],"#e2c18a");
      bg.fillStyle="#513b36";bg.fillRect(x+34,y+43,14,27);oval(bg,x+44,y+57,1.6,1.6,"#edcf83");
      for(const wx of [x+20,x+55]){bg.fillStyle="#59463d";bg.fillRect(wx,y+42,10,13);bg.fillStyle="#e7d394";bg.fillRect(wx+2,y+44,6,9);bg.fillStyle="#7c563f";bg.fillRect(wx-1,y+50,12,2)}
      line(bg,[[x+8,y+31],[x+74,y+31]],"#efd398",2);
    });
  }
  function drawLighthouse(){
    const x=647,y=115;oval(bg,x,y+83,58,12,"#c4b0e126");bg.fillStyle="#e0c998";bg.fillRect(x-15,y+10,30,68);
    polygon(bg,[[x-19,y+20],[x-18,y+2],[x,y-15],[x+18,y+2],[x+19,y+20]],"#d9b67f");
    bg.fillStyle="#cfdfdc";bg.fillRect(x-9,y+5,18,13);bg.fillStyle="#f4d892";bg.fillRect(x-2,y+3,4,17);
    const beam=bg.createLinearGradient(x-10,y+14,x-165,y+180);beam.addColorStop(0,"#f9dea354");beam.addColorStop(1,"transparent");polygon(bg,[[x-13,y+14],[x+2,y+12],[x-175,y+205],[x-100,y+213]],beam);
    line(bg,[[x-19,y+20],[x-19,y+76],[x+19,y+76],[x+19,y+20]],"#f1d7a4",2);
  }
  function drawTree(tx,ty,theme,now){
    const x=tx*T+T/2,y=ty*T+T-1,forest=theme==="forest",r=forest?25:19;
    oval(ctx,x+2,y-1,r*1.08,7,"#101a1870");
    oval(ctx,x,y-16,6,17,forest?"#684e38":"#725743");
    const greens=forest?["#315941","#476d4e","#6f8656","#98a16a"]:["#4b6550","#657550","#819060"];
    [[-12,-27,r*.82], [8,-32,r*.76],[-2,-43,r*.68],[18,-24,r*.54],[-20,-18,r*.55]].forEach((v,i)=>{oval(ctx,x+v[0],y+v[1],v[2],v[2]*.57,greens[i%greens.length]);oval(ctx,x+v[0]-v[2]*.22,y+v[1]-3,v[2]*.42,v[2]*.2,"#d4d09a44")});
    if(forest){for(let i=0;i<3;i++){const fx=x+Math.sin(now/1200+tx*4+i*6)*13,fy=y-22-i*7+Math.cos(now/1000+ty*2+i)*3;oval(ctx,fx,fy,2,2,"#f4df99cc")}}
  }
  function personStyle(id,base){
    const p={nilo:{cloth:"#8c5a43",light:"#c08b5f",hair:"#302b2d",cape:"#6f5144"},iria:{cloth:"#687b68",light:"#a8b092",hair:"#d2c3a4",cape:"#536253"},teo:{cloth:"#b17a4e",light:"#d0ad79",hair:"#4a3931",cape:"#765340"},alma:{cloth:"#9c6874",light:"#c9a28f",hair:"#413441",cape:"#64515a"},mara:{cloth:"#715b5e",light:"#ba8771",hair:"#4b3b39",cape:"#81534e"},lia:{cloth:"#bd786f",light:"#e0a17e",hair:"#272b35",cape:"#43545a"}};
    return p[(id||"").toLowerCase()]||{cloth:base||"#849386",light:"#c9b28b",hair:"#403d3a",cape:"#5b5d54"};
  }
  function paintPerson(g,cx,foot,id,base,step=0,face="down",portrait=false,expr="normal"){
    const scale=portrait?1:1;
    if(portrait){
      const palette=personStyle(id);const w=g.canvas.width,h=g.canvas.height;
      g.clearRect(0,0,w,h);g.save();g.beginPath();g.roundRect(0,0,w,h,12);g.clip();
      g.fillStyle=gradient(g,0,0,w,h,[[0,"#586f68"],[1,"#263b43"]]);g.fillRect(0,0,w,h);
      oval(g,w*.75,h*.2,w*.35,w*.38,"#e6c18825");
      // Fundo de retrato pintado, com um recorte suave de luz.
      for(let i=0;i<8;i++){oval(g,(i*31+17)%w,(i*53+22)%h,11,19,["#9a976733","#d7c08c25","#27483f44"][i%3])}
      g.translate(w*.5,h*1.04);g.scale(w/92,h/112);paintPerson(g,0,0,id,null,0,face,false,expr);g.restore();g.save();g.strokeStyle="#d5bc896f";g.lineWidth=1.5;g.beginPath();g.roundRect(1,1,w-2,h-2,12);g.stroke();g.restore();return;
    }
    const pal=personStyle(id,base), moving=step%2?1:0;
    g.save();g.translate(cx,foot);g.scale(scale,scale);
    oval(g,0,0,13,4,"#10171670");
    // Casaco, pernas e botas.
    line(g,[[-5,-8-moving],[ -6,-2]],"#3c3535",5);line(g,[[5,-8+moving],[6,-2]],"#3c3535",5);
    line(g,[[-6,-2],[-9,-1]],"#272c30",5);line(g,[[6,-2],[9,-1]],"#272c30",5);
    polygon(g,[[-11,-31],[-7,-37],[8,-37],[12,-28],[12,-11],[8,-7],[-9,-7],[-13,-13]],gradient(g,-13,-37,25,32,[[0,pal.light],[.4,pal.cloth],[1,pal.cape]]));
    polygon(g,[[-12,-29],[-7,-38],[-1,-36],[-8,-13],[-12,-9],[-16,-13]],pal.cape);
    oval(g,-12,-18,4,8,pal.cloth);oval(g,12,-18,4,8,pal.cloth);
    // Costuras e broche.
    line(g,[[-6,-30],[-3,-14],[0,-9],[4,-15],[7,-29]],"#ecd2a477",1.3);
    oval(g,1,-25,2.1,2.1,"#f0d488");
    // Cabeça e cabelo, con giro sutil pela direção.
    oval(g,0,-42,8.7,10.7,"#d9b79b");
    oval(g,-3,-49,8.5,4.6,pal.hair);oval(g,6,-45,5.3,8.5,pal.hair);
    if(id==="lia"||id==="mara"){line(g,[[5,-48],[12,-44],[10,-36]],pal.hair,3.4)}
    if(id==="iria"){oval(g,7,-48,3,5,"#e3d2ad")}
    const eyeY=face==="up"?-43:-42;
    if(face!=="up"){oval(g,-3,eyeY,.75,1,"#343437");oval(g,3,eyeY,.75,1,"#343437");line(g,[[-2,-37],[2,-37]],"#9e6359",1)}
    if(id==="nilo"){line(g,[[-7,-40],[7,-40]],"#503f38",1)}
    g.restore();
  }
  function paintCreature(g,x,y,size,id){
    g.save();const sx=size/100,sy=size/100;g.translate(x,y);g.scale(sx,sy);
    const glow=g.createRadialGradient(50,51,5,50,51,48);
    const tint={sapling:"#b9d89a",moth:"#b8cbf3",bellroot:"#e6cb83",paper:"#eadbb6",fish:"#a8dfec",copier:"#d0a1d9",warden:"#f5d59b"}[id]||"#c6d4b1";
    glow.addColorStop(0,tint+"42");glow.addColorStop(1,tint+"00");g.fillStyle=glow;g.fillRect(0,0,100,100);oval(g,50,87,27,5,"#101a2366");
    if(id==="sapling"){
      line(g,[[50,61],[48,82],[38,91]],"#644f37",4);line(g,[[51,71],[64,83],[69,90]],"#795c39",4);
      oval(g,50,51,20,25,"#698359");oval(g,36,42,12,11,"#93a968");oval(g,63,39,13,14,"#81965d");oval(g,48,25,14,14,"#bdcc84");oval(g,48,26,5,4,"#e8d693");
      oval(g,44,51,2,3,"#172b2d");oval(g,56,51,2,3,"#172b2d");line(g,[[46,61],[51,64],[56,61]],"#e1c68b",2);
      for(let i=0;i<4;i++){oval(g,29+i*13,72+Math.sin(i*4)*5,9,3,"#9aa96b")}
    }else if(id==="moth"){
      oval(g,30,46,24,27,"#8192bd");oval(g,70,46,24,27,"#899cc6");oval(g,28,43,12,17,"#c4cfe4");oval(g,72,43,12,17,"#d6dbe9");
      for(const p of [[26,48],[73,47]]){oval(g,p[0],p[1],4,5,"#727b9d");oval(g,p[0]+1,p[1]-1,1.5,2,"#f6dfb6")}
      oval(g,50,55,12,25,"#e3d6c2");oval(g,50,38,10,11,"#eadfce");oval(g,46,37,2,2,"#383844");oval(g,54,37,2,2,"#383844");
      line(g,[[45,28],[39,17]],"#b3c6df",2);line(g,[[55,28],[61,17]],"#b3c6df",2);oval(g,39,17,3,3,"#efcf8e");oval(g,61,17,3,3,"#efcf8e");
    }else if(id==="bellroot"){
      for(let i=0;i<5;i++){let a=-1.5+i*.75;line(g,[[50,67],[50+Math.cos(a)*22,78+Math.sin(a)*12],[50+Math.cos(a)*34,90]],"#896b47",4)}
      polygon(g,[[50,13],[69,26],[76,48],[63,68],[50,75],[37,66],[25,48],[32,27]],"#9a9b67");
      oval(g,50,36,15,21,"#d4c681");oval(g,46,39,3,5,"#433d37");oval(g,56,39,3,5,"#433d37");polygon(g,[[47,51],[53,51],[50,57]],"#5b5140");
      for(let i=0;i<7;i++){const a=i*Math.PI/3.5;oval(g,50+Math.cos(a)*29,47+Math.sin(a)*26,5,4,"#bac18a")}
    }else if(id==="paper"){
      polygon(g,[[20,19],[79,13],[85,73],[56,86],[19,73]],"#e0d5bb");polygon(g,[[20,19],[56,30],[56,86],[19,73]],"#b6ac99");polygon(g,[[56,30],[79,13],[85,73],[56,86]],"#eee4ca");
      line(g,[[23,23],[54,33],[77,18]],"#f9edcf",2);line(g,[[28,56],[47,60]],"#857968",2);line(g,[[63,57],[77,52]],"#857968",2);
      oval(g,40,48,3,4,"#3b3a3a");oval(g,68,46,3,4,"#3b3a3a");line(g,[[46,71],[57,68],[67,70]],"#89665d",2);
      polygon(g,[[35,21],[43,4],[49,25]],"#eaddbf");polygon(g,[[64,22],[72,2],[76,18]],"#eee4ca");
    }else if(id==="fish"){
      polygon(g,[[16,50],[34,29],[68,34],[85,50],[69,67],[34,72]],"#88bac3");polygon(g,[[16,50],[34,34],[34,66]],"#deebd9");
      polygon(g,[[43,32],[55,18],[63,35]],"#688f9b");polygon(g,[[46,68],[57,82],[65,65]],"#5c8997");oval(g,65,46,3,4,"#283641");
      line(g,[[35,49],[55,48],[69,49]],"#e5ead4",2);oval(g,46,40,7,2,"#cfe0d4");line(g,[[85,50],[94,43],[92,56]],"#c4d9d3",2);
    }else if(id==="copier"){
      polygon(g,[[50,11],[75,20],[86,45],[76,72],[51,87],[25,76],[13,49],[23,21]],"#493f5c");
      polygon(g,[[29,28],[71,24],[77,65],[51,80],[24,63]],"#d6c8a8");
      polygon(g,[[29,28],[48,36],[51,80],[24,63]],"#b9a98e");line(g,[[33,36],[51,42],[70,34]],"#766b61",2);line(g,[[33,46],[49,52]],"#766b61",2);
      oval(g,43,56,3,5,"#2d3040");oval(g,62,55,3,5,"#2d3040");
      for(let i=0;i<5;i++){let a=i*1.2;line(g,[[50,70],[50+Math.sin(a)*23,78+Math.cos(a)*13],[49+Math.sin(a)*37,90]],"#695b79",3)}
      oval(g,50,14,8,5,"#d2b98e");line(g,[[39,23],[50,9],[62,22]],"#e1d4b8",2);
    }else{
      for(let i=0;i<7;i++){let a=i*Math.PI*2/7-Math.PI/2;line(g,[[50+Math.cos(a)*21,48+Math.sin(a)*21],[50+Math.cos(a)*40,48+Math.sin(a)*38]],"#d5b879",5);oval(g,50+Math.cos(a)*41,48+Math.sin(a)*39,5,5,"#f1dda5")}
      oval(g,50,49,24,29,"#857c88");oval(g,50,40,18,18,"#e4d0ad");oval(g,44,40,2,3,"#36384a");oval(g,56,40,2,3,"#36384a");line(g,[[45,53],[50,56],[55,53]],"#955f5c",2);
      polygon(g,[[28,57],[15,80],[35,74],[50,88],[65,74],[85,80],[72,55]],"#777382");oval(g,50,14,8,8,"#e1cfaa");oval(g,50,14,3,3,"#f9e6b5");
    }
    g.restore();
  }
  function paintEnemySprite(target,x,y,size,id){paintCreature(target,x,y,size,id)}
  function paintPortrait(target,id,expr="normal"){paintPerson(target,0,0,id,null,0,"down",true,expr)}
  function drawPath(theme,now){
    if(theme==="port"){
      ctx.save();ctx.beginPath();ctx.rect(0,352,W,148);ctx.clip();
      for(let i=0;i<17;i++){const y=367+i*10,x=(i*73+(now*.025)%94)%840-20;line(ctx,[[x,y],[x+22,y-2],[x+49,y+1]],i%3?"#afcfbc35":"#d6c9a060",1.6)}
      ctx.restore();
      // Lampiões quentes junto ao cais.
      for(const [x,y]of[[91,371],[412,369],[735,369]]){oval(ctx,x,y,16,16,"#f0c87918");oval(ctx,x,y,4,5,"#ffd78e");line(ctx,[[x,y-8],[x,y-16]],"#403d32",2)}
    }else if(theme==="night"){
      const pulse=.11+.035*Math.sin(now/420);ctx.globalAlpha=pulse;ctx.fillStyle="#f2d998";ctx.fillRect(0,0,W,500);ctx.globalAlpha=1;
    }
  }
  function label(text,x,y){
    ctx.font="500 10px system-ui";ctx.textAlign="center";
    const width=ctx.measureText(text).width+16;ctx.fillStyle="#101c22cc";ctx.beginPath();ctx.roundRect(x-width/2,y-13,width,18,8);ctx.fill();
    ctx.strokeStyle="#ead29b72";ctx.lineWidth=.7;ctx.stroke();ctx.fillStyle="#fff0c9";ctx.fillText(text,x,y);
  }
  function drawEntity(e,theme,now){
    if(e.kind==="tree"){drawTree(e.x,e.y,theme,now);return}
    if(e.kind==="person"){paintPerson(ctx,e.x*T+T/2,e.y*T+T,e.id,e.color,stateRef.frame,e.face||"down");label(e.name||e.label,e.x*T+T/2,e.y*T-2);return}
    if(e.kind==="enemy"){paintEnemySprite(ctx,e.x*T-14,e.y*T-24,54,e.id);return}
    if(e.kind==="item"){
      const x=e.x*T+T/2,y=e.y*T+T/2+(Math.sin(now/310+e.x)*3);
      oval(ctx,x,y+8,12,4,"#12201955");ctx.save();ctx.shadowColor="#efd891";ctx.shadowBlur=15;
      ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.fillStyle="#e2c681";ctx.beginPath();ctx.roundRect(-6,-6,12,12,2);ctx.fill();ctx.fillStyle="#fff3c5";ctx.beginPath();ctx.roundRect(-2,-2,4,4,1);ctx.fill();ctx.restore();
      label(e.label,x,y-10);return;
    }
    if(e.kind==="player")paintPerson(ctx,e.x*T+T/2,e.y*T+T,"lia","#bd786f",stateRef.frame,stateRef.player.face);
  }
  function isBlocked(x,y,region,ns){
    if(ns.npcs.some(n=>n.region===region&&!n.hidden&&n.x===x&&n.y===y))return true;
    const blocks=region==="forest"?trees.forest.map(([a,b])=>[a,b,1,1]):region==="port"?buildings:region==="archive"||region==="lighthouse"?archBlocks:[];
    return blocks.some(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h);
  }
  function draw(now=0){
    if(!stateRef){requestAnimationFrame(draw);return}
    const s=stateRef,reg=window.GameData.regions[s.region],theme=reg.theme==="ruin"?"archive":reg.theme;
    if(theme!==lastTheme){drawGround(theme);lastTheme=theme}
    ctx.clearRect(0,0,W,H);ctx.drawImage(scene,0,0);drawPath(theme,now);
    const entities=[];
    for(const [x,y]of trees[theme]||[])entities.push({kind:"tree",x,y,depth:y*T+T});
    s.npcs.filter(n=>n.region===s.region&&!n.hidden).forEach(n=>entities.push({kind:"person",id:n.label,name:n.label,color:n.color,x:n.x,y:n.y,depth:n.y*T+T}));
    s.itemsOnMap.filter(i=>i.region===s.region&&!i.taken).forEach(i=>entities.push({kind:"item",label:i.label,x:i.x,y:i.y,depth:i.y*T+T}));
    s.enemies.filter(e=>e.region===s.region&&!e.dead).forEach(e=>entities.push({kind:"enemy",id:e.id,x:e.x,y:e.y,depth:e.y*T+T}));
    entities.push({kind:"player",x:s.player.x,y:s.player.y,depth:s.player.y*T+T+.1});
    entities.sort((a,b)=>a.depth-b.depth).forEach(e=>drawEntity(e,theme,now));
    const haze=ctx.createLinearGradient(0,0,0,H);haze.addColorStop(0,"#14232a24");haze.addColorStop(.65,"transparent");haze.addColorStop(1,"#0b182636");ctx.fillStyle=haze;ctx.fillRect(0,0,W,H);
    requestAnimationFrame(draw);
  }
  window.paintEnemySprite=paintEnemySprite;
  window.GameEngine={
    canvas,draw,state(s){stateRef=s;if(s)lastTheme=""},
    paintPortrait,paintEnemySprite,
    nearby(s){const p=s.player;let candidates=[...s.npcs.filter(n=>n.region===s.region&&!n.hidden),...s.itemsOnMap.filter(i=>i.region===s.region&&!i.taken),...s.enemies.filter(e=>e.region===s.region&&!e.dead)].filter(o=>Math.abs(o.x-p.x)+Math.abs(o.y-p.y)<=1);return candidates[0]||null},
    move(s,dx,dy){if(s.locked)return;const x=s.player.x+dx,y=s.player.y+dy;if(x<1||x>30||y<1||y>18)return;
      if(isBlocked(x,y,s.region,s))return;
      s.player.x=x;s.player.y=y;s.player.face=dx<0?"left":dx>0?"right":dy<0?"up":"down";s.frame++;
      const en=s.enemies.find(e=>e.region===s.region&&!e.dead&&e.x===x&&e.y===y);if(en)window.GameSystems.startBattle(s,en)
    }
  };
  requestAnimationFrame(draw);
})();
