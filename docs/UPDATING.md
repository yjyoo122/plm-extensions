# Relation to the original and how to update

This fork adds an outer layer to [dickmans/plm-extensions](https://github.com/dickmans/plm-extensions). The applications themselves are the original.

| Original, kept unchanged | Added by this fork |
| -- | -- |
| All applications, admin utilities, add-ins and the framework, including the Manufacturing BOM Editor (`apps/mbom.js`, `apps/mbom.css`, `apps/mbom.pug`) | Setup wizard and tenant profiles (`routes/setup.js`, `framework/setup.*`) |
| All routes talking to Fusion Manage, Vault and APS | Japanese and Korean (`public/i18n`, `framework/i18n.*`) |
| All standard settings | Header buttons for full screen, home and settings (`framework/setup-link.*`) |
| | Windows package and launcher (`package-template`, `tools/package-windows.js`) |
| | Start / Stop from the browser (`chrome-host`, `chrome/`) |
| | Visual add-ons of the MBOM Editor in the customisation slot the original provides (`custom/mbom.js`, `custom/mbom.css`): Create / Update MBOM label, draggable panel borders |
| | Record picker for applications opened without an item, and the Open buttons of the landing page tiles (`framework/item-picker.*`) |

A few original files contain hook-in lines for this layer: `app.js`, `settings.js`, `settings/custom.js`, `views/framework/layout.pug`, `addins.pug`, `landing.pug`, one message in `framework/utils.js`, and the Chrome extension.

## Rules

- Do not change application files of the original. Use the customisation slots `public/javascripts/custom/<app>.js` and `public/stylesheets/custom/<app>.css`.
- Nothing in this repository may refer to a particular tenant. Tenant name, Client IDs and workspace ids belong into `environment.js`, `environments/` and `settings/`, which the setup wizard writes on each computer.

## Taking over updates of the original

```bash
git fetch origin
git merge origin/main
```

Then check that the applications are still the original - this lists only the files named above:

```bash
git diff --stat --diff-filter=MD origin/main
```

New interface texts are found with `node tools/i18n-extract.js --list`, see [I18N.md](I18N.md). When the original adds or renames a workspace in `settings.js` (`common.workspaceIds`), the list `workspaceKeys` in `routes/setup.js` has to follow.
