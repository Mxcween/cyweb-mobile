import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s,Note:c,Steps:l,UiIcon:u}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Note`,!0),l||o(`Steps`,!0),u||o(`UiIcon`,!0),n(e,{children:[t(i.h1,{children:`Creating and Saving Networks`}),`
`,t(`a`,{id:`creating_networks`}),`
`,t(i.p,{children:`You can bring a network into Cytoscape Web in several ways:`}),`
`,n(i.ol,{children:[`
`,n(i.li,{children:[`Open networks from the `,t(i.a,{href:`https://www.ndexbio.org`,children:`Network Data Exchange (NDEx)`}),`.`]}),`
`,t(i.li,{children:`Open the sample networks.`}),`
`,t(i.li,{children:`Import a file from your computer: a CX2 network file, a SIF file, or a\r
delimited text table.`}),`
`,t(i.li,{children:`Open a link that names a network, or a CX2 file on the web.`}),`
`]}),`
`,t(i.p,{children:`Every network you open goes into your workspace. The workspace lives in\r
this browser's local database, so it is still there when you close the tab and\r
come back. It is not shared between browsers or computers. To keep a copy\r
elsewhere, save networks or the whole workspace to NDEx, or download a network\r
file.`}),`
`,n(i.p,{children:[`When the workspace is empty, the network area offers three buttons:\r
`,t(i.strong,{children:`Open Sample Networks`}),`, `,t(i.strong,{children:`Import from file`}),` and `,t(i.strong,{children:`Load from NDEx`}),`. They do\r
the same as the matching `,t(i.strong,{children:`Data`}),` menu items described below.`]}),`
`,t(`a`,{id:`open_network_from_ndex`}),`
`,t(i.h2,{children:`Open Network from NDEx`}),`
`,t(i.p,{children:`NDEx is an open-source repository where scientists and organizations share,\r
store and publish biological networks.`}),`
`,n(i.p,{children:[`Choose `,t(i.strong,{children:`Data → Open Network(s) from NDEx...`}),` to open the\r
`,t(i.strong,{children:`NDEx - Network Browser`}),` window.`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[`The window opens on `,t(i.strong,{children:`Latest Networks`}),`: the public networks most recently\r
modified on NDEx.`]}),`
`,n(i.li,{children:[`To search, type one or more terms (for example `,t(i.em,{children:`BRCA1`}),` or `,t(i.em,{children:`apoptosis`}),`) in the\r
`,t(i.strong,{children:`Search NDEx`}),` box and press Enter or click the search button\r
`,t(u,{name:`ndex-search`,label:`search`}),`. Results are ranked\r
by relevance, and the number of matches appears next to `,t(i.strong,{children:`Results`}),`.`]}),`
`,n(i.li,{children:[`If you are signed in, one list holds public networks together with your own\r
private networks and networks shared with you. Check `,t(i.strong,{children:`Only mine`}),` to show\r
only the networks you own.`]}),`
`,n(i.li,{children:[`The list shows the first page of results. Click `,t(i.strong,{children:`Load more`}),` at the bottom\r
to add the next page.`]}),`
`,n(i.li,{children:[`The table lists each network's `,t(i.strong,{children:`Owner`}),`, `,t(i.strong,{children:`Visibility`}),`, `,t(i.strong,{children:`Nodes`}),`,\r
`,t(i.strong,{children:`Edges`}),` and `,t(i.strong,{children:`Last modified`}),` date.`]}),`
`,n(i.li,{children:[`Folders appear under `,t(i.strong,{children:`Folders`}),`, above the networks. Click a folder to open\r
it. The path at the top of the list shows where you are; click a part of the\r
path to go back up. A shortcut opens the folder or network it points to. A\r
shortcut whose target is in the trash or deleted is grayed out.`]}),`
`,t(i.li,{children:`Grayed-out networks cannot be opened. Point at one to see why: it is already\r
in your workspace, it is a collection (Cytoscape Web cannot open\r
collections), or it is too large to load.`}),`
`,n(i.li,{children:[`Check the box next to each network you want, then click the `,t(i.strong,{children:`Open`}),` button\r
in the bottom right corner. The button shows how many networks you selected.`]}),`
`]}),`
`,n(i.p,{children:[`You can also search NDEx from the search box in the top bar. Choose `,t(i.strong,{children:`NDEx`}),`\r
as the search target and submit a query. The NDEx - Network Browser opens with\r
your query already run.`]}),`
`,t(c,{children:n(i.p,{children:[t(i.strong,{children:`Data → Open Sample Networks`}),` adds a set of example networks from NDEx to\r
your workspace and shows the first one. It needs a connection to NDEx; if\r
NDEx cannot be reached, an error message appears and the workspace is left\r
unchanged.`]})}),`
`,t(i.h3,{children:`Links to NDEx Networks`}),`
`,n(i.p,{children:[`The address of a network in Cytoscape Web ends in `,t(i.code,{children:`/networks/`}),` followed by the\r
network's NDEx UUID. Opening such a link adds the network to the workspace in\r
this browser and shows it. If the network is already in the workspace, it is\r
shown from there.`]}),`
`,n(i.p,{children:[`A private NDEx network can be shared with an NDEx share link, which carries an\r
access key. Add the key to the Cytoscape Web address as\r
`,t(i.code,{children:`?accesskey=`}),` followed by the key to open the network without signing in.\r
Cytoscape Web keeps the key in memory only and never stores it.`]}),`
`,n(i.p,{children:[`To copy a link to the network you are viewing, use the share button in the\r
network view, or `,t(i.strong,{children:`Share Network (Copy URL to Clipboard)`}),` in the network's ⋮\r
menu in the `,t(i.strong,{children:`WORKSPACE`}),` panel. The link also restores the current selection.\r
Only networks saved to NDEx have a shareable link; save a local network to\r
NDEx first.`]}),`
`,t(`a`,{id:`open_workspace_from_ndex`}),`
`,t(i.h2,{children:`Open Workspace from NDEx`}),`
`,n(i.p,{children:[`A Cytoscape Web workspace is comparable to a session in Cytoscape desktop.\r
You can save a workspace to your NDEx account and open it again later, in any\r
browser. This requires signing in to NDEx; see the\r
`,t(i.a,{href:`quick-tour`,children:`Quick Tour`}),`.`]}),`
`,n(i.p,{children:[`To open a saved workspace, choose `,t(i.strong,{children:`Data → Open Workspace from NDEx...`}),`:`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[`The `,t(i.strong,{children:`My Workspaces`}),` window lists the workspaces stored in your NDEx\r
account, with their `,t(i.strong,{children:`Number of Networks`}),`, `,t(i.strong,{children:`Creation Time`}),` and\r
`,t(i.strong,{children:`Modification Time`}),`.`]}),`
`]}),`
`,t(i.p,{children:t(i.img,{src:`manual-assets/Creating_networks/my_workspaces.jpg`,alt:`My Workspaces window`})}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[`Check the workspace you want and click `,t(i.strong,{children:`Open Workspace`}),`.`]}),`
`,t(i.li,{children:`A confirmation asks you to proceed. Opening a workspace replaces all the\r
networks in your current workspace and cannot be undone. Save anything you\r
want to keep first.`}),`
`,n(i.li,{children:[`Your styles are replaced too. A workspace on NDEx does not store styles of\r
its own: each network brings back the style it was saved with. Styles no\r
saved network uses are lost; to keep one, make a network use it and save\r
that network first, or add it to your `,t(i.strong,{children:`Favorites`}),`. Favorites and presets\r
you changed are kept: they belong to this browser, not to the workspace. A\r
network saved with another version of such a style gets a style of its own,\r
such as "Minimal 2", so it keeps the look it was saved with.`]}),`
`,t(i.li,{children:`Cytoscape Web clears its local database, loads the workspace and reloads\r
the page. Your installed apps and Service Apps, and which apps are on, stay\r
as they were: opening a workspace never installs the apps it lists.`}),`
`,n(i.li,{children:[t(i.strong,{children:`Delete Workspace`}),` removes the selected workspace from NDEx, after a\r
confirmation.`]}),`
`]}),`
`,t(`a`,{id:`import_networks_from_file`}),`
`,t(i.h2,{children:`Import Network from File`}),`
`,n(i.p,{children:[`Choose `,t(i.strong,{children:`Data → Import → Network from File...`}),` to open the\r
`,t(i.strong,{children:`Upload network file`}),` window. Drag a file onto it, or click `,t(i.strong,{children:`Browse`}),` to\r
choose one. One file at a time. A CX2 file opens within the same\r
`,t(i.a,{href:`workspace-panels#network-size-limits`,children:`size limits`}),` as a network from NDEx;\r
any other file must be under 5 MB.`]}),`
`,t(i.p,{children:`Supported file types:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Extension`}),t(i.th,{children:`Format`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`.cx2`})}),n(i.td,{children:[t(i.a,{href:`https://cytoscape.org/cx/cx2/specification/cytoscape-exchange-format-specification-(version-2)/`,children:`CX2 JSON`}),`, the format NDEx uses. Opens directly, with its style and layout.`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`.sif`})}),n(i.td,{children:[t(i.a,{href:`https://manual.cytoscape.org/en/stable/Supported_Network_File_Formats.html#sif-format`,children:`Simple Interaction Format`}),`. Opens directly, without a layout.`]})]}),n(i.tr,{children:[n(i.td,{children:[t(i.code,{children:`.csv`}),`, `,t(i.code,{children:`.tsv`}),`, `,t(i.code,{children:`.txt`})]}),t(i.td,{children:`Delimited text table. Opens the column editor described below.`})]})]})]}),`
`,n(i.p,{children:[`Microsoft Excel files are not supported; save the sheet as CSV first. The older\r
CX format (`,t(i.code,{children:`.cx`}),`) is not supported either.`]}),`
`,n(i.p,{children:[`A CX2 file is checked before it opens. If it is not valid CX2, an error message\r
explains what is wrong. A network imported from a file is `,t(i.em,{children:`local`}),`: it exists\r
only in your workspace until you save it to NDEx.`]}),`
`,t(i.p,{children:t(i.em,{children:`HINT:`})}),`
`,n(i.ul,{children:[`
`,t(i.li,{children:n(i.em,{children:[`Cytoscape desktop exports CX2 files with `,t(i.strong,{children:`File → Export → Network to\r
File...`}),`. See\r
`,t(i.a,{href:`https://manual.cytoscape.org/en/stable/Export_Your_Data.html#network`,children:`Export Your Data`}),`\r
in the Cytoscape manual.`]})}),`
`,t(i.li,{children:n(i.em,{children:[`The `,t(i.a,{href:`https://ndex2.readthedocs.io/en/latest/index.html`,children:`NDEx2 Python Client`}),`\r
can write CX2 files.`]})}),`
`,t(i.li,{children:n(i.em,{children:[`Cytoscape Web downloads any network as a CX2 file; see\r
`,t(i.a,{href:`#download_cx2_file`,children:`Download Network File`}),`.`]})}),`
`]}),`
`,t(i.h3,{children:`Import a Network from a Table`}),`
`,t(i.p,{children:`A table file describes a network one edge per row. You choose which columns\r
hold the source and target nodes; every other column can become node or edge\r
data.`}),`
`,t(i.p,{children:`The following is a sample network table:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`source`}),t(i.th,{children:`target`}),t(i.th,{children:`interaction`}),t(i.th,{children:`boolean data`}),t(i.th,{children:`string data`}),t(i.th,{children:`floating point data`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`YJR022W`}),t(i.td,{children:`YNR053C`}),t(i.td,{children:`pp`}),t(i.td,{children:`TRUE`}),t(i.td,{children:`abcd12371`}),t(i.td,{children:`1.2344543`})]}),n(i.tr,{children:[t(i.td,{children:`YER116C`}),t(i.td,{children:`YDL013W`}),t(i.td,{children:`pp`}),t(i.td,{children:`TRUE`}),t(i.td,{children:`abcd12372`}),t(i.td,{children:`1.2344543`})]}),n(i.tr,{children:[t(i.td,{children:`YNL307C`}),t(i.td,{children:`YAL038W`}),t(i.td,{children:`pp`}),t(i.td,{children:`FALSE`}),t(i.td,{children:`abcd12373`}),t(i.td,{children:`1.2344543`})]}),n(i.tr,{children:[t(i.td,{children:`YNL216W`}),t(i.td,{children:`YCR012W`}),t(i.td,{children:`pd`}),t(i.td,{children:`TRUE`}),t(i.td,{children:`abcd12374`}),t(i.td,{children:`1.2344543`})]}),n(i.tr,{children:[t(i.td,{children:`YNL216W`}),t(i.td,{children:`YGR254W`}),t(i.td,{children:`pd`}),t(i.td,{children:`TRUE`}),t(i.td,{children:`abcd12375`}),t(i.td,{children:`1.2344543`})]})]})]}),`
`,t(i.p,{children:`The interaction column is optional. A minimal network table has two columns:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`source`}),t(i.th,{children:`target`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`YJR022W`}),t(i.td,{children:`YNR053C`})]}),n(i.tr,{children:[t(i.td,{children:`YER116C`}),t(i.td,{children:`YDL013W`})]}),n(i.tr,{children:[t(i.td,{children:`YNL307C`}),t(i.td,{children:`YAL038W`})]})]})]}),`
`,t(i.p,{children:`A table may hold columns you do not want; you can leave them out.`}),`
`,t(l,{sequence:`network-from-table`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Choose `,t(i.strong,{children:`Data → Import → Network from File...`}),`.`]}),`
`,n(i.li,{children:[`In `,t(i.strong,{children:`Upload network file`}),`, click `,t(i.strong,{children:`Browse`}),` or drag the table file onto\r
the window.`]}),`
`,n(i.li,{children:[`The `,t(i.strong,{children:`Edit Column Definitions`}),` window opens with a preview of the table.\r
Every column starts as an `,t(i.strong,{children:`Edge attribute`}),`, with a data type guessed\r
from its values (empty or space-only cells do not count). The `,t(i.strong,{children:`Network name`}),` box starts with the file name;\r
change it if you like.`]}),`
`,n(i.li,{children:[`Click the header of the column that names each edge's source node. Under\r
`,t(i.strong,{children:`Meaning`}),`, choose `,t(i.strong,{children:`Source node`}),`.`]}),`
`,n(i.li,{children:[`Click the header of the target column and choose `,t(i.strong,{children:`Target node`}),`.`]}),`
`,n(i.li,{children:[`If a column holds the edge type, such as `,t(i.em,{children:`pp`}),`, choose `,t(i.strong,{children:`Interaction\r
type`}),` for it. This is optional.`]}),`
`,n(i.li,{children:[`For each other column, choose its Meaning and check its `,t(i.strong,{children:`Data Type`}),`.\r
Both are described below.`]}),`
`,t(i.li,{children:`Check the preview. Values that do not match a column's data type are\r
shown in red, and the header shows how many there are.`}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Confirm`}),`. It stays inactive until every imported value matches\r
its type and at least one column is a source or target node.`]}),`
`,n(i.li,{children:[`The new network opens, and its row is added to the `,t(i.strong,{children:`WORKSPACE`}),` panel.`]}),`
`]})}),`
`,n(i.p,{children:[t(i.strong,{children:`Meaning`}),` is one of:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Meaning`}),t(i.th,{children:`Description`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Source node and Target node`}),t(i.td,{children:`The columns that name the two ends of each edge. Only one column can have each meaning.`})]}),n(i.tr,{children:[t(i.td,{children:`Interaction type`}),n(i.td,{children:[`The edge type, such as `,t(i.em,{children:`pp`}),`. Only one column can have this meaning.`]})]}),n(i.tr,{children:[t(i.td,{children:`Source node attribute and Target node attribute`}),t(i.td,{children:`Data about the source or target node of the row.`})]}),n(i.tr,{children:[t(i.td,{children:`Edge attribute`}),t(i.td,{children:`Data about the edge.`})]}),n(i.tr,{children:[n(i.td,{children:[t(u,{name:`not-imported`,label:`not imported`}),` Not imported`]}),t(i.td,{children:`The column is left out.`})]})]})]}),`
`,n(i.p,{children:[t(i.strong,{children:`Data Type`}),` is `,t(i.strong,{children:`String`}),`, `,t(i.strong,{children:`Integer`}),`, `,t(i.strong,{children:`Long integer`}),`, `,t(i.strong,{children:`Double`}),`,\r
`,t(i.strong,{children:`Boolean`}),`, or a list of one of these. For a list, set the `,t(i.strong,{children:`List\r
Delimiter`}),` that separates the items in each cell. Source and target node\r
columns must be String, Integer or Long integer.`]}),`
`,n(i.p,{children:[t(i.strong,{children:`Select All`}),` marks every column for import. `,t(i.strong,{children:`Select None`}),` marks every\r
column Not imported.`]}),`
`,n(i.p,{children:[`Column names are compared ignoring case, as in Cytoscape Desktop, so `,t(i.code,{children:`Name`}),`\r
and `,t(i.code,{children:`name`}),` become one column. The first keeps its spelling and type, and the\r
last value in each row wins. If the types differ and a value would be written,\r
the import stops and nothing is created. A `,t(i.code,{children:`.cx2`}),` file merges the same way.`]}),`
`,t(i.h3,{children:`Import a List of Nodes Without Edges`}),`
`,t(i.p,{children:`Assign only a Source node (or only a Target node) column. The network\r
then has one node per distinct value and no edges.`}),`
`,t(`a`,{id:`advanced_settings`}),`
`,t(i.h3,{children:`Advanced Settings`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Advanced Settings`}),` button in the Edit Column Definitions window\r
controls how the file is read. The preview updates as you change them.`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Setting`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`File Delimiter`}),n(i.td,{children:[`The character between columns: `,t(i.strong,{children:`Auto-detect`}),` (the default), `,t(i.strong,{children:`Comma (,)`}),`, `,t(i.strong,{children:`Semicolon (;)`}),`, `,t(i.strong,{children:`Pipe (|)`}),`, `,t(i.strong,{children:`Tab`}),`, `,t(i.strong,{children:`Space`}),`, or `,t(i.strong,{children:`Custom`}),` (any single character).`]})]}),n(i.tr,{children:[t(i.td,{children:`Decimal Delimiter`}),n(i.td,{children:[`The decimal mark in numbers: `,t(i.strong,{children:`Dot (e.g. 1.23)`}),`, `,t(i.strong,{children:`Comma (e.g. 1,23)`}),`, or Custom.`]})]}),n(i.tr,{children:[t(i.td,{children:`Use first row as column names`}),t(i.td,{children:`On: the first row names the columns. Off: the first row is data.`})]}),n(i.tr,{children:[t(i.td,{children:`Skip first N lines`}),t(i.td,{children:`The number of lines at the top of the file to ignore, such as comment lines.`})]})]})]}),`
`,n(i.p,{children:[`To add columns from a table to a network that already exists, use\r
`,t(i.strong,{children:`Data → Import → Table from File...`}),`; see\r
`,t(i.a,{href:`node-and-edge-column-data`,children:`Node and Edge Column Data`}),`.`]}),`
`,t(i.h2,{children:`Add Nodes and Edges by Hand`}),`
`,n(i.p,{children:[`You can build or extend a network directly in the network view. To start from\r
nothing, choose `,t(i.strong,{children:`Data → New Network → Empty`}),` first. It adds a network with no\r
nodes or edges to your workspace and opens it. The network is named `,t(i.em,{children:`Network`}),`,\r
or `,t(i.em,{children:`Network 1`}),`, `,t(i.em,{children:`Network 2`}),` and so on if that name is taken, and uses the\r
`,t(i.strong,{children:`Minimal`}),` style. It is local until you save it to NDEx.`]}),`
`,t(a,{children:t(s,{panels:[`renderer`,`table`]})}),`
`,n(i.ol,{children:[`
`,n(i.li,{children:[`Right-click empty space and choose `,t(i.strong,{children:`Create Node`}),`. The node appears where\r
you clicked, and a row appears in the table.`]}),`
`,n(i.li,{children:[`Right-click a node and choose `,t(i.strong,{children:`Create Edge from this Node`}),`, then click a\r
second node. Press Esc to cancel instead.`]}),`
`,n(i.li,{children:[`Use `,t(i.strong,{children:`Edit → Undo`}),` to start over.`]}),`
`]}),`
`,t(a,{children:n(i.p,{children:[`In the demo, `,t(i.strong,{children:`Reset`}),` also starts over.`]})}),`
`,n(i.p,{children:[t(i.strong,{children:`Edit → Create Node`}),` and `,t(i.strong,{children:`Edit → Create Edge`}),` in the menu bar do the same.\r
See `,t(i.a,{href:`menus#edit`,children:`Edit`}),` in Menus and Toolbar.`]}),`
`,t(i.h2,{children:`Import a Network from a URL`}),`
`,n(i.p,{children:[`Add `,t(i.code,{children:`?import=`}),` and the address of a CX2 file to the Cytoscape Web address to\r
open that file on load. Repeat the parameter to open several files; the last\r
one becomes the current network. Each file must be 10 MB or less by default\r
(a deployment changes this with `,t(i.code,{children:`maxUrlImportFileSize`}),` in `,t(i.code,{children:`config.json`}),`), and\r
the server that hosts it must allow the browser to fetch it. A network opened this\r
way is local, like an imported file.`]}),`
`,t(i.h2,{children:`Create a Network from the Selection`}),`
`,n(i.p,{children:[`Select nodes, and edges if you want, in the network view, then choose one of\r
the `,t(i.strong,{children:`Data → New Network`}),` items:`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`From Selected Nodes, All Edges`}),` — the selected nodes and every edge\r
between them. The edge selection is ignored.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`From Selected Nodes, Selected Edges`}),` — the selected nodes and only the\r
selected edges. The nodes at both ends of a selected edge are added too, so\r
selecting edges alone is enough.`]}),`
`]}),`
`,n(i.p,{children:[`The new network opens and is added to the `,t(i.strong,{children:`WORKSPACE`}),` panel, named after the\r
current network followed by a number, such as `,t(i.em,{children:`Galactose(1)`}),`. It keeps the\r
node positions, all node and edge columns, and the network's style bypasses,\r
and it uses the same style as the current network. Nothing is selected in it. Like a duplicate, it is\r
local until you save it to NDEx, and the current network does not change.`]}),`
`,t(i.p,{children:`These items use the selection in the main network view. In a hierarchy, they\r
are unavailable while a subsystem's network is the active view.`}),`
`,t(i.h2,{children:`Duplicate a Network`}),`
`,n(i.p,{children:[t(i.strong,{children:`Data → New Network → Duplicate Network`}),` makes an independent copy of the current network\r
in your workspace, named `,t(i.em,{children:`Copy of`}),` followed by the original name. The copy is\r
local until you save it to NDEx. It does not require signing in, and later\r
changes to the nodes, edges or tables of either network do not affect the\r
other. Both networks use the same style, so a change to that style changes\r
both; see `,t(i.a,{href:`styles#styles-and-networks`,children:`Styles and Networks`}),`.`]}),`
`,t(`a`,{id:`save_to_NDEx`}),`
`,t(i.h2,{children:`Save to NDEx`}),`
`,n(i.p,{children:[`Saving to NDEx requires signing in with an NDEx account; see the\r
`,t(i.a,{href:`quick-tour`,children:`Quick Tour`}),`. The `,t(i.strong,{children:`Data`}),` menu offers four options:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Option`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Save Network to NDEx`}),n(i.td,{children:[`Saves the current network. For a network that came from NDEx, it `,t(i.em,{children:`overwrites`}),` the network on NDEx; for a local network, it saves a new network. Details below.`]})]}),n(i.tr,{children:[t(i.td,{children:`Save Copy to NDEx`}),t(i.td,{children:`Saves the current network as a new network in your NDEx account and opens the copy. The original network is not changed.`})]}),n(i.tr,{children:[t(i.td,{children:`Save Workspace`}),t(i.td,{children:`Saves the workspace to NDEx. If the workspace was opened from or saved to NDEx before, this overwrites it there. Otherwise it asks for a name, as Save Workspace As... does.`})]}),n(i.tr,{children:[t(i.td,{children:`Save Workspace As...`}),n(i.td,{children:[`Saves the workspace to NDEx under a new name, entered in `,t(i.strong,{children:`Unique Workspace Name`}),`. If you have a workspace with that name already, Cytoscape Web asks whether to overwrite it.`]})]})]})]}),`
`,n(i.p,{children:[`To overwrite a network that came from NDEx, you must own it or have edit\r
permission, and it must have changes since the last save. If someone changed\r
the network on NDEx since you last saved it, the `,t(i.strong,{children:`Networks out of sync`}),`\r
window asks whether to save a new copy instead (`,t(i.strong,{children:`Yes, create copy to NDEx`}),`)\r
or overwrite (`,t(i.strong,{children:`No, overwrite the network in NDEx`}),`).`]}),`
`,t(i.p,{children:`Saving a local network to NDEx creates a new network, which replaces the local\r
one in your workspace.`}),`
`,n(i.p,{children:[`Point at a menu item that is inactive to see why, for example\r
`,t(i.em,{children:`Login to save network to NDEx`}),`.`]}),`
`,t(i.p,{children:`Saving a workspace first saves its networks: each local network becomes a new\r
network on NDEx, and each NDEx network with unsaved changes is overwritten.\r
NDEx networks without changes are not saved again. The workspace record then\r
stores its name, the list of networks and the current network. It does not\r
include your apps or Service Apps: they stay in this browser.`}),`
`,t(c,{severity:`warning`,children:n(i.p,{children:[`A workspace saved to NDEx does not include styles that no network uses. They\r
stay in this browser. Each network's style is saved with the network; see\r
`,t(i.a,{href:`styles#styles-and-networks`,children:`Styles and Networks`}),`.`]})}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`WORKSPACE`}),` panel also has a ⋮ menu on each network row. A dot on that\r
button means the network has unsaved changes. The menu's first item,\r
`,t(i.strong,{children:`Save to NDEx`}),` (or `,t(i.strong,{children:`Save a Copy to NDEx`}),` for a local network), saves that\r
network; it works only on the network currently shown.`]}),`
`,t(i.h2,{children:`Open in Cytoscape Desktop`}),`
`,n(i.p,{children:[t(i.strong,{children:`Data → Open Network in Cytoscape Desktop`}),` sends a copy of the current\r
network to Cytoscape Desktop 3.10 or later, running on the same computer\r
(port 1234), with the `,t(i.strong,{children:`CX Support`}),` app up to date. It is not available in\r
Safari. The first time you use it, the\r
`,t(i.strong,{children:`Connect to Cytoscape Desktop`}),` window explains that your browser may ask\r
for permission to reach the local network; allow it to continue.`]}),`
`,n(i.p,{children:[`Cytoscape Desktop receives the network's style. See\r
`,t(i.a,{href:`styles#styles-in-cx2-files-and-ndex`,children:`Styles in CX2 Files and NDEx`}),`.`]}),`
`,t(`a`,{id:`download_cx2_file`}),`
`,t(i.h2,{children:`Download Network File`}),`
`,n(i.p,{children:[t(i.strong,{children:`Data → Download Network File (.cx2)`}),` saves the current network as a\r
`,t(i.a,{href:`https://cytoscape.org/cx/cx2/specification/cytoscape-exchange-format-specification-(version-2)/`,children:`CX2 JSON`}),`\r
file named after the network. The file includes the network's layout and\r
its style; see `,t(i.a,{href:`styles#styles-in-cx2-files-and-ndex`,children:`Styles in CX2 Files and NDEx`}),`.`]}),`
`,n(i.p,{children:[`CX2 files can be opened in Cytoscape desktop, uploaded to NDEx, read with the\r
`,t(i.a,{href:`https://ndex2.readthedocs.io/en/latest/index.html`,children:`NDEx2 Python Client`}),`, and\r
imported back into Cytoscape Web. If the network uses image custom graphics,\r
a warning explains that Cytoscape desktop will not show those images from the\r
file.`]}),`
`,n(i.p,{children:[`For images of the network and files of its node or edge table, see\r
`,t(i.a,{href:`export`,children:`Exporting Your Data`}),`.`]}),`
`,t(i.h2,{children:`Remove Networks and Clear the Workspace`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Menu item`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Data → Remove Current Network`}),n(i.td,{children:[`Removes the current network from your workspace, after a confirmation. The network on NDEx, if any, is not touched. The confirmation can also remove the styles no other network uses (`,t(i.a,{href:`styles#styles-and-networks`,children:`Styles and Networks`}),`).`]})]}),n(i.tr,{children:[t(i.td,{children:`Data → Remove All Networks`}),t(i.td,{children:`Removes every network from your workspace, after a confirmation, which can also remove the styles they used.`})]}),n(i.tr,{children:[t(i.td,{children:`Help → Developer → Clear Local Cache`}),t(i.td,{children:`Deletes everything Cytoscape Web stores in this browser, apps and settings included, and starts over as on a first visit. It is meant for troubleshooting and cannot be undone. Save anything you want to keep to NDEx or to a file first.`})]})]})]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=creating-networks-C-Z5yKZM.js.map