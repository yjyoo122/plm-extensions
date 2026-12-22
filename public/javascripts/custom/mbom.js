/*  ADD-ONS TO THE MANUFACTURING BOM EDITOR
    -----------------------------------------------------------------------------
    This file is the customisation slot views/apps/mbom.pug provides. The editor
    itself - public/javascripts/apps/mbom.js, mbom.css and mbom.pug - is the
    original of dickmans/plm-extensions and is kept free of any change, so that
    it behaves exactly like the original and can be updated from there.

    Rules for anything added here : it may change how the page LOOKS, never what
    the editor does with the BOM. Nothing below writes to Fusion Manage, adds,
    moves or removes BOM rows, or replaces a function of the editor while an item
    is open.

      1. Item picker when the editor is opened without an item
      2. Save button named after what it is going to do : Create MBOM / Update MBOM
      3. Panel widths can be changed by dragging the borders
    ----------------------------------------------------------------------------- */


/*  1. ITEM PICKER
    The editor works on the BOM of one item and is meant to be opened from it
    (/mbom?wsId=..&dmsId=..). Opened without one - from the start menu, a bookmark or
    the address bar - its first request runs with an empty link and the page ends in a
    bare "Error at startup". The editor asks getFeatureSettings for its configuration
    exactly once at startup; without an item that one call opens the picker instead.   */
(function() {

    if(typeof window.getURLParameters   !== 'function') return;
    if(typeof window.getFeatureSettings !== 'function') return;

    let query = new URLSearchParams(document.location.search);

    for(let key of query.keys()) {
        if(['dmsid', 'link', 'item', 'itemid', 'number', 'partnumber', 'descriptor'].includes(key.toLowerCase())) return;
    }

    let original = window.getFeatureSettings;

    window.getFeatureSettings = function() {
        window.getFeatureSettings = original;
        showItemPicker();
    };

    function showItemPicker() {

        let wsId = config.workspaceEBOM.workspaceId || common.workspaceIds.items;

        getFeatureSettings('mbom', [], function() {

            $('#main').hide();
            $('#overlay').hide();

            // Kept visible but inert : without an item there is nothing to save or reset. They are
            // disabled rather than hidden because the home and settings buttons of the header follow
            // the visibility of these siblings and would otherwise disappear with them.
            $('#header-toolbar').children('.button').addClass('disabled');

            let elemScreen = $('<div></div>').attr('id', 'mbom-chooser').addClass('screen').appendTo($('body'));
            let elemIntro  = $('<div></div>').attr('id', 'mbom-chooser-intro').appendTo(elemScreen);

            $('<div></div>').appendTo(elemIntro).addClass('mbom-chooser-title').text('Choose the item to work on');
            $('<div></div>').appendTo(elemIntro).addClass('mbom-chooser-text').text('The Manufacturing BOM Editor always works on the bill of materials of one engineering item. Pick it below - a recently viewed item, or find it by search - and the editor opens on it.');

            $('<div></div>').appendTo(elemScreen).attr('id', 'recents').addClass('surface-level-2');
            $('<div></div>').appendTo(elemScreen).attr('id', 'search' ).addClass('surface-level-2');

            insertRecentItems({
                headerLabel  : 'Recently Viewed',
                reload       : true,
                contentSize  : 'xs',
                workspacesIn : [ wsId ],
                onClickItem  : function(elemClicked) { openPickedItem(elemClicked); }
            });

            insertSearch({
                autoClick    : false,
                contentSize  : 'xs',
                images       : true,
                limit        : 50,
                workspaceIds : [ wsId ],
                onClickItem  : function(elemClicked) { openPickedItem(elemClicked); }
            });

        });

    }

    // Reopens this page on the item, every other parameter (theme, language, options) is kept
    function openPickedItem(elemClicked) {

        let path = String(elemClicked.attr('data-link') || '').split('/');

        // /api/v3/workspaces/<wsId>/items/<dmsId>
        if(path.length < 7) return;

        let url = new URL(document.location.href);

        url.searchParams.set('wsId' , path[4]);
        url.searchParams.set('dmsId', path[6]);

        document.location.href = url.toString();

    }

})();


/*  2. CREATE MBOM / UPDATE MBOM
    As long as the MBOM has no BOM rows in Fusion Manage, Save writes its first structure;
    afterwards it changes the existing one. The editor keeps the rows the database has in
    data-edges of the MBOM root and updates it while saving, so reading that attribute is
    enough. The button keeps the editor's own click handler and id.                      */
$(document).ready(function() {

    let elemTree = document.getElementById('mbom-tree');
    let label    = '';

    if((elemTree === null) || (typeof MutationObserver === 'undefined')) return;

    function update() {

        let elemRoot = $(elemTree).children('.item').first();

        if(elemRoot.length === 0) return;

        let isNew = isBlank(elemRoot.attr('data-edges'));
        let next  = isNew ? 'Create MBOM' : 'Update MBOM';

        if(next === label) return;

        label = next;

        $('#save').text(label).attr('title', isNew
            ? 'This MBOM has no structure in Fusion Manage yet. Writes the processes and components shown here as its first version.'
            : 'Writes the changes made here to the existing MBOM in Fusion Manage.');

    }

    new MutationObserver(update).observe(elemTree, { childList : true, subtree : true, attributes : true, attributeFilter : [ 'data-edges' ] });

    update();

});


