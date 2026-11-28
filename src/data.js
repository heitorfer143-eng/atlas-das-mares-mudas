/* Dados narrativos e progressão: Atlas das Marés Mudas */
window.GameData={
 regions:{port:{name:'Porto-Candeia',subtitle:'O cais das últimas luzes',theme:'port',unlocked:true,entry:{x:5,y:11},size:[32,20]},forest:{name:'Bosque de Vidro',subtitle:'As árvores repetem o que calamos',theme:'forest',unlocked:false,entry:{x:4,y:14},size:[32,20]},archive:{name:'Arquivo Submerso',subtitle:'Uma biblioteca abaixo da maré',theme:'archive',unlocked:false,entry:{x:4,y:14},size:[32,20]},lighthouse:{name:'Farol Invertido',subtitle:'Desça pelo céu refletido',theme:'night',unlocked:false,entry:{x:4,y:14},size:[32,20]}},
 quests:[
 {id:'p1',kind:'Principal',title:'Uma carta de sal',desc:'Encontre Nilo no cais e descubra por que a carta mudou.',steps:['Fale com Nilo','Investigue a carta com Iria','Siga a linha até o Bosque','Encontre o fragmento de Véspera'],reward:'40 EXP · 8 conchas',done:false},
 {id:'p2',kind:'Principal',title:'A trilha que escuta',desc:'Recupere no Bosque de Vidro a chave-índice do Arquivo.',steps:['Encontre o eco na clareira','Vença a Raiz do Sino','Leve o fragmento ao Arquivo'],reward:'70 EXP · Chave-índice',done:false},
 {id:'p3',kind:'Principal',title:'O nome sob a água',desc:'Reúna as três páginas e encare o passado de Iria.',steps:['Explore a sala de índices','Recupere 3 páginas de testemunho','Confronte o Copista Oco'],reward:'100 EXP · 15 conchas',done:false},
 {id:'p4',kind:'Principal',title:'Descer pelo céu',desc:'Alcance o Farol Invertido e encontre a Guardiã.',steps:['Cruze as três margens','Enfrente a Guardiã da Margem'],reward:'Final da campanha',done:false},
 {id:'s1',kind:'Secundária',title:'O sino sem tom',desc:'Ajude Téo a recuperar o badalo de cobre perdido no bosque.',steps:['Encontre o badalo na gruta','Volte e fale com Téo'],reward:'Kit de sutura · 25 EXP',done:false,started:false},
 {id:'s2',kind:'Secundária',title:'Conchas para ninguém',desc:'Alma perdeu três conchas antigas entre os pinheiros de vidro.',steps:['Encontre as conchas na trilha','Devolva a Alma no porto'],reward:'10 conchas · Chá de linha',done:false,started:false},
 {id:'s3',kind:'Secundária',title:'A última rota de Sena',desc:'Uma voz no Arquivo sabe o que aconteceu com a irmã de Nilo.',steps:['Ouça o eco na sala alagada','Conte a Nilo o que ouviu'],reward:'Relação com Nilo · 35 EXP',done:false,started:false}
 ],
 npcs:{Nilo:{id:'nilo',name:'Nilo Arven',role:'Barqueiro · 22',color:'#b27654',portrait:'nilo'},Iria:{id:'iria',name:'Iria Sol',role:'Ex-arquivista · 41',color:'#82977b',portrait:'iria'},Téo:{id:'teo',name:'Téo Brum',role:'Oficineiro · 58',color:'#c28d60',portrait:'teo'},Alma:{id:'alma',name:'Alma Neris',role:'Guardadora de histórias · 35',color:'#c47780',portrait:'alma'},Mara:{id:'mara',name:'Mara Vey',role:'Cartógrafa · 46',color:'#bd8469',portrait:'mara'}}
};

