import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s,Note:c}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Note`,!0),n(e,{children:[t(i.h1,{children:`Advanced Topics`}),`
`,t(`a`,{id:`advanced_features`}),`
`,t(i.p,{children:`This page covers the links you can build to open Cytoscape Web in a given\r
state, and what to do when Cytoscape Web stops working.`}),`
`,t(`a`,{id:`url_parameters`}),`
`,t(i.h2,{children:`URL Query Parameters`}),`
`,t(i.p,{children:`A Cytoscape Web address can open a network, import one from another server,\r
restore part of the screen layout, and offer apps to install. Cytoscape Web\r
reads the parameters once, when the page loads, and then removes them from\r
the address bar. Changing the selection or the panels later does not update\r
the address.`}),`
`,t(i.h3,{children:`Open an NDEx Network`}),`
`,t(i.p,{children:`Put the NDEx network's UUID in the path:`}),`
`,t(i.pre,{children:t(i.code,{children:`https://web.cytoscape.org/0/networks/9a8f5326-aa6e-11ea-aaef-0ac135e8bacf
`})}),`
`,n(i.p,{children:[`If the network is not in your workspace yet, Cytoscape Web fetches it from\r
NDEx and adds it. A private network opens only if you are signed in with an\r
NDEx account that can read it, or if the link carries an NDEx access key\r
(see `,t(i.a,{href:`#all-parameters`,children:t(i.code,{children:`accesskey`})}),`). If NDEx does not answer within 30\r
seconds, or the network does not exist, Cytoscape Web shows an error and opens\r
your workspace without it.`]}),`
`,t(i.h3,{children:`Import a Network from a URL`}),`
`,n(i.p,{children:[`The `,t(i.code,{children:`import`}),` parameter loads a CX2 network from any web address. A tool such\r
as a Jupyter notebook can use it to show its results in Cytoscape Web, as long\r
as it serves the result in CX2 format. For example, if a notebook serves its\r
result at`]}),`
`,t(i.pre,{children:t(i.code,{children:`http://localhost:8080/xyz/mytempresult.cx2
`})}),`
`,t(i.p,{children:`this address opens it in Cytoscape Web:`}),`
`,t(i.pre,{children:t(i.code,{children:`https://web.cytoscape.org/?import=http://localhost:8080/xyz/mytempresult.cx2
`})}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[`The network must be 10 MB or smaller by default. A deployment sets its own\r
limit with `,t(i.code,{children:`maxUrlImportFileSize`}),` in `,t(i.code,{children:`config.json`}),`.`]}),`
`,t(i.li,{children:`The server must allow requests from Cytoscape Web's address (CORS), or the\r
browser blocks the download.`}),`
`,n(i.li,{children:[`Repeat the parameter to import several networks:\r
`,t(i.code,{children:`?import=<url1>&import=<url2>`}),`. One failed import does not stop the others.\r
The last network imported becomes the current network.`]}),`
`,t(i.li,{children:`When the address also names an NDEx network in its path, the imported\r
network becomes the current network, and selection parameters apply to it.`}),`
`]}),`
`,t(i.h3,{children:`Restore the View`}),`
`,n(i.p,{children:[`Further parameters restore the selection, panels and tabs. The share button\r
in the network view (`,t(i.strong,{children:`Share this network (copy URL to clipboard)`}),`) builds\r
such an address for the current network and copies it. It works only for a\r
network saved to NDEx. It includes the current selection when no more than\r
300 nodes or edges are selected. See\r
`,t(i.a,{href:`sharing-and-embedding`,children:`Sharing and Embedding Networks`}),` for sharing links and\r
embedding read-only viewers on other web pages.`]}),`
`,t(i.p,{children:`For example, this address`}),`
`,t(i.pre,{children:t(i.code,{children:`https://web.cytoscape.org/0/networks/9a8f5326-aa6e-11ea-aaef-0ac135e8bacf?selectednodes=41536+41580+41605+41606+41719&selectededges=e42257+e42161+e42160+e42117&left=open&right=closed&bottom=open&activeTableBrowserTab=2
`})}),`
`,n(i.p,{children:[`opens a network with 5 nodes and 4 edges selected in the "Homologous\r
Recombination" cluster, the left and bottom panels open, the right panel\r
closed, and the `,t(i.strong,{children:`Network`}),` tab active in the table panel.`]}),`
`,n(a,{children:[t(i.h3,{children:`Build a Link`}),t(s,{panels:[`renderer`,`url`],height:420}),n(i.p,{children:[`Select nodes or edges in the demo network. The `,t(i.strong,{children:`Link`}),` panel shows the link\r
the share button builds for them, with the `,t(i.code,{children:`selectednodes`}),` and\r
`,t(i.code,{children:`selectededges`}),` parameters filled in.`]})]}),`
`,t(i.h3,{children:`All Parameters`}),`
`,n(i.p,{children:[`Parameter names are case-sensitive. Lists of IDs are separated by spaces,\r
written `,t(i.code,{children:`+`}),` or `,t(i.code,{children:`%20`}),` in an address.`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Parameter`}),t(i.th,{children:`Effect`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`import`})}),t(i.td,{children:`Imports the CX2 network at this URL. Repeatable.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`accesskey`})}),t(i.td,{children:`NDEx access key from an NDEx share link. Opens the private network named in the path without signing in.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`selectednodes`})}),t(i.td,{children:`Selects these node IDs in the current network.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`selectededges`})}),t(i.td,{children:`Selects these edge IDs in the current network.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`left`})}),n(i.td,{children:[t(i.code,{children:`open`}),` or `,t(i.code,{children:`closed`}),`: the left panel (`,t(i.strong,{children:`WORKSPACE`}),`, `,t(i.strong,{children:`STYLE`}),`, `,t(i.strong,{children:`FILTER`}),` tabs).`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`right`})}),n(i.td,{children:[t(i.code,{children:`open`}),` or `,t(i.code,{children:`closed`}),`: the right panel (`,t(i.strong,{children:`Sub Network Viewer`}),` for a hierarchy, and app panels). The panel shows only while it has a tab.`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`bottom`})}),n(i.td,{children:[t(i.code,{children:`open`}),` or `,t(i.code,{children:`closed`}),`: the table panel.`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`activeTableBrowserTab`})}),n(i.td,{children:[`Active tab in the table panel: `,t(i.code,{children:`0`}),` `,t(i.strong,{children:`Nodes`}),`, `,t(i.code,{children:`1`}),` `,t(i.strong,{children:`Edges`}),`, `,t(i.code,{children:`2`}),` Network.`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`activeNetworkViewTab`})}),n(i.td,{children:[`Active tab of the network view, counted from `,t(i.code,{children:`0`}),`, for networks with more than one view. A value that names no tab shows the first tab.`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`activeNetworkView`})}),t(i.td,{children:`ID of the network view to show, such as a subnetwork of a hierarchy.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`selectedSubnetworkNodes`})}),n(i.td,{children:[`Selects these node IDs in the view named by `,t(i.code,{children:`activeNetworkView`}),`.`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`selectedSubnetworkEdges`})}),n(i.td,{children:[`Selects these edge IDs in the view named by `,t(i.code,{children:`activeNetworkView`}),`.`]})]}),n(i.tr,{children:[n(i.td,{children:[t(i.code,{children:`filterFor`}),`, `,t(i.code,{children:`filterBy`}),`, `,t(i.code,{children:`filterRange`})]}),n(i.td,{children:[`Together, set up the checkbox filter of a hierarchy's subnetwork view: `,t(i.code,{children:`filterFor`}),` is `,t(i.code,{children:`node`}),` or `,t(i.code,{children:`edge`}),`, `,t(i.code,{children:`filterBy`}),` a column name, `,t(i.code,{children:`filterRange`}),` a comma-separated list of values to select. All three are required.`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`installApp`})}),t(i.td,{children:`URL of an app manifest or service app to install. Repeatable.`})]})]})]}),`
`,t(i.p,{children:`The access key is kept in memory only, never stored in the browser. After the\r
network has loaded once, it opens without the key.`}),`
`,t(i.h3,{children:`Install an App from a Link`}),`
`,n(i.p,{children:[t(i.code,{children:`installApp`}),` points at an app's manifest or a service app's address. Cytoscape\r
Web fetches each URL and then asks before installing anything: a dialog titled\r
`,t(i.strong,{children:`Install in this browser?`}),` lists the apps. Click `,t(i.strong,{children:`Install`}),` to add them\r
or `,t(i.strong,{children:`Cancel`}),` to skip.`]}),`
`,n(i.ul,{children:[`
`,t(i.li,{children:`An app that loads code into Cytoscape Web is installed only from an\r
approved address. Others are rejected with an error message.`}),`
`,n(i.li,{children:[`A service app that is already installed is not installed again. Cytoscape\r
Web shows `,t(i.strong,{children:`Already installed`}),` instead.`]}),`
`,t(i.li,{children:`For an app you already have, Cytoscape Web keeps the newest version that\r
runs on your Cytoscape Web: a link to a newer version updates it, a link to\r
an older or the same version keeps yours, and a version made for a newer\r
Cytoscape Web never replaces one that runs. If yours cannot run on your\r
Cytoscape Web, a link to a version that can replaces it, even an older one.\r
The dialog says which will happen.`}),`
`]}),`
`,n(i.p,{children:[`See `,t(i.a,{href:`extending`,children:`Extending Cytoscape Web`}),` for apps and service apps.`]}),`
`,t(`a`,{id:`troubleshooting`}),`
`,t(i.h2,{children:`Troubleshooting Cytoscape Web`}),`
`,t(i.p,{children:`If Cytoscape Web stops working normally, try these steps in order.`}),`
`,t(i.h3,{children:`1. Hard Reload`}),`
`,n(i.p,{children:[`Press `,t(i.strong,{children:`Ctrl+Shift+R`}),` (`,t(i.strong,{children:`Cmd+Shift+R`}),` on a Mac), or hold down `,t(i.strong,{children:`Shift`}),` and\r
click the browser's reload button. A hard reload skips the browser's cache and\r
downloads the app's files again.`]}),`
`,t(i.h3,{children:`2. Clear the Browser Cache`}),`
`,n(i.p,{children:[`Clear the browser's cache, then reload Cytoscape Web.\r
`,t(i.a,{href:`https://www.wikihow.com/Clear-Your-Browser%27s-Cache`,children:`This page`}),` describes\r
how in each browser.`]}),`
`,t(i.h3,{children:`3. Clear the Local Cache`}),`
`,n(i.p,{children:[`Choose `,t(i.strong,{children:`Help → Developer → Clear Local Cache`}),`. A dialog titled\r
`,t(i.strong,{children:`Clear Local Cache?`}),` asks you to confirm. Click `,t(i.strong,{children:`Clear Cache`}),` to continue.`]}),`
`,t(i.p,{children:`This deletes everything Cytoscape Web keeps in your browser: every network in\r
the workspace, styles, filters, installed apps, and your\r
settings and preferences. Cytoscape Web then reloads as if you were opening it\r
for the first time, welcome dialog included. Networks saved to NDEx are not\r
affected and can be loaded again, and you stay signed in.`}),`
`,t(c,{severity:`warning`,children:n(i.p,{children:[`Clearing the local cache cannot be undone. Save any network you want to\r
keep to NDEx first, or keep a copy with `,t(i.strong,{children:`Help → Developer → Export Database\r
Snapshot`}),`.`]})}),`
`,t(i.p,{children:`Your other Cytoscape Web tabs, including this manual, release their data and\r
reload too. If another tab is still holding on to some of the data, Cytoscape\r
Web tells you which and waits. Close your other Cytoscape Web tabs: the cache\r
is cleared and Cytoscape Web reloads as soon as they are closed.`}),`
`,n(i.p,{children:[`If Cytoscape Web shows an error page instead of the workspace, or cannot start\r
because this browser holds data from a newer version, the page offers the same\r
clear with the `,t(i.strong,{children:`Clear Cache and Reload Cytoscape`}),` button.`]}),`
`,t(i.h3,{children:`Database Snapshots`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Help → Developer`}),` menu can save and restore everything Cytoscape Web\r
keeps in your browser:`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Export Database Snapshot`}),` downloads it as a JSON file named\r
`,t(i.code,{children:`cyweb-db-snapshot-<version>-<date>.json`}),`. Besides your workspace, it\r
includes your installed apps and Service Apps, the LLM Query provider,\r
endpoint and model, and the app catalog you set in `,t(i.strong,{children:`Manage Apps`}),`. It\r
never includes an API key.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Import Database Snapshot...`}),` asks for a snapshot file and replaces your\r
workspace with its contents. This cannot be undone. The apps in the file\r
are added to the ones you have, and its LLM Query and app catalog settings\r
replace yours.`]}),`
`]}),`
`,t(i.p,{children:`A snapshot is also useful when you report a bug: it lets the developers see\r
the workspace that caused the problem.`}),`
`,t(i.h3,{children:`Report a Bug`}),`
`,n(i.p,{children:[`Cytoscape Web is in active development and may contain bugs. To report one,\r
choose `,t(i.strong,{children:`Help → Report a Bug`}),`. Describe the steps that lead to the problem.\r
The report includes your Cytoscape Web version, operating system and browser\r
automatically.`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=advanced-BqQQfup5.js.map