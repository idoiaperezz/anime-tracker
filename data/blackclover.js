// Detalles de Black Clover (la ficha básica está en data/catalogo.js)
registrarSerie({
  id: "blackclover",
  // [nombre, desde, hasta, relleno (0/1), manga desde, manga hasta, (fin en la rejilla del manga si no hay equivalencia)]
  // Temporada 2 (caps. 171-183) terminada el 26-12-2026. Cuando se anuncie la Final Season (AniList 221654), añadir emision: [{ anilistId: 221654, desde: 184 }]
  arcos: [
    ["Magic Knights Entrance", 1, 13, 0, 1, 10],
    ["Dungeon Exploration", 14, 19, 0, 11, 21],
    ["Royal Capital Assault", 20, 27, 0, 22, 37],
    ["Eye of the Midnight Sun Encounter", 28, 39, 0, 38, 56],
    ["Seabed Temple", 40, 50, 0, 57, 73],
    ["Witches' Forest", 51, 65, 0, 74, 101],
    ["Royal Knights", 66, 93, 0, 102, 146],
    ["Elf Reincarnation", 94, 157, 0, 147, 228],
    ["Heart Kingdom Joint Struggle", 158, 167, 0, 229, 260],
    ["Spade Kingdom Raid", 168, 183, 0, 261, null, 331]
  ],
  // Arcos que solo existen en el manga (sin anime todavía)
  soloManga: [
    ["Arco final (aún sin anime)", null, null, 0, 332, 392]
  ],
  // Episodios de relleno sueltos (Anime Filler List)
  relleno: [29, 66, 68, 82, 123, 124, 125, 131, 134, 135, 142, 143, 144, 145, 146, 147, 148, 149],
  // Películas en orden de visionado: despues = capítulo del anime tras el que conviene verla (0 = antes del 1)
  peliculas: [
    { titulo: "Black Clover: La espada del Rey Mago", anio: 2023, despues: 170, tipo: "no-canon", nota: "Historia original supervisada por Tabata. Transcurre entre los caps. 157 y 158 (antes de Heart Kingdom), pero destripa los últimos capítulos de la primera temporada, así que las guías recomiendan verla tras el 170." }
  ],
  nota: "Incluye el anime hasta el capítulo 183 (la temporada 2 se emitió de octubre a diciembre de 2026; la Final Season está anunciada sin fecha) y el manga completo (392 capítulos). Los títulos de los arcos van en su versión original: no hay títulos oficiales en español. Los episodios de relleno salen de Anime Filler List. Los capítulos 177-183 (temporada 2) se han añadido al arco «Spade Kingdom Raid» sin poder confirmar en 3 fuentes hasta qué capítulo del manga llegan: su equivalencia con el manga es aproximada. Las equivalencias entre anime y manga son aproximadas: se reparten de forma uniforme dentro de cada arco, sin contar el relleno."
});
