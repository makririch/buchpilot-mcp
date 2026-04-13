# BuchPilot MCP — Claude Desktop Setup Guide

Diese Anleitung zeigt dir Schritt fuer Schritt, wie du den BuchPilot MCP Server in Claude Desktop einrichtest.

## Voraussetzungen

- [Claude Desktop](https://claude.ai/download) installiert
- Node.js >= 18 installiert
- Ein [Lexoffice](https://www.lexoffice.de/)-Account mit API-Key

## Schritt 1: Lexoffice API-Key erstellen

1. Oeffne [Lexoffice Public API](https://app.lexoffice.de/addons/public-api)
2. Klicke auf **API-Key erstellen**
3. Kopiere den Key — du brauchst ihn gleich

## Schritt 2: Konfigurationsdatei erstellen

Erstelle die Datei `~/.buchpilot.json` in deinem Home-Verzeichnis:

### macOS / Linux

```bash
cat > ~/.buchpilot.json << 'EOF'
{
  "backends": {
    "lexoffice": {
      "api_key": "DEIN_LEXOFFICE_API_KEY_HIER"
    }
  },
  "default_backend": "lexoffice"
}
EOF
```

### Windows (PowerShell)

```powershell
@"
{
  "backends": {
    "lexoffice": {
      "api_key": "DEIN_LEXOFFICE_API_KEY_HIER"
    }
  },
  "default_backend": "lexoffice"
}
"@ | Out-File -Encoding utf8 "$env:USERPROFILE\.buchpilot.json"
```

Ersetze `DEIN_LEXOFFICE_API_KEY_HIER` durch deinen tatsaechlichen API-Key.

## Schritt 3: Claude Desktop konfigurieren

Oeffne die Claude Desktop Konfigurationsdatei:

### macOS

```
~/Library/Application Support/Claude/claude_desktop_config.json
```

### Windows

```
%APPDATA%\Claude\claude_desktop_config.json
```

### Linux

```
~/.config/claude/claude_desktop_config.json
```

Falls die Datei nicht existiert, erstelle sie. Fuege folgenden Inhalt hinzu:

### Variante A: Mit npx (empfohlen, immer aktuell)

```json
{
  "mcpServers": {
    "buchpilot": {
      "command": "npx",
      "args": ["-y", "buchpilot-mcp"],
      "env": {
        "BUCHPILOT_CONFIG": "/Users/DEIN_NAME/.buchpilot.json"
      }
    }
  }
}
```

### Variante B: Lokal installiert

```json
{
  "mcpServers": {
    "buchpilot": {
      "command": "node",
      "args": ["/pfad/zu/buchpilot-mcp/dist/index.js"],
      "env": {
        "BUCHPILOT_CONFIG": "/Users/DEIN_NAME/.buchpilot.json"
      }
    }
  }
}
```

### Variante C: Zusammen mit E-Invoice MCP

```json
{
  "mcpServers": {
    "buchpilot": {
      "command": "npx",
      "args": ["-y", "buchpilot-mcp"],
      "env": {
        "BUCHPILOT_CONFIG": "/Users/DEIN_NAME/.buchpilot.json"
      }
    },
    "einvoice": {
      "command": "npx",
      "args": ["-y", "einvoice-mcp"]
    }
  }
}
```

> **Hinweis:** Ersetze `/Users/DEIN_NAME/` durch deinen tatsaechlichen Home-Pfad.


## Schritt 4: Claude Desktop neu starten

1. Schliesse Claude Desktop vollstaendig (nicht nur minimieren)
2. Oeffne Claude Desktop erneut
3. Du solltest jetzt ein Hammer-Symbol (Tools) im Chat sehen

<!-- Screenshot-Platzhalter: Claude Desktop mit Tool-Symbol -->
<!-- ![Claude Desktop Tools](screenshots/claude-desktop-tools.png) -->

## Schritt 5: Testen

Oeffne einen neuen Chat in Claude und probiere:

```
Zeige mir alle meine Kontakte in Lexoffice
```

Claude sollte das `list_contacts`-Tool aufrufen und deine Kontakte anzeigen.

<!-- Screenshot-Platzhalter: Claude Desktop Beispiel-Antwort -->
<!-- ![Claude Desktop Beispiel](screenshots/claude-desktop-example.png) -->

Weitere Beispiele:

```
Erstelle einen Kontakt fuer die Firma "Test GmbH" mit der E-Mail test@beispiel.de
```

```
Welche Rechnungen sind ueberfaellig?
```

```
Erstelle eine Rechnung an Kontakt [ID] fuer:
- 10 Stunden Beratung zu je 150 EUR
- 1 Lizenz Software zu 499 EUR
```

## Troubleshooting

### Tools erscheinen nicht in Claude

1. **Config-Pfad pruefen:** Ist der Pfad zu `claude_desktop_config.json` korrekt?
2. **JSON-Syntax:** Ist die JSON-Datei valide? (Keine Kommas nach dem letzten Element)
3. **Node.js:** Ist `node` und `npx` im PATH? Teste mit `node --version` im Terminal.
4. **Neustart:** Hast du Claude Desktop vollstaendig neu gestartet?

### Logs pruefen

**macOS:**
```bash
tail -f ~/Library/Logs/Claude/mcp.log
```

**Windows (PowerShell):**
```powershell
Get-Content "$env:APPDATA\Claude\Logs\mcp.log" -Wait
```

### "No .buchpilot.json found"

Die Konfigurationsdatei wurde nicht gefunden. Pruefe:
- Existiert `~/.buchpilot.json`?
- Ist der Pfad in der `env.BUCHPILOT_CONFIG` korrekt?
- Hat die Datei gueltiges JSON?

### "401 Unauthorized"

Der Lexoffice API-Key ist ungueltig oder abgelaufen:
1. Gehe zu [Lexoffice Public API](https://app.lexoffice.de/addons/public-api)
2. Pruefe ob der Key aktiv ist
3. Erstelle ggf. einen neuen Key
4. Aktualisiere `~/.buchpilot.json`
5. Starte Claude Desktop neu

### Langsame Antworten

Lexoffice hat ein Rate-Limit von 2 Requests/Sekunde. Bei vielen aufeinanderfolgenden Operationen kann es zu Wartezeiten kommen. Das ist normal.
