export interface FolderNode {
    name: string;
    subfolders?: string | FolderEntry[];
}

export type FolderEntry = string | FolderNode;

export interface ProjectConfig {
    folders?: FolderEntry[];
}

export interface FolderStructure {
    projects?: Record<string, ProjectConfig>;
}