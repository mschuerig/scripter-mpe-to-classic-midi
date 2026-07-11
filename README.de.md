# MPE zu klassischem MIDI

Ein Script für [Scripter in Logic Pro / MainStage](https://support.apple.com/guide/logicpro/lgce728c68f6/12.3/mac/15.6),
das die MPE-Nachrichten (MIDI Polyphonic Expression), die Controller wie das
[Expressive E Osmose CE](https://www.expressivee.com/178-osmose-49-ce) senden, in
klassisches MIDI auf einem einzigen Kanal umwandelt.

## Wozu?

Viele virtuelle Instrumente verstehen kein MPE. Ein MPE-Controller verteilt
jede Note auf einen eigenen MIDI-Kanal und ergänzt sie um Pitch Bend, Druck und
Timbre (CC 74) pro Note. Ein Instrument ohne MPE-Unterstützung interpretiert die
zusätzlichen Kanäle und Steuerdaten als Störung: hängende Noten, falsche
Tonhöhen oder gar kein Klang.

MPE-Controller bieten üblicherweise einen Legacy-/Classic-Modus zur
Abwärtskompatibilität an, aber man muss daran denken, ihn einzuschalten. Dieses
Script nimmt einem diese Aufgabe ab: Man fügt es als MIDI-FX vor einem
Nicht-MPE-Plugin ein, und das Plugin erhält nur noch Nachrichten, die es
versteht – unabhängig davon, wie der Controller konfiguriert ist.


## Installation

1. In Logic Pro oder MainStage **Scripter** in den MIDI-FX-Slot der
   Instrumentenspur einfügen.
2. Die Scripter-Oberfläche öffnen und auf **Skript im Editor öffnen** klicken.
3. Den Standardcode durch den Inhalt von
   [`scripter-mpe-to-classic.js`](scripter-mpe-to-classic.js) ersetzen.
4. Auf **Skript ausführen** klicken.

## Funktionsweise

Bei MPE ist Kanal 1 der globale Kanal (Master), die Kanäle 2–16 werden jeweils
für eine aktive Note verwendet. Dieses Script führt das alles wieder auf einen
einzigen Kanal zusammen:

- **Nachrichten auf Kanal 1 (global)** werden durchgereicht und auf den
  Zielkanal umgeleitet.
- **Note On / Note Off** auf den Notenkanälen (2–16) werden auf den Zielkanal
  umgeleitet.
- **Pitch Bend und Timbre (CC 74) pro Note** werden verworfen, da ein
  klassisches Instrument sie falsch interpretieren würde.
- **Druck pro Note und Poly Pressure** werden gemäß den unten stehenden
  Einstellungen behandelt.

## Parameter

| Parameter | Beschreibung |
| --- | --- |
| **Target Channel** | Der einzige MIDI-Kanal (1–16), auf dem die Ausgabe gesendet wird. Standard: 1. |
| **Per-note Pressure** | Wie mit dem Druck pro Note auf den Kanälen 2–16 verfahren wird: *Discard* (verwerfen), *Map to Channel Aftertouch* oder *Map to Poly Aftertouch*. Standard: Discard. |
| **Poly Pressure** | Wie mit eingehendem Poly Aftertouch verfahren wird: *Discard* (verwerfen), *Pass Through* (durchreichen) oder *Map to Channel Aftertouch*. Standard: Discard. |

Wenn **Per-note Pressure** auf *Map to Poly Aftertouch* gesetzt ist, merkt sich
das Script, welche Note auf welchem Kanal aktiv ist, um Poly Aftertouch für die
richtige Tonhöhe erzeugen zu können.

## Lizenz

Der Code in diesem Repository wurde im Wesentlichen von KI generiert und
unterliegt daher keinem Urheberrecht. Einzelheiten siehe [LICENSE](LICENSE).
