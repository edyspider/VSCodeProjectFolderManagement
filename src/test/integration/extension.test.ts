import * as assert from 'node:assert/strict';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import * as vscode from 'vscode';
import type { FolderEntry } from '../../folderStructure.interfaces';

// These tests run inside a real VS Code window, opened on test-fixtures/workspace
// (see .vscode-test.mjs). Everything created there is deleted after each test.

const COMMAND = 'vscodeprojectfoldermanagement.createProjectFolderStructure';

const windowApi = vscode.window as unknown as Record<string, unknown>;
const originalWindowApi = {
    showQuickPick: windowApi.showQuickPick,
    showInformationMessage: windowApi.showInformationMessage,
    showErrorMessage: windowApi.showErrorMessage,
};
let messages: string[] = [];

function workspacePath(...segments: string[]): string {
    const folder = vscode.workspace.workspaceFolders?.[0];
    assert.ok(folder, 'The test workspace is not open');
    return path.join(folder.uri.fsPath, ...segments);
}

/** Saves a 'demo' project in the workspace settings. */
async function configureFolders(folders: FolderEntry[]): Promise<void> {
    await vscode.workspace
        .getConfiguration('vsCodeProjectFolderManagement')
        .update('folderStructure', { projects: { demo: { folders } } }, vscode.ConfigurationTarget.Workspace);
}

/** Runs the command and selects this project in the list. */
async function createStructure(projectName: string | undefined): Promise<void> {
    windowApi.showQuickPick = async () => projectName;
    await vscode.commands.executeCommand(COMMAND);
}

async function isFolder(...segments: string[]): Promise<boolean> {
    return fs.stat(workspacePath(...segments)).then(stats => stats.isDirectory(), () => false);
}

suite('Project Folder Management', () => {
    setup(() => {
        messages = [];
        const saveMessage = async (message: string) => {
            messages.push(message);
        };
        windowApi.showInformationMessage = saveMessage;
        windowApi.showErrorMessage = saveMessage;
    });

    teardown(async () => {
        Object.assign(windowApi, originalWindowApi);
        await vscode.workspace
            .getConfiguration('vsCodeProjectFolderManagement')
            .update('folderStructure', undefined, vscode.ConfigurationTarget.Workspace);

        for (const name of await fs.readdir(workspacePath())) {
            if (name !== '.gitkeep' && name !== '.vscode') {
                await fs.rm(workspacePath(name), { recursive: true });
            }
        }
    });

    test('creates the folders of a default project', async () => {
        await createStructure('al');

        assert.ok(await isFolder('src', 'controladdin', 'css'));
        assert.ok(await isFolder('src', 'report', 'layout'));
        assert.deepEqual(messages, ["'al' in 'workspace': 13 folder(s) created, 0 already existed."]);
    });

    test('keeps the folders that already exist', async () => {
        await configureFolders(['docs', { name: 'src', subfolders: ['app'] }]);
        await fs.mkdir(workspacePath('docs'));
        await fs.writeFile(workspacePath('docs', 'notes.txt'), 'keep me');

        await createStructure('demo');

        assert.equal(await fs.readFile(workspacePath('docs', 'notes.txt'), 'utf8'), 'keep me');
        assert.ok(await isFolder('src', 'app'));
        assert.deepEqual(messages, ["'demo' in 'workspace': 2 folder(s) created, 1 already existed."]);
    });

    test('creates nothing when one of the names is invalid', async () => {
        await configureFolders(['docs', '../outside']);

        await createStructure('demo');

        assert.equal(await isFolder('docs'), false);
        assert.equal(await isFolder('..', 'outside'), false);
        assert.match(messages[0], /'\.\.\/outside' is outside the project/);
    });

    test('shows an error when a file has the name of a folder', async () => {
        await configureFolders([{ name: 'src', subfolders: ['app'] }]);
        await fs.writeFile(workspacePath('src'), '');

        await createStructure('demo');

        assert.match(messages[0], /^Could not create the 'demo' folder structure/);
    });

    test('does nothing when no project is selected', async () => {
        await createStructure(undefined);

        assert.equal(await isFolder('src'), false);
        assert.deepEqual(messages, []);
    });
});