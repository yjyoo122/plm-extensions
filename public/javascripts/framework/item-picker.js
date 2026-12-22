/*  OPENING ITEM BASED APPLICATIONS WITHOUT AN ITEM
    -----------------------------------------------------------------------------
    Some applications work on one record and are meant to be opened from it
    (/mbom?wsId=..&dmsId=..). Opened without one they end in a blank page or an
    error. This file lets them start anyway, without changing the applications :

      1. The applications listed in PICKERS ask which record to open first
      2. On the landing page, the tiles of these applications get an Open button.
         The original links some of them to fixed records of its own demo tenant,
         which mean nothing in any other tenant.

    An application given a record is not touched at all.
    ----------------------------------------------------------------------------- */

(function() {

    /*  Which records an application works on. The workspaces come from the settings of the
        connected tenant (common.workspaceIds), never from here.                          */
    const PICKERS = {
        mbom : {
            workspaces : function() { return [ (config.workspaceEBOM || {}).workspaceId || common.workspaceIds.items ]; },
            title      : 'Choose the item to work on',
            text       : 'The Manufacturing BOM Editor always works on the bill of materials of one engineering item. Pick it below - a recently viewed item, or find it by search - and the editor opens on it.'
        },
        compare : {
            workspaces : function() { return [ common.workspaceIds.items ]; },
            title      : 'Choose the first item to compare',
            text       : 'Pick the item below - a recently viewed one, or find it by search. The comparison then opens and lets you choose what to compare it with.'
        },
        sbom : {
            workspaces : function() { return [ common.workspaceIds.products ]; },
            title      : 'Choose the product to work on',
            text       : 'This application always works on one product. Pick it below - a recently viewed one, or find it by search - and the application opens on it.'
        },
        impactanalysis : {
            workspaces : function() { return [ common.workspaceIds.changeOrders, common.workspaceIds.changeRequests ]; },
            title      : 'Choose the change to analyze',
            text       : 'This application always works on one change order or change request. Pick it below - a recently viewed one, or find it by search - and the application opens on it.'
        }
    };

    //  Landing page tiles : application (data-id of the tile) -> address of the Open button
    const TILES = {
        mbom           : 'mbom',
        compare        : 'compare',
        sbom           : 'sbom',
        'impact-analysis' : 'impactanalysis',
        instances      : 'instances',
        editor         : 'editor?config=requirements&working=true'
    };


    let app = String(document.location.pathname).replace(/\/+$/, '').split('/').pop();


    /*  1. RECORD PICKER
        Every application asks getFeatureSettings for its configuration exactly once at
        startup. Without a record, that one call opens the picker instead.                */

    function hasRecord() {

        for(let key of new URLSearchParams(document.location.search).keys()) {
            if(['dmsid', 'link', 'item', 'itemid', 'number', 'partnumber', 'descriptor'].includes(key.toLowerCase())) return true;
        }

        return false;

    }

    function installPicker(picker) {

        let original = window.getFeatureSettings;

        window.getFeatureSettings = function(name) {
            window.getFeatureSettings = original;
            showPicker(name, picker);
        };

    }

    function showPicker(name, picker) {

        let workspaces = picker.workspaces().filter(function(id) { return Number(id) > 0; });

        getFeatureSettings(name, [], function() {

            $('body').children().not('#header').hide();

            // Kept visible but inert : without a record there is nothing to work on. They are disabled
            // rather than hidden because the home and settings buttons of the header follow the
            // visibility of these siblings and would otherwise disappear with them.
            $('#header-toolbar').children('.button').addClass('disabled');

            let elemScreen = $('<div></div>').attr('id', 'item-picker').addClass('screen').appendTo($('body'));
            let elemIntro  = $('<div></div>').attr('id', 'item-picker-intro').appendTo(elemScreen);

            $('<div></div>').appendTo(elemIntro).addClass('item-picker-title').text(picker.title);
            $('<div></div>').appendTo(elemIntro).addClass('item-picker-text').text(picker.text);

            if(workspaces.length === 0) {
                $('<div></div>').appendTo(elemIntro).addClass('item-picker-text').text('The workspace this application needs is not set up for your tenant. Open the setup wizard and run Discover workspaces.');
                return;
            }

            $('<div></div>').appendTo(elemScreen).attr('id', 'item-picker-recents').addClass('surface-level-2');
            $('<div></div>').appendTo(elemScreen).attr('id', 'item-picker-search' ).addClass('surface-level-2');

            insertRecentItems({
                id           : 'item-picker-recents',
                headerLabel  : 'Recently Viewed',
                reload       : true,
                contentSize  : 'xs',
                workspacesIn : workspaces,
                onClickItem  : openPickedRecord
            });

            insertSearch({
                id           : 'item-picker-search',
                autoClick    : false,
                contentSize  : 'xs',
                images       : true,
                limit        : 50,
                workspaceIds : workspaces,
                onClickItem  : openPickedRecord
            });

        });

    }

    // Reopens this page on the record, every other parameter (theme, language, options) is kept
    function openPickedRecord(elemClicked) {

        let path = String(elemClicked.attr('data-link') || '').split('/');

        // /api/v3/workspaces/<wsId>/items/<dmsId>
        if(path.length < 7) return;

        let url = new URL(document.location.href);

        url.searchParams.set('wsId' , path[4]);
        url.searchParams.set('dmsId', path[6]);

        document.location.href = url.toString();

    }


    /*  2. LANDING PAGE TILES
        Runs before the handlers of landing.js are bound, as this file is loaded first : the
        buttons created here are then treated like all others. A video keeps its place behind
        the Open button, using the small start icon the other tiles have.                  */
    function adjustTiles() {

        for(let id of Object.keys(TILES)) {

            let elemAccess = $('.tile[data-id="' + id + '"]').find('.tile-access').first();

            if(elemAccess.length === 0) continue;

            let elemButton = elemAccess.children('.tile-button').not('.icon').first();
            let address    = String(elemButton.attr('href') || '');

            if((elemButton.length > 0) && (address.indexOf('//youtu') < 0)) {
                elemButton.attr('href', TILES[id]);
                continue;
            }

            let elemOpen = $('<div></div>').addClass('tile-button button default').attr({ href : TILES[id], target : '_blank' }).text('Open');

            if(elemButton.length === 0) {
                elemOpen.insertAfter(elemAccess.children('.tile-endpoint').first());
            } else {
                elemOpen.insertBefore(elemButton);
                elemButton.addClass('icon icon-start').attr('title', 'Play Video').text('');
            }

        }

    }


    if(typeof jQuery === 'undefined') return;

    /*  The BOM Instances Editor has its own list to start from. When no workspace is configured for
        it, the list falls back to a fixed workspace number of the original's demo tenant - there
        the products. The products of the connected tenant are used instead.                      */
    $(document).ready(function() {

        if((app !== 'instances') || hasRecord()) return;
        if((typeof config !== 'object') || (typeof config.assets !== 'object') || (config.assets === null)) return;

        if(isBlank(config.assets.workspaceId) && isBlank(common.workspaceIds.assets)) config.assets.workspaceId = common.workspaceIds.products;

    });

    if((typeof PICKERS[app] !== 'undefined') && !hasRecord() && (typeof window.getFeatureSettings === 'function')) installPicker(PICKERS[app]);

    $(document).ready(adjustTiles);

})();