/*  3. RESIZABLE PANELS
    Two drag handles :
      - between the middle panel and the MBOM on the right  -> --width-mbom
      - between the 3D viewer and the EBOM in the middle     -> --width-ebom
    The layout in mbom.css is built on these two CSS variables, so a handle only sets the
    variable on <html>. Without dragging, the original layout applies. The widths are
    remembered in this browser, a double-click on a handle returns to the original layout. */
(function() {

    const STORAGE_KEY = 'plmx-mbom-panel-widths';
    const MIN_MBOM    = 320;
    const MIN_EBOM    = 380;
    const MIN_VIEWER  = 120;
    const MIN_TABS    = 420;

    let handleMBOM = null;
    let handleEBOM = null;
    let dragging   = null;
    let frame      = null;


    function cssPixels(elem, property) {

        return parseFloat(getComputedStyle(elem)[property]) || 0;

    }

    function setWidth(name, value) {

        document.documentElement.style.setProperty(name, Math.round(value) + 'px');

    }

    function isShown(elem) {

        if(!elem) return false;

        let rect = elem.getBoundingClientRect();

        return (getComputedStyle(elem).display !== 'none') && (rect.height > 0);

    }


    /*  STORAGE  - wrapped, a blocked or private browser storage must never break the editor */
    function load() {

        let saved = null;

        try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch(error) {}

        if(!saved || (typeof saved !== 'object')) return;

        if(saved.mbom > 0) setWidth('--width-mbom', saved.mbom);
        if(saved.ebom > 0) setWidth('--width-ebom', saved.ebom);
        if(saved.split === true) $('body').addClass('custom-split');

    }

    function save() {

        let style = document.documentElement.style;

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
                mbom  : parseFloat(style.getPropertyValue('--width-mbom')) || 0,
                ebom  : parseFloat(style.getPropertyValue('--width-ebom')) || 0,
                split : $('body').hasClass('custom-split')
            }));
        } catch(error) {}

    }

    function reset() {

        document.documentElement.style.removeProperty('--width-mbom');
        document.documentElement.style.removeProperty('--width-ebom');
        $('body').removeClass('custom-split');

        try { localStorage.removeItem(STORAGE_KEY); } catch(error) {}

        afterChange();

    }


    /*  PLACING THE HANDLES                                                        */
    function place() {

        let main   = document.getElementById('main');
        let tabs   = document.getElementById('tabs');
        let mbom   = document.getElementById('mbom');
        let viewer = document.getElementById('viewer');
        let ebom   = document.getElementById('ebom');

        if(!main || !tabs || !mbom) return;

        let rectMain = main.getBoundingClientRect();

        // the gap between the middle panel and the MBOM is made of their two borders
        if(isShown(tabs) && isShown(mbom)) {

            let rectMBOM = mbom.getBoundingClientRect();
            let half     = Math.max(6, cssPixels(mbom, 'borderLeftWidth'));

            handleMBOM.css({
                display : 'block',
                left    : (rectMBOM.left - rectMain.left - half) + 'px',
                width   : (2 * half) + 'px',
                top     : (rectMBOM.top  - rectMain.top) + 'px',
                height  : rectMBOM.height + 'px'
            });

        } else handleMBOM.hide();

        // the viewer and the EBOM sit side by side in EBOM alignment mode only
        let withViewer = $('body').hasClass('mode-ebom') && !$('body').hasClass('no-viewer');

        if(withViewer && isShown(viewer) && isShown(ebom)) {

            let rectViewer = viewer.getBoundingClientRect();
            let rectEBOM   = ebom.getBoundingClientRect();
            let left       = rectViewer.right;
            let width      = rectEBOM.left - rectViewer.right;

            // on a narrow screen the EBOM can be wider than the panel and push the viewer to zero;
            // the handle then sits at the left edge, so the EBOM can be dragged narrower again
            if(width < 8) {
                left  = Math.max(rectViewer.left, Math.min(left, rectEBOM.left)) - 4;
                width = 12;
            }

            handleEBOM.css({
                display : 'block',
                left    : (left - rectMain.left) + 'px',
                width   : width + 'px',
                top     : (rectEBOM.top - rectMain.top) + 'px',
                height  : rectEBOM.height + 'px'
            });

        } else handleEBOM.hide();

    }

    // the details panel and other layout switches are animated, so the handles are placed again
    // a few times after a change instead of once
    function placeSoon() {

        place();

        for(let delay of [ 100, 300, 600 ]) setTimeout(place, delay);

    }

    function afterChange() {

        placeSoon();

        if(typeof viewerResize === 'function') viewerResize(0);

    }


    /*  DRAGGING                                                                   */
    function startDrag(event, which) {

        if(event.button !== 0) return;

        event.preventDefault();

        dragging = which;

        // with the viewer off the 50 / 50 layout is not built on the variables : take over the
        // current width first, so the MBOM does not jump when the drag starts
        if((which === 'mbom') && !$('body').hasClass('custom-split') && $('body').hasClass('no-viewer')) {
            setWidth('--width-mbom', document.getElementById('mbom').getBoundingClientRect().width - (2 * cssPixels(document.getElementById('mbom'), 'borderLeftWidth')));
            $('body').addClass('custom-split');
        }

        $('body').addClass('resizing-panels');
        $(event.currentTarget).addClass('active');

        try { event.currentTarget.setPointerCapture(event.pointerId); } catch(error) {}

    }

    function drag(event) {

        if(dragging === null) return;

        let x = event.clientX;

        if(frame !== null) return;

        frame = requestAnimationFrame(function() {

            frame = null;

            if(dragging === 'mbom') dragMBOM(x); else dragEBOM(x);

            place();

        });

    }

    function dragMBOM(x) {

        let tabs     = document.getElementById('tabs');
        let mbom     = document.getElementById('mbom');
        let rectTabs = tabs.getBoundingClientRect();
        let rectMBOM = mbom.getBoundingClientRect();
        let borders  = cssPixels(mbom, 'borderLeftWidth') + cssPixels(mbom, 'borderRightWidth');

        x = Math.max(x, rectTabs.left + MIN_TABS);

        let width = Math.max(MIN_MBOM, rectMBOM.right - x - borders);

        setWidth('--width-mbom', width);

        // a narrower middle panel must still leave the viewer some room next to the EBOM
        if($('body').hasClass('mode-ebom') && !$('body').hasClass('no-viewer')) {

            let tabsInner = (rectMBOM.right - width - borders) - rectTabs.left - cssPixels(tabs, 'borderLeftWidth') - cssPixels(tabs, 'borderRightWidth');
            let gap       = cssPixels(tabs, 'borderRightWidth');
            let ebomNow   = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--width-ebom')) || 0;
            let ebomMax   = tabsInner - gap - MIN_VIEWER;

            if(ebomNow > ebomMax) setWidth('--width-ebom', Math.max(MIN_EBOM, ebomMax));

        }

    }

    function dragEBOM(x) {

        let tabs      = document.getElementById('tabs');
        let rectTabs  = tabs.getBoundingClientRect();
        let innerLeft = rectTabs.left  + cssPixels(tabs, 'borderLeftWidth');
        let innerRght = rectTabs.right - cssPixels(tabs, 'borderRightWidth');
        let gap       = cssPixels(tabs, 'borderRightWidth');
        let maximum   = Math.max(MIN_EBOM, innerRght - innerLeft - gap - MIN_VIEWER);

        let width = innerRght - x - (gap / 2);

        setWidth('--width-ebom', Math.min(maximum, Math.max(MIN_EBOM, width)));

    }

    function endDrag(event) {

        if(dragging === null) return;

        dragging = null;

        $('body').removeClass('resizing-panels');
        $('.panel-splitter.active').removeClass('active');

        try { event.currentTarget.releasePointerCapture(event.pointerId); } catch(error) {}

        save();
        afterChange();

    }


    /*  SETUP                                                                      */
    function createHandle(id, which, title) {

        let handle = $('<div></div>').appendTo('#main')
            .attr('id', id)
            .attr('title', title)
            .addClass('panel-splitter')
            .hide();

        handle.on('pointerdown', function(e) { startDrag(e.originalEvent, which); });
        handle.on('pointermove', function(e) { drag(e.originalEvent); });
        handle.on('pointerup pointercancel', function(e) { endDrag(e.originalEvent); });
        handle.on('dblclick', function(e) { e.preventDefault(); reset(); });

        return handle;

    }

    $(document).ready(function() {

        if($('#main').length === 0 || $('#mbom').length === 0) return;

        load();

        handleMBOM = createHandle('splitter-mbom', 'mbom', 'Drag to change the width of the MBOM (double-click : default layout)');
        handleEBOM = createHandle('splitter-ebom', 'ebom', 'Drag to change the width of the viewer and the EBOM (double-click : default layout)');

        $(window).on('resize', placeSoon);

        // modes, viewer on / off and the details panel are all switched by classes on <body>
        new MutationObserver(placeSoon).observe(document.body, { attributes : true, attributeFilter : [ 'class' ] });

        // and the panels only get their size once the editor has loaded its data
        if(typeof ResizeObserver === 'function') {
            let observer = new ResizeObserver(function() { place(); });
            for(let id of [ 'main', 'tabs', 'mbom', 'viewer', 'ebom' ]) {
                let elem = document.getElementById(id);
                if(elem) observer.observe(elem);
            }
        }

        placeSoon();

    });

})();
