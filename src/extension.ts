import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

const STATE_KEY   = 'aronaPlana.backgroundConfigured';
const THEME_ARONA = 'Arona';
const THEME_PLANA = 'Plana';

// Opacity applies only to the image layer (useFront: false), never to text.
const OPACITY_ARONA = 0.18;
const OPACITY_PLANA = 0.15;

let dataUrlArona = '';
let dataUrlPlana = '';

export async function activate(context: vscode.ExtensionContext): Promise<void> {
  try {
    dataUrlArona = readDataUrl(context, 'arona-day.b64');
    dataUrlPlana = readDataUrl(context, 'plana-night.b64');
  } catch {
    vscode.window.showErrorMessage('Background images are missing from the extension bundle. Please reinstall.');
    return;
  }

  context.subscriptions.push(
    vscode.workspace.onDidChangeConfiguration(async (e) => {
      if (!e.affectsConfiguration('workbench.colorTheme')) { return; }
      if (!context.globalState.get<boolean>(STATE_KEY, false)) { return; }
      if (!isOurTheme()) { return; }
      await applyBackground();
    })
  );

  if (!context.globalState.get<boolean>(STATE_KEY, false)) {
    setTimeout(() => promptSetup(context), 2500);
  } else if (isOurTheme()) {
    await applyBackground();
  }
}

export function deactivate(): void {}

async function promptSetup(context: vscode.ExtensionContext): Promise<void> {
  const answer = await vscode.window.showInformationMessage(
    'Would you like to enable the editor backgrounds for the Arona and Plana themes?',
    'Enable',
    'Not now'
  );
  await context.globalState.update(STATE_KEY, answer === 'Enable');
  if (answer !== 'Enable') { return; }

  await applyBackground();
  const restart = await vscode.window.showInformationMessage(
    'Backgrounds configured. Restart VS Code to apply them.',
    'Restart now'
  );
  if (restart === 'Restart now') {
    await vscode.commands.executeCommand('workbench.action.reloadWindow');
  }
}

async function applyBackground(): Promise<void> {
  const isPlana = currentTheme() === THEME_PLANA;
  const config  = vscode.workspace.getConfiguration();
  const target  = vscode.ConfigurationTarget.Global;

  try {
    await config.update('background.editor', {
      useFront: false,
      style: {
        'background-size': 'cover',
        'background-position': 'center bottom',
        'background-repeat': 'no-repeat',
        opacity: isPlana ? OPACITY_PLANA : OPACITY_ARONA,
      },
      images: [isPlana ? dataUrlPlana : dataUrlArona],
      interval: 0,
    }, target);
    await config.update('background.fullscreen', undefined, target);
    await config.update('background.sidebar', undefined, target);
    await config.update('background.panel', undefined, target);
    await config.update('background.enabled', true, target);

    await new Promise(r => setTimeout(r, 200));
    try { await vscode.commands.executeCommand('background.reload'); } catch { /* older versions */ }
  } catch (err) {
    vscode.window.showErrorMessage(`Failed to apply background: ${String(err)}`);
  }
}

function readDataUrl(context: vscode.ExtensionContext, file: string): string {
  const b64 = fs.readFileSync(path.join(context.extensionPath, 'images', file), 'utf-8').trim();
  return `data:image/webp;base64,${b64}`;
}

function currentTheme(): string {
  return vscode.workspace.getConfiguration('workbench').get<string>('colorTheme', '');
}

function isOurTheme(): boolean {
  const t = currentTheme();
  return t === THEME_ARONA || t === THEME_PLANA;
}
