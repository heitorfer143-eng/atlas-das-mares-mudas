# Arte do jogo

A arte original dos cenários, personagens, retratos e criaturas é desenhada pelo renderer de canvas em ../src/engine.js. O jogo usa traços suaves, iluminação atmosférica, texturas e camadas de cenário em resolução normal; a interface é definida em ../styles.css.

- **characters/protagonists**: visual de Lia e aliados desenhado por código.
- **characters/npcs**: personagens por região, com retratos ilustrados nos diálogos.
- **characters/enemies** e **characters/bosses**: criaturas e chefe desenhados para o mapa e o combate.
- **environments**: porto, mata, arquivo e farol criados no renderer.
- **items**, **weapons**, **armor**, **icons**: objetos e marcadores aparecem na bolsa, no mapa e nos menus.
- **interface**: HTML e CSS em ../index.html e ../styles.css.
- **audio**: efeitos de interface sintetizados no navegador via Web Audio.

As pastas reservadas para imagens raster permanecem vazias até que sejam produzidos sprites ou ilustrações raster específicos. O renderer atual não usa sprites pixelados nem imagens genéricas de terceiros.
