#

<p align="center">
  <img
    src="https://raw.githubusercontent.com/edyspider/VSCodeProjectFolderManagement/main/img/banner.png"
    align="center" alt="VSCode Project Folder Management" />
  <h1 align="center">VSCode Project Folder Management</h1>
</p>

<p align="center">
  <a href="https://github.com/edyspider/VSCodeProjectFolderManagement/blob/main/LICENSE">
    <img alt="License" src="https://img.shields.io/github/license/edyspider/vscodeprojectfoldermanagement">
  </a>
  <a href="https://marketplace.visualstudio.com/items?itemName=EdySpider.vscodeprojectfoldermanagement">
    <img alt="Visual Studio Marketplace Installs" src="https://img.shields.io/visual-studio-marketplace/i/EdySpider.vscodeprojectfoldermanagement">
  </a>
  <a href="https://marketplace.visualstudio.com/items?itemName=EdySpider.vscodeprojectfoldermanagement">
    <img alt="Visual Studio Marketplace Version" src="https://img.shields.io/visual-studio-marketplace/v/EdySpider.vscodeprojectfoldermanagement">
  </a>
  <a href="https://github.com/edyspider/VSCodeProjectFolderManagement/tags">
    <img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/edyspider/VSCodeProjectFolderManagement">
  </a>
  <a href="https://github.com/edyspider/VSCodeProjectFolderManagement/actions/workflows/ci.yml">
    <img alt="CI" src="https://github.com/edyspider/VSCodeProjectFolderManagement/actions/workflows/ci.yml/badge.svg">
  </a>
  <a href="https://github.com/edyspider/VSCodeProjectFolderManagement/issues">
    <img alt="GitHub issues" src="https://img.shields.io/github/issues/edyspider/VSCodeProjectFolderManagement">
  </a>
</p>

---

## Features

This extension creates the folder structure of a project with a single command.

- Pick one of the included structures: `typescript`, `python`, `al`, `html` or `mvc`.
- Add your own structures in the settings, with as many subfolder levels as you need.
- Folders that already exist are kept, with everything inside them.
- Works with a single folder and with multi-root workspaces, where it asks you to pick the folder.

---

## Requirements

- `Visual Studio Code` 1.95 or later.

---

## Commands

- `ES-PFM: Create Project Folder Structure`: creates the folders of the selected project structure in the open folder.

---

## Settings

- `vsCodeProjectFolderManagement.folderStructure`: folder structures, by project name.
- `vsCodeProjectFolderManagement.showDetailedLog`: lists every folder in the **Project Folder Management** output channel. The default is `true`.

### Add your own structure

Each entry of `projects` is a structure, and its name is shown in the selection list.
A folder can be just a name, or an object with `name` and `subfolders`:

```json
"vsCodeProjectFolderManagement.folderStructure": {
  "projects": {
    "my-project": {
      "folders": [
        "docs",
        {
          "name": "src",
          "subfolders": [
            "app",
            { "name": "test", "subfolders": ["unit", "integration"] }
          ]
        }
      ]
    }
  }
}
```

- `subfolders` is a list, or a single name, such as `"subfolders": "layout"`.
- Your structures are added to the included ones. To change an included structure, use the same name.
- Names are relative to the project. Absolute paths and `..` are not allowed.

The included structures use the same format:

![Projects configuration](img/content/projects-config.png)

![Projects subfolders](img/content/projects-subfolders.png)

---

## Known Issues

See the [open issues](https://github.com/edyspider/VSCodeProjectFolderManagement/issues) on GitHub.

---

## Release Notes

See the [CHANGELOG](CHANGELOG.md) for all versions.

---

## Authors

- [**EdySpider**](https://github.com/edyspider/)

---

## License

- **[MIT license](https://github.com/edyspider/VSCodeProjectFolderManagement/blob/main/LICENSE)**
- Copyright 2024-2026 &copy; [EdySpider](https://github.com/edyspider/)
