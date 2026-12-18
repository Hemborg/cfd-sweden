# CLAUDE.md — cfd-sweden

Teknisk referens för Citizens for Disclosure Sweden webbplatsen.
Verksamhets- och föreningskontext: `C:\Users\fredr\Dropbox\ftg\CfD Citizen For Disclosure\CLIO.md`

---

## Repo

Aktiv arbetskopia: `C:\Users\fredr\git\cfd-sweden` — pull → edit → push

Upstream-repo (Karl Hemborgs): https://github.com/Hemborg/cfd-sweden (publikt)
Agentinstruktioner: [AGENTS.md](https://github.com/Hemborg/cfd-sweden/blob/main/AGENTS.md)

---

## Teknisk stack

| Komponent | Version |
|-----------|---------|
| Next.js | 16.4.4 |
| React | 19 |
| Styling | Tailwind CSS v4 |
| Språk | TypeScript |
| Databas + auth | Supabase |
| Hosting | Vercel (auto-deploy vid push till `main`) |
| Live URL | https://cfdsweden.se |

---

## Ändra texter på sajten

Nästan alla synliga texter ligger i:

```
content/site.ts
```

```powershell
git -C C:\Users\fredr\git\cfd-sweden pull
# Redigera content/site.ts med Edit-verktyget (inte sed/echo — unicode-säkert)
git -C C:\Users\fredr\git\cfd-sweden diff content/site.ts
git -C C:\Users\fredr\git\cfd-sweden add content/site.ts
git -C C:\Users\fredr\git\cfd-sweden commit -m "..."
git -C C:\Users\fredr\git\cfd-sweden push
```

### Viktiga objekt i site.ts

| Objekt | Styr |
|--------|------|
| `navigation` | Menylänkar (kommenterade = dolda) |
| `pageContent.learn` | Titel och intro på `/lar-dig-mer` |
| `pageContent.about` | Om oss-sidan |
| `pageContent.paradigm` | New Paradigm-sidan |
| `resourceItems` | Kort på `/lar-dig-mer` |
| `homeContent` | Startsidans text och formulär |

---

## Ny undersida

Undersidor skapas i `app/<slug>/page.tsx`.
Titta på `app/om-oss/`, `app/vart-arbete/`, `app/new-paradigm/` som mallar.

---

## Lokal server — EliteDesk GPU

| Egenskap | Värde |
|----------|-------|
| Server | clioadmin@100.107.127.104 (Tailscale) |
| Sökväg | /home/clioadmin/git/cfd-sweden |
| Port | 3030 |
| URL | http://100.107.127.104:3030 |
| Systemd-tjänst | cfd-sweden.service |

```bash
sudo systemctl status cfd-sweden
sudo systemctl restart cfd-sweden
journalctl -u cfd-sweden -f
```

Uppdatera på servern:

```bash
cd ~/git/cfd-sweden && git pull && npm run build && sudo systemctl restart cfd-sweden
```

---

## Säkerhetsgranskning 2026-11-04

Granskad commit: `a8e68a8`
Resultat: 0 kritiska · 1 hög · 8 medel · 7 låga

**Åtgärder som väntar (Karl ansvarar):**
- MFA på superadmin-konto
- Grenskydd + CI på `main`
- Revidera rättigheter på databasvyn, lägg till REVOKE
- Kontrollera Auth-inställningar i Supabase
- Flytta driftstatus ur publikt repo
- Aktivera Dependabot, secret scanning med push protection, CodeQL

Granskningsprotokoll (EJ i repot eller på Discord):
`C:\Users\fredr\Dropbox\ftg\CfD Citizen For Disclosure\hemsidor\security\`

Status per 2026-11-29: åtgärder ej utförda, mejl ej skickat till Karl.

---

## Gotchas

- Supabase-nycklar ska vara i `.env.local` (aldrig i repot)
- Vercel deployas på varje push till `main` — testa lokalt innan push
- EliteDesk-installationen är inte kontrollerad mot versionen efter a8e68a8
- Databasstyrt innehåll (artiklar, evenemang): Supabase-adminpanelen på `https://cfdsweden.se/admin`
