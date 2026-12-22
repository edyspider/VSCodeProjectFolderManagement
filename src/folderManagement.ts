import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import * as vscode from 'vscode';
import { listFolderPaths } from './folderStructure.paths';
import { getFolderStructure, showDetailedLog } from './folderStructure.settings';

export class FolderManagement {
    constructor(private readonly log: vscode.OutputChannel) {}

    async createProjectStructure(): Promise<void> {
        const workspaceFolder = await this.selectWorkspaceFolder();
        if (!workspaceFolder) {
            return;
        }

        const projects = getFolderStructure(workspaceFolder.uri).projects ?? {};
        const projectNames = Object.keys(projects);
        if (projectNames.length === 0) {
            vscode.window.showErrorMessage('No project structures found in configuration.');
            return;
        }

        const projectName = await vscode.window.showQuickPick(projectNames, { placeHolder: 'Select project structure' });
        if (!projectName) {
            return;
        }

        try {
            const folderPaths = listFolderPaths(projects[projectName].folders);
            const created = await this.createFolders(workspaceFolder.uri, folderPaths);
            vscode.window.showInformationMessage(
                `'${projectName}' in '${workspaceFolder.name}': ${created} folder(s) created, ${folderPaths.length - created} already existed.`,
            );
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            vscode.window.showErrorMessage(`Could not create the '${projectName}' folder structure: ${message}`);
        }
    }

    private async selectWorkspaceFolder(): Promise<vscode.WorkspaceFolder | undefined> {
        const folders = vscode.workspace.workspaceFolders ?? [];
        if (folders.length === 0) {
            vscode.window.showWarningMessage('Open a folder before creating a folder structure.');
            return undefined;
        }
        return folders.length === 1 ? folders[0] : vscode.window.showWorkspaceFolderPick();
    }

    private async createFolders(root: vscode.Uri, folderPaths: string[]): Promise<number> {
        const detailedLog = showDetailedLog(root);
        let created = 0;

        for (const folderPath of folderPaths) {
            // mkdir returns undefined when the folder already exists.
            const isNew = (await fs.mkdir(path.join(root.fsPath, folderPath), { recursive: true })) !== undefined;
            created += isNew ? 1 : 0;
            if (detailedLog) {
                this.log.appendLine(`${isNew ? 'Created' : 'Already exists'}: ${folderPath}`);
            }
        }
        return created;
    }
}