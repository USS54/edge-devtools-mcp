# edge-devtools-mcp

Serveur MCP qui pilote **Microsoft Edge** avec les DevTools : navigation, clics, saisie, captures, console, réseau, performances.

Il trouve Edge sur le poste puis lance [`chrome-devtools-mcp`](https://github.com/ChromeDevTools/chrome-devtools-mcp) de Google avec. Tous les outils et toutes les options de `chrome-devtools-mcp` restent disponibles.

Auteur : Amine MOUSSACEB.

## Prérequis

- Microsoft Edge.
- Node.js 20.19 ou plus récent.

## Installation dans Claude Code

Pour soi, dans tous les projets :

```bash
claude mcp add edge-devtools --scope user -- npx -y github:USS54/edge-devtools-mcp
```

Pour toute l'équipe d'un dépôt, dans un `.mcp.json` à la racine :

```json
{
  "mcpServers": {
    "edge-devtools": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "github:USS54/edge-devtools-mcp"]
    }
  }
}
```

Le dépôt étant privé, chaque personne doit y avoir accès avec ses identifiants GitHub (SSH ou HTTPS).

Claude Code demande à chacun d'approuver un serveur déclaré dans un `.mcp.json` partagé, au premier lancement.

## Où il cherche Edge

1. La variable `EDGE_PATH`, si elle est définie.
2. Les chemins d'installation standard :
   - Windows : `Program Files (x86)`, `Program Files`, puis `%LOCALAPPDATA%`.
   - macOS : `/Applications/Microsoft Edge.app`.
   - Linux : `microsoft-edge`, `microsoft-edge-stable`, `/opt/microsoft/msedge/msedge`.

Un `--executablePath` passé en argument l'emporte sur la recherche.

## Options

Les arguments sont transmis tels quels à `chrome-devtools-mcp`. Par exemple :

```bash
npx -y github:USS54/edge-devtools-mcp --headless --isolated
```

Liste complète : `npx chrome-devtools-mcp@1.11.0 --help`.

## Version de chrome-devtools-mcp

Figée à `1.11.0` dans `package.json`. Pour monter de version, changer la dépendance puis vérifier que le serveur démarre.

## Licence

Apache-2.0, voir `LICENSE`. `chrome-devtools-mcp` est la propriété de Google LLC, sous licence Apache-2.0, voir `NOTICE`.
