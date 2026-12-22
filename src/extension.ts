import * as vscode from 'vscode';
import { FolderManagement } from './folderManagement';

export function activate(context: vscode.ExtensionContext): void {
    const folderManagement = new FolderManagement();

    context.subscriptions.push(
        vscode.commands.registerCommand('vscodeprojectfoldermanagement.createProjectFolderStructure', () =>
            folderManagement.createProjectStructure(),
        ),
    );
}