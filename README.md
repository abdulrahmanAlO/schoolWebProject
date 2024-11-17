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
#### 3 .  Website besuchen