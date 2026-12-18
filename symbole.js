// ============================================================
// SYMBOLE auf den Walzen des Spielautomaten
// Jede Zeile ist ein Symbol, mit Komma am Ende. Möglich sind:
//
//   1. Ein Emoji:
//        '🦡',
//
//   2. Ein eigenes Bild oder GIF, das du ins Repository hochgeladen hast
//      (direkt neben index.html, Name genau gleich, auch Groß/Klein):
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
  { bild: 'Dachs.png', groesse: 100 },,  // Dachs
  '🦥',  // Faultier
  '🍞',  // Toast
  { bild: 'Fuesse.png', groesse: 100 },,  // Fuß
  { bild: 'Drachenlord.png', groesse: 100 },   // dein eigenes Bild
  // Polnische Flagge
  '<svg viewBox="0 0 80 50"><rect width="80" height="25" fill="#fff" stroke="#ccc"/><rect y="25" width="80" height="25" fill="#dc143c"/></svg>',
  // Fluss
  { bild: 'Fliessgewaesser_klein.png', groesse: 100 },,
  ];
