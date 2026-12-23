import { describe, test } from 'node:test';
import * as assert from 'node:assert/strict';
import * as path from 'node:path';
import type { FolderEntry } from '../../folderStructure.interfaces';
import { listFolderPaths } from '../../folderStructure.paths';

describe('listFolderPaths', () => {
    test('accepts names and objects at the first level', () => {
        assert.deepEqual(listFolderPaths(['docs', { name: 'src' }]), ['docs', 'src']);
    });

    test('lists parents before children, at any depth', () => {
        const folders: FolderEntry[] = [
            { name: 'src', subfolders: ['app', { name: 'test', subfolders: [{ name: 'unit', subfolders: ['data'] }] }] },
        ];

        assert.deepEqual(listFolderPaths(folders), [
            'src',
            path.join('src', 'app'),
            path.join('src', 'test'),
            path.join('src', 'test', 'unit'),
            path.join('src', 'test', 'unit', 'data'),
        ]);
    });

    test('accepts a single subfolder as text', () => {
        assert.deepEqual(listFolderPaths([{ name: 'report', subfolders: 'layout' }]), ['report', path.join('report', 'layout')]);
    });

    test('accepts a path as the name', () => {
        assert.deepEqual(listFolderPaths(['src/app']), [path.join('src', 'app')]);
    });

    test('returns an empty list when there are no folders', () => {
        assert.deepEqual(listFolderPaths(undefined), []);
        assert.deepEqual(listFolderPaths([]), []);
        assert.deepEqual(listFolderPaths([{ name: 'src', subfolders: '' }]), ['src']);
    });

    for (const name of ['..', '../outside', 'src/../../outside', '..\\outside', '/outside', 'C:\\outside', 'C:outside']) {
        test(`rejects '${name}'`, () => {
            assert.throws(() => listFolderPaths([name]), /is outside the project/);
        });
    }

    test('rejects a folder without a name, even in a subfolder', () => {
        assert.throws(() => listFolderPaths(['']), /needs a name/);
        assert.throws(() => listFolderPaths([{ name: 'src', subfolders: [{} as FolderEntry] }]), /needs a name/);
    });
});