# Jahresgespräch Tischlerei – Vorbereitungsbögen und Auswertung

Zwei ausfüllbare Bögen (Mitarbeiter und Chef) mit denselben Kriterien, plus eine Auswertungsseite,
die beide Bögen nebeneinanderlegt: Wo sehen beide das Gleiche, wo gehen die Meinungen auseinander?

Alles sind reine HTML-Dateien ohne Server. Sie laufen direkt im Browser, auch offline.
Es werden keine Daten irgendwohin geschickt.

## Dateien

| Datei | Zweck |
| --- | --- |
| `bogen.html` | Der Bogen. Startseite fragt, wer ausfüllt. Direktlinks: `bogen.html?rolle=mitarbeiter` und `bogen.html?rolle=chef` |
| `auswertung.html` | Beide ausgefüllten Bögen laden, Vergleich, Gesprächsagenda, Druck und Markdown-Export |
| `fragen.js` | Alle Kriterien, Fragen und Texte an einer Stelle. Hier anpassen, beide Seiten übernehmen es |
| `ausgefuellt/` | Platz für die zurückgegebenen Bogen-Dateien (steht in `.gitignore`, landet nicht auf GitHub) |

## Ablauf

1. **Bereitstellen.** Entweder die Dateien per Mail oder USB-Stick weitergeben, oder das Repo auf GitHub
   mit GitHub Pages veröffentlichen (Settings → Pages → Branch `main`, Ordner `/ (root)`).
   Der Bogen ist dann unter `https://<benutzer>.github.io/<repo>/bogen.html?rolle=mitarbeiter` erreichbar.
2. **Ausfüllen.** Der Mitarbeiter öffnet den Bogen am PC oder Laptop und füllt ihn allein aus.
   Der Zwischenstand bleibt automatisch im Browser gespeichert, man kann also unterbrechen.
   Am Ende: **Bogen als Datei speichern**. Es entsteht eine Datei `bogen-mitarbeiter-<name>-<datum>.json`.
3. **Chef füllt ebenfalls aus**, mit `bogen.html?rolle=chef`, für denselben Mitarbeiter.
   Ergebnis: `bogen-chef-<name>-<datum>.json`.
4. **Zurückgeben.** Der Mitarbeiter schickt seine Datei an den Chef (Mail, Messenger, Stick).
5. **Auswerten.** `auswertung.html` öffnen, beide Dateien hineinziehen. Die Seite zeigt:
   - Zähler: bei wie vielen Kriterien einig, nah dran, auseinander
   - Gesprächsagenda, abgeleitet aus den Abweichungen
   - Leistungstabelle mit beiden Werten, Abstand, Richtung („Mitarbeiter sieht sich besser“ / „Chef sieht ihn besser“) und Anmerkungen
   - Betrieb und Zusammenarbeit: Zufriedenheit des Mitarbeiters gegen die Selbstkritik des Chefs
   - offene Antworten nebeneinander (Rückblick, Aufgaben, Weiterbildung, Wünsche, Ziele)
   - eine Vereinbarungstabelle zum Ausfüllen im Gespräch
6. **Festhalten.** „Drucken / als PDF speichern“ oder „Als Markdown herunterladen“ für die Ablage.

## Bewertungsskala

| Wert | Bedeutung |
| --- | --- |
| 5 | Trifft voll zu, läuft immer so |
| 4 | Trifft meist zu, kleine Ausnahmen |
| 3 | Teils teils |
| 2 | Trifft eher nicht zu, muss sich verbessern |
| 1 | Trifft nicht zu, ist ein echtes Problem |
| – | Kann ich nicht beurteilen |

Einordnung in der Auswertung: 0 Punkte Abstand = einig, 1 Punkt = nah dran, ab 2 Punkten = auseinander.

## Anpassen

Kriterien, Fragen und Formulierungen stehen in `fragen.js`. Ein Kriterium hinzufügen heißt eine Zeile
in `KRITERIEN` ergänzen; `id` muss eindeutig bleiben. Die Themen in `BETRIEB` haben je eine Formulierung
aus Mitarbeiter-Sicht (`ma`) und aus Chef-Sicht (`chef`), damit sie vergleichbar bleiben.

## Datenschutz

Die `.json`-Dateien enthalten persönliche Einschätzungen. Sie gehören nicht in ein öffentliches Repo.
Der Ordner `ausgefuellt/` ist deshalb in `.gitignore` eingetragen. Wenn das Repo öffentlich ist,
nur die drei Programmdateien und diese README hochladen.

## Ausprobieren

Im Ordner `beispiel/` liegen zwei ausgefüllte Beispielbögen (Max Mustermann). Beide in `auswertung.html` ziehen, dann sieht man sofort, wie die Auswertung aussieht.
