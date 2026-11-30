# edge-devtools-mcp

Serveur MCP qui permet à un assistant IA (Claude Code, Claude Desktop, VS Code, Cursor…) de piloter **Microsoft Edge** : ouvrir des pages, cliquer, remplir des formulaires, faire des captures d'écran, lire la console et le réseau, mesurer les performances.

Il trouve Edge sur votre poste, puis lance [`chrome-devtools-mcp`](https://github.com/ChromeDevTools/chrome-devtools-mcp) (Google) avec Edge à la place de Chrome. Les 32 outils et toutes les options de `chrome-devtools-mcp` restent disponibles.

Auteur : Amine MOUSSACEB.

> **Attention au nom.** Un autre paquet, sans lien avec celui-ci, porte le nom `edge-devtools-mcp` sur npm. Installez toujours avec `github:USS54/edge-devtools-mcp`, jamais avec `npx edge-devtools-mcp` seul.

## Prérequis

| Élément | Version | Vérifier |
|---|---|---|
| Microsoft Edge | à jour | installé par défaut sur Windows |
| Node.js | 20.19 ou plus récent | `node -v` |
| Git | toute version récente | `git --version` |

Le dépôt est public : aucun accès particulier n'est nécessaire.

## Installation dans Claude Code comme plugin (le plus simple)

Dans Claude Code, tapez :

```
/plugin install edge-devtools-mcp --marketplace USS54/edge-devtools-mcp
```

Sur une version de Claude Code antérieure à 2.1.275, faites-le en deux étapes :

```
/plugin marketplace add USS54/edge-devtools-mcp
/plugin install edge-devtools-mcp@uss54
```

Depuis un terminal, l'équivalent est :

```bash
claude plugin marketplace add USS54/edge-devtools-mcp
claude plugin install edge-devtools-mcp@uss54
```

Redémarrez Claude Code. Les outils apparaissent sous le nom `mcp__plugin_edge-devtools-mcp_edge-devtools__…`. Pour désinstaller : `claude plugin uninstall edge-devtools-mcp`.

## Installation dans Claude Code par commande MCP

Une seule commande, à lancer dans un terminal.

**Windows (PowerShell ou invite de commandes) :**

```bash
claude mcp add edge-devtools --scope user -- cmd /c npx -y github:USS54/edge-devtools-mcp
```

**macOS et Linux :**

```bash
claude mcp add edge-devtools --scope user -- npx -y github:USS54/edge-devtools-mcp
```

`--scope user` rend le serveur disponible dans tous vos projets. Le premier lancement télécharge le paquet, ce qui prend quelques secondes.

**Vérifier :**

```bash
claude mcp list
```

La ligne `edge-devtools` doit afficher `✔ Connected`. Redémarrez ensuite Claude Code, puis demandez par exemple : « Ouvre https://example.com dans Edge et donne-moi le titre de la page. »

### Pour toute l'équipe d'un projet

Ajoutez un fichier `.mcp.json` à la racine du projet :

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

Sous Windows, remplacez par `"command": "cmd"` et `"args": ["/c", "npx", "-y", "github:USS54/edge-devtools-mcp"]`. Claude Code demande à chacun d'approuver ce serveur au premier lancement.

## Installation dans d'autres outils

**Claude Desktop :** menu Paramètres > Développeur > Modifier la configuration, puis ajoutez dans `claude_desktop_config.json` :

```json
{
  "mcpServers": {
    "edge-devtools": {
      "command": "npx",
      "args": ["-y", "github:USS54/edge-devtools-mcp"]
    }
  }
}
```

**VS Code (Copilot) :** fichier `.vscode/mcp.json` :

```json
{
  "servers": {
    "edge-devtools": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "github:USS54/edge-devtools-mcp"]
    }
  }
}
```

**Cursor :** fichier `~/.cursor/mcp.json`, même contenu que pour Claude Desktop.

Redémarrez l'outil après la modification.

## Options utiles

Ajoutez-les à la fin de la commande, après `github:USS54/edge-devtools-mcp`.

| Option | Effet |
|---|---|
| `--headless` | Edge tourne sans fenêtre visible |
| `--isolated` | profil temporaire, effacé à la fermeture (pas vos cookies ni vos sessions) |
| `--no-usage-statistics` | coupe l'envoi de statistiques d'usage à Google |
| `--no-performance-crux` | n'envoie pas d'URL à l'API CrUX de Google lors des mesures de performance |
| `--executablePath <chemin>` | utilise cet exécutable Edge précis |

Exemple :

```bash
claude mcp add edge-devtools --scope user -- cmd /c npx -y github:USS54/edge-devtools-mcp --isolated --no-usage-statistics
```

Liste complète : `npx chrome-devtools-mcp@1.11.0 --help`.

## Où il cherche Edge

1. La variable d'environnement `EDGE_PATH`, si elle est définie.
2. Les emplacements d'installation standard :
   - Windows : `Program Files (x86)`, `Program Files`, puis `%LOCALAPPDATA%` (`...\Microsoft\Edge\Application\msedge.exe`).
   - macOS : `/Applications/Microsoft Edge.app`, puis `~/Applications`.
   - Linux : `/usr/bin/microsoft-edge`, `/usr/bin/microsoft-edge-stable`, `/opt/microsoft/msedge/msedge`.

Une option `--executablePath` passée en argument l'emporte sur cette recherche.

## Dépannage

| Message ou symptôme | Solution |
|---|---|
| `Microsoft Edge introuvable` | Installez Edge, ou définissez `EDGE_PATH` avec le chemin complet de `msedge.exe` |
| `edge-devtools` reste `✗ Failed` sous Windows | Utilisez bien `cmd /c npx …` et non `npx …` seul |
| Edge est déjà ouvert et le serveur ne démarre pas | Ajoutez `--isolated` pour utiliser un profil séparé |
| Sous WSL, Edge introuvable | Edge est installé côté Windows : lancez Claude Code sous Windows, ou installez Edge dans la distribution Linux |

## Mise à jour et désinstallation

- Mise à jour : `npx` reprend la dernière version du dépôt. Pour forcer, videz son cache : `npm cache clean --force`.
- Désinstallation : `claude mcp remove edge-devtools -s user`.

## Sécurité

Le serveur donne à l'assistant IA un accès complet au navigateur qu'il pilote. Évitez d'y ouvrir des comptes ou des données sensibles, ou utilisez `--isolated`.

## Développement

```bash
git clone https://github.com/USS54/edge-devtools-mcp.git
cd edge-devtools-mcp
npm install
node bin/edge-devtools-mcp.js --help
```

La version de `chrome-devtools-mcp` est figée à `1.11.0` dans `package.json`. Pour en changer, modifiez la dépendance, lancez `npm install`, puis vérifiez que le serveur démarre et ouvre une page.

## Licence

Apache-2.0, voir `LICENSE`. `chrome-devtools-mcp` appartient à Google LLC et est distribué sous licence Apache-2.0, voir `NOTICE`.
