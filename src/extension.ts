import * as vscode from 'vscode';
import { FolderManagement } from './folderManagement';

export function activate(context: vscode.ExtensionContext): void {
    const log = vscode.window.createOutputChannel('Project Folder Management');
    const folderManagement = new FolderManagement(log);

    context.subscriptions.push(
        log,
        vscode.commands.registerCommand('vscodeprojectfoldermanagement.createProjectFolderStructure', () =>
            folderManagement.createProjectStructure(),
        ),
    );
}