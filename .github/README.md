# Fusion Manage UX

**English** · [日本語](../docs/README-ja.md) · [한국어](../docs/README-ko.md)

日本語の説明は[こちら](../docs/README-ja.md)です。<br>
한국어 설명은 [여기](../docs/README-ko.md)에서 볼 수 있습니다.

<!-- version -->
**Latest version: Version 4** (2026-12-22) · [Download](https://github.com/yjyoo122/plm-extensions/releases/latest) · [What changed](../CHANGELOG.md#english)<br>
Based on the original of 2026-12-17, commit [`0287f47`](https://github.com/dickmans/plm-extensions/commit/0287f47)
<!-- /version -->

Ready-made web apps for your own Autodesk Fusion Manage tenant: a PLM portal, BOM editors, dashboards and administration tools.

This edition is based on [plm-extensions](https://github.com/dickmans/plm-extensions) by Sven Dickmans. It keeps his apps as they are and adds a simple Windows package, a setup wizard, and a Japanese and Korean interface.

> This is **not an official Autodesk product**. It is provided as is, without warranty or support.

## Quick start (Windows)

1. Download the zip file from the [latest version](https://github.com/yjyoo122/plm-extensions/releases/latest).
2. Extract it to any folder and double-click `Start.cmd`.
3. Your browser opens the setup wizard. It guides you through connecting your tenant.
4. When the wizard is finished, choose an app on the overview page at `http://localhost:8080`.

Nothing gets installed, and no administrator rights on the PC are needed. Plan about 10 minutes. Every step is explained in the [installation and user guide](../docs/INSTALL-en.md).

You need permission to allow a Client ID in the General Settings of your tenant, or an administrator who does it for you. The BOM apps also need a BOM view named `Tree Navigator`, see the guide.

## Guides

| Guide | What it covers |
| -- | -- |
| [Installation and user guide](../docs/INSTALL-en.md) | Setup step by step, daily use, troubleshooting, updating |
| [Working with several tenants](../docs/TENANTS.md) | Save several tenants and switch between them |
| [Browser extension](../docs/CHROME-EXTENSION.md#english) | Open, start and stop the apps from Chrome |
| [Administration utilities](../docs/ADMIN-UTILITIES.md) | The second APS app needed by two of the admin tools |
| [Version history](../CHANGELOG.md#english) | What changed in which version |

For developers: the [original README](../README.md), the [framework documentation](../claude), [translations](../docs/I18N.md) and [taking over updates](../docs/UPDATING.md).

## What this edition adds

- **Windows package**: extract, double-click, done. Node.js is included.
- **Setup wizard**: enter tenant and Client ID, and the workspaces of your tenant are found automatically. It works with any Fusion Manage tenant.
- **English, Japanese and Korean**: switch the language at any time in the page header.
- **Browser extension**: a menu entry in Fusion Manage, plus Start and Stop buttons.
- **Small helpers**: buttons for home, full screen and settings, and an item picker for apps that need an item.

## Which version do I have?

- The overview page of the app shows **Installed version** in the button area on the left. The setup wizard shows it in its header. (Version 4 and later)
- Compare it with the latest version at the top of this page. All versions are listed under [Releases](https://github.com/yjyoo122/plm-extensions/releases) and in the [version history](../CHANGELOG.md#english).
- Each version also names the date and commit of the original it is based on, so you can always trace where the code came from.

## Applications

| Screenshot | Application |
| -- | -- |
| <img src="../public/images/app-portal.jpg" width="420"> | **PLM Portal**<br>Quick access to the latest product data for occasional users. Works well on tablets.<br>[▶ Video (English)](https://youtu.be/xSsV0A1iMLs) |
| <img src="../public/images/app-product-catalog.png" width="420"> | **Product Portfolio Catalog**<br>Sales teams browse products by category and product line, with specifications, documents and BOM.<br>[▶ Video (English)](https://youtu.be/hroRMjZzueQ) |
| <img src="../public/images/app-workspace-navigator.png" width="420"> | **Workspace Navigator**<br>View, compare and mass edit many records at once, based on your workspace views, bookmarks and recent records.<br>[▶ Video (English)](https://youtu.be/jHBkAuEh32g) |
| <img src="../public/images/app-mobile-client.png" width="420"> | **Mobile Client**<br>PLM on your phone: view and complete product data, manage documents, perform workflow actions, start processes. |
| <img src="../public/images/app-services-portal.png" width="420"> | **Service Portal**<br>Service teams navigate the BOM, download documents and create spare part requests and problem reports.<br>[▶ Video (English)](https://youtu.be/VV68HAJaeF4) |
| <img src="../public/images/app-process-dashboard.png" width="420"> | **Process Dashboard**<br>A simple screen for one single process, such as capturing problem reports, for manufacturing, service, suppliers or customers.<br>[▶ Video (English)](https://youtu.be/VkxJXRQ9Pmg) |
| <img src="../public/images/app-product-data-explorer.png" width="420"> | **Product Data Explorer**<br>Review a design through KPIs, charts and 3D highlighting, and complete missing data with mass edit.<br>[▶ Video (English)](https://youtu.be/hLNB3z_lp2k) |
| <img src="../public/images/app-reports-dashboard.png" width="420"> | **Reports Dashboard**<br>Several PLM charts and table reports on one page, always up to date.<br>[▶ Video (English)](https://youtu.be/quNaLQLAT3Q) |
| <img src="../public/images/app-projects-dashboard.png" width="420"> | **Projects Dashboard**<br>Managers follow the progress of all projects on one page. |
| <img src="../public/images/app-compare.png" width="420"> | **BOM Comparison**<br>Compare two BOMs side by side, with matching 3D viewers.<br>[▶ Video (English)](https://youtu.be/LCwprtYzqqg) |
| <img src="../public/images/app-mbom-editor.png" width="420"> | **Manufacturing BOM Editor**<br>Process engineers turn an engineering BOM into a manufacturing BOM, also for several sites.<br>[▶ Video (English)](https://youtu.be/qVhhKlrf1S0) |
| <img src="../public/images/app-sbom-editor.png" width="420"> | **Service BOM Editor**<br>Define spare parts, service kits and service offerings from an engineering BOM.<br>[▶ Video (English)](https://youtu.be/zVnsrQyO-1o) |
| <img src="../public/images/app-variant-manager.png" width="420"> | **Variants Manager**<br>Create BOM variants of an existing design by color, material or other properties.<br>[▶ Video (English)](https://youtu.be/v6ZZN3Xo-BM) |
| <img src="../public/images/app-instances.png" width="420"> | **BOM Instances Editor**<br>Manage attributes of every single instance of an item in the BOM, for example serial numbers. |
| <img src="../public/images/app-abom.png" width="420"> | **As-Built BOM Editor**<br>Create the BOM of one specific machine, to follow its real parts from production to scrapping. |
| <img src="../public/images/app-class-browser.png" width="420"> | **Classification Browser**<br>Find similar parts through classification data and reuse them.<br>[▶ Video (English)](https://youtu.be/uOyj52kFLlE) |
| <img src="../public/images/app-editor.png" width="420"> | **Specification Editor**<br>Write a product specification from structured requirements.<br>[▶ Video (English)](https://youtu.be/hW_XPat_Zgw) |
| <img src="../public/images/app-design-review.png" width="420"> | **Design Reviews**<br>Involve customers in design reviews, with feedback, file sharing and tasks created from markups.<br>[▶ Video (English)](https://youtu.be/AU--qJIMmlE) |
| <img src="../public/images/app-impact-analysis.png" width="420"> | **Change Impact Analysis**<br>See what a change affects (BOM, files, related items) before approving it.<br>[▶ Video (English)](https://youtu.be/6A9ZNCxqRKg) |

## Administration utilities

| Screenshot | Utility |
| -- | -- |
| <img src="../public/images/admin-data.png" width="420"> | **Data Manager**<br>Clean up and correct existing data in batches.<br>[▶ Video (English)](https://youtu.be/hL4UblHbXw0) |
| <img src="../public/images/admin-insights.png" width="420"> | **Tenant Insights**<br>Charts of user activity and data changes. Needs system administrator rights.<br>[▶ Video (English)](https://youtu.be/WZXGfDKGRHY) |
| <img src="../public/images/admin-comparison.png" width="420"> | **Tenant Comparison**<br>Compare the configuration of two tenants or selected workspaces.<br>[▶ Video (English)](https://youtu.be/m6bT6zMB0YY) |
| <img src="../public/images/admin-shortcuts.png" width="420"> | **Administration Shortcuts**<br>Jump straight to workspace, picklist, script and role settings.<br>[▶ Video (English)](https://youtu.be/D_qFX90CGAI) |
| <img src="../public/images/admin-outstanding-work.png" width="420"> | **Outstanding Work Report**<br>See the open tasks of all users. Needs a second APS app, see the guide.<br>[▶ Video (English)](https://youtu.be/zUIfiiAVwVQ) |
| <img src="../public/images/admin-users.png" width="420"> | **User Settings Manager**<br>Share workspace views, dashboard charts and themes with other users. Needs a second APS app, see the guide.<br>[▶ Video (English)](https://youtu.be/hJjxoovwbS8) |
