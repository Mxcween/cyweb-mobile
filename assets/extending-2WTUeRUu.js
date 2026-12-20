import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),n(e,{children:[t(i.h1,{children:`Extending Cytoscape Web`}),`
`,t(`a`,{id:`extending_cytoscape_web`}),`
`,t(i.p,{children:`You can add features to Cytoscape Web in two ways:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Apps`}),` run inside Cytoscape Web. An app can add menu items, panels and\r
dialogs, and can read and change your networks.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Service Apps`}),` are web services on another server. Cytoscape Web sends\r
them network or table data, and applies the result they send back.`]}),`
`]}),`
`,n(i.p,{children:[`You manage both in `,t(i.strong,{children:`Apps → Manage Apps...`}),`. The dialog has two tabs:\r
Apps and Service Apps.`]}),`
`,t(i.h2,{children:`Apps`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Apps`}),` tab lists the apps you can turn on. Each row shows the app's\r
name, version and description. Use the switch at the right of a row to turn\r
an app on or off. An app that is on is marked `,t(i.strong,{children:`active`}),`.`]}),`
`,n(i.p,{children:[`The list starts with the apps that come with the Cytoscape Web you are using,\r
from a catalog it ships with. Each site chooses its own catalog, and it can be\r
empty. `,t(i.strong,{children:`Refresh`}),`, at the bottom of the dialog, loads the catalog again.\r
If it brings a new version of an app that is on, the app keeps running the\r
version it started with, and its row shows that version. Turn the app off and\r
on again, or reload, to run the new one.`]}),`
`,t(i.p,{children:`Apps from the catalog are on when you start Cytoscape Web; you do not have to\r
turn them on. If you turn one off, it stays off in this browser, also after\r
you reload the page or open another workspace.`}),`
`,n(i.p,{children:[`If an app from the catalog cannot be loaded when Cytoscape Web starts, a\r
message at the bottom of the window names the app and the reason, and its row\r
is marked `,t(i.strong,{children:`failed`}),`. Cytoscape Web tries again the next time it starts, so\r
once the app is fixed and your site ships the new version, it runs after a\r
reload without anything from you. If you do not want it tried again, turn it\r
off with its switch, which a failed row keeps.`]}),`
`,t(i.p,{children:`An app made for a newer Cytoscape Web than yours is not started. Its row says\r
which version of Cytoscape Web it needs, and has no switch.`}),`
`,n(i.p,{children:[`Once an app is on, its menu items appear in the Apps menu, above\r
`,t(i.strong,{children:`Manage Apps...`}),`. An app can also add a panel or a dialog of its own.`]}),`
`,t(i.p,{children:`A row can carry other marks:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Mark`}),t(i.th,{children:`Meaning`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`failed`}),n(i.td,{children:[`The app could not be loaded. The reason is shown under the description. Its switch still turns it off. If trying again can help, the row also has a `,t(i.strong,{children:`Retry`}),` button.`]})]}),n(i.tr,{children:[t(i.td,{children:`App Store`}),t(i.td,{children:`You installed the app yourself, from a URL or a link.`})]}),n(i.tr,{children:[t(i.td,{children:`Snapshot`}),t(i.td,{children:`An earlier version of Cytoscape Web installed the app from a workspace you opened from NDEx.`})]}),n(i.tr,{children:[t(i.td,{children:`orphan`}),n(i.td,{children:[`The app is no longer in the catalog. Turn it off, then click the trash icon (`,t(i.strong,{children:`Remove orphan app`}),`) to remove it.`]})]})]})]}),`
`,t(i.h3,{children:`Installing an App from a URL`}),`
`,n(i.ol,{children:[`
`,n(i.li,{children:[`Open `,t(i.strong,{children:`Apps → Manage Apps...`}),`.`]}),`
`,n(i.li,{children:[`Under `,t(i.strong,{children:`Install from URL`}),`, above the tabs, paste the app's manifest URL\r
into `,t(i.strong,{children:`App manifest or service URL`}),`. This is a `,t(i.code,{children:`.json`}),` address, not the\r
address of a `,t(i.code,{children:`remoteEntry.js`}),` file.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Install`}),`.`]}),`
`]}),`
`,n(i.p,{children:[`The app is added to the list turned off. Turn it on with its switch. If you\r
already have the app, the version you end up with follows the same rule as\r
for a link (see `,t(i.a,{href:`#installing-from-a-link`,children:`Installing from a Link`}),`): when the\r
URL's version replaces yours, an app that was on stays on; when yours is\r
kept, a message under the field says so. An app made for a newer Cytoscape\r
Web than yours is not installed: the field says "The app is not compatible\r
with this host version".`]}),`
`,n(i.p,{children:[`Cytoscape Web installs apps only from the Cytoscape App Store's servers\r
(`,t(i.code,{children:`https://apps.cytoscape.org`}),`). An app from any other address is refused\r
with the message "The app URL is not from an allowed origin".`]}),`
`,n(i.p,{children:[`To remove an app you installed, click `,t(i.strong,{children:`More options`}),` (the three dots) on\r
its row, then `,t(i.strong,{children:`Uninstall`}),`, and confirm. Apps that ship in the catalog\r
cannot be uninstalled; turn them off instead.`]}),`
`,t(i.h3,{children:`Installing from a Link`}),`
`,n(i.p,{children:[`A link to Cytoscape Web can install apps when it opens. Such a link carries\r
one or more `,t(i.code,{children:`installApp`}),` parameters, each holding the URL of an app or a\r
Service App:`]}),`
`,t(i.pre,{children:t(i.code,{children:`https://web.cytoscape.org/?installApp=<app or service URL>
`})}),`
`,n(i.p,{children:[`Nothing is installed until you agree. Cytoscape Web shows the dialog\r
`,t(i.strong,{children:`Install in this browser?`}),`, which lists each app's name, kind (`,t(i.strong,{children:`App`}),`\r
or `,t(i.strong,{children:`Service`}),`), version, author, description and URL. Click Install to\r
add all of them, or `,t(i.strong,{children:`Cancel`}),` to add none. Apps installed this way are\r
turned on.`]}),`
`,t(i.p,{children:`If you already have the app, Cytoscape Web keeps the newest version that runs\r
on your Cytoscape Web. It first sets aside a version made for a newer\r
Cytoscape Web than yours, then compares versions part by part, so 3.2.0 is\r
newer than 3.1.23:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[`A link to a `,t(i.strong,{children:`newer`}),` version that runs here updates the app. The dialog\r
says, for example, "Updates the installed version 1.0.0 to 1.1.0", and the\r
new version replaces the old one at once, without a reload.`]}),`
`,n(i.li,{children:[`A link to an `,t(i.strong,{children:`older`}),` version, or the same one, keeps the version you have.\r
The dialog says so, and the app is turned on if it was off.`]}),`
`,t(i.li,{children:`A link to a version made for a newer Cytoscape Web than yours keeps the\r
version you have, and the dialog says which Cytoscape Web it needs.`}),`
`,t(i.li,{children:`If the version you have cannot run on your Cytoscape Web, a link to one that\r
can replaces it, even an older one. The dialog says so.`}),`
`]}),`
`,t(i.p,{children:`If you do not have the app yet and the link's version is made for a newer\r
Cytoscape Web, it is added turned off, without a switch; its row says which\r
version it needs.`}),`
`,t(i.p,{children:`The same rule decides between an app you installed from a link and the same\r
app in the catalog: if the catalog later ships a newer version that runs on\r
your Cytoscape Web, it replaces yours the next time Cytoscape Web starts.`}),`
`,t(i.p,{children:`Only install apps from sources you trust. If a Service App in the link is\r
already installed, Cytoscape Web skips it and says "Already installed".`}),`
`,t(i.h3,{children:`Using a Different App Catalog`}),`
`,n(i.p,{children:[t(i.strong,{children:`Advanced`}),`, at the bottom of the Apps tab, is for developers. It\r
replaces the catalog with one you supply:`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Custom manifest URL`}),` — type the catalog's URL and click `,t(i.strong,{children:`Apply`}),`.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Upload manifest file`}),` — the upload icon loads a catalog from a `,t(i.code,{children:`.json`}),`\r
file on your computer.`]}),`
`]}),`
`,n(i.p,{children:[`The link above the URL field shows the current catalog; click it to view its\r
contents. `,t(i.strong,{children:`Reset to default`}),` (the × icon) returns to the built-in catalog.`]}),`
`,t(`a`,{id:`service_apps`}),`
`,t(i.h2,{children:`Service Apps`}),`
`,t(i.p,{children:`A Service App runs on a remote server. When you run it, Cytoscape Web sends\r
the server data from your network, such as the whole network or some table\r
columns. Use only services you trust with your data.`}),`
`,t(i.p,{children:`To add a Service App:`}),`
`,n(i.ol,{children:[`
`,n(i.li,{children:[`Open `,t(i.strong,{children:`Apps → Manage Apps...`}),`.`]}),`
`,n(i.li,{children:[`Under `,t(i.strong,{children:`Install from URL`}),`, above the tabs, paste the service's URL into\r
`,t(i.strong,{children:`App manifest or service URL`}),`.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Install`}),`. Cytoscape Web recognizes a Service App and switches to\r
the `,t(i.strong,{children:`Service Apps`}),` tab, which lists it.`]}),`
`]}),`
`,n(i.p,{children:[`For example, this URL adds the `,t(i.strong,{children:`Update tables example`}),` Service App:`]}),`
`,t(i.pre,{children:t(i.code,{children:`https://cd.ndexbio.org/cy/cytocontainer/v1/updatetablesexample
`})}),`
`,n(i.p,{children:[`When no Service App is registered yet, the tab offers\r
`,t(i.strong,{children:`Add Example Services`}),`. It adds three: Update tables example,\r
`,t(i.strong,{children:`g:Profiler Enrichment`}),` and `,t(i.strong,{children:`IQuery Enrichment`}),`.`]}),`
`,n(i.p,{children:[`Each registered Service App is listed with its name, endpoint URL and\r
description. The refresh icon reloads a service's definition from its\r
server; `,t(i.strong,{children:`Refresh all`}),` reloads every one. The trash icon removes the\r
service.`]}),`
`,t(i.h3,{children:`Where a Service App Appears`}),`
`,n(i.p,{children:[`The service decides which menu its item goes in: `,t(i.strong,{children:`Data`}),`, `,t(i.strong,{children:`Edit`}),`,\r
`,t(i.strong,{children:`Layout`}),`, `,t(i.strong,{children:`Analysis`}),`, `,t(i.strong,{children:`Tools`}),`, `,t(i.strong,{children:`Apps`}),` or `,t(i.strong,{children:`Help`}),`, possibly inside a\r
submenu. A service that names any other menu goes in the Apps menu, and\r
the Service Apps tab shows a warning when you add it.`]}),`
`,n(i.p,{children:[`For example, Update tables example appears as\r
`,t(i.strong,{children:`Tools → Example Service App → Update tables example`}),`.`]}),`
`,t(i.h3,{children:`Running a Service App`}),`
`,t(i.p,{children:`Choosing a Service App's menu item opens a dialog with the service's name\r
and, depending on the service:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Input Columns`}),` — the table columns to send.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Parameters`}),` — the settings the service accepts.`]}),`
`]}),`
`,n(i.p,{children:[`Click `,t(i.strong,{children:`Submit`}),` to run it, or `,t(i.strong,{children:`Cancel`}),` to close the dialog. The Submit button is\r
inactive when the service cannot run: no network is open, the network has\r
no column of the type the service needs, or a parameter value is invalid.\r
Hover over it to see why.`]}),`
`,n(i.p,{children:[`While the service runs, a `,t(i.strong,{children:`Running Remote Service...`}),` dialog shows its\r
progress. Depending on the service, the result can add new networks, add or\r
update table columns, change the selection, move nodes, update the network,\r
or open a web page.`]}),`
`,t(`a`,{id:`community`}),`
`,t(i.h2,{children:`Community Service Apps`}),`
`,n(i.p,{children:[`These Service Apps can be added by URL. Both need a network with a node\r
table column holding a space-separated list of gene symbols. Both appear\r
under `,t(i.strong,{children:`Apps → Run Functional Enrichment`}),`.`]}),`
`,n(i.p,{children:[t(i.strong,{children:`g:Profiler Enrichment`}),` tests a gene set against biological databases for\r
significantly enriched pathways.`]}),`
`,t(i.pre,{children:t(i.code,{children:`https://cd.ndexbio.org/cy/cytocontainer/v1/gprofilerenrichment
`})}),`
`,n(i.p,{children:[t(i.strong,{children:`IQuery Enrichment`}),` searches NDEx IQuery for pathways that match the gene\r
set.`]}),`
`,t(i.pre,{children:t(i.code,{children:`https://cd.ndexbio.org/cy/cytocontainer/v1/iqueryenrichment
`})}),`
`,t(i.h2,{children:`Keeping Your Apps`}),`
`,n(i.p,{children:[`Your apps and Service Apps, and which apps are on, are saved in this browser,\r
apart from your workspace. Opening another workspace, including one from NDEx,\r
does not change them: a workspace someone shares with you cannot install apps\r
or turn yours on or off. `,t(i.strong,{children:`Help → Developer → Clear Local Cache`}),` removes them.`]}),`
`,n(i.p,{children:[`A workspace you save to NDEx with `,t(i.strong,{children:`Data → Save Workspace As...`}),` does not\r
include your apps or Service Apps. To keep them with your other local data,\r
use `,t(i.strong,{children:`Help → Developer → Export Database Snapshot`}),` (see\r
`,t(i.a,{href:`advanced`,children:`Advanced Topics`}),`). See `,t(i.a,{href:`creating-networks`,children:`Creating Networks`}),` for\r
saving to NDEx.`]}),`
`,t(`a`,{id:`developers`}),`
`,t(i.h2,{children:`For Developers`}),`
`,n(a,{children:[t(i.h3,{children:`Try the App API`}),n(i.p,{children:[`Apps work with networks through the App API: the same functions are on\r
`,t(i.code,{children:`window.CyWebApi`}),` in the browser, and in the `,t(i.code,{children:`cyweb/`}),` modules for apps. Each\r
button below runs the code shown under it on the demo network and prints the\r
result.`]}),t(s,{panels:[`renderer`,`api`]})]}),`
`,n(i.p,{children:[`Every function returns a result object: `,t(i.code,{children:`{ success: true, data }`}),`, or\r
`,t(i.code,{children:`{ success: false, error }`}),` with a code and message. Functions never throw.`]}),`
`,t(`a`,{id:`writing_apps`}),`
`,t(i.h3,{children:`Writing Apps`}),`
`,t(i.p,{children:`Apps are JavaScript or TypeScript modules that Cytoscape Web loads with\r
Module Federation. They work through the Cytoscape Web App API.`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[`Start at\r
`,t(i.a,{href:`https://github.com/cytoscape/cytoscape-web-app-examples`,children:`cytoscape-web-app-examples`}),`.\r
It has the developer guides, the example apps and the\r
`,t(i.code,{children:`npm create cytoscape-app`}),` starter template.`]}),`
`,n(i.li,{children:[`The API's types are published as\r
`,t(i.a,{href:`https://www.npmjs.com/package/@cytoscape-web/api-types`,children:t(i.code,{children:`@cytoscape-web/api-types`})}),`.\r
The App API is at 1.0 beta and may change before 1.0.`]}),`
`,n(i.li,{children:[`Scripts that are not apps, such as browser extensions, reach the same API\r
through `,t(i.code,{children:`window.CyWebApi`}),`.`]}),`
`]}),`
`,t(`a`,{id:`writing_service_apps`}),`
`,t(i.h3,{children:`Writing Service Apps`}),`
`,n(i.p,{children:[`A Service App is a REST service. See the\r
`,t(i.a,{href:`https://github.com/cytoscape/cytoscape-web/wiki/Specification-for-Service-App-in-Cytoscape-Web-%28draft-v2%29`,children:`Service App specification`}),`.\r
The service's `,t(i.code,{children:`cyWebMenuItem`}),` sets where its menu item appears: `,t(i.code,{children:`root`}),` names\r
the top menu, and `,t(i.code,{children:`path`}),` the submenus and the item itself.`]}),`
`,n(i.p,{children:[`When a service returns node positions with `,t(i.code,{children:`updateLayouts`}),`, Cytoscape Web\r
applies them to the network the service was run on. If a layout is already\r
running, the positions wait their turn. Later actions in the same response\r
run after the positions have been processed. If that network is deleted before\r
the service finishes, the updates to it are skipped with a warning; new\r
networks and URLs the service returns still open.`]}),`
`,t(i.p,{children:`These example services can be used for testing or as a reference:`}),`
`,n(i.ol,{children:[`
`,n(i.li,{children:[`
`,t(i.p,{children:`Add Network`}),`
`,t(i.pre,{children:t(i.code,{children:`https://cd.ndexbio.org/cy/cytocontainer/v1/addnetworksexample
`})}),`
`]}),`
`,n(i.li,{children:[`
`,t(i.p,{children:`Open URL`}),`
`,t(i.pre,{children:t(i.code,{children:`https://cd.ndexbio.org/cy/cytocontainer/v1/openurlexample
`})}),`
`]}),`
`,n(i.li,{children:[`
`,t(i.p,{children:`Update Layout`}),`
`,t(i.pre,{children:t(i.code,{children:`https://cd.ndexbio.org/cy/cytocontainer/v1/updatelayoutsexample
`})}),`
`]}),`
`,n(i.li,{children:[`
`,t(i.p,{children:`Update Network`}),`
`,t(i.pre,{children:t(i.code,{children:`https://cd.ndexbio.org/cy/cytocontainer/v1/updatenetworkexample
`})}),`
`]}),`
`,n(i.li,{children:[`
`,t(i.p,{children:`Update Selection`}),`
`,t(i.pre,{children:t(i.code,{children:`https://cd.ndexbio.org/cy/cytocontainer/v1/updateselectionexample
`})}),`
`]}),`
`,n(i.li,{children:[`
`,t(i.p,{children:`Update Tables`}),`
`,t(i.pre,{children:t(i.code,{children:`https://cd.ndexbio.org/cy/cytocontainer/v1/updatetablesexample
`})}),`
`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=extending-2WTUeRUu.js.map