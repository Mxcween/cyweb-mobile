import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s,Screenshot:c,UiIcon:l}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Screenshot`,!0),l||o(`UiIcon`,!0),n(e,{children:[t(i.h1,{children:`Network View`}),`
`,t(i.p,{children:`The network view draws the current network. This page covers selecting,\r
zooming and panning, the buttons at the bottom right of the view, and the\r
Cell View for hierarchies.`}),`
`,t(`a`,{id:`network-viewer`}),`
`,t(`a`,{id:`try-the-network-view-and-table`}),`
`,n(a,{children:[t(i.h2,{children:`Try It`}),t(s,{panels:[`renderer`,`toolbar`,`table`]}),n(i.ul,{children:[`
`,t(i.li,{children:`Drag a node to move it. Scroll to zoom, and drag the background to pan.`}),`
`,t(i.li,{children:`Click a node to select it. Hold Shift and drag over the background to\r
select several nodes with a box.`}),`
`,t(i.li,{children:`The table below the network shows only the selected rows. Clear the\r
selection by clicking the background.`}),`
`,n(i.li,{children:[`The buttons at the bottom right of the network are the network view tools\r
described in `,t(i.a,{href:`#network-view`,children:`Network View`}),`. `,t(i.strong,{children:`Share`}),` is inactive here,\r
because the demo network is not on NDEx.`]}),`
`]})]}),`
`,t(`a`,{id:`network_viewer`}),`
`,t(`a`,{id:`network_view`}),`
`,t(i.h2,{children:`Network View`}),`
`,n(i.p,{children:[`The network view draws the current network. Click a node or edge to select\r
it; Shift-drag to select several at once. Scroll to zoom and drag the\r
background to pan. Click an annotation to select it, then drag it to move\r
it or drag its handles to resize or rotate it; a click on a node, an edge\r
or empty canvas goes back to nodes and edges. See\r
`,t(i.a,{href:`annotations#editing-annotations`,children:`Annotations`}),`.`]}),`
`,t(i.p,{children:`Six buttons at the bottom right of the network view act on the network:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Button`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[n(i.td,{children:[t(l,{name:`apply-layout`,label:`Apply default layout button`}),` Apply default layout`]}),n(i.td,{children:[`Runs the default layout. Change the default in `,t(i.strong,{children:`Layout → Settings...`}),`. It is inactive while a layout runs, since one layout runs at a time.`]})]}),n(i.tr,{children:[n(i.td,{children:[t(l,{name:`add-annotation`,label:`Add annotation button`}),` Add annotation`]}),n(i.td,{children:[`Choose Text, Bounded Text, Shape, Image or Arrow, then click the canvas to place it. A Shape or Bounded Text can be dragged out to its size instead. A Text or Bounded Text opens a text box to type in; Enter keeps the text. An image asks for its web address. An arrow takes two clicks: first on the text, shape or image it starts from, then on another annotation, a node, or empty canvas. Esc or a right-click cancels. The new annotation takes the style you last gave that type, and its properties panel opens; each change there is one step of `,t(i.strong,{children:`Edit → Undo`}),`. Right-click empty canvas for the same `,t(i.strong,{children:`Add ... Annotation`}),` items. See `,t(i.a,{href:`annotations#add-an-annotation`,children:`Annotations`}),`.`]})]}),n(i.tr,{children:[n(i.td,{children:[t(l,{name:`fit`,label:`Fit button`}),` Fit network to the window`]}),t(i.td,{children:`Zooms so the whole network, annotations included, fits in the view.`})]}),n(i.tr,{children:[n(i.td,{children:[t(l,{name:`open-in-cytoscape`,label:`Open in Cytoscape button`}),` Open in Cytoscape`]}),t(i.td,{children:`Sends the network to the Cytoscape desktop application. It needs Cytoscape Desktop 3.10 or later running on your computer (default port: 1234), with the CX Support app up to date, and it does not work in Safari. The first time, Cytoscape Web explains the browser's permission prompt for reaching your computer.`})]}),n(i.tr,{children:[n(i.td,{children:[t(l,{name:`share`,label:`Share button`}),` Share`]}),n(i.td,{children:[`Copies a link to the network, including the current view and selection, to your clipboard. It works only for networks saved to NDEx; save a local network to NDEx first. See `,t(i.a,{href:`sharing-and-embedding#sharing-a-network-link`,children:`Sharing a Network Link`}),`.`]})]}),n(i.tr,{children:[n(i.td,{children:[t(l,{name:`embed`,label:`Embed button`}),` Embed`]}),n(i.td,{children:[`Opens the embed code generator with a live preview and copyable `,t(i.code,{children:`<iframe>`}),` snippet or direct embed URL. It works only for networks saved to NDEx; save a local network to NDEx first. See `,t(i.a,{href:`sharing-and-embedding#embedding-a-network`,children:`Embedding a Network`}),`.`]})]})]})]}),`
`,t(`a`,{id:`cell_view`}),`
`,t(i.h2,{children:`Cell View`}),`
`,n(i.p,{children:[`When the current network is a hierarchy, two tabs appear at the top of the\r
network view: `,t(i.strong,{children:`Tree View`}),`, the network drawn as nodes and edges, and\r
`,t(i.strong,{children:`Cell View`}),`, the hierarchy drawn as nested circles (circle packing):`]}),`
`,t(c,{id:`cell-view`}),`
`,t(i.p,{children:`In Cell View, each circle is a system. A system can contain smaller\r
systems, much like Russian nesting dolls. Click a circle to select that\r
system. A system with several parents is drawn inside each of them, and all of\r
its circles are outlined when it is selected. Scroll or double-click to zoom in; the labels of smaller systems\r
appear as you zoom. Click the background to clear the selection.`}),`
`,n(i.p,{children:[`Protein circles come from a system's member list and sit inside that\r
system. Click one to select the system around it and the protein: every circle\r
of that protein is outlined in red, in any system that lists it, and the protein\r
is selected in the Sub Network Viewer. A search in the `,t(i.a,{href:`menus#search_tool`,children:`Search Box`}),` selects the systems whose columns match, and\r
in Cell View it also outlines in red the proteins whose names match, inside\r
the systems it selected. With `,t(i.strong,{children:`Contains`}),`, `,t(i.code,{children:`DR1`}),` outlines both DR1 and\r
WDR18. The outline goes away when you click a circle, select something else\r
or clear the search.`]}),`
`,n(i.p,{children:[`When you select a system, its interaction network appears in the `,t(i.strong,{children:`Sub\r
Network Viewer`}),` in the right panel. The Sub Network Viewer tab is there only\r
while the current network is a hierarchy:`]}),`
`,t(c,{id:`sub-network-viewer`}),`
`,t(i.p,{children:`While the next system's network downloads and its genes are placed, the\r
viewer keeps the previous network on screen, dimmed, and a card in its lower\r
left corner says what it is doing. You can use the viewer again once the new\r
network appears.`}),`
`,n(i.p,{children:[`Each gene opens where its protein circle sits in the Cell View, so genes\r
are grouped as the systems inside it. A gene with no circle there makes the\r
viewer run the default layout instead. Any layout runs from the `,t(i.strong,{children:`Layout`}),`\r
menu.`]}),`
`,n(i.p,{children:[`The viewer draws the network's annotations but does not edit them: it has no\r
`,t(i.strong,{children:`Add annotation`}),` button. See `,t(i.a,{href:`annotations#viewing-annotations`,children:`Annotations`}),`.`]}),`
`,n(i.p,{children:[`Open the right panel with the arrow button\r
`,t(l,{name:`open-panel`,label:`Open panel button`}),` at the\r
right edge of the window, and close it with the arrow at the top of the\r
panel. Switching to a hierarchy opens it. Switching from a hierarchy to\r
another network closes it, unless a tab added by an app is selected: that\r
tab stays open. Selecting genes in the Sub Network Viewer highlights them in the\r
Cell View.`]}),`
`,t(i.p,{children:`When the hierarchy's interaction data comes from more than one source, a\r
filter below the Sub Network Viewer lets you show or hide each source.`}),`
`,n(i.p,{children:[`Hierarchy networks also add the `,t(i.strong,{children:`LLM QUERY`}),` tab to the side panel. See\r
`,t(i.a,{href:`menus#analysis`,children:`Analysis`}),`.`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=network-view-CtV110IV.js.map