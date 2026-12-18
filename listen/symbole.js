// ============================================================
// SYMBOLE auf den Walzen des Spielautomaten
// Jede Zeile ist ein Symbol, mit Komma am Ende. Möglich sind:
//
//   1. Ein Emoji:
//        '🦡',
//
//   2. Ein eigenes Bild oder GIF: Datei in den Ordner symbole/ hochladen
//      und hier nur den Dateinamen eintragen (Name genau gleich, auch Groß/Klein):
//        'Test.jpg',
//
//   3. Ein Bild oder GIF aus dem Internet (direkter Link, der auf
//      .gif/.png/.jpg endet):
//        'https://media.tenor.com/....gif',
//
//   4. Ein Bild mit eigener Größe (in Prozent, 100 = volle Größe):
//        { bild: 'Test.jpg', groesse: 70 },
// ============================================================
const SYMBOLE = [
  { bild: 'Dachs.png', groesse: 100 },  // Dachs
  { bild: 'Sloth.png', groesse: 100 },  // Faultier
  { bild: 'Fuesse.png', groesse: 100 },  // Fuß
  { bild: 'Drachenlord.png', groesse: 100 },   // von Claude auskommentiert (Foto einer echten Person). Zum Aktivieren die // am Zeilenanfang löschen.
  { bild: 'Bobr.png', groesse: 100 }, // Polen
  { bild: 'Fliessgewaesser_klein.png', groesse: 100 },   // Fluss
  ];
