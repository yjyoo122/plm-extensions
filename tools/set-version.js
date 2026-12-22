// ---------------------------------------------------------------------------------------------------------------
//  VERSION NUMBER
// ---------------------------------------------------------------------------------------------------------------
//  Sets the version in version.json, which the application, the setup wizard and the Windows package read, and
//  in the front pages in English, Japanese and Korean. The date and commit of the original are taken from git.
//
//  Usage:
//    node tools/set-version.js 5
//
//  Describe the version in CHANGELOG.md in all three languages first, the script stops when it is missing.
// ---------------------------------------------------------------------------------------------------------------

const fs               = require('fs');
const path             = require('path');
const { execFileSync } = require('child_process');

const ROOT   = path.join(__dirname, '..');
const PAGES  = ['.github/README.md', 'docs/README-ja.md', 'docs/README-ko.md'];
const number = Number(process.argv[2]);

if(!Number.isInteger(number) || (number < 1)) stop('Please pass the version number, for example : node tools/set-version.js 5');

const now     = new Date();
const today   = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
const base    = git('merge-base', 'HEAD', 'origin/main');
const file    = path.join(ROOT, 'version.json');
const former  = JSON.parse(fs.readFileSync(file, 'utf8'));
const current = Object.assign({}, former, {
    version        : number,
    date           : today,
    originalDate   : git('log', '-1', '--format=%ad', '--date=short', base),
    originalCommit : base.substring(0, 7)
});

const headings = fs.readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8').split('### Version ' + number + ' — ' + today).length - 1;

if(headings !== 3) stop('CHANGELOG.md needs the heading "### Version ' + number + ' — ' + today + '" in all three languages, found ' + headings);

// all pages are checked before the first file is written
const pages = PAGES.map(function(name) {

    let text  = fs.readFileSync(path.join(ROOT, name), 'utf8');
    let match = text.match(/<!-- version -->[\s\S]*?<!-- \/version -->/);

    if(match === null) stop(name + ' has no version block');

    let block = match[0]
        .split('Version ' + former.version).join('Version ' + current.version)
        .split(former.date).join('{{date}}')
        .split(former.originalDate).join(current.originalDate)
        .split('{{date}}').join(current.date)
        .split(former.originalCommit).join(current.originalCommit);

    return { name : name, text : text.replace(match[0], () => block) };

});

fs.writeFileSync(file, JSON.stringify(current, null, 4) + '\n');

for(let page of pages) fs.writeFileSync(path.join(ROOT, page.name), page.text);

console.log('  Version ' + current.version + ' (' + current.date + '), based on the original of ' + current.originalDate + ', commit ' + current.originalCommit);

function git(...args) {

    return execFileSync('git', args, { cwd : ROOT, encoding : 'utf8' }).trim();

}

function stop(message) {

    console.log('  ' + message);
    process.exit(1);

}
