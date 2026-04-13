# Changelog

All notable changes to this project will be documented in this file.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
Versioning: [Semantic Versioning](https://semver.org/)

## [0.1.1] - 2026-03-19 11:30

### Fixed
- Email-Mapping fuer Person-Kontakte: Email wird jetzt korrekt in Lexoffice gesetzt und gelesen
- Rate-Limiter fuer PDF-Download: `getInvoicePdf` nutzt jetzt Rate-Limiting + Fehlerbehandlung
- `contactId`-Filter in `listInvoices` wird jetzt korrekt an Lexoffice API uebergeben
- PDF-Response nutzt Standard-Text-Format statt fragwuerdigem `resource`-Typ
- CHANGELOG: "Sync" korrigiert zu "Ueberfaellige Rechnungen"

## [0.1.0] - 2026-03-18 10:00

### Added
- MCP Server fuer DACH-Buchhaltung via Model Context Protocol (stdio Transport)
- Backend-Architektur mit austauschbaren Backends (aktuell: Lexoffice)
- Lexoffice-Backend: vollstaendige API-Integration mit Lazy-Initialisierung
- Tools: Kontakte (create, get, list, update)
- Tools: Rechnungen (create, get, list, get_pdf, update)
- Tools: Belege/Vouchers (create, get, list)
- Tools: Angebote/Quotations (create, get)
- Tools: Ueberfaellige Rechnungen (get_overdue_invoices)
- Konfiguration via Umgebungsvariablen/Config-Datei
- Strukturierte Fehlerbehandlung mit Error Codes
- Zod-basierte Input-Validierung fuer alle Tools
- TypeScript mit ES Modules
