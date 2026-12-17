# Releasing

Releases are published to the VS Code Marketplace by release-please in the [RELEASE.yml](../.github/workflows/RELEASE.yml) action, authenticating via OIDC.

## Dry Run

To package the extension locally:

```bash
npx @vscode/vsce package
code --install-extension <file>.vsix
```
