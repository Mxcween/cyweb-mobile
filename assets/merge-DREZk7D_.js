import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s,Steps:c}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Steps`,!0),n(e,{children:[t(i.h1,{children:`Merging Networks`}),`
`,t(`a`,{id:`merge`}),`
`,t(i.p,{children:`Merging combines two or more networks in your workspace into a new network.\r
Nodes that represent the same thing in different networks, for example the\r
same gene, become one node. The source networks are not changed.`}),`
`,t(`a`,{id:`merge_networks`}),`
`,t(i.h2,{children:`Merge Networks`}),`
`,n(i.p,{children:[`Choose `,t(i.strong,{children:`Tools → Merge Networks`}),`. The `,t(i.strong,{children:`Advanced Network Merge`}),` dialog\r
opens. The button at its top right switches it to full screen and back.`]}),`
`,t(i.h3,{children:`Merge Types`}),`
`,t(i.p,{children:`Choose one of three merge types at the top of the dialog:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Merge type`}),t(i.th,{children:`Result`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Union`}),t(i.td,{children:`Every node and edge from every network. Matching nodes and edges are combined into one.`})]}),n(i.tr,{children:[t(i.td,{children:`Intersection`}),t(i.td,{children:`Only the nodes found in every selected network, and the edges found in every network between those nodes. Needs at least two networks.`})]}),n(i.tr,{children:[t(i.td,{children:`Difference`}),t(i.td,{children:`The first network minus what it shares with the second. Needs exactly two networks.`})]})]})]}),`
`,t(i.p,{children:`Hover over the help icon next to the buttons for a short reminder.`}),`
`,n(i.p,{children:[`For Difference, a `,t(i.strong,{children:`Node Removal Rule`}),` appears:`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Only remove nodes if all their edges are being subtracted, too`}),` — the\r
default. A shared node stays when it still has an edge that is not in the\r
second network. Edges found in both networks are removed.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Remove all nodes that are in the second network`}),` — every shared node is\r
removed, together with its edges.`]}),`
`]}),`
`,n(a,{children:[t(i.h3,{children:`Try a Merge`}),t(s,{fixtures:[`gal-filtered`,`hsf1-neighborhood`],panels:[`renderer`,`table`],actions:[`merge`]}),n(i.p,{children:[`The demo holds two networks: `,t(i.strong,{children:`galFiltered chart_1`}),` and `,t(i.strong,{children:`HSF1\r
neighborhood`}),`. Four node names appear in both: YGL073W, YER103W, YHR053C and\r
YBR072W.`]}),n(i.ol,{children:[`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Merge Networks…`}),`. This opens the same dialog as Tools → Merge\r
Networks.`]}),`
`,n(i.li,{children:[`Move both networks to `,t(i.strong,{children:`Networks to Merge`}),` and click `,t(i.strong,{children:`Merge`}),`.`]}),`
`,t(i.li,{children:`The merged network opens in the demo. Use the list at the top of the demo\r
to switch between the three networks.`}),`
`]})]}),`
`,t(`a`,{id:`basic_operations`}),`
`,t(i.h3,{children:`Basic Operations`}),`
`,t(c,{sequence:`merge`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Choose `,t(i.strong,{children:`Tools → Merge Networks`}),`.`]}),`
`,t(i.li,{children:`Choose the merge type.`}),`
`,n(i.li,{children:[`Under `,t(i.strong,{children:`Merged Network Name:`}),`, keep the suggested name (`,t(i.strong,{children:`Merged\r
Network`}),`) or type another. The field turns red with a message when the\r
name is empty (or only spaces) or a network with that name is already in\r
your workspace. `,t(i.strong,{children:`Merge`}),` stays disabled until the name is filled in and\r
unique.`]}),`
`,n(i.li,{children:[`Under `,t(i.strong,{children:`Select Networks to Merge:`}),`, click a network in `,t(i.strong,{children:`Available\r
Networks`}),` and click the right arrow to move it to `,t(i.strong,{children:`Networks to Merge`}),`.\r
Do the same for each network to merge. The left arrow moves a network\r
back.`]}),`
`,t(i.li,{children:`The first network in Networks to Merge is the base network, marked\r
with a star. Select a network and use the up and down arrows to change\r
the order.`}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Merge`}),`.`]}),`
`,t(i.li,{children:`The merged network is added to your workspace and opens as the current\r
network.`}),`
`]})}),`
`,t(i.p,{children:`The merged network uses the base network's style, version and description. Its\r
network properties come from all the source networks. It is a local network\r
until you save it to NDEx.`}),`
`,t(i.p,{children:`The Merge button stays disabled until the selection fits the merge type. Hover over\r
it to see why.`}),`
`,t(`a`,{id:`matching_nodes`}),`
`,t(i.h3,{children:`How Nodes and Edges Are Matched`}),`
`,n(i.p,{children:[`Two nodes match when they have the same value in their network's matching\r
column. By default this is the `,t(i.strong,{children:`name`}),` column. A network without a name\r
column uses its first node column. You can change the matching column under\r
`,t(i.a,{href:`#advanced-options`,children:`Advanced Options`}),`.`]}),`
`,n(i.p,{children:[`Two edges match when they connect the same two matched nodes in the same\r
direction and have the same value in their `,t(i.strong,{children:`interaction`}),` column.`]}),`
`,t(i.p,{children:`When matched nodes or edges both have a value in the same column, the value\r
from the network higher in the Networks to Merge list is kept. List\r
values are combined, without repeats.`}),`
`,t(i.p,{children:`A warning icon next to a network in Networks to Merge means its matching\r
column holds the same value for more than one node. Pick a different matching\r
column, or keep the option below turned on.`}),`
`,t(i.h3,{children:`Merge Options`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Enable merging nodes/edges in the same network`}),` — on by default. Nodes\r
with the same matching value inside one network are also combined into one\r
node, and so are their matching edges. With this option on, a Union of\r
a single network removes its duplicate nodes. Turn it off to keep them\r
separate.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Merge only nodes and ignore edges`}),` — off by default, and available only\r
for Intersection. The result keeps the shared nodes, and every edge\r
between them from any of the networks, not only the edges all networks\r
share.`]}),`
`]}),`
`,t(`a`,{id:`advanced_options`}),`
`,t(i.h2,{children:`Advanced Options`}),`
`,n(i.p,{children:[`Expand `,t(i.strong,{children:`Advanced Options`}),` to control which columns match nodes and how\r
columns are combined.`]}),`
`,t(i.h3,{children:`Matching Columns`}),`
`,n(i.p,{children:[t(i.strong,{children:`Matching Columns:`}),` shows one drop-down per network in `,t(i.strong,{children:`Networks to\r
Merge`}),`. Choose the node column that identifies nodes in that network. The\r
columns can have different names in different networks, for example\r
`,t(i.strong,{children:`name`}),` in one and `,t(i.strong,{children:`GeneSymbol`}),` in another.`]}),`
`,t(i.h3,{children:`How to Merge Columns`}),`
`,n(i.p,{children:[t(i.strong,{children:`How to merge columns:`}),` is a table with one row per column of the merged\r
network. Use the `,t(i.strong,{children:`Node`}),`, `,t(i.strong,{children:`Edge`}),` and `,t(i.strong,{children:`Network`}),` buttons below it to\r
switch between node, edge and network columns.`]}),`
`,t(i.p,{children:`Each row has:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Column`}),t(i.th,{children:`What it holds`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`One drop-down per source network`}),n(i.td,{children:[`The column whose values fill this row, or `,t(i.strong,{children:`None`}),`.`]})]}),n(i.tr,{children:[t(i.td,{children:`Merged Network`}),t(i.td,{children:`The column's name in the merged network.`})]}),n(i.tr,{children:[t(i.td,{children:`Type`}),t(i.td,{children:`The column's data type in the merged network. The list offers only types that every source column can be converted to.`})]})]})]}),`
`,t(i.p,{children:`Columns with the same name in different networks start out on the same row.`}),`
`,n(i.p,{children:[`In the Node view, the first row is the matching column. It is named\r
`,t(i.strong,{children:`Matching.Attribute`}),` by default; rename it if you like. In the Network\r
view, the first three rows (name, version and description) cannot be renamed.`]}),`
`,n(i.p,{children:[`A row is shown in red when its source columns have conflicting types, its\r
name is empty, or its name repeats another row's. Hover over the row for the\r
reason. `,t(i.strong,{children:`Merge`}),` stays disabled until every name is filled in and unique.`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=merge-DREZk7D_.js.map