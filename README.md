# Elegoo Printer Dashboard

**Deutsch** · [English](#english)

> Hinweis: Die Oberfläche des Dashboards ist auf **Deutsch** verfasst.
> Note: The dashboard user interface is written in **German**.

Ein komplettes Home-Assistant-Dashboard für Elegoo-3D-Drucker im 3D-Druck-Look: Druckstatus mit animierter Druckergrafik, Steuerung, Temperaturen, Canvas-Filamentbelegung, Druckauftrag, Kamera, Vorschaubild, Temperaturverlauf und Einstellungen.

Getestet mit einem **Elegoo Centauri Carbon 2 Combo** (mit Canvas-Filamentwechsler) unter Home Assistant 2026.12.

![Elegoo-Dashboard](https://raw.githubusercontent.com/Freak128/Elegoo-Printer-Dashboard_CC2combo-tested/main/images/Elegoo-Dashboard.png)

## Funktionen

- Druckstatus mit Fortschritt, Schicht, Laufzeit, Restzeit und Endzeit
- Pause, Fortsetzen, Stopp (mit Rückfrage), Kammerlicht, Druckmodus, drei Lüfter
- Düse, Druckbett und Bauraum mit Zieltemperaturen
- Canvas: vier Slots als Spulen in Filamentfarbe mit Farbname, Typ, Marke und Temperaturbereich; aktiver Slot wird markiert, Antippen wählt den Slot für den nächsten Druck
- Druckauftrag: Datei und Slot wählen, Druck starten, Dateiliste neu laden
- Kamera, Vorschaubild der Datei, Positions- und Statistikdaten, Temperaturverlauf
- Einstellungen: Drucker auswählen und Farbschema wählen
- Die Entitäten werden automatisch über das Gerät gefunden, es müssen keine Entitäts-IDs angepasst werden

## Voraussetzungen

- Integration [Elegoo Printer](https://github.com/danielcherubini/elegoo-homeassistant)
- Karten aus dem Marketplace: [button-card](https://github.com/custom-cards/button-card) und [card-mod](https://github.com/thomasloven/lovelace-card-mod)



## Installation

1. In Home Assistant **Einstellungen > Marketplace** öffnen.
2. Über **Aus Link hinzufügen** dieses Repository hinzufügen:
   `https://github.com/Freak128/Elegoo-Printer-Dashboard_CC2combo-tested`
   (Kategorie: Dashboard / Plugin)
3. **Elegoo Printer Dashboard** installieren und die Seite neu laden.
4. **Einstellungen > Dashboards > Dashboard hinzufügen > Neues Dashboard von Grund auf** anlegen.
5. Das neue Dashboard öffnen, **Stift > drei Punkte > Raw-Konfigurationseditor** und den Inhalt ersetzen durch:

   ```yaml
   strategy:
     type: custom:elegoo-printer-dashboard
   ```

   Optional mit eigenem Titel:

   ```yaml
   strategy:
     type: custom:elegoo-printer-dashboard
     title: Mein Drucker
   ```

6. Speichern.

### Eigene Ansichten hinzufügen

Weitere Ansichten werden unter `views` in der Strategie-Konfiguration angegeben und hinter die Drucker-Ansicht gehängt. Die Drucker-Ansicht bekommt weiterhin Updates über den Marketplace.

```yaml
strategy:
  type: custom:elegoo-printer-dashboard
  views:
    - title: RFID Generator
      path: rfid-generator
      type: sections
      sections:
        - type: grid
          column_span: 4
          cards:
            - type: custom:elegoo-rfid-card
```

Zusätzliche Ansichten lassen sich nur hier als YAML bearbeiten, nicht mit dem grafischen Karten-Editor.

## Einstellungen (optional)

Für die Auswahl von Drucker und Farbschema im Dashboard zwei Helfer anlegen (**Einstellungen > Geräte & Dienste > Helfer**):

| Typ | Name | Entität |
|---|---|---|
| Text | `P3D Drucker` | `input_text.p3d_drucker` |
| Dropdown | `P3D Farbschema` | `input_select.p3d_farbschema` |

Optionen für das Farbschema, jeweils Name und Hex-Code:

```
Orange #ff6b1a
Blau #3d8bff
Grün #2fcf73
Türkis #1ec8c8
Lila #a46bff
Pink #ff4fa3
Weiß #ffffff
Violett #8a2be2
```

Eigene Farben werden einfach als weitere Option im gleichen Format ergänzt, z. B. `Gelb #ffc21a`.

Einfacher: Fehlen die Helfer, zeigt die Drucker-Karte im Einstellungsbereich den Hinweis **Helfer fehlen: hier tippen, um sie anzulegen**. Ein Tippen darauf legt beide Helfer mit allen Farben an. Dafür muss ein Administrator angemeldet sein.

Ohne diese Helfer verwendet das Dashboard den ersten gefundenen Elegoo-Drucker und das Farbschema Orange. Bei mehreren Druckern wechselt ein Tippen auf die Drucker-Karte zum nächsten Drucker.

## Bekannte Einschränkungen

- Das Dashboard wird über eine Strategie erzeugt. Einzelne Karten lassen sich darin nicht direkt bearbeiten. Wer es anpassen will, nutzt im Dashboard **Kontrolle übernehmen**; danach gibt es aber keine Updates mehr über den Marketplace.
- Je nach Firmware oder Integrationsversion meldet der Drucker manche Zustände nicht zuverlässig (z. B. Kammerlicht). Das liegt an der Integration, nicht am Dashboard.

---

<a name="english"></a>

## English

> Note: The dashboard user interface is written in **German**.

A complete Home Assistant dashboard for Elegoo 3D printers with a 3D-printing look: print status with an animated printer graphic, controls, temperatures, Canvas filament slots, print job, camera, preview image, temperature history and settings.

Tested with an **Elegoo Centauri Carbon 2 Combo** (with the Canvas filament changer) on Home Assistant 2026.12.

### Features

- Print status with progress, layer, elapsed time, remaining time and end time
- Pause, resume, stop (with confirmation), chamber light, print mode, three fans
- Nozzle, bed and chamber temperatures with target values
- Canvas: four slots drawn as spools in the filament colour with colour name, type, brand and temperature range; the active slot is highlighted, tapping a spool selects it for the next print
- Print job: choose file and slot, start print, refresh file list
- Camera, file preview, position and statistics, temperature history
- Settings: choose the printer and the colour scheme
- Entities are found automatically through the device; no entity IDs need to be edited

### Requirements

- [Elegoo Printer](https://github.com/danielcherubini/elegoo-homeassistant) integration
- Cards from the Marketplace: [button-card](https://github.com/custom-cards/button-card) and [card-mod](https://github.com/thomasloven/lovelace-card-mod)

### Installation

1. In Home Assistant open **Settings > Marketplace**.
2. Add this repository with **Add from link**:
   `https://github.com/Freak128/Elegoo-Printer-Dashboard_CC2combo-tested`
   (category: Dashboard / Plugin)
3. Install **Elegoo Printer Dashboard** and reload the page.
4. Create a dashboard: **Settings > Dashboards > Add dashboard > New dashboard from scratch**.
5. Open it, go to **pencil > three dots > Raw configuration editor** and replace everything with:

   ```yaml
   strategy:
     type: custom:elegoo-printer-dashboard
   ```

   Optionally with your own title:

   ```yaml
   strategy:
     type: custom:elegoo-printer-dashboard
     title: My printer
   ```

6. Save.

#### Adding your own views

Further views go under `views` in the strategy configuration and are appended after the printer view. The printer view keeps receiving updates from the Marketplace.

```yaml
strategy:
  type: custom:elegoo-printer-dashboard
  views:
    - title: RFID Generator
      path: rfid-generator
      type: sections
      sections:
        - type: grid
          column_span: 4
          cards:
            - type: custom:elegoo-rfid-card
```

Additional views can only be edited here as YAML, not with the visual card editor.

### Settings (optional)

To choose the printer and colour scheme from the dashboard, create two helpers (**Settings > Devices & services > Helpers**):

| Type | Name | Entity |
|---|---|---|
| Text | `P3D Drucker` | `input_text.p3d_drucker` |
| Dropdown | `P3D Farbschema` | `input_select.p3d_farbschema` |

Colour scheme options, each a name and a hex code:

```
Orange #ff6b1a
Blau #3d8bff
Grün #2fcf73
Türkis #1ec8c8
Lila #a46bff
Pink #ff4fa3
Weiß #ffffff
Violett #8a2be2
```

Add your own colours as further options in the same format, e.g. `Yellow #ffc21a`.

Easier: if the helpers are missing, the printer card in the settings area shows **Helfer fehlen: hier tippen, um sie anzulegen** (helpers missing, tap to create them). Tapping it creates both helpers with all colours. An administrator must be logged in.

Without these helpers the dashboard uses the first Elegoo printer it finds and the orange colour scheme. With several printers, tapping the printer card switches to the next one.

### Known limitations

- The dashboard is generated by a strategy, so single cards cannot be edited in it. To customise it, use **Take control** on the dashboard; after that it no longer receives updates from the Marketplace.
- Depending on firmware or integration version, the printer does not report some states reliably (e.g. the chamber light). This is caused by the integration, not by the dashboard.

## License

MIT
