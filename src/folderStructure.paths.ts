import * as path from 'node:path';
import type { FolderEntry } from './folderStructure.interfaces';

/** Lists the relative path of every folder, parents before children. Throws when a name is invalid. */
export function listFolderPaths(entries?: string | FolderEntry[], parentPath = ''): string[] {
    if (!entries) {
        return [];
    }
    const list = typeof entries === 'string' ? [entries] : entries;

    return list.flatMap(entry => {
        const { name, subfolders } = typeof entry === 'string' ? { name: entry } : entry;
        validateFolderName(name);
        const folderPath = path.join(parentPath, name);
        return [folderPath, ...listFolderPaths(subfolders, folderPath)];
    });
}

function validateFolderName(name: unknown): asserts name is string {
    if (typeof name !== 'string' || name.trim() === '') {
        throw new Error('Every folder needs a name.');
    }
    if (path.posix.isAbsolute(name) || path.win32.isAbsolute(name) || /^[a-z]:/i.test(name) || name.split(/[\\/]/).includes('..')) {
        throw new Error(`Folder '${name}' is outside the project.`);
    }
}