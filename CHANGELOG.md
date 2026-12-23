# Change Log

All notable changes to the **VSCodeProjectFolderManagement** extension will be documented in this file.

## [1.1.0] - 2026-12-23

### Fixed

- With no folder open, a warning is shown instead of failing without a message.
- All names are checked before the first folder is created, and errors are shown.
- A name can be a path, such as `src/app`.
- A folder in the first level can be just a name, as in `subfolders`.
- In a multi-root workspace, the extension asks for the folder instead of always using the first one.
- The detailed log is written to the **Project Folder Management** output channel.

### Added

- IntelliSense and validation for the settings in `settings.json`.
- The final message shows how many folders were created and how many already existed.
- The settings can be different in each folder of a multi-root workspace.
- Unit and integration tests, GitHub Actions CI and Dependabot.

### Changed

- Absolute paths and `..` are no longer accepted as folder names, because they created folders outside the project.
- Cancelling the selection no longer shows a warning.
- Requires VS Code 1.95 or later.
- Updated to TypeScript 6 and ESLint 10.

## [1.0.2] - 2024-02-27

- Update documentation and add images

## [1.0.1] - 2024-02-26

- Update documentation

## [1.0.0] - 2024-02-26

- Initial release