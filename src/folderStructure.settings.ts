import * as vscode from 'vscode';
import type { FolderStructure } from './folderStructure.interfaces';

const SECTION = 'vsCodeProjectFolderManagement';

/** Reads the project structures from the settings. */
export function getFolderStructure(): FolderStructure {
    return vscode.workspace.getConfiguration(SECTION).get<FolderStructure>('folderStructure', {});
}

/** Tells if every folder creation should be logged. */
export function showDetailedLog(): boolean {
    return Boolean(vscode.workspace.getConfiguration(SECTION).get('showDetailedLog'));
}

/** Path of the open folder. */
export function getRootPath(): string {
    return String(vscode.workspace.rootPath);
}