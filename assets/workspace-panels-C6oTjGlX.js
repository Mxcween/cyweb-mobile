import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s,Screenshot:c,UiIcon:l}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Screenshot`,!0),l||o(`UiIcon`,!0),n(e,{children:[t(i.h1,{children:`Workspace and Side Panel`}),`
`,n(i.p,{children:[`The side panel runs down the left side of the window. Its tabs are\r
`,t(i.strong,{children:`WORKSPACE`}),`, `,t(i.strong,{children:`STYLE`}),`, `,t(i.strong,{children:`FILTER`}),` and `,t(i.strong,{children:`ANNOTATIONS`}),`, plus `,t(i.strong,{children:`LLM QUERY`}),`\r
for hierarchy networks.`]}),`
`,t(c,{id:`side-panel`}),`
`,n(a,{children:[t(s,{panels:[`renderer`,`style`,`filter`,`layout`]}),t(i.p,{children:`The Style, Filter and Layout tabs in this demo are the real panels: change a\r
style, run a filter or apply a layout to the network.`})]}),`
`,t(`a`,{id:`network-management`}),`
`,t(`a`,{id:`network_management`}),`
`,t(`a`,{id:`workspace_tab`}),`
`,t(i.h2,{children:`Workspace`}),`
`,t(i.p,{children:`A workspace is a collection of networks, like a session in Cytoscape\r
Desktop. It can hold many networks, but the network view shows one at a\r
time.`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`WORKSPACE`}),` tab of the side panel has three parts:`]}),`
`,n(i.ul,{children:[`
`,t(i.li,{children:`A search bar that searches NDEx for networks to open. Apps can add other\r
search sources to it.`}),`
`,t(i.li,{children:`The name of the workspace.`}),`
`,t(i.li,{children:`The list of networks. Click a network to show it.`}),`
`]}),`
`,t(i.p,{children:`Each network in the list shows its name, its node and edge counts, and a\r
label for where it came from:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(l,{name:`ndex-label`,label:`NDEx label`}),` — the network was opened from\r
NDEx.`]}),`
`,n(i.li,{children:[t(l,{name:`local-label`,label:`Local label`}),` — the network was imported\r
from a file or created in Cytoscape Web. Its name is the file name.`]}),`
`]}),`
`,n(i.p,{children:[`The counts read like `,t(i.code,{children:`N: 33 (2) / E: 45 (0)`}),`: 33 nodes, 2 of them\r
selected, and 45 edges, none selected.`]}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`...`}),` button on a network opens a menu of actions for it: `,t(i.strong,{children:`Save to\r
NDEx`}),` (or `,t(i.strong,{children:`Save a Copy to NDEx`}),`), `,t(i.strong,{children:`Edit Network Properties`}),`, `,t(i.strong,{children:`Open\r
Network in Cytoscape Desktop`}),`, `,t(i.strong,{children:`Duplicate Network`}),`, `,t(i.strong,{children:`Download Network\r
File (.cx2)`}),`, `,t(i.strong,{children:`Export Network to Image`}),`, `,t(i.strong,{children:`Share Network (Copy URL to\r
Clipboard)`}),` and `,t(i.strong,{children:`Remove the Network from Workspace`}),`.`]}),`
`,t(i.p,{children:`Most of these act on the current network only; click a network first to use\r
them. A dot on that button means the network has changes that are not saved\r
to NDEx.`}),`
`,n(i.p,{children:[`A workspace can be saved to NDEx and opened again later from the `,t(i.strong,{children:`Data`}),`\r
menu. See `,t(i.a,{href:`creating-networks`,children:`Creating and Saving Networks`}),`.`]}),`
`,t(i.h3,{children:`Working in Several Browser Tabs`}),`
`,t(i.p,{children:`You can open Cytoscape Web in several tabs of the same browser. They share\r
one workspace: a network you open, edit, restyle, select in or remove in one\r
tab changes in the others too. Filters and undo history are shared as well.`}),`
`,t(i.p,{children:`Each tab keeps its own:`}),`
`,n(i.ul,{children:[`
`,t(i.li,{children:`current network, so two tabs can show two different networks;`}),`
`,t(i.li,{children:`open panels and their tabs;`}),`
`,t(i.li,{children:`zoom and pan.`}),`
`]}),`
`,t(i.p,{children:`Edit a network in one tab at a time. When two tabs change the same network\r
at once, one tab's change is lost without a warning.`}),`
`,n(i.p,{children:[`If a tab stops receiving changes from the others, it shows a message that\r
asks you to reload it. Reload it before you edit there; otherwise its edits\r
can overwrite the other tabs' work. Clearing the local cache (`,t(i.strong,{children:`Help →\r
Developer → Clear Local Cache`}),`) in one tab reloads the others, manual tabs\r
included. Opening a workspace from NDEx reloads the other editor tabs only.`]}),`
`,t(i.h3,{children:`Network Size Limits`}),`
`,t(i.p,{children:`Web browsers cannot draw very large networks, so Cytoscape Web limits what\r
it opens:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[`From NDEx: a network opens if it has at most 20,000 edges. A network\r
with more edges opens only if it has fewer than 26,000 nodes and edges\r
combined and its file is smaller than 500 MB. Larger networks are shown but\r
cannot be selected in `,t(i.strong,{children:`Open Network(s) from NDEx...`}),`.`]}),`
`,t(i.li,{children:`From a CX2 file: the same rule, using the node and edge counts the file\r
lists at its start. A CX2 file that lists no counts opens if it is smaller\r
than 500 MB. A network over the limits is not loaded, and a message says\r
why.`}),`
`,t(i.li,{children:`From any other file (.csv, .tsv, .txt, .sif): the file must be smaller than\r
5 MB.`}),`
`]}),`
`,n(i.p,{children:[`A network without saved node positions gets a layout when it opens: `,t(i.strong,{children:`gForce\r
Layout (force-directed)`}),` for a network, `,t(i.strong,{children:`Hierarchical Layout (DAGRE)`}),` for a\r
hierarchy, and `,t(i.strong,{children:`Grid Layout`}),` when the network has 1,000 or more nodes and\r
edges combined. A network with more than 26,000 nodes and edges combined gets\r
no automatic layout. If another layout is running, Cytoscape Web uses the\r
network size when its turn arrives, including any nodes or edges added or\r
removed while it waited.`]}),`
`,t(i.h3,{children:`How Large Networks Draw`}),`
`,t(i.p,{children:`A network with 10,000 or more nodes and edges combined draws with WebGL, a\r
faster way for the browser to draw. It keeps panning, zooming and clicking\r
quick, but it draws some styles differently from a smaller network:`}),`
`,n(i.ul,{children:[`
`,t(i.li,{children:`Dashed edges are drawn solid.`}),`
`,t(i.li,{children:`Tee arrows (a flat bar across the edge end) are drawn as triangles.`}),`
`,t(i.li,{children:`Pie and ring charts on nodes may not show.`}),`
`,t(i.li,{children:`Hovering over a node or edge does not highlight it.`}),`
`,t(i.li,{children:`Node borders can look thicker and labels softer.`}),`
`]}),`
`,t(i.p,{children:`The style itself does not change. A network that is drawing with WebGL keeps\r
doing so until you delete enough nodes and edges to bring it under 9,000; then\r
it draws the usual way again. The gap between 9,000 and 10,000 stops a single\r
edit and its undo from switching the drawing back and forth. A network you\r
open with fewer than 10,000 nodes and edges draws the usual way from the\r
start.`}),`
`,t(i.p,{children:`WebGL needs a browser and graphics card that support WebGL 2. When the\r
browser does not offer it, or WebGL is turned off in its settings, every\r
network draws the usual way, whatever its size; large networks then respond\r
more slowly to the mouse. If the graphics card stops drawing while a large\r
network is open, Cytoscape Web redraws the network the usual way and shows a\r
message. Networks keep drawing the usual way until you reload the page.`}),`
`,n(i.p,{children:[`A network with more than 20,000 nodes and edges combined is drawn a part at\r
a time, so the window stays usable while it loads. A card in the lower-left\r
corner of the network view shows `,t(i.strong,{children:`Drawing nodes`}),` with a count, then\r
`,t(i.strong,{children:`Drawing edges`}),`, above a progress bar. The nodes appear first, then the\r
edges in a few steps. Between those steps the card shows `,t(i.strong,{children:`Preparing edges`}),`\r
with two counts: the edges loaded so far, and how many of them are drawn.\r
You can pan, zoom and select nodes while the edges load. The card disappears\r
when the last edge is drawn.`]}),`
`,t(`a`,{id:`style_tab`}),`
`,t(i.h2,{children:`Style`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`STYLE`}),` tab sets how the network looks: colors, shapes, sizes, labels\r
and arrows, fixed or driven by column data. See `,t(i.a,{href:`styles`,children:`Styles`}),`.`]}),`
`,t(i.h2,{children:`Filter`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`FILTER`}),` tab selects or shows only the nodes and edges that meet\r
conditions you set, such as a column value or a minimum degree. See\r
`,t(i.a,{href:`filters`,children:`Filters`}),`.`]}),`
`,t(i.h2,{children:`Annotations`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`ANNOTATIONS`}),` tab lists the network's annotations in two trees,\r
`,t(i.strong,{children:`Foreground Layer`}),` and `,t(i.strong,{children:`Background Layer`}),`. The top row of each tree is\r
the annotation drawn in front. A group shows its members under it.`]}),`
`,n(i.ul,{children:[`
`,t(i.li,{children:`Click a row to select that annotation on the canvas. Shift-click or\r
Ctrl/⌘-click adds or removes a row.`}),`
`,t(i.li,{children:`Double-click a row, or press Space, to rename it. Enter keeps the name;\r
Esc cancels.`}),`
`,t(i.li,{children:`Each layer's ▲ and ▼ buttons move the selected annotations on that layer\r
one step forward or backward.`}),`
`,n(i.li,{children:[t(i.strong,{children:`Group`}),` joins two or more selected annotations that sit in the same group\r
(or in none) into a group. `,t(i.strong,{children:`Ungroup`}),`\r
splits a selected group back into its members.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Remove`}),` deletes the selection. `,t(i.strong,{children:`Push to Background`}),` and `,t(i.strong,{children:`Pull to\r
Foreground`}),` move it to the other layer.`]}),`
`]}),`
`,n(i.p,{children:[`Each of these is one step for `,t(i.strong,{children:`Edit → Undo`}),`.`]}),`
`,t(`a`,{id:`layout_tools`}),`
`,t(i.h2,{children:`Layout Tools`}),`
`,n(i.p,{children:[t(i.strong,{children:`Layout Tools`}),` stretches or squeezes the current layout. Open it from\r
`,t(i.strong,{children:`Layout → Layout Tools`}),`: it appears as a floating panel in the lower-left\r
corner of the network view, and the menu item shows a checkmark while it is\r
open. Drag its title bar to move it anywhere in the network view, and click\r
the `,t(i.strong,{children:`X`}),` (or choose `,t(i.strong,{children:`Layout → Layout Tools`}),` again) to close it. It opens\r
in the lower-left corner again each time.`]}),`
`,t(c,{id:`layout-tools`}),`
`,n(i.p,{children:[`Under `,t(i.strong,{children:`Scale`}),`, choose `,t(i.strong,{children:`Width`}),`, `,t(i.strong,{children:`Height`}),` or `,t(i.strong,{children:`Both`}),`, then drag the\r
slider. It scales the node positions from 0.1 times to 10 times about the\r
center of the network, so the network stays where it is in the view, and\r
`,t(i.strong,{children:`x1.0`}),` puts every node back where it started. A click next to a mark snaps\r
onto it; with the slider selected, the arrow keys step by 0.1. The\r
circular-arrow button on the right resets the slider to the middle and keeps\r
the current positions, so you can scale again from there. Scaling can be\r
undone with `,t(i.strong,{children:`Edit → Undo`}),`, and the slider follows undo and redo. If you\r
move nodes by hand or apply a layout, the slider goes back to `,t(i.strong,{children:`x1.0`}),`, and\r
`,t(i.strong,{children:`x1.0`}),` then means the layout you have now. For a network with no nodes, the\r
controls are disabled. The slider is also inactive while a layout runs, since\r
the layout would replace the scaled positions when it finishes.`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=workspace-panels-C6oTjGlX.js.map