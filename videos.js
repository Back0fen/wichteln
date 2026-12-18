// ============================================================
// ERGEBNISSE des Spielautomaten: YouTube-Videos und GIFs
// Bei jedem Hebelzug wird zufällig eins davon im Display gezeigt.
//
// So trägst du etwas ein (in Anführungszeichen, Komma am Ende):
//
//   - Ein YouTube-Video: einfach den normalen Link einfügen.
//       "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
//     Kurzlinks (youtu.be/...) und Shorts-Links gehen auch.
//
//   - Ein GIF oder Bild aus dem Internet: direkter Link, der auf
//     .gif, .png oder .jpg endet.
//       "https://media.tenor.com/....gif",
//
//   - Ein GIF oder Bild, das du selbst ins Repository hochgeladen hast
//     (direkt neben index.html, Name genau gleich, auch Groß/Klein):
//       "lustig.gif",
//
// Achtung: Manche YouTube-Videos dürfen nicht auf fremden Seiten laufen.
// Dann bleibt das Display schwarz. So ein Video einfach wieder löschen.
// ============================================================
const VIDEOS = [
  //"https://www.youtube.com/watch?v=dQw4w9WgXcQ",   // Rickroll
  //"https://www.youtube.com/watch?v=iDLmYZ5HqgM",   // Metal Pipe
  //"https://youtu.be/9bxaZSBS89g?si=bE_dfbkWL6jH9kRi&t=12", //rari
  //"https://www.youtube.com/watch?v=OyDyOweu-PA", // polish cow
  //"https://www.youtube.com/watch?v=PQ_HvLHvCYo", // Drachenlord Motorrad
  //"https://youtu.be/-BkrdU0mKyQ?si=5VL-SEKS5BhwWJ8j&t=4", // Barcelona
  "https://porngifmag.com/content/2018/12/allfinegirls-nekane-and-ulia_001.gif", //tits
  //"https://media.tenor.com/55XvMWhnXyEAAAAd/cat-dancing-gif-animated-cat-dancing.gif",   // tanzende Katze
];
