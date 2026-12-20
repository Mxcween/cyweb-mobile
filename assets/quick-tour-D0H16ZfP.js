import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s,Screenshot:c,UiIcon:l}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Screenshot`,!0),l||o(`UiIcon`,!0),n(e,{children:[t(i.h1,{children:`Quick Tour`}),`
`,t(`a`,{id:`quick_tour_of_cytoscape_web`}),`
`,t(i.p,{children:`This page introduces the main areas of the Cytoscape Web screen, with links\r
to more detail on each.`}),`
`,n(i.p,{children:[`The first time you open Cytoscape Web, a welcome dialog explains the main\r
ideas: workspace, networks, styles, tables and hierarchies. Choose\r
`,t(i.strong,{children:`Take the tour`}),` for a guided walk through the interface, or `,t(i.strong,{children:`Explore on my\r
own`}),` to close it. You can start the tour again at any time from\r
`,t(i.strong,{children:`Help → Take a tour`}),`.`]}),`
`,n(i.p,{children:[`When your workspace is empty, the network area shows `,t(i.strong,{children:`Welcome to Cytoscape\r
Web`}),` with four buttons: `,t(i.strong,{children:`Open Sample Networks`}),`, `,t(i.strong,{children:`Import from file`}),`,\r
`,t(i.strong,{children:`Load from NDEx`}),` and `,t(i.strong,{children:`Take a tour`}),`. Open Sample Networks loads a set of\r
example networks from NDEx, so you can try every feature right away.`]}),`
`,t(c,{id:`welcome-screen`}),`
`,t(i.p,{children:`When a network is loaded, Cytoscape Web looks similar to this:`}),`
`,t(c,{id:`app-overview`}),`
`,t(i.p,{children:`The screen has four areas:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Area`}),t(i.th,{children:`What it is for`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Menu bar, across the top`}),n(i.td,{children:[`The menus and, at the right, the search box, the appearance (light/dark mode) button and the sign-in button. See `,t(i.a,{href:`menus`,children:`Menus and Toolbar`}),`.`]})]}),n(i.tr,{children:[t(i.td,{children:`Side panel, on the left`}),n(i.td,{children:[`The tabs `,t(i.strong,{children:`WORKSPACE`}),`, `,t(i.strong,{children:`STYLE`}),`, `,t(i.strong,{children:`FILTER`}),` and `,t(i.strong,{children:`ANNOTATIONS`}),`. WORKSPACE lists the networks in your workspace. Only one of them is shown at a time: the `,t(i.em,{children:`current`}),` network. See `,t(i.a,{href:`workspace-panels`,children:`Workspace and Side Panel`}),`.`]})]}),n(i.tr,{children:[t(i.td,{children:`Network view, in the middle`}),n(i.td,{children:[`Draws the current network. See `,t(i.a,{href:`network-view`,children:`Network View`}),`.`]})]}),n(i.tr,{children:[t(i.td,{children:`Table panel, at the bottom`}),n(i.td,{children:[`Shows the data columns of the nodes, edges and network. See `,t(i.a,{href:`node-and-edge-column-data`,children:`Node and Edge Column Data`}),`.`]})]})]})]}),`
`,n(i.p,{children:[`Drag the borders between areas to resize them. The side panel and the table\r
panel each have a `,t(i.strong,{children:`Close panel`}),` button. It hides the panel and gives the\r
network view more room.`]}),`
`,n(i.p,{children:[`A second panel on the right holds the\r
`,t(i.strong,{children:t(i.a,{href:`network-view#cell_view`,children:`Sub Network Viewer`})}),`, for hierarchy networks, and\r
panels added by apps. Open it with the arrow button (`,t(i.strong,{children:`Open panel`}),`) at the\r
top right of the window. The panel and its button appear only when it has a\r
tab to show: a network that is not a hierarchy has no Sub Network Viewer.`]}),`
`,t(`a`,{id:`tables`}),`
`,t(i.h2,{children:`Tables`}),`
`,t(`a`,{id:`table_panel`}),`
`,t(i.h3,{children:`Table Panel`}),`
`,n(i.p,{children:[`The table panel shows and edits the network's data in three tabs: `,t(i.strong,{children:`Nodes`}),`,\r
`,t(i.strong,{children:`Edges`}),` and `,t(i.strong,{children:`Network`}),`. Each column is an attribute of the nodes or edges,\r
such as a gene name or an expression value. When nodes are selected, the\r
Nodes table lists only those, and the tab shows how many, for example\r
Nodes (12). The Edges table works the same way.`]}),`
`,t(i.p,{children:`Above the columns,`}),`
`,t(l,{name:`insert-column`,label:`Insert new column button`}),`
`,n(i.p,{children:[t(i.strong,{children:`Insert new column`}),` adds a column, and`]}),`
`,t(l,{name:`import-table`,label:`Import table button`}),`
`,n(i.p,{children:[t(i.strong,{children:`Import table from file...`}),` adds columns from a table file. For editing\r
cells, sorting, list values, the right-click menu and importing tables, see\r
`,t(i.a,{href:`node-and-edge-column-data`,children:`Node and Edge Column Data`}),`.`]}),`
`,n(a,{children:[t(i.h2,{children:`Try It`}),t(s,{panels:[`renderer`,`toolbar`,`style`,`table`]}),n(i.p,{children:[`Click a node to select it: the table below lists only its row. Change a\r
property in the `,t(i.strong,{children:`STYLE`}),` tab and watch the network view update. Changes\r
stay in this tab and never touch your workspace.`]})]}),`
`,t(i.h2,{children:`Where to Go Next`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.a,{href:`creating-networks`,children:`Creating and Saving Networks`}),` — open, import and save\r
networks.`]}),`
`,n(i.li,{children:[t(i.a,{href:`styles`,children:`Styles`}),` — change how nodes and edges look.`]}),`
`,n(i.li,{children:[t(i.a,{href:`filters`,children:`Filters`}),` — find nodes and edges by their data.`]}),`
`,n(i.li,{children:[t(i.a,{href:`menus`,children:`Menus and Toolbar`}),` — what each menu item does.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=quick-tour-D0H16ZfP.js.map