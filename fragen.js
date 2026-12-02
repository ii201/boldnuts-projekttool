// Gemeinsame Fragen für Bogen (bogen.html) und Auswertung (auswertung.html).
// Kriterien hier ändern, beide Seiten übernehmen es automatisch.
window.JG = (function () {
  const SKALA = [
    { wert: 5, kurz: '5', text: 'Trifft voll zu, läuft immer so' },
    { wert: 4, kurz: '4', text: 'Trifft meist zu, kleine Ausnahmen' },
    { wert: 3, kurz: '3', text: 'Teils teils' },
    { wert: 2, kurz: '2', text: 'Trifft eher nicht zu, muss sich verbessern' },
    { wert: 1, kurz: '1', text: 'Trifft nicht zu, ist ein echtes Problem' },
    { wert: 'nb', kurz: '–', text: 'Kann ich nicht beurteilen' }
  ];

  // Leistungskriterien: identisch für Mitarbeiter (Selbst) und Chef (Fremd)
  const KRITERIEN = [
    { id: 'qualitaet', name: 'Qualität der Arbeit', mess: 'Maßhaltigkeit, saubere Oberflächen, Passgenauigkeit, Kanten' },
    { id: 'tempo', name: 'Arbeitstempo', mess: 'Vorgabezeiten eingehalten, zügig ohne Nacharbeit' },
    { id: 'selbststaendig', name: 'Selbstständiges Arbeiten', mess: 'Zeichnung lesen, Arbeit selbst einteilen, nicht auf Anweisung warten' },
    { id: 'mitdenken', name: 'Mitdenken und Problemlösung', mess: 'Fehler in Zeichnung oder Material früh erkennen, Lösungen vorschlagen' },
    { id: 'maschinen', name: 'Maschinen und Werkzeug', mess: 'Sicherer Umgang, Pflege, Einstellungen (Säge, Hobel, CNC, Kantenanleimer)' },
    { id: 'sicherheit', name: 'Ordnung und Arbeitssicherheit', mess: 'Arbeitsplatz aufgeräumt, Absaugung an, Gehör- und Augenschutz, Hinweise beachtet' },
    { id: 'material', name: 'Umgang mit Material', mess: 'Verschnitt gering halten, Reste nutzen, Plattenware richtig lagern' },
    { id: 'zuverlaessig', name: 'Zuverlässigkeit', mess: 'Pünktlich, Zusagen halten, rechtzeitig Bescheid geben' },
    { id: 'team', name: 'Zusammenarbeit im Team', mess: 'Hilfe anbieten, saubere Übergaben, Ton in der Werkstatt' },
    { id: 'kommunikation', name: 'Kommunikation', mess: 'Probleme sofort melden, Rückfragen stellen, Stundenzettel und Doku vollständig' },
    { id: 'montage', name: 'Montage und Kundenkontakt', mess: 'Auftreten beim Kunden, Baustelle sauber hinterlassen, Abnahme sauber' },
    { id: 'lernen', name: 'Lernbereitschaft', mess: 'Neue Techniken annehmen, Rückmeldung annehmen und umsetzen' }
  ];

  // Betrieb und Zusammenarbeit: gleiche Themen, je aus der eigenen Sicht formuliert
  const BETRIEB = [
    { id: 'klima', name: 'Arbeitsklima im Team', ma: 'Das Arbeitsklima im Team ist gut.', chef: 'Das Arbeitsklima im Team ist gut, auch für diesen Mitarbeiter.' },
    { id: 'zusammenarbeit', name: 'Zusammenarbeit Chef und Mitarbeiter', ma: 'Die Zusammenarbeit mit dem Chef läuft gut.', chef: 'Die Zusammenarbeit zwischen uns läuft gut.' },
    { id: 'info', name: 'Informationsfluss', ma: 'Ich weiß rechtzeitig, was ansteht (Aufträge, Termine, Änderungen).', chef: 'Ich informiere ihn rechtzeitig über Aufträge, Termine und Änderungen.' },
    { id: 'planung', name: 'Arbeitsplanung und Termine', ma: 'Die Planung ist realistisch, Überstunden bleiben im Rahmen.', chef: 'Meine Arbeitsplanung ist realistisch, Überstunden bleiben im Rahmen.' },
    { id: 'rueckmeldung', name: 'Rückmeldung', ma: 'Ich bekomme regelmäßig Rückmeldung zu meiner Arbeit, Lob wie Kritik.', chef: 'Ich gebe ihm regelmäßig Rückmeldung, Lob wie Kritik.' },
    { id: 'aufgaben', name: 'Passende Aufgaben', ma: 'Meine Aufgaben passen zu meinem Können und fordern mich.', chef: 'Er bekommt Aufgaben, die zu seinem Können passen und ihn fordern.' },
    { id: 'werkstatt', name: 'Werkstatt, Maschinen, Werkzeug', ma: 'Werkstatt, Maschinen und Werkzeug sind in einem Zustand, mit dem man gut arbeiten kann.', chef: 'Werkstatt, Maschinen und Werkzeug sind in einem Zustand, mit dem man gut arbeiten kann.' },
    { id: 'arbeitszeit', name: 'Arbeitszeiten und Freizeitausgleich', ma: 'Arbeitszeiten und Freizeitausgleich passen für mich.', chef: 'Arbeitszeiten und Freizeitausgleich passen für ihn.' },
    { id: 'bezahlung', name: 'Bezahlung und Anerkennung', ma: 'Bezahlung und Anerkennung passen zu meiner Leistung.', chef: 'Bezahlung und Anerkennung passen zu seiner Leistung.' },
    { id: 'entwicklung', name: 'Weiterbildung und Entwicklung', ma: 'Ich habe Möglichkeiten, mich weiterzubilden und zu entwickeln.', chef: 'Er hat Möglichkeiten, sich weiterzubilden und zu entwickeln.' }
  ];

  // Offene Fragen, nach Blöcken
  const OFFEN = {
    mitarbeiter: [
      { block: 'Rückblick auf das letzte Jahr', fragen: [
        { id: 'rb_gut', text: 'Welche Aufträge oder Arbeiten sind mir besonders gut gelungen? Woran lag das?' },
        { id: 'rb_schief', text: 'Was ist schiefgelaufen, und was habe ich daraus gelernt?' },
        { id: 'rb_gelernt', text: 'Was habe ich neu gelernt (Maschine, Material, Technik, Software)?' },
        { id: 'rb_gebremst', text: 'Was hat mich bei der Arbeit am meisten gebremst?' }
      ] },
      { block: 'Was würde ich im Betrieb verbessern?', fragen: [
        { id: 'vb_bleibt', text: 'Was läuft gut und soll so bleiben?' },
        { id: 'vb_drei', text: 'Welche drei Dinge würde ich sofort ändern (Abläufe, Werkstatt, Maschinen, Kommunikation)?' },
        { id: 'vb_verlust', text: 'Wo verlieren wir Zeit oder Material?' },
        { id: 'vb_idee', text: 'Welche Idee habe ich schon länger im Kopf und noch nie gesagt?' }
      ] },
      { block: 'Was ich mir vom Chef wünsche', fragen: [
        { id: 'w_brauche', text: 'Was brauche ich, um besser arbeiten zu können?' },
        { id: 'w_mehr_weniger', text: 'Was soll der Chef mehr machen, was weniger?' }
      ] },
      { block: 'Wo will ich hin?', fragen: [
        { id: 'e_aufgaben', text: 'Welche Aufgaben möchte ich übernehmen (CNC, Arbeitsvorbereitung, Montageleitung, Azubis anleiten, Kundenkontakt)?' },
        { id: 'e_weiterbildung', text: 'Welche Weiterbildung interessiert mich (Herstellerschulung, Kurse, Meister, Techniker)?' },
        { id: 'e_koennen', text: 'Was möchte ich in einem Jahr können, was ich heute noch nicht kann?' }
      ] }
    ],
    chef: [
      { block: 'Rückblick aus Chef-Sicht', fragen: [
        { id: 'rb_gut', text: 'Welche Arbeiten hat er besonders gut gemacht? Woran habe ich das gemerkt?' },
        { id: 'rb_probleme', text: 'Wo gab es Probleme oder Reklamationen, und wie ist er damit umgegangen?' },
        { id: 'rb_veraendert', text: 'Was hat sich seit dem letzten Gespräch verbessert, was nicht?' },
        { id: 'rb_vereinbart', text: 'Was wurde beim letzten Gespräch vereinbart, und was davon ist umgesetzt?' }
      ] },
      { block: 'Entwicklung und Zutrauen', fragen: [
        { id: 'e_aufgaben', text: 'Welche Aufgaben oder Verantwortung traue ich ihm im nächsten Jahr zu (CNC, Arbeitsvorbereitung, Montageleitung, Azubis anleiten, Kundenkontakt)?' },
        { id: 'e_weiterbildung', text: 'Welche Weiterbildung oder Schulung wäre für ihn und den Betrieb sinnvoll?' },
        { id: 'e_rolle', text: 'Welche Rolle sehe ich für ihn in zwei bis drei Jahren?' },
        { id: 'e_bedarf', text: 'Wo sehe ich den größten Entwicklungsbedarf, und was kann ich dazu beitragen?' }
      ] },
      { block: 'Was muss ich ansprechen?', fragen: [
        { id: 'an_schiebe', text: 'Welches Thema schiebe ich seit Monaten vor mir her?' },
        { id: 'an_rueckmeldungen', text: 'Gibt es Rückmeldungen aus dem Team oder von Kunden, die er kennen sollte?' },
        { id: 'an_anders', text: 'Was wünsche ich mir von ihm konkret anders?' }
      ] }
    ]
  };

  const ZIELE = {
    mitarbeiter: [
      { id: 'ziel', label: 'Ziel' },
      { id: 'brauche', label: 'Was ich dafür brauche' }
    ],
    chef: [
      { id: 'ziel', label: 'Ziel' },
      { id: 'messbar', label: 'Woran erkennen wir, dass es erreicht ist?' },
      { id: 'bereit', label: 'Was ich als Chef dafür bereitstelle' }
    ]
  };

  const META = {
    mitarbeiter: [
      { id: 'name', label: 'Mein Name' },
      { id: 'taetigkeit', label: 'Tätigkeit' },
      { id: 'seit', label: 'Im Betrieb seit' },
      { id: 'datum', label: 'Ausgefüllt am', type: 'date' }
    ],
    chef: [
      { id: 'name', label: 'Mitarbeiter' },
      { id: 'taetigkeit', label: 'Tätigkeit' },
      { id: 'letztes', label: 'Letztes Gespräch am' },
      { id: 'datum', label: 'Ausgefüllt am', type: 'date' }
    ]
  };

  // Offene Fragen, die in der Auswertung nebeneinander gezeigt werden
  const PAARE = [
    { titel: 'Was lief gut?', ma: 'rb_gut', chef: 'rb_gut' },
    { titel: 'Was lief schief, wo gab es Probleme?', ma: 'rb_schief', chef: 'rb_probleme' },
    { titel: 'Was hat sich verändert, was wurde gelernt?', ma: 'rb_gelernt', chef: 'rb_veraendert' },
    { titel: 'Aufgaben: Was er will, was der Chef ihm zutraut', ma: 'e_aufgaben', chef: 'e_aufgaben' },
    { titel: 'Weiterbildung', ma: 'e_weiterbildung', chef: 'e_weiterbildung' },
    { titel: 'Wo soll es hingehen?', ma: 'e_koennen', chef: 'e_rolle' },
    { titel: 'Wünsche aneinander', ma: 'w_mehr_weniger', chef: 'an_anders' }
  ];

  const ROLLEN = {
    mitarbeiter: { titel: 'Bogen für Mitarbeitende', untertitel: 'Selbsteinschätzung zur Vorbereitung auf das Jahresgespräch', leistung: 'Wie schätze ich meine eigene Leistung ein?', betrieb: 'Wie zufrieden bin ich im Betrieb?', ziele: 'Meine Ziele für das nächste Jahr (höchstens drei)' },
    chef: { titel: 'Bogen für den Chef', untertitel: 'Einschätzung des Mitarbeiters zur Vorbereitung auf das Jahresgespräch', leistung: 'Wie schätze ich seine Leistung ein?', betrieb: 'Wie gut mache ich meinen Teil? (Selbstkritik des Chefs)', ziele: 'Meine Ziele für ihn (höchstens drei)' }
  };

  return { SKALA, KRITERIEN, BETRIEB, OFFEN, ZIELE, META, PAARE, ROLLEN, VERSION: 1 };
})();
