/*  IN-APP ACCESS TO THE SETUP WIZARD
    -----------------------------------------------------------------------------
    Adds a control opening /setup in a new browser tab, so that the connection
    settings of this server can be changed without typing an address or touching a
    terminal.

    The wizard writes files on the server's file system and therefore rejects every
    request which does not come from the machine running the server (see the guard
    in routes/setup.js). The control must not show up at all when this server is
    reached remotely, which is why availability is probed instead of being rendered
    server side : /setup/status answers 200 on loopback and 403 everywhere else.
    The result is cached in sessionStorage so that only the first page of a session
    pays for the probe.

    Two hosts are supported :
      - #header-toolbar  : a gear button is injected right before #header-avatar
      - #setup-link-landing : the entry of the landing page, rendered hidden by
        landing.pug and unhidden here

    Nothing happens on pages without either host, and every step is wrapped so that
    a failure can only ever produce a console warning - a broken settings link must
    never take down a working application.
    ----------------------------------------------------------------------------- */

(function() {

    const STORAGE_KEY  = 'plmx-setup-available';
    const LABEL        = 'Server Settings';
    const TOOLTIP      = 'Open the setup wizard to change tenant or connection settings';
    const HOME_LABEL   = 'Home';
    const HOME_TOOLTIP = 'Back to the overview of all applications';
    const FULLSCREEN_ENTER = 'Full screen (Esc to leave)';
    const FULLSCREEN_EXIT  = 'Leave full screen';
    const THEMES       = ['light', 'dark', 'black', 'blue', 'fusion'];

    /*  Deliberately /landing and not / : exports.server.landingPage may point / at one
        single application, in which case / would never reach the overview again. The
        /landing route always renders the gallery of all applications.                 */
    const HOME_URL     = '/landing';


    /*  ERROR CONTAINMENT
        ----------------------------------------------------------------------------- */

    function guard(name, callback) {

        return function() {

            try {
                return callback.apply(this, arguments);
            } catch(error) {
                console.warn('plmx-setup-link : ' + name + ' failed - ' + error.message);
            }

        };

    }


    /*  PROBE & RESULT CACHE
        -----------------------------------------------------------------------------
        sessionStorage is not available in every context (private mode, sandboxed
        frames). Losing the cache only costs one additional request per page, so a
        failing storage is silently treated as 'nothing cached yet'. */

    function readCache() {

        try {
            return window.sessionStorage.getItem(STORAGE_KEY);
        } catch(error) {
            return null;
        }

    }

    function writeCache(value) {

        try {
            window.sessionStorage.setItem(STORAGE_KEY, value);
        } catch(error) {
            return;
        }

    }

    function probe(callback) {

        let cached = readCache();

        if(cached === 'yes') return callback(true);
        if(cached === 'no')  return callback(false);

        $.ajax({
            url      : '/setup/status',
            method   : 'GET',
            dataType : 'json',
            cache    : false
        }).done(guard('probe', function() {
            writeCache('yes');
            callback(true);
        })).fail(guard('probe', function() {
            writeCache('no');
            callback(false);
        }));

    }


    /*  OPENING THE WIZARD
        -----------------------------------------------------------------------------
        The wizard is opened in a new tab so that the application screen the user was
        working on stays untouched. The current theme is handed over only when it is
        one of the four known ones : routes/setup.js falls back to 'dark' for any
        unknown value, which would look wrong on a light installation. */

    function getWizardUrl() {

        let url = '/setup';

        if(typeof window.theme === 'string') {
            if(THEMES.indexOf(window.theme.toLowerCase()) > -1) url += '?theme=' + encodeURIComponent(window.theme.toLowerCase());
        }

        return url;

    }

    function openWizard() {

        let opened = window.open(getWizardUrl(), '_blank');

        if(opened === null)             return;
        if(typeof opened !== 'object')  return;

        try {
            opened.opener = null;
        } catch(error) {
            return;
        }

    }


    /*  TRANSLATION OF THE INJECTED CONTROL
        -----------------------------------------------------------------------------
        The engine of i18n.js watches the document with a MutationObserver, so the
        injected button gets picked up on its own. Translating it right away avoids
        one frame of english text and keeps this working should the observer ever be
        switched off. */

    function translate(elements) {

        if(typeof window.plmxI18n                 === 'undefined') return;
        if(typeof window.plmxI18n.translateNow    !== 'function')  return;

        window.plmxI18n.translateNow(elements);

    }


    /*  CONTROL IN THE APPLICATION HEADER
        -----------------------------------------------------------------------------
        The gear button is wrapped into a container which does NOT carry the class
        'button' : several applications address their own header buttons with
        $('#header-toolbar').children('.button') and trigger .first().click() on
        them. The wrapper keeps this control out of every one of those selections. */

    /*  HOME CONTROL
        -----------------------------------------------------------------------------
        Every application fills the whole window, and several of them are opened with
        a context item so that pressing Back leads out of the server rather than up.
        This button is the way out : it always returns to the overview of all
        applications, in the same tab, carrying the current theme and language so that
        the user does not land on an english light-themed page.

        It is injected exactly like the gear - inside a wrapper that is not a '.button'
        child of #header-toolbar - because applications bind their own handlers to
        every one of those. See the note on insertHeaderButton below.                 */

    function getHomeUrl() {

        let url    = HOME_URL;
        let params = [];

        if(typeof window.theme === 'string') {
            if(THEMES.indexOf(window.theme.toLowerCase()) > -1) params.push('theme=' + encodeURIComponent(window.theme.toLowerCase()));
        }

        if(window.plmxI18n && (typeof window.plmxI18n.lang === 'string') && (window.plmxI18n.lang !== '')) {
            params.push('uilang=' + encodeURIComponent(window.plmxI18n.lang));
        }

        if(params.length > 0) url += '?' + params.join('&');

        return url;

    }

    function insertHomeButton() {

        let elemToolbar = $('#header-toolbar');

        if(elemToolbar.length === 0)   return;
        if($('#home-link').length > 0) return;

        let elemControl = $('<div></div>')
            .attr('id', 'home-link')
            .addClass('setup-link-control');

        $('<div></div>')
            .addClass('button').addClass('icon').addClass('icon-home')
            .attr('title', HOME_TOOLTIP)
            .attr('aria-label', HOME_LABEL)
            .click(guard('home', function() { document.location.href = getHomeUrl(); }))
            .appendTo(elemControl);

        let elemAnchor = elemToolbar.children('#setup-link');

        if(elemAnchor.length === 0) elemAnchor = elemToolbar.children('#header-avatar');

        if(elemAnchor.length > 0) elemControl.insertBefore(elemAnchor);
        else                      elemControl.appendTo(elemToolbar);

        translate(elemControl);
        followToolbar(elemToolbar, elemControl);

    }


    /*  FULL SCREEN
        Hides the browser's tabs and address bar - for demonstrations. The browser leaves
        full screen on Esc by itself; the button follows that through fullscreenchange.  */

    function insertFullscreenButton() {

        let elemToolbar = $('#header-toolbar');

        if(elemToolbar.length === 0)          return;
        if($('#fullscreen-link').length > 0)  return;
        if(!document.fullscreenEnabled)       return;

        let elemControl = $('<div></div>')
            .attr('id', 'fullscreen-link')
            .addClass('setup-link-control');

        let elemButton = $('<div></div>')
            .addClass('button').addClass('icon').addClass('icon-fullscreen')
            .click(guard('fullscreen', function() {
                if(document.fullscreenElement) document.exitFullscreen();
                else document.documentElement.requestFullscreen().catch(function() {});
            }))
            .appendTo(elemControl);

        function update() {
            let active = !!document.fullscreenElement;
            elemButton
                .toggleClass('icon-fullscreen', !active)
                .toggleClass('icon-fullscreen-exit', active)
                .attr('title', active ? FULLSCREEN_EXIT : FULLSCREEN_ENTER)
                .attr('aria-label', active ? FULLSCREEN_EXIT : FULLSCREEN_ENTER);
            translate(elemControl);
        }

        document.addEventListener('fullscreenchange', guard('fullscreen', update));

        update();

        // before home, so the order stays : full screen, home, settings, avatar
        let elemAnchor = elemToolbar.children('#home-link');

        if(elemAnchor.length === 0) elemAnchor = elemToolbar.children('#setup-link');
        if(elemAnchor.length === 0) elemAnchor = elemToolbar.children('#header-avatar');

        if(elemAnchor.length > 0) elemControl.insertBefore(elemAnchor);
        else                      elemControl.appendTo(elemToolbar);

        followToolbar(elemToolbar, elemControl);

    }


    function insertHeaderButton() {

        let elemToolbar = $('#header-toolbar');

        if(elemToolbar.length === 0)    return;
        if($('#setup-link').length > 0) return;

        let elemControl = $('<div></div>')
            .attr('id', 'setup-link')
            .addClass('setup-link-control');

        $('<div></div>')
            .addClass('button').addClass('icon').addClass('icon-settings')
            .attr('title', TOOLTIP)
            .attr('aria-label', LABEL)
            .click(guard('click', function() { openWizard(); }))
            .appendTo(elemControl);

        let elemAvatar = elemToolbar.children('#header-avatar');

        if(elemAvatar.length > 0) elemControl.insertBefore(elemAvatar);
        else                      elemControl.appendTo(elemToolbar);

        translate(elemControl);
        followToolbar(elemToolbar, elemControl);

    }


    /*  MIRROR THE VISIBILITY OF THE APPLICATION'S OWN HEADER BUTTONS
        -----------------------------------------------------------------------------
        The wrapper above deliberately keeps this control out of every
        $('#header-toolbar').children('.button') selection, which is what stops the
        applications from binding their own handlers to it. The cost is that the rules
        those applications use to hide their toolbar - '#header-toolbar > .button
        { display : none }' in the Client Portal and the configurator, and the
        .hidden toggling in the Design Reviews portal - do not reach it either, so the
        gear would stay behind on a header that is meant to be empty. Rather than
        editing three application files, the control simply follows whatever happened
        to its siblings.                                                              */

    function followToolbar(elemToolbar, elemControl) {

        function sync() {

            let siblings = elemToolbar.children('.button');

            if(siblings.length === 0) return;

            let visible = false;

            siblings.each(function() {
                if(window.getComputedStyle(this).display !== 'none') visible = true;
            });

            elemControl.toggleClass('hidden', !visible);

        }

        sync();

        //  The stylesheet of the application may still be loading, and the applications
        //  toggle .hidden long after startup, so the state is re-read on both occasions.
        window.requestAnimationFrame(sync);

        if(typeof window.MutationObserver === 'undefined') return;

        let observer = new MutationObserver(guard('toolbar', sync));

        observer.observe(elemToolbar.get(0), {
            attributes      : true,
            attributeFilter : ['class', 'style'],
            subtree         : true,
            childList       : true
        });

    }


    /*  ENTRY OF THE LANDING PAGE
        -----------------------------------------------------------------------------
        landing.pug renders this entry hidden. Keeping it in the template lets it be
        styled and translated like its siblings, unhiding it here keeps it invisible
        whenever the wizard is not reachable. */

    function showLandingButton() {

        let elemButton = $('#setup-link-landing');

        if(elemButton.length === 0) return;

        elemButton
            .removeClass('hidden')
            .click(guard('click', function() { openWizard(); }));

    }


    /*  INITIALISATION
        ----------------------------------------------------------------------------- */

    function install() {

        insertHeaderButton();
        showLandingButton();

    }

    function start() {

        /*  The home button is not tied to the wizard : it only navigates, so it works on a
            cloud deployment as well and must not wait for - or depend on - the probe. It is
            installed first so that the gear, which inserts itself before #setup-link when
            present, still ends up between home and the avatar.
            The landing page is excluded : it IS the destination, a home button there would
            reload the page the user is already looking at.                                  */
        if(!isLandingPage()) insertHomeButton();

        insertFullscreenButton();

        // the installed version on the landing page opens the list of all versions
        $('#edition').click(guard('edition', function() { window.open($(this).attr('data-link'), '_blank', 'noopener'); }));

        if($('#header-toolbar').length === 0) {
            if($('#setup-link-landing').length === 0) return;
        }

        probe(guard('install', function(available) {
            if(available) install();
        }));

    }

    function isLandingPage() {

        let path = String(document.location.pathname).replace(/\/+$/, '');

        return (path === '') || (path === '/landing');

    }

    if(typeof jQuery === 'undefined') {
        console.warn('plmx-setup-link : jQuery is not available, the settings link is not installed');
        return;
    }

    $(document).ready(guard('ready', start));

})();
