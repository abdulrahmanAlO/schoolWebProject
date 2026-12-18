# Schoolwebproject

## Installation (deploy)

### node installieren

#### 0 . optional: nvm installieren
- [linux nvm](https://github.com/nvm-sh/nvm)
- [windows nvm](https://github.com/coreybutler/nvm-windows)
#### 1 . node + npm installieren

- [Offizielle node website](https://nodejs.org/en/download/package-manager)
- ! windows: 
  - testen dass node und npm als cmdlets erkannt wurden wie auf der website von node beschrieben
- ! richtige node version: 
  - ^20 getestet mit:
    - 20.18.0

#### 2 . Projekt bauen

1. Projekt als zip [herunterladen](https://git.fh-aachen.de/swe-c1-b-ws24-25/schoolwebproject/-/archive/main/schoolwebproject-main.zip) und entpacken.
2. Skript ausführen (oder bearbeiten zB anderen Port einstellen)
- windows mit powershell: 
```ps1
launch.ps1
```
- linux (nicht getestet) mit shell:
```bash
launch.sh
```
#### Bekannte Fehler
Windows erkennt höchstwahrscheinlich das Skript als Bedrohung. Die ```get-executionpolicy``` sollte ```unrestricted``` sein. Sollte das nicht klappen kann auch ```remotesigned``` verwendet werden. In dem Fall müssen Sie allerdings die auszuführende Datei einmal "neu erstellen" bzw die Inhalte in eine powershell kopieren. Viel Glück! (die Signatur kostet Geld)
#### 3 .  Website besuchen

## Bedienung

### Zurück zur Hauptseite

Sollten ein Nutzer zur Hauptseite zurückkehren wollen, so steht hierfür das Logo der HSGG als drückbares Element oben links zur Verfügung.

### Themenübersicht

Per click auf einen der Themenbereiche können diese Besucht werden. Es sind Zusammenfassungen, Beispielaufgaben und eine Weiterleitung vorhanden.

### Themenbereich

Jeweils die Themenbereiche sind in 5-6 Teile in folgender Reihenfolge aufgeteilt. Optionale Bereiche sind mit * markiert:
* Zusammenfassung
* Formel *
* Beispiel
* Aufgaben
* Lösung *
* Themenverweis

### Aufgaben lösen

#### Typen:

Je nach Aufgabentyp stehen unterschiedliche Eingabefelder zur Verfügung.
* Dezimalzahl: Normale Zahleneingabe. Es passiert ein einfacher Vergleich der Eingabe mit dem erwarteten Resultat
* Bruch: Ein zweistelliges Eingabefeld. Es wird ein Nenner und ein Teiler erwartet.
* Potenzzerlegung: Von der höchsten darzustellenden Potenz von 10 ausgehend, ermittelt sich die Stelligkeit der Eingabefelder.
* Kreisdiagramm: Visualisierung mit einem Eingabefeld. Die Visualisierung stellt eine beliebige Anzahl Eingaben als Anteile auf einem Kreis dar. Die Stelligkeit des Anteils bestimmt sich aus dem Gesamtwert der Eingaben und deren Anzahl. Um beispielsweise einen Kreis mit 40/30/20/10 Anteilen zu füllen können auch die Zahlen 1/0.75/0.5/0.25 verwendet werden.

#### Visualisierung

Für richtige und falsche Antworten gibt es deutliche visuelle Indikatoren. 

Darüber hinaus wird beim Besuch eines Themenbereichs der Aufgabenlösungsbereich visuell hervorgehoben.

#### Lösungen anzeigen

Wir gehen im Anschluss noch auf die Details für die Authentifizierung ein. Sollte ein Nutzer authentifiziert sein, so werden die erwarteten Antworten unter dem "Aufgaben"-Bereich und über dem "Themenverweis"-Bereich angezeigt.

### Verweise

Unter jedem Aufgabenbereicht findet sich ein Verweis zu einem anderen Thema. Per click kann dieses besucht werden.

### Authentifizierung und Download von Aufgabenbereichen

#### Anmelden:

* Über das Eingabefeld oben rechts kann sich jeder mit einem passenden Passwort anmelden. Vorerst haben wir dafür das Passwort "meinPasswort" gewählt.

#### Effekte:
* In den jeweiligen Themenbereichen werden die Lösungen der Aufgaben angezeigt

#### Download
* Abhängig davon ob ein authentifizierter oder normaler Benutzer sich auf der Website befindet, erscheint in den jeweiligen Themenbereichen ein Donload link welcher eine Text-Datei generiert. Diese enthält dann die Lösungen wenn der Nuetzer sich zuvor auf der Website angemeldet haben sollte.

### Sprachen

#### Ändern

Per Knopfdruck gleich neben dem Passwort Eingabefeld lassen sich die Sprachen ändern.

Die Sprache lässt sich auch über die "URI" im Browser einstellen. Kurz im Detail: Das zweite Argument stellt die Sprache dar. Besucht ein Nutzer die Seite auf der Basisdomäne wird die Sprache deutsch gewählt.

#### Umfang

Alle Texte werden von der Website auf englisch und deutsch bedient.# schoolWebProject
# schoolWebProject
# schoolWebProject
# schoolWebProject
# schoolWebProject
# schoolWebProject
# schoolWebProject
