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
//   - Eine ganze YouTube-Playlist: den Playlist-Link einfügen.
//     Alle Videos daraus kommen automatisch mit in die Auswahl.
//
//   - Ein GIF oder Bild aus dem Internet: direkter Link, der auf
//     .gif, .png oder .jpg endet.
//       "https://media.tenor.com/....gif",
//
//   - Ein eigenes Video (mp4), GIF oder Bild: Datei in den Ordner videos/
//     hochladen und hier nur den Dateinamen eintragen (Groß/Klein beachten):
//       "mein-video.mp4",
//       "lustig.gif",
//
// Achtung: Manche YouTube-Videos dürfen nicht auf fremden Seiten laufen.
// Dann bleibt das Display schwarz. So ein Video einfach wieder löschen.
// ============================================================
const VIDEOS = [
  "https://www.youtube.com/watch?v=QDia3e12czc",   // Rickroll
  "https://www.youtube.com/watch?v=iDLmYZ5HqgM",   // Metal Pipe
  "https://youtu.be/9bxaZSBS89g?si=bE_dfbkWL6jH9kRi&t=12", //rari
  "https://youtu.be/rATh8OleG4Q?si=aT5KJ5XD0O7nrB2K", // polish cow
  "https://www.youtube.com/watch?v=PQ_HvLHvCYo", // Drachenlord Motorrad
  "https://youtu.be/-BkrdU0mKyQ?si=5VL-SEKS5BhwWJ8j&t=4", // Barcelona
  "ESN_AMUMU_2.01244.mp4",   // eigenes Video (liegt im Ordner videos/)
  "Boxkampf_Garten.mp4",   // eigenes Video (liegt im Ordner videos/)
  "https://youtube.com/playlist?list=PLkQ5zHrkTdt0MlIWATm8QhLmSQAI0PxS7",   // ganze Playlist: alle Videos daraus kommen in die Auswahl
  "https://porngifmag.com/content/2018/12/allfinegirls-nekane-and-ulia_001.gif", //tits
  //"https://media.tenor.com/55XvMWhnXyEAAAAd/cat-dancing-gif-animated-cat-dancing.gif",   // tanzende Katze
];
