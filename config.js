/* Zugang zu Supabase für Konten und Abgleich zwischen Geräten.
   Lumi nutzt dasselbe Projekt wie armoire: ein Konto für beide Apps.
   Der "anon public"-Schlüssel darf öffentlich sein (den geheimen Schlüssel NIE hier eintragen). */
window.LUMI_CONFIG = {
  supabaseUrl: "https://oguqbnggfoddmdeeyiym.supabase.co",
  // Impressum für die Datenschutzseite (dieselben Angaben wie bei armoire)
  legal: {
    name: "Marvin Rohoff",
    strasse: "Alte Haselünner Straße 10",
    ort: "49808 Lingen",
    mail: "armoire303@yahoo.com"
  },
  supabaseKey: "sb_publishable_xGv7DkVj8iMQCAKCqBOlTQ_C_7VxcWp"
};
