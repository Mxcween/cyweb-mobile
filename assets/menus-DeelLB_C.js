import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,h1:`h1`,h2:`h2`,img:`img`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s,Note:c,UiIcon:l}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Note`,!0),l||o(`UiIcon`,!0),n(e,{children:[t(i.h1,{children:`Menus and Toolbar`}),`
`,t(`a`,{id:`the-menu-bar`}),`
`,t(`a`,{id:`menu_bar`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Edit`}),`, `,t(i.strong,{children:`Analysis`}),` and `,t(i.strong,{children:`Tools`}),` menus are inactive until the\r
workspace holds at least one network. Service apps can add their own items to\r
the `,t(i.strong,{children:`Data`}),`, `,t(i.strong,{children:`Edit`}),`, `,t(i.strong,{children:`Layout`}),`, `,t(i.strong,{children:`Analysis`}),`, `,t(i.strong,{children:`Tools`}),`, `,t(i.strong,{children:`Apps`}),` and `,t(i.strong,{children:`Help`}),`\r
menus, but not `,t(i.strong,{children:`Select`}),`. Other apps add theirs to the `,t(i.strong,{children:`Apps`}),` menu, and can\r
also add layouts to the `,t(i.strong,{children:`Layout`}),` menu and items to the right-click menu. See\r
`,t(i.a,{href:`extending`,children:`Extending Cytoscape Web`}),`.`]}),`
`,t(`a`,{id:`data`}),`
`,t(i.h2,{children:`Data`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Data`}),` menu opens, imports, saves and removes networks:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Menu item`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Open Network(s) from NDEx...`}),t(i.td,{children:`Search NDEx and open one or more networks.`})]}),n(i.tr,{children:[t(i.td,{children:`Open Workspace from NDEx...`}),t(i.td,{children:`Open a workspace you saved to NDEx. Requires you to sign in.`})]}),n(i.tr,{children:[t(i.td,{children:`Open Sample Networks`}),t(i.td,{children:`Load the example networks.`})]}),n(i.tr,{children:[t(i.td,{children:`Open Network in Cytoscape Desktop`}),t(i.td,{children:`Send the current network to the Cytoscape desktop application.`})]}),n(i.tr,{children:[t(i.td,{children:`Import → Network from File..., Import → Table from File...`}),t(i.td,{children:`Load a network, or add columns to the current network, from a file.`})]}),n(i.tr,{children:[t(i.td,{children:`New Network → From Selected Nodes, All Edges`}),t(i.td,{children:`Create a network from the selected nodes and every edge between them.`})]}),n(i.tr,{children:[t(i.td,{children:`New Network → From Selected Nodes, Selected Edges`}),t(i.td,{children:`Create a network from the selected nodes and edges.`})]}),n(i.tr,{children:[t(i.td,{children:`New Network → Duplicate Network`}),t(i.td,{children:`Add a copy of the current network to the workspace.`})]}),n(i.tr,{children:[t(i.td,{children:`New Network → Empty`}),t(i.td,{children:`Create a network with no nodes or edges, in the Minimal style.`})]}),n(i.tr,{children:[t(i.td,{children:`Save Network to NDEx`}),t(i.td,{children:`Save changes to a network that came from NDEx.`})]}),n(i.tr,{children:[t(i.td,{children:`Save Copy to NDEx`}),t(i.td,{children:`Save the current network to NDEx as a new network.`})]}),n(i.tr,{children:[t(i.td,{children:`Download Network File (.cx2)`}),t(i.td,{children:`Save the current network to your computer.`})]}),n(i.tr,{children:[t(i.td,{children:`Save Workspace, Save Workspace As...`}),t(i.td,{children:`Save the whole workspace to NDEx.`})]}),n(i.tr,{children:[t(i.td,{children:`Export → Network to Image...`}),t(i.td,{children:`Save a PNG, SVG or PDF image of the network view.`})]}),n(i.tr,{children:[t(i.td,{children:`Export → Table to File...`}),t(i.td,{children:`Save the node or edge table as a CSV or TSV file.`})]}),n(i.tr,{children:[t(i.td,{children:`Remove Current Network, Remove All Networks`}),t(i.td,{children:`Remove networks from the workspace. You are asked to confirm, and can also remove the styles no other network uses; this cannot be undone.`})]})]})]}),`
`,n(i.p,{children:[`The NDEx save items need you to sign in. For details, see\r
`,t(i.a,{href:`creating-networks`,children:`Creating and Saving Networks`}),` and\r
`,t(i.a,{href:`export`,children:`Exporting Your Data`}),`.`]}),`
`,t(`a`,{id:`edit`}),`
`,t(i.h2,{children:`Edit`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Edit`}),` menu changes the network itself:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Menu item`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Create Node`}),t(i.td,{children:`Add a node near the top left of the view.`})]}),n(i.tr,{children:[t(i.td,{children:`Create Edge`}),t(i.td,{children:`Connect two selected nodes. Select at least two nodes first; if more are selected, the first two in the selection are used.`})]}),n(i.tr,{children:[t(i.td,{children:`Delete Selected Nodes, Delete Selected Edges`}),t(i.td,{children:`Delete the selected nodes or edges.`})]}),n(i.tr,{children:[t(i.td,{children:`Undo, Redo`}),n(i.td,{children:[`The item names the change it will undo or redo, for example `,t(i.strong,{children:`Undo - Apply layout`}),`. Shortcuts: `,t(i.strong,{children:`Ctrl+Z`}),` (`,t(i.strong,{children:`Cmd+Z`}),` on a Mac) to undo; `,t(i.strong,{children:`Ctrl+Y`}),` or `,t(i.strong,{children:`Ctrl+Shift+Z`}),` (`,t(i.strong,{children:`Cmd+Shift+Z`}),` on a Mac) to redo. They do not act while you type in a text field, while a dialog is open, or while you are creating an edge from a node.`]})]})]})]}),`
`,n(i.p,{children:[`You can also right-click in the network view. On empty space, Create Node\r
adds a node where you clicked. On a node, `,t(i.strong,{children:`Create Edge from this\r
Node`}),` starts an edge: click a second node to finish it, or press Esc to\r
cancel. If that node is deleted in the meantime, creating the edge is\r
cancelled.`]}),`
`,t(i.p,{children:`Nodes and edges cannot be created in a hierarchy network.`}),`
`,n(i.p,{children:[`To delete the selected nodes and edges together, click the network view and\r
press `,t(i.strong,{children:`Delete`}),` or `,t(i.strong,{children:`Backspace`}),`. The edges of a deleted node go with it, and\r
one `,t(i.strong,{children:`Undo`}),` brings everything back. The keys do nothing while you are\r
creating an edge from a node.`]}),`
`,t(i.p,{children:`Undo keeps the last 20 changes for each network. It covers edits such as\r
layouts, table edits, style changes and node or edge changes. Some actions\r
cannot be undone, for example applying a filter.`}),`
`,t(`a`,{id:`layout`}),`
`,t(i.h2,{children:`Layout`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Layout`}),` menu arranges the nodes of the current network. Choosing an\r
algorithm runs it with its current settings and then fits the network to the\r
view.`]}),`
`,n(i.p,{children:[t(i.strong,{children:`Apply Default Layout`}),` runs the default algorithm, which is `,t(i.strong,{children:`gForce Layout\r
(force-directed)`}),` unless you change it. Below it, the algorithms are grouped\r
by type:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Type`}),t(i.th,{children:`Algorithms`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Force-directed`}),n(i.td,{children:[t(i.strong,{children:`Compound Spring Embedder Layout (CoSE)`}),`, `,t(i.strong,{children:`Cosmos Layout (GPU-based, nondeterministic)`}),`, gForce Layout (force-directed)`]})]}),n(i.tr,{children:[t(i.td,{children:`Geometric`}),n(i.td,{children:[t(i.strong,{children:`Circular Layout`}),`, `,t(i.strong,{children:`Concentric Layout`}),`, `,t(i.strong,{children:`Grid Layout`}),`, `,t(i.strong,{children:`Radial Layout (Concentric Layout by G6)`})]})]}),n(i.tr,{children:[t(i.td,{children:`Hierarchical`}),n(i.td,{children:[t(i.strong,{children:`Biological Flow Layout`}),`, `,t(i.strong,{children:`Hierarchical Layout (DAGRE)`})]})]})]})]}),`
`,t(i.p,{children:`Layouts added by apps follow. Compound Spring Embedder Layout (CoSE) is\r
inactive for networks with more than 2,000 nodes and edges combined. Hover\r
over an algorithm to read what it does.`}),`
`,t(i.p,{children:`The last two items are:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Layout Tools`}),` — shows or hides the\r
`,t(i.a,{href:`workspace-panels#layout_tools`,children:`Layout Tools`}),` panel in the lower-left corner\r
of the network view. A checkmark next to `,t(i.strong,{children:`Layout Tools`}),` means the panel is\r
showing; choose it again to hide the panel. The panel's slider stretches or\r
squeezes the current layout, across the width, the height or both.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Settings...`}),` — opens the `,t(i.strong,{children:`Layout Option Editor`}),`. Pick an algorithm,\r
change its parameters, and click `,t(i.strong,{children:`Apply Layout`}),`. Tick `,t(i.strong,{children:`Set as default`}),`\r
to make it the algorithm that Apply Default Layout runs.`]}),`
`]}),`
`,n(i.p,{children:[`Layouts cannot be applied while the `,t(i.strong,{children:`Cell View`}),` of a hierarchy is shown.`]}),`
`,n(i.p,{children:[`One layout runs at a time. While a layout runs, the view shows `,t(i.strong,{children:`Applying\r
layout...`}),` and the items that start a layout are inactive, as are `,t(i.strong,{children:`Apply\r
Layout`}),` in the Layout Option Editor and the apply default layout button in\r
the network view. They become active again when the layout finishes. A network\r
that opens without a layout while another layout runs gets its default layout\r
once that layout has finished. If a service supplies positions for the network\r
while it waits, the network keeps those positions.`]}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`gForce Layout`}),`, `,t(i.strong,{children:`Hierarchical Layout (DAGRE)`}),` and `,t(i.strong,{children:`Radial Layout`}),`\r
algorithms run in the background, so\r
you can pan, zoom and switch networks while they run. The new positions go to\r
the network the layout was started on. If that network is deleted before the\r
layout finishes, the result is discarded.`]}),`
`,n(a,{children:[t(s,{panels:[`renderer`,`layout`]}),t(i.p,{children:`The Layout tab in this demo lists the same algorithms as the Layout menu.`})]}),`
`,t(`a`,{id:`analysis`}),`
`,t(i.h2,{children:`Analysis`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Analysis`}),` menu has two items:`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Run LLM Query`}),` — sends the genes of the selected systems to a large\r
language model (LLM), which describes the biological processes they share.\r
It works on hierarchy networks only: select one or more systems first. The\r
answer appears in the `,t(i.strong,{children:`LLM QUERY`}),` tab of the side panel, where\r
`,t(i.strong,{children:`Regenerate response`}),` asks again.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`LLM Query Options...`}),` — choose the `,t(i.strong,{children:`Provider`}),`, the `,t(i.strong,{children:`LLM Model`}),`, the\r
API key and the `,t(i.strong,{children:`Prompt`}),`.`]}),`
`]}),`
`,t(i.p,{children:`Three providers are available:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Provider`}),t(i.th,{children:`What it needs`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`OpenAI`}),n(i.td,{children:[`The default. Needs your own OpenAI API key, and OpenAI bills you for each query. The default model is `,t(i.code,{children:`gpt-6-luna`}),`; `,t(i.code,{children:`gpt-6.1-sol`}),` and `,t(i.code,{children:`gpt-5`}),` are also suggested, and you can type any other model name.`]})]}),n(i.tr,{children:[t(i.td,{children:`Ollama (local)`}),n(i.td,{children:[`A model running on your own computer. No API key is needed. The `,t(i.strong,{children:`Endpoint URL`}),` defaults to `,t(i.code,{children:`http://localhost:11434/v1`}),`.`]})]}),n(i.tr,{children:[t(i.td,{children:`Custom (OpenAI-compatible)`}),t(i.td,{children:`Any other service that speaks the OpenAI API. Enter its Endpoint URL and, if it needs one, an API key.`})]})]})]}),`
`,t(i.p,{children:`Run LLM Query stays inactive until a provider is set up.`}),`
`,n(i.p,{children:[`Cytoscape Web remembers the provider, the Endpoint URL and the model in this\r
browser. They stay when you reload, and when you clear or load a workspace.\r
`,t(i.strong,{children:`Help → Developer → Export Database Snapshot`}),` saves them too, but never\r
the API key.`]}),`
`,t(c,{children:n(i.p,{children:[`Your API key is kept for the current tab only: it is still there after a\r
reload, and it is removed when you close the tab. Do not rely on that alone:\r
duplicating the tab copies the key to the new tab, and a browser that restores\r
your tabs may restore it. `,t(i.strong,{children:`Forget key`}),` in LLM Query Options removes it from\r
the tab you choose it in; choose it in each tab that has a copy. Cytoscape Web\r
also forgets the key when you confirm a different provider, or a Custom\r
endpoint on a different server (changing only the path of the Endpoint URL\r
keeps it): LLM Query Options tells you before you confirm, and you enter the\r
key again if you switch back. The key is shown masked, goes only to the\r
provider you entered it for, and only over HTTPS or to your own computer. Use\r
a dedicated key with only the permissions it needs and a spending limit, not a\r
key you use elsewhere.`]})}),`
`,t(`a`,{id:`tools`}),`
`,t(i.h2,{children:`Tools`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Tools`}),` menu holds tools that work on whole networks. For now it has\r
one, `,t(i.strong,{children:`Merge Networks`}),`, which combines two or more networks into one. See\r
`,t(i.a,{href:`merge`,children:`Merging Networks`}),`. Service apps you install can add their own tools\r
to this menu. See `,t(i.a,{href:`extending`,children:`Extending Cytoscape Web`}),`.`]}),`
`,t(`a`,{id:`apps`}),`
`,t(i.h2,{children:`Apps`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Apps`}),` menu lists the items of the apps and service apps you have\r
installed. `,t(i.strong,{children:`Manage Apps...`}),` opens the dialog where you install, turn on and\r
remove them. See `,t(i.a,{href:`extending`,children:`Extending Cytoscape Web`}),`.`]}),`
`,n(i.p,{children:[`Some app items show or hide something, as `,t(i.strong,{children:`Layout Tools`}),` does in the Layout\r
menu. A checkmark next to such an item means that thing is shown; click the\r
item to switch it. Hold the pointer over the item to see what a click will do.`]}),`
`,t(`a`,{id:`help`}),`
`,t(i.h2,{children:`Help`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Help`}),` menu holds:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Menu item`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`About Cytoscape Web`}),t(i.td,{children:`Shows the version and build information.`})]}),n(i.tr,{children:[t(i.td,{children:`Take a tour`}),t(i.td,{children:`Starts the guided tour of the interface.`})]}),n(i.tr,{children:[t(i.td,{children:`User Manual`}),t(i.td,{children:`Opens this manual in a new tab.`})]}),n(i.tr,{children:[t(i.td,{children:`Developer`}),n(i.td,{children:[`Holds `,t(i.strong,{children:`Developer's Guide`}),`, `,t(i.strong,{children:`Code Repository`}),`, `,t(i.strong,{children:`Export Database Snapshot`}),` / `,t(i.strong,{children:`Import Database Snapshot...`}),` for saving and restoring your local data, and `,t(i.strong,{children:`Clear Local Cache`}),` for deleting it (see `,t(i.a,{href:`advanced`,children:`Advanced Topics`}),`).`]})]}),n(i.tr,{children:[t(i.td,{children:`License`}),t(i.td,{children:`Shows the MIT License of Cytoscape Web.`})]}),n(i.tr,{children:[t(i.td,{children:`Citation`}),t(i.td,{children:`Shows how to cite Cytoscape Web, with buttons that copy the references as text or as BibTeX.`})]}),n(i.tr,{children:[t(i.td,{children:`Report a Bug`}),t(i.td,{children:`Sends a bug report to the Cytoscape team.`})]})]})]}),`
`,t(`a`,{id:`search_tool`}),`
`,t(i.h2,{children:`Search Box`}),`
`,n(i.p,{children:[`The search box in the menu bar (`,t(i.strong,{children:`Search current network`}),`) finds nodes and\r
edges in the current network and selects them. Type a query and press Enter,\r
or click the search button. The trash button, shown once you type, clears\r
the query and the selection.`]}),`
`,n(i.p,{children:[`After a search, the search box shows what it selected next to your query,\r
for example `,t(i.strong,{children:`2 nodes · 13 edges`}),`, or `,t(i.strong,{children:`No matches`}),`. In a narrow window it\r
shows only the numbers. Hover over the count, or press Tab to reach it, for the full sentence. For a\r
hierarchy, the sentence says whether the search ran on the main network view or\r
the subnetwork view. The count goes away when you change or clear the query.\r
In the `,t(i.a,{href:`network-view#cell_view`,children:`Cell View`}),` of a hierarchy, the search also\r
outlines the matching proteins inside the systems it selected.`]}),`
`,n(i.p,{children:[`The search looks in every text column (String and list of String columns).\r
Numbers and true/false columns are not searched. Searches ignore case.\r
Spaces and commas split the query into separate terms; put a phrase in double\r
quotes to search for it as one term, for example `,t(i.code,{children:`"cell cycle", protein`}),`.\r
Hover over the search box to see more examples.`]}),`
`,n(i.p,{children:[`Click `,t(l,{name:`search-settings`,label:`Search settings button`}),`\r
to open the search settings:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Setting`}),t(i.th,{children:`What it controls`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Operator`}),n(i.td,{children:[t(i.strong,{children:`OR`}),` finds elements that match any term; `,t(i.strong,{children:`AND`}),` finds elements that match every term.`]})]}),n(i.tr,{children:[t(i.td,{children:`Search Target`}),n(i.td,{children:[t(i.strong,{children:`Nodes`}),`, `,t(i.strong,{children:`Edges`}),`, or both.`]})]}),n(i.tr,{children:[t(i.td,{children:`Search Mode`}),n(i.td,{children:[t(i.strong,{children:`Exact Match`}),` finds only cells whose whole value matches a term. `,t(i.strong,{children:`Contains`}),` also finds cells where the term is part of a longer value.`]})]})]})]}),`
`,n(i.p,{children:[`By default, searches use OR, look at Nodes only and use Exact Match. With\r
these defaults, `,t(i.code,{children:`gal4`}),` finds the node GAL4 but `,t(i.code,{children:`gal`}),` finds nothing. With\r
Contains, `,t(i.code,{children:`gal`}),` finds GAL4, GAL80 and every other node\r
whose text contains "gal".`]}),`
`,t(i.h2,{children:`Light and Dark Mode`}),`
`,n(i.p,{children:[`The button to the left of the sign-in button sets the appearance. It shows the\r
icon of the current choice, and its tooltip names it, for example\r
`,t(i.strong,{children:`Appearance: System`}),`. Click it to open a menu with three choices:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Choice`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`System`})}),t(i.td,{children:`Follows your operating system's light or dark setting, and switches when that setting changes. This is the default.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Light`})}),t(i.td,{children:`Always light.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Dark`})}),t(i.td,{children:`Always dark.`})]})]})]}),`
`,n(i.p,{children:[`The browser remembers your choice. Pick `,t(i.strong,{children:`System`}),` to follow the operating\r
system again after choosing Light or Dark.`]}),`
`,t(`a`,{id:`login`}),`
`,t(i.h2,{children:`Sign In Button`}),`
`,t(i.p,{children:`The round button at the far right of the menu bar,`}),`
`,n(i.p,{children:[t(l,{name:`sign-in`,label:`Sign-in button`}),`, signs you in to your NDEx\r
account. Your NDEx account is the account for all Cytoscape ecosystem\r
applications. Signing in lets you save networks and workspaces to NDEx and open\r
your private networks.`]}),`
`,t(i.p,{children:`Click it and the browser shows the NDEx sign-in page:`}),`
`,t(i.p,{children:t(i.img,{src:`manual-assets/Quick_Tour/ndex_login.jpg`,alt:`NDEx sign-in page`})}),`
`,t(i.p,{children:`Here you can:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Sign in`}),` with your NDEx user name and password, or with Google.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Register`}),` a new account. Signing in with Google creates one in a few\r
clicks.`]}),`
`]}),`
`,n(i.p,{children:[`After you sign in, the button shows your initial. Click it to see your name\r
and to `,t(i.strong,{children:`Logout`}),`.`]}),`
`,t(c,{children:t(i.p,{children:`The first time you sign in to Cytoscape Web with an NDEx account, you may be\r
asked to verify your email address. Do this in the same browser and on the\r
same device.`})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=menus-DeelLB_C.js.map