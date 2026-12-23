import * as vscode from 'vscode';
import type { FolderStructure } from './folderStructure.interfaces';

const SECTION = 'vsCodeProjectFolderManagement';

export function getFolderStructure(scope: vscode.Uri): FolderStructure {
    return vscode.workspace.getConfiguration(SECTION, scope).get<FolderStructure>('folderStructure', {});
}

export function showDetailedLog(scope: vscode.Uri): boolean {
    return vscode.workspace.getConfiguration(SECTION, scope).get<boolean>('showDetailedLog', true);
}