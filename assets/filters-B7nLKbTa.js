import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s,Note:c,Steps:l}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Note`,!0),l||o(`Steps`,!0),n(e,{children:[t(i.h1,{children:`Filters`}),`
`,n(i.p,{children:[`A filter finds the nodes and edges that meet a set of conditions, such as\r
"degree at least 5" or "type is protein". It then either selects them or\r
shows only them. You build filters in the `,t(i.strong,{children:`FILTER`}),` tab of the side panel,\r
next to `,t(i.strong,{children:`STYLE`}),`.`]}),`
`,t(i.p,{children:`The FILTER tab works like the Filter tab of Cytoscape Desktop. Filter\r
files move between the two applications.`}),`
`,n(a,{children:[t(s,{panels:[`renderer`,`filter`]}),t(i.p,{children:`Try it on the demo network:`}),n(i.ol,{children:[`
`,n(i.li,{children:[`In the `,t(i.strong,{children:`Filter`}),` panel, click `,t(i.strong,{children:`+`}),` and choose `,t(i.strong,{children:`Column filter`}),`.`]}),`
`,n(i.li,{children:[`Choose the column `,t(i.strong,{children:`Node: Degree`}),` and set a range, for example from 3\r
up.`]}),`
`,t(i.li,{children:`The nodes that match are selected in the network as you change the\r
range.`}),`
`]}),n(i.p,{children:[`Switch the filter from `,t(i.strong,{children:`select`}),` to `,t(i.strong,{children:`show`}),` to hide the nodes that do not\r
match instead.`]})]}),`
`,t(i.h2,{children:`Select Nodes with a Column Filter`}),`
`,t(l,{sequence:`column-filter`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Open the `,t(i.strong,{children:`FILTER`}),` tab of the side panel.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`+`}),` (`,t(i.strong,{children:`Add new condition...`}),`).`]}),`
`,n(i.li,{children:[`Choose `,t(i.strong,{children:`Column filter`}),`.`]}),`
`,n(i.li,{children:[`Open `,t(i.strong,{children:`Choose column...`}),` and choose a column, for example\r
`,t(i.strong,{children:`Node: Degree`}),`.`]}),`
`,t(i.li,{children:`Set the range, for example from 3 up. Type in the two fields or drag\r
the slider.`}),`
`,n(i.li,{children:[`The nodes that pass are selected in the network. To hide the other\r
nodes instead, choose `,t(i.strong,{children:`show`}),` in place of `,t(i.strong,{children:`select`}),`.`]}),`
`,n(i.li,{children:[`With `,t(i.strong,{children:`Apply when filter changes`}),` checked, the filter applies as you\r
change it. Otherwise click `,t(i.strong,{children:`Apply`}),`. The line under Apply reports the\r
result.`]}),`
`]})}),`
`,t(i.h2,{children:`The Filter Tab`}),`
`,t(i.p,{children:`The tab has three parts, from top to bottom:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Part`}),t(i.th,{children:`What it holds`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`The filter picker`}),n(i.td,{children:[`A list of your filters and an options menu (the three dots, `,t(i.strong,{children:`Options...`}),`).`]})]}),n(i.tr,{children:[t(i.td,{children:`The conditions`}),t(i.td,{children:`The conditions of the filter shown in the picker.`})]}),n(i.tr,{children:[t(i.td,{children:`The apply panel`}),t(i.td,{children:`How and when the filter is applied.`})]})]})]}),`
`,t(i.p,{children:`The filter acts on the network in the active view. Filters belong to the\r
workspace, not to one network: the same filter can be applied to any\r
network in the workspace.`}),`
`,t(i.p,{children:`There is always at least one filter. A new workspace starts with an empty\r
one named "Default filter".`}),`
`,t(i.h3,{children:`Managing Filters`}),`
`,t(i.p,{children:`The options menu holds:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Menu item`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`New filter`}),t(i.td,{children:`Creates an empty filter. You are asked for a name.`})]}),n(i.tr,{children:[t(i.td,{children:`Rename current filter`}),t(i.td,{children:`Renames the filter. A name already used by another filter is refused.`})]}),n(i.tr,{children:[t(i.td,{children:`Copy current filter`}),t(i.td,{children:`Makes a copy with the same conditions. Its name is the original's with a number added, such as "Hubs 2".`})]}),n(i.tr,{children:[t(i.td,{children:`Remove current filter`}),t(i.td,{children:`Asks for confirmation. Inactive when only one filter is left.`})]}),n(i.tr,{children:[t(i.td,{children:`Export filters... and Import filters...`}),n(i.td,{children:[`See `,t(i.a,{href:`#filter-files`,children:`Filter Files`}),`.`]})]})]})]}),`
`,t(i.h2,{children:`Building Conditions`}),`
`,n(i.p,{children:[`Click `,t(i.strong,{children:`+`}),` (`,t(i.strong,{children:`Add new condition...`}),`) and choose the kind of condition:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Condition`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Column filter`}),t(i.td,{children:`Compares a table column with a value.`})]}),n(i.tr,{children:[t(i.td,{children:`Degree filter`}),t(i.td,{children:`Counts a node's edges.`})]}),n(i.tr,{children:[t(i.td,{children:`Topology filter`}),t(i.td,{children:`Counts a node's neighbours.`})]}),n(i.tr,{children:[t(i.td,{children:`Group`}),t(i.td,{children:`Holds other conditions.`})]})]})]}),`
`,n(i.p,{children:[`The minus icon on a condition (`,t(i.strong,{children:`Remove this condition`}),`) removes it.`]}),`
`,t(i.h3,{children:`Column Filter`}),`
`,n(i.p,{children:[`Choose a column from the list (`,t(i.strong,{children:`Choose column...`}),`). Node columns come\r
first, then edge columns, labelled like `,t(i.strong,{children:`Node: name`}),` or `,t(i.strong,{children:`Edge: weight`}),`.\r
A condition on a node column tests nodes; one on an edge column tests edges.`]}),`
`,t(i.p,{children:`The comparison depends on the column's type:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Column type`}),t(i.th,{children:`Comparisons`}),t(i.th,{children:`Value`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Text`}),n(i.td,{children:[t(i.strong,{children:`contains`}),`, `,t(i.strong,{children:`doesn't contain`}),`, `,t(i.strong,{children:`is`}),`, `,t(i.strong,{children:`is not`}),`, `,t(i.strong,{children:`matches regex`})]}),t(i.td,{children:`Typed text`})]}),n(i.tr,{children:[t(i.td,{children:`Number (integer or decimal)`}),t(i.td,{children:`is, is not`}),n(i.td,{children:[`A range: `,t(i.strong,{children:`between`}),` `,t(i.em,{children:`low`}),` `,t(i.strong,{children:`and`}),` `,t(i.em,{children:`high`}),` `,t(i.strong,{children:`inclusive.`}),` Set it with the slider or the two fields`]})]}),n(i.tr,{children:[t(i.td,{children:`True/false`}),t(i.td,{children:`is`}),n(i.td,{children:[t(i.strong,{children:`true`}),` or `,t(i.strong,{children:`false`})]})]})]})]}),`
`,t(i.p,{children:`Text comparisons ignore upper and lower case. The matches regex comparison takes a\r
JavaScript regular expression, which must match the whole value, not part\r
of it.`}),`
`,n(i.p,{children:[`For a list column, a third box chooses whether `,t(i.strong,{children:`any element`}),` or\r
`,t(i.strong,{children:`every element`}),` of the list must pass.`]}),`
`,t(i.h3,{children:`Degree Filter`}),`
`,n(i.p,{children:[t(i.strong,{children:`Degree`}),` `,t(i.em,{children:`(edges)`}),` is / is not between `,t(i.em,{children:`low`}),` and `,t(i.em,{children:`high`}),` inclusive.`]}),`
`,n(i.p,{children:[`The edges box chooses which edges to count: `,t(i.strong,{children:`In + Out`}),` (all), `,t(i.strong,{children:`In`}),`\r
(edges that end at the node) or `,t(i.strong,{children:`Out`}),` (edges that start at it). Every edge\r
counts as pointing from its source node to its target node. Degree filters\r
test nodes only.`]}),`
`,t(i.h3,{children:`Topology Filter`}),`
`,n(i.p,{children:[t(i.strong,{children:`Nodes with`}),` `,t(i.strong,{children:`at least`}),` / `,t(i.strong,{children:`less than`}),` `,t(i.em,{children:`N`}),`\r
`,t(i.strong,{children:`neighbours within distance`}),` `,t(i.em,{children:`D`}),`.`]}),`
`,n(i.p,{children:[`A neighbour is any node within `,t(i.em,{children:`D`}),` edges of the node, in either direction.\r
To count only some neighbours, click the topology filter's own +\r
(`,t(i.strong,{children:`Add neighbour condition...`}),`) and add conditions the neighbours must\r
pass. Topology filters test nodes only.`]}),`
`,t(i.h3,{children:`Combining Conditions`}),`
`,t(i.p,{children:`Once a filter or group has two or more conditions, a box above them chooses\r
how they combine:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Match all (AND)`}),` — an element must pass every condition.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Match any (OR)`}),` — an element must pass at least one.`]}),`
`]}),`
`,t(i.p,{children:`Use a Group to mix the two, for example "A and (B or C)". A group can\r
hold other groups.`}),`
`,t(i.h3,{children:`Moving and Grouping Conditions`}),`
`,t(i.p,{children:`Drag a condition by its handle (the dotted icon) to change the filter's\r
structure:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Drop it on`}),t(i.th,{children:`Result`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`A gap between conditions`}),t(i.td,{children:`Moves it there.`})]}),n(i.tr,{children:[t(i.td,{children:`A group or a topology filter`}),t(i.td,{children:`Adds it at the end of that group, or to that topology filter's neighbour conditions.`})]}),n(i.tr,{children:[t(i.td,{children:`Another condition`}),t(i.td,{children:`Puts both in a new Match all (AND) group, in the place of the condition you dropped it on.`})]})]})]}),`
`,t(i.p,{children:`A group left empty by a move is removed. Dragging also works with touch,\r
and with the keyboard: focus the handle, press Space, move with the arrow\r
keys, and press Space again. Escape cancels.`}),`
`,t(i.h3,{children:`Conditions That Cannot Work`}),`
`,t(i.p,{children:`A warning icon appears next to a condition that cannot work on the current\r
network: for example, its column does not exist in this network, the column\r
has the wrong type, or the regular expression is invalid. Hover over the\r
icon to read why. Such a condition matches nothing.`}),`
`,t(i.h2,{children:`Applying a Filter`}),`
`,t(i.p,{children:`The apply panel at the bottom of the tab has two choices:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`select`}),` — the nodes and edges that pass become the selection. The\r
previous selection is replaced, so a filter about nodes only deselects every\r
edge.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`show`}),` — only the nodes and edges that pass stay visible; the rest are\r
hidden. A filter about nodes only hides no edge itself, but an edge whose\r
node is hidden is not drawn. The selection is not changed.`]}),`
`]}),`
`,n(i.p,{children:[`Click `,t(i.strong,{children:`Apply`}),` to apply the filter. When `,t(i.strong,{children:`Apply when filter changes`}),` is\r
checked, the filter is applied again each time you change a condition or\r
pick another filter. It is checked by default for networks with fewer than\r
100,000 nodes and edges. Changing between select and show applies\r
the filter at once.`]}),`
`,t(i.p,{children:`The line under Apply reports the result, for example\r
"Selected 12 nodes and 30 edges in 4 ms". A filter with no conditions does\r
nothing.`}),`
`,t(c,{children:n(i.p,{children:[`The show choice hides elements by setting a visibility bypass on them in the\r
network's style, so the hidden elements stay hidden after a reload and when\r
you save the network. To show every element again, switch the filter to\r
select. See `,t(i.a,{href:`styles`,children:`Styles`}),` for bypasses.`]})}),`
`,n(i.p,{children:[`Applying a filter cannot be undone with `,t(i.strong,{children:`Edit → Undo`}),`.`]}),`
`,t(i.p,{children:`Each network has one applied filter at a time. Applying another filter to\r
the same network replaces the first one's result.`}),`
`,n(i.p,{children:[`In the Hierarchy Viewer, applying a filter from the `,t(i.strong,{children:`FILTER`}),` tab to a\r
subnetwork turns off the subnetwork's own filter panel, if it has one.`]}),`
`,t(i.h2,{children:`Filter Files`}),`
`,n(i.p,{children:[t(i.strong,{children:`Export filters...`}),` saves every filter in the workspace to a file named\r
`,t(i.code,{children:`cytoscape-filters.json`}),`. `,t(i.strong,{children:`Import filters...`}),` adds the filters of such a\r
file to the workspace. An imported filter whose name is taken gets a number\r
added. A message reports how many filters were imported and how many were\r
skipped.`]}),`
`,n(i.p,{children:[`The file format is the one Cytoscape Desktop uses for `,t(i.strong,{children:`Export filters`}),` and\r
`,t(i.strong,{children:`Import filters`}),` in its Filter panel. These parts of a Cytoscape Desktop\r
file are skipped on import:`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[`Chains (the `,t(i.strong,{children:`Chain`}),` tab of Cytoscape Desktop).`]}),`
`,t(i.li,{children:`Filters that use a condition from a Cytoscape Desktop app.`}),`
`]}),`
`,t(i.p,{children:`Whether a filter selects or shows is not saved in the file.`}),`
`,n(i.p,{children:[`Filters are saved in your browser with the workspace. They are kept when\r
you delete networks. `,t(i.strong,{children:`Help → Developer → Clear Local Cache`}),` and opening a workspace\r
from NDEx remove them, and `,t(i.strong,{children:`Save Workspace`}),` to NDEx does not include them.\r
Export your filters to keep a copy.`]}),`
`,t(i.h3,{children:`Limits`}),`
`,n(i.ul,{children:[`
`,t(i.li,{children:`A file over 5,000,000 characters, nested more than 32 levels deep, or\r
holding more than 10,000 conditions is refused.`}),`
`,t(i.li,{children:`A regular expression longer than 1,000 characters is refused.`}),`
`,t(i.li,{children:`Filters run in the browser tab. A very slow regular expression on a large\r
network can make the tab unresponsive while it runs.`}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=filters-B7nLKbTa.js.map