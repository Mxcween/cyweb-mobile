import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s,Screenshot:c,Steps:l,VisualPropertyTable:u,WithoutDemo:d}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Screenshot`,!0),l||o(`Steps`,!0),u||o(`VisualPropertyTable`,!0),d||o(`WithoutDemo`,!0),n(e,{children:[t(i.h1,{children:`Styles`}),`
`,t(`a`,{id:`styles`}),`
`,n(i.p,{children:[`A style decides how a network looks: node colors and shapes, edge widths and\r
arrows, labels, and the background. You edit it in the `,t(i.strong,{children:`STYLE`}),` tab of the\r
side panel, also called the `,t(i.em,{children:`Vizmapper`}),`.`]}),`
`,t(a,{children:t(s,{caption:`Live demo — this is the real Style panel on a 10-node yeast network. Changes stay in this tab and never touch your workspace.`})}),`
`,t(i.h2,{children:`Introduction to the Style Interface`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`STYLE`}),` tab has three tabs of its own: `,t(i.strong,{children:`NODES`}),`, `,t(i.strong,{children:`EDGES`}),` and\r
`,t(i.strong,{children:`NETWORK`}),`. Each lists the visual properties of that group. Every property\r
row has three boxes:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Box`}),t(i.th,{children:`What it holds`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Default`}),t(i.td,{children:`The value every node or edge gets unless something overrides it. Click it to change the default.`})]}),n(i.tr,{children:[t(i.td,{children:`Mapping`}),n(i.td,{children:[`A rule that sets the value from a table column, per node or edge. Click it to create or edit the mapping. See `,t(i.a,{href:`#how-mappings-work`,children:`How Mappings Work`}),`.`]})]}),n(i.tr,{children:[t(i.td,{children:`Bypass`}),t(i.td,{children:`A fixed value for the nodes or edges you select. It overrides both the default and the mapping. Select at least one node or edge first; the box is inactive otherwise.`})]})]})]}),`
`,t(i.p,{children:`A mapping wins over the default for every node or edge it covers. A bypass\r
wins over both.`}),`
`,t(i.p,{children:`Two properties carry an extra option:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Height`}),` has `,t(i.strong,{children:`Lock node width and height`}),`. It makes Width follow\r
Height, so a node keeps its proportions. Width is inactive while the\r
lock is on.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Stroke Color`}),` has `,t(i.strong,{children:`Edge color to arrows`}),`. It paints the arrows with the\r
edge's Stroke Color. The arrow color properties are inactive while it is\r
on.`]}),`
`]}),`
`,t(i.p,{children:`Hover over an inactive box to see why it is inactive.`}),`
`,t(i.h2,{children:`How Mappings Work`}),`
`,n(i.p,{children:[`A mapping reads a table column and turns each value into a visual value. Open\r
a property's `,t(i.strong,{children:`Mapping`}),` box, choose a `,t(i.strong,{children:`Column`}),`, then a `,t(i.strong,{children:`Mapping Type`}),`:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Mapping type`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Passthrough`}),n(i.td,{children:[`The column value is used as-is. Typical use: label each node with its gene name. For a color property the column must hold text that names a color (`,t(i.code,{children:`#ff0000`}),`, `,t(i.code,{children:`red`}),`, `,t(i.code,{children:`rgb(255,0,0)`}),`); a value that is not a color falls back to the default.`]})]}),n(i.tr,{children:[t(i.td,{children:`Discrete`}),t(i.td,{children:`Each distinct column value gets its own visual value. Typical use: a different shape per molecule type, or a different edge color per interaction type.`})]}),n(i.tr,{children:[t(i.td,{children:`Continuous`}),t(i.td,{children:`A numeric column maps onto a range. A color property gets a color gradient; a size property gets a size range. Drag the handles on the chart to change where the range starts and ends, and click the chart to add a handle.`})]})]})]}),`
`,t(i.p,{children:`Each mapping type accepts only some columns:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Mapping type`}),t(i.th,{children:`Columns it accepts`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Passthrough`}),n(i.td,{children:[`A column of the property's own type. Text properties accept any column that is not a list. Color properties and `,t(i.strong,{children:`Image/Chart 1`}),` accept String columns only.`]})]}),n(i.tr,{children:[t(i.td,{children:`Discrete`}),t(i.td,{children:`Any column, including lists. For a list column, each node or edge uses the first value in its list, as Cytoscape Desktop does. An empty list gets the default.`})]}),n(i.tr,{children:[t(i.td,{children:`Continuous`}),t(i.td,{children:`Integer, Long integer and Double columns.`})]})]})]}),`
`,t(i.p,{children:`A column or mapping type that cannot apply is grayed out. Hover over it to\r
see why.`}),`
`,n(i.p,{children:[`A discrete mapping lists every distinct value of the column. Type in the\r
`,t(i.strong,{children:`Search values`}),` field above the list to show only the values that contain\r
the text; case does not matter. While the field holds text, the form shows\r
how many values match, such as `,t(i.strong,{children:`12 of 3,400 values`}),`. The header checkbox\r
then selects only the matching values, and `,t(i.strong,{children:`Remove selected`}),` and `,t(i.strong,{children:`Apply\r
to selected`}),` change only those. Clear the field to see every value again;\r
values you set while searching stay set. Choosing a different column, or\r
switching to another network, clears the field.`]}),`
`,n(i.p,{children:[`For a continuous color mapping you can pick a palette. Click the button\r
next to `,t(i.strong,{children:`Current Palette:`}),`. The `,t(i.strong,{children:`Set Palette`}),` dialog has three tabs:\r
`,t(i.strong,{children:`Sequential`}),`, `,t(i.strong,{children:`Diverging`}),` and `,t(i.strong,{children:`Viridis`}),`. It opens on Diverging when the\r
column holds both negative and positive values, and on Sequential otherwise.\r
Check `,t(i.strong,{children:`reverse colors`}),` to flip a palette, or `,t(i.strong,{children:`colorblind-friendly`}),` to list\r
only palettes that stay readable with color blindness. The palettes come from\r
published recommendations for scientific and cartographic color, such as\r
`,t(i.a,{href:`https://colorbrewer2.org`,children:`ColorBrewer`}),` and Viridis.`]}),`
`,t(i.h3,{children:`Continuous Mappings on Shapes and Line Types`}),`
`,n(i.p,{children:[t(i.strong,{children:`Shape`}),`, `,t(i.strong,{children:`Border Line Type`}),`, `,t(i.strong,{children:`Line Type`}),`, the arrow shapes, and each\r
`,t(i.strong,{children:`Image/Chart`}),` and `,t(i.strong,{children:`Image/Chart Position`}),` row can also take a continuous\r
mapping. The form shows a track with handles above a number axis. Each\r
handle has a value (a shape, a line type, a graphic or a position) and a\r
threshold. Click a handle's value to change it: a graphic opens the\r
`,t(i.strong,{children:`Custom Graphics`}),` dialog, a position opens the Position editor. A new\r
continuous mapping on these rows starts with every handle at the row's\r
default. A node or edge gets the value of the last handle whose threshold\r
its column value has reached. Values do not blend between handles.`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[`Click the track, or click `,t(i.strong,{children:`New Handle`}),`, to add a handle.`]}),`
`,t(i.li,{children:`Drag a middle handle to move its threshold, or click its × to delete it.`}),`
`,t(i.li,{children:`Type a number into a handle to set its threshold exactly. The first and\r
last handles move only this way.`}),`
`,t(i.li,{children:`The boxes at the two ends set the value for column values below the first\r
threshold and above the last one.`}),`
`]}),`
`,t(c,{id:`continuous-shape`}),`
`,t(i.h3,{children:`Opacity`}),`
`,n(i.p,{children:[`Opacity properties, such as `,t(i.strong,{children:`Opacity`}),`, `,t(i.strong,{children:`Border Opacity`}),` and\r
`,t(i.strong,{children:`Label Opacity`}),`, show their values as percentages, from 0% (invisible) to\r
100% (solid).`]}),`
`,t(i.h3,{children:`Line Types Cytoscape Web Cannot Draw`}),`
`,t(i.p,{children:`Cytoscape Web draws solid, dotted and dashed lines, plus double lines for\r
node borders. When you import a CX2 file whose style uses another line type,\r
a message lists the types it found. Cytoscape Web draws them as solid lines.`}),`
`,t(i.h2,{children:`Charts and Images on Nodes`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Custom Graphics`}),` section closes the `,t(i.strong,{children:`NODES`}),` tab. Each of its\r
`,t(i.strong,{children:`Image/Chart`}),` rows draws a chart, a gradient or an image on every node.`]}),`
`,n(i.p,{children:[`A node has nine Image/Chart slots. Cytoscape Web draws every slot, stacked in\r
slot order: slot 9 is on top. The section lists `,t(i.strong,{children:`Image/Chart 1`}),` and every\r
slot that already has a graphic. Click `,t(i.strong,{children:`Add Custom Graphic Slot`}),` to list\r
the next slot, up to nine. A slot you add and leave empty is not listed the\r
next time you open the tab.`]}),`
`,t(i.p,{children:`To stack a second graphic on a node that has one:`}),`
`,t(l,{sequence:`custom-graphic-slot`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Add Custom Graphic Slot`}),`, below the last `,t(i.strong,{children:`Image/Chart`}),` row.`]}),`
`,n(i.li,{children:[`The section lists `,t(i.strong,{children:`Image/Chart 2`}),`. Click its Default box.`]}),`
`,n(i.li,{children:[`Make the graphic, as in `,t(i.a,{href:`#charts`,children:`Charts`}),` or `,t(i.a,{href:`#gradients`,children:`Gradients`}),`, and\r
click `,t(i.strong,{children:`Confirm`}),`. Each node draws `,t(i.strong,{children:`Image/Chart 2`}),` over\r
`,t(i.strong,{children:`Image/Chart 1`}),`.`]}),`
`]})}),`
`,t(i.p,{children:`When more than 1,000 nodes have a chart, charts are not drawn, and a warning\r
says so. Nodes without a chart do not count toward the 1,000. Images, gradients, and the first pie or donut centered on the node\r
with up to 16 slices still draw.`}),`
`,t(i.h3,{children:`Charts`}),`
`,t(i.p,{children:`A chart shows several numeric columns of a node.`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Chart`}),t(i.th,{children:`Draws`})]})}),n(i.tbody,{children:[n(i.tr,{children:[n(i.td,{children:[t(i.strong,{children:`Pie Chart`}),`, `,t(i.strong,{children:`Donut Chart`})]}),t(i.td,{children:`One slice per column.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Bar Chart`})}),n(i.td,{children:[`One bar per column: `,t(i.strong,{children:`Grouped`}),`, `,t(i.strong,{children:`Stacked`}),`, `,t(i.strong,{children:`Heat Strips`}),` (bars colored by value) or `,t(i.strong,{children:`Up-Down`}),` (one color above zero, one below).`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Box Chart`})}),t(i.td,{children:`The median, quartiles and outliers of the columns' values.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Heat Map`})}),t(i.td,{children:`One cell per column, colored by value.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Line Chart`})}),t(i.td,{children:`One line through the columns' values.`})]})]})]}),`
`,t(l,{sequence:`node-chart`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Click the Default box of an `,t(i.strong,{children:`Image/Chart`}),` row. The `,t(i.strong,{children:`Custom Graphics`}),`\r
dialog opens.`]}),`
`,n(i.li,{children:[`Choose a chart type, then click `,t(i.strong,{children:`Next`}),`.`]}),`
`,n(i.li,{children:[`Move up to 16 numeric columns to `,t(i.strong,{children:`Selected Attributes`}),`. Their order sets\r
their order in the chart. Bar, box, heat map and line charts also list\r
number list columns (integer, double or long lists). Each list column\r
draws as its own series: a box chart draws one box per list. Click\r
`,t(i.strong,{children:`Next`}),`.`]}),`
`,n(i.li,{children:[`Choose the colors. Most charts take one color per column. A heat map, heat\r
strips and up-down bars take three: `,t(i.strong,{children:`Up`}),`, `,t(i.strong,{children:`Zero`}),` and `,t(i.strong,{children:`Down`}),`. Click\r
`,t(i.strong,{children:`Next`}),`.`]}),`
`,n(i.li,{children:[`Set the chart's properties: `,t(i.strong,{children:`Start Angle (degrees)`}),` and `,t(i.strong,{children:`Hole Size`}),`\r
for a pie or donut, `,t(i.strong,{children:`Bar Type`}),` and `,t(i.strong,{children:`Separation`}),` for bars, `,t(i.strong,{children:`Line\r
Width`}),` for lines, `,t(i.strong,{children:`Orientation`}),` and the axes for the others. Bar, box\r
and line charts also have labels:`,`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Show values`}),` labels each bar or point.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Item Label Column`}),` names a string list column whose entries replace\r
the values as labels, in order. `,t(i.strong,{children:`None`}),` shows the values.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Item Label Font Size`}),` sets the size of those labels.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Domain Labels Column`}),` names a string list column whose entries label\r
the categories. They show when `,t(i.strong,{children:`Show category axis`}),` is on.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Domain Label Position`}),` turns the category labels: `,t(i.strong,{children:`Standard`}),`,\r
`,t(i.strong,{children:`Up 45°`}),`, `,t(i.strong,{children:`Down 45°`}),`, `,t(i.strong,{children:`Up 90°`}),` or `,t(i.strong,{children:`Down 90°`}),`.`]}),`
`]}),`
`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Confirm`}),`. Every node draws the chart.`]}),`
`]})}),`
`,t(i.p,{children:`The preview on the right draws a bar, box, heat map or line chart with the\r
first node's values and labels. A pie or donut preview shows equal slices.`}),`
`,t(i.p,{children:`A chart from a Cytoscape Desktop file keeps the labels it was saved with.\r
Bar and line charts show value labels and category labels, and bar, box and\r
line charts show the numbers of their value axis. Labels sit inside the\r
node's edges. A box chart draws no value labels.`}),`
`,t(i.p,{children:`A heat map's color scale spans the lowest to the highest value of the selected\r
columns across all nodes, so the same color means the same value on every\r
node. Bar, box and line charts share one value axis across all nodes the same\r
way, so a taller bar means a larger value on every node. Bar and line axes\r
start at zero.`}),`
`,t(i.p,{children:`To change an existing chart's type:`}),`
`,t(l,{sequence:`chart-type`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Click the Default box of the chart's `,t(i.strong,{children:`Image/Chart`}),` row. The dialog lists\r
the chart's settings in sections.`]}),`
`,n(i.li,{children:[`Open `,t(i.strong,{children:`Graphic Type`}),` and choose the other type.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Confirm`}),`.`]}),`
`]})}),`
`,n(i.p,{children:[`The selected attributes, their colors and palette carry over; between a\r
pie and a donut the start angle does too. The donut's `,t(i.strong,{children:`Hole Size`}),` is kept\r
separately. A pie or donut drops number list columns and their colors; if\r
no attribute is left, `,t(i.strong,{children:`Confirm`}),` stays grayed out. Settings the dialog has no control for, such as those Cytoscape\r
Desktop wrote, are kept as they are.`]}),`
`,n(i.p,{children:[`A chart can carry its own values instead of reading columns, when an app or a\r
Cytoscape Desktop file set them. Its `,t(i.strong,{children:`Chart Properties`}),` stay editable and\r
`,t(i.strong,{children:`Confirm`}),` keeps the values.`]}),`
`,n(i.p,{children:[`A graphic made by a Cytoscape Desktop app that this dialog cannot draw shows\r
its type name in the Default box. The dialog says it is kept unchanged.\r
`,t(i.strong,{children:`Confirm`}),` stays off until you pick a graphic type to replace it; `,t(i.strong,{children:`Cancel`}),`\r
keeps it.`]}),`
`,t(i.p,{children:`The chart types are grayed out when the node table has no numeric columns\r
and no number list columns. When every numeric column is a list, only pie and\r
donut are grayed out: they need one number per node.`}),`
`,t(i.p,{children:`To chart only some nodes, select them and use the Bypass box instead of the\r
Default box:`}),`
`,t(l,{sequence:`chart-bypass`,children:n(i.ol,{children:[`
`,t(i.li,{children:`Select the nodes.`}),`
`,n(i.li,{children:[`Click the Bypass box of an `,t(i.strong,{children:`Image/Chart`}),` row.`]}),`
`,n(i.li,{children:[`Click the value box after `,t(i.strong,{children:`Apply the bypass value to all selected\r
nodes`}),`. The `,t(i.strong,{children:`Custom Graphics`}),` dialog opens.`]}),`
`,n(i.li,{children:[`Make the chart as in steps 2 to 6 above, then click `,t(i.strong,{children:`Close`}),`. Only the\r
selected nodes draw the chart.`]}),`
`]})}),`
`,t(i.p,{children:`To remove a graphic:`}),`
`,t(l,{sequence:`chart-remove`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Click the Default box of the graphic's `,t(i.strong,{children:`Image/Chart`}),` row.`]}),`
`,n(i.li,{children:[`Click the red `,t(i.strong,{children:`Remove custom graphic`}),` button at the top right. The\r
dialog closes and the nodes no longer draw the graphic.`]}),`
`]})}),`
`,t(i.h3,{children:`Gradients`}),`
`,n(i.p,{children:[`A `,t(i.strong,{children:`Linear Gradient`}),` or `,t(i.strong,{children:`Radial Gradient`}),` fills the node with a blend of\r
colors. Gradients need no columns.`]}),`
`,t(l,{sequence:`node-gradient`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Click the Default box of an `,t(i.strong,{children:`Image/Chart`}),` row.`]}),`
`,n(i.li,{children:[`Choose `,t(i.strong,{children:`Linear Gradient`}),` or `,t(i.strong,{children:`Radial Gradient`}),`, then click `,t(i.strong,{children:`Next`}),`.`]}),`
`,n(i.li,{children:[`Set each color stop: its color and its `,t(i.strong,{children:`Position`}),`, from 0 (start) to 1\r
(end). Click `,t(i.strong,{children:`Add stop`}),` for another.`]}),`
`,n(i.li,{children:[`For a linear gradient, set `,t(i.strong,{children:`Angle (degrees)`}),`: 0 runs left to right, 90\r
bottom to top. For a radial gradient, set `,t(i.strong,{children:`Center X`}),`, `,t(i.strong,{children:`Center Y`}),` and\r
`,t(i.strong,{children:`Radius`}),`.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Confirm`}),`.`]}),`
`]})}),`
`,t(i.h3,{children:`Size and Position`}),`
`,n(i.p,{children:[t(i.strong,{children:`Lock Size to Node`}),`, at the top of the section, applies to all nine slots.\r
While it is checked, each graphic is drawn at the node's size, and the\r
`,t(i.strong,{children:`Image/Chart Size`}),` rows are grayed out. Uncheck it to give each graphic its\r
own size.`]}),`
`,n(i.p,{children:[`Click the arrow at the right of an `,t(i.strong,{children:`Image/Chart`}),` row to show its\r
`,t(i.strong,{children:`Image/Chart Size`}),` and `,t(i.strong,{children:`Image/Chart Position`}),` rows.`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Image/Chart Size`}),` is the graphic's width and height.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Image/Chart Position`}),` places the graphic. Pick a `,t(i.strong,{children:`Node anchor`}),` and a\r
`,t(i.strong,{children:`Graphic anchor`}),` from the two grids of nine points: the graphic moves so\r
that the two points meet. `,t(i.strong,{children:`X offset`}),` and `,t(i.strong,{children:`Y offset`}),` move it further.\r
With node anchor top right and graphic anchor bottom left, the graphic sits\r
outside the node, corner to corner. `,t(i.strong,{children:`Justification`}),` is grayed out: it\r
has no effect on a graphic, and its value is kept for Cytoscape Desktop.\r
The row's small grid fills the node anchor and outlines the graphic anchor.`]}),`
`,n(i.li,{children:[`Position does not move a `,t(i.strong,{children:`Linear Gradient`}),` or a `,t(i.strong,{children:`Radial Gradient`}),`: a\r
gradient is always centered on the node, as in Cytoscape Desktop. Its Size\r
still applies. The Position editor shows a note when the slot holds a\r
gradient.`]}),`
`]}),`
`,t(i.p,{children:`To place a chart outside its node, corner to corner:`}),`
`,t(l,{sequence:`graphic-size-position`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Uncheck `,t(i.strong,{children:`Lock Size to Node`}),`, at the top of the `,t(i.strong,{children:`Custom Graphics`}),`\r
section.`]}),`
`,n(i.li,{children:[`Click the arrow at the right of the chart's `,t(i.strong,{children:`Image/Chart`}),` row.`]}),`
`,n(i.li,{children:[`The `,t(i.strong,{children:`Image/Chart Size`}),` and `,t(i.strong,{children:`Image/Chart Position`}),` rows show. Click\r
the Default box of `,t(i.strong,{children:`Image/Chart Position`}),`.`]}),`
`,n(i.li,{children:[`In the Position editor, click the top right point of `,t(i.strong,{children:`Node anchor`}),` and\r
the bottom left point of `,t(i.strong,{children:`Graphic anchor`}),`.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Confirm`}),`. The chart's bottom left corner meets the node's top\r
right corner.`]}),`
`]})}),`
`,t(i.h3,{children:`Mappings`}),`
`,n(i.p,{children:[`An `,t(i.strong,{children:`Image/Chart`}),` row takes a discrete, passthrough or continuous mapping.\r
An `,t(i.strong,{children:`Image/Chart Position`}),` row takes a discrete or continuous mapping: no\r
column holds a position, so it has no passthrough. A continuous mapping steps\r
from one value to the next at each threshold, as described in\r
`,t(i.a,{href:`#continuous-mappings-on-shapes-and-line-types`,children:`Continuous Mappings on Shapes and Line Types`}),`.\r
For example, map `,t(i.strong,{children:`Image/Chart 2`}),` from `,t(i.strong,{children:`BetweennessCentrality`}),` to show a\r
different image on the most central nodes.`]}),`
`,t(i.p,{children:`To give the nodes with one column value their own graphic:`}),`
`,t(l,{sequence:`graphic-mapping`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Click the `,t(i.strong,{children:`Mapping`}),` box of an `,t(i.strong,{children:`Image/Chart`}),` row.`]}),`
`,n(i.li,{children:[`Choose the `,t(i.strong,{children:`Column`}),` and `,t(i.strong,{children:`discrete`}),` as the `,t(i.strong,{children:`Mapping Type`}),`. The form\r
lists each value of the column.`]}),`
`,n(i.li,{children:[`Click the value box of a row. The `,t(i.strong,{children:`Custom Graphics`}),` dialog opens. Make\r
the graphic and click `,t(i.strong,{children:`Confirm`}),`.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Close`}),`. The nodes with that value draw the graphic.`]}),`
`]})}),`
`,n(i.p,{children:[`A passthrough mapping also reads a chart or gradient from a String column\r
written by Cytoscape Desktop. Each cell holds the class name, a colon, and the\r
settings as JSON, for example\r
`,t(i.code,{children:`org.cytoscape.BarChart:{"cy_dataColumns":["a","b"],"cy_colors":["#1f77b4","#ff7f0e"]}`}),`.\r
The classes are `,t(i.code,{children:`BarChart`}),`, `,t(i.code,{children:`BoxChart`}),`, `,t(i.code,{children:`HeatMapChart`}),`, `,t(i.code,{children:`LineChart`}),`,\r
`,t(i.code,{children:`PieChart`}),`, `,t(i.code,{children:`RingChart`}),`, `,t(i.code,{children:`LinearGradient`}),` and `,t(i.code,{children:`RadialGradient`}),`. A cell with\r
another class, or with settings that are not valid JSON, shows the slot's\r
default.`]}),`
`,t(i.h3,{children:`Images`}),`
`,n(i.p,{children:[`To give each node its own image, put the images in a String node column:\r
either a web address (`,t(i.code,{children:`https://…`}),`) or the image data itself, as base64 text,\r
with or without a `,t(i.code,{children:`data:`}),` prefix. Then map the column onto\r
`,t(i.strong,{children:`Image/Chart 1`}),`:`]}),`
`,t(l,{sequence:`node-images`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Open the network. Its node table needs the image column; here it is\r
`,t(i.strong,{children:`image`}),`, holding base64 image data.`]}),`
`,n(i.li,{children:[`In the `,t(i.strong,{children:`STYLE`}),` tab, open `,t(i.strong,{children:`NODES`}),` and click the `,t(i.strong,{children:`Mapping`}),` box of\r
`,t(i.strong,{children:`Image/Chart 1`}),`, in the `,t(i.strong,{children:`Custom Graphics`}),` section at the bottom.`]}),`
`,n(i.li,{children:[`Choose the image column as the `,t(i.strong,{children:`Column`}),` and `,t(i.strong,{children:`passthrough`}),` as the\r
`,t(i.strong,{children:`Mapping Type`}),`.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Close`}),`. Each node shows its own image.`]}),`
`]})}),`
`,n(i.p,{children:[`To put the same image on every node, choose `,t(i.strong,{children:`Image`}),` in the `,t(i.strong,{children:`Custom\r
Graphics`}),` dialog. Choose `,t(i.strong,{children:`URL`}),` to enter a web address, or `,t(i.strong,{children:`Upload`}),` to\r
use a PNG, JPEG, SVG, GIF or WebP file of up to 2 MB. An uploaded image is\r
stored in the network itself.`]}),`
`,n(i.p,{children:[`Cytoscape Desktop does not show images from a CX2 file, because it loads\r
images from its own image library. Downloading such a network shows a warning,\r
and an `,t(i.strong,{children:`Image/Chart`}),` row that holds an image, or maps one from a column,\r
shows an info icon saying so. Desktop draws charts and gradients, so rows that\r
hold only those show no icon.`]}),`
`,t(i.h2,{children:`Styles and Networks`}),`
`,t(i.p,{children:`Every network uses one style. Styles belong to the workspace, not to a\r
network: several networks can use the same style, and changing a style changes\r
every network that uses it. Bypasses stay with their own network.`}),`
`,n(i.p,{children:[`The bar above the `,t(i.strong,{children:`NODES`}),`, `,t(i.strong,{children:`EDGES`}),` and `,t(i.strong,{children:`NETWORK`}),` tabs shows the style the\r
network uses. Click its name to open the `,t(i.strong,{children:`Styles`}),` dialog. Clicking a style\r
there makes the network use it. Nothing is copied, and you can undo the change.`]}),`
`,t(i.p,{children:`Each network keeps its own undo history, even when it shares a style. Undoing a\r
style change made through one network restores the value that network had\r
before, even if you have changed the same property through another network\r
since.`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Styles`}),` dialog lists the styles in your workspace by name, used or not,\r
then the presets that come with Cytoscape Web. A filled star marks your favorites\r
and a lock marks the presets. The style this network uses has a check mark and a\r
colored border. A number at the bottom right of a style says how many networks\r
use it; point at it to see "Used by 3 networks". When other networks use the\r
same style as this one, a line under the bar says so: "Used by 3 networks —\r
changes apply to all."`]}),`
`,t(i.p,{children:`Each style's picture draws the same triangle of three nodes and three edges,\r
not your network, so styles are easy to compare. A mapping shows a few of its\r
values: the first, a middle and the last value of a discrete mapping, or the\r
lowest, middle and highest value of a continuous one. Nodes show them from the\r
top, then bottom left, then bottom right. Passthrough mappings show their\r
default, except the node label, which shows sample text such as "Node A" and\r
"Node B" in the style's label font, size and color. Edge labels are not shown.`}),`
`,n(i.p,{children:[`Point at a style to show its ⋮ button, with `,t(i.strong,{children:`Rename`}),`, `,t(i.strong,{children:`Duplicate`}),`,\r
`,t(i.strong,{children:`Favorite`}),` and `,t(i.strong,{children:`Delete`}),`. The `,t(i.strong,{children:`Styles`}),` dialog stays open while\r
you use them. Presets offer only `,t(i.strong,{children:`Duplicate`}),` and `,t(i.strong,{children:`Reset to Original`}),`: they\r
cannot be renamed or deleted, but you can change them like any other style, and\r
`,t(i.strong,{children:`Reset to Original`}),` puts back the preset as it comes with Cytoscape Web. Presets you\r
change belong to this browser, not to the workspace: they keep your changes\r
when you open another workspace, and in your other Cytoscape Web tabs. Only\r
`,t(i.strong,{children:`Help → Developer → Clear Local Cache`}),` removes them.`]}),`
`,n(i.p,{children:[t(i.strong,{children:`Favorite`}),` keeps one of your styles in this browser. Its star is filled,\r
in the dialog and in the bar. Clicking the star before a style's name in the\r
dialog does the same. Nothing is copied: the networks that use it keep it, and you can still\r
change, rename or delete it. A favorite stays when you open another workspace,\r
and is in your other Cytoscape Web tabs too. Choose `,t(i.strong,{children:`Favorite`}),` again to make\r
it an ordinary style of your workspace. Removing networks never offers\r
to remove a favorite with them.`]}),`
`,n(i.p,{children:[`Changing or renaming a style marks every network that uses it as modified, so `,t(i.strong,{children:`Save\r
Workspace`}),` saves them all. Deleting or resetting a style asks first and cannot\r
be undone. The networks that used a deleted style switch to `,t(i.strong,{children:`Minimal`}),`, and\r
their undo history is cleared.`]}),`
`,n(i.p,{children:[`Type in `,t(i.strong,{children:`Search styles`}),` to filter the styles by name; presets also match on\r
what they look like. The presets are:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Style`}),t(i.th,{children:`Looks like`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Minimal`}),t(i.td,{children:`Small pale nodes, faint edges`})]}),n(i.tr,{children:[t(i.td,{children:`Directed`}),t(i.td,{children:`Arrowheads for directed graphs`})]}),n(i.tr,{children:[t(i.td,{children:`High Contrast`}),t(i.td,{children:`Heavy dark shapes for projectors`})]}),n(i.tr,{children:[t(i.td,{children:`Dark`}),t(i.td,{children:`Light nodes on a dark canvas`})]}),n(i.tr,{children:[t(i.td,{children:`Big Labels`}),t(i.td,{children:`Oversized text for figures`})]}),n(i.tr,{children:[t(i.td,{children:`Outline`}),t(i.td,{children:`Unfilled nodes, colored borders`})]}),n(i.tr,{children:[t(i.td,{children:`Box`}),t(i.td,{children:`Square-cornered rectangles`})]}),n(i.tr,{children:[t(i.td,{children:`Blueprint`}),t(i.td,{children:`Dashed edges, hexagonal nodes`})]})]})]}),`
`,t(i.p,{children:`The ⋮ button at the right of the bar manages the network's style:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`New Style…`}),` makes a copy of the current style under a name you choose,\r
and the network uses the copy;`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Duplicate Style`}),` makes a copy that no network uses yet;`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Rename Style…`}),`, `,t(i.strong,{children:`Favorite`}),` and `,t(i.strong,{children:`Delete Style`}),`, which presets do not\r
offer;`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Reset to Original`}),`, for a preset you have changed.`]}),`
`]}),`
`,t(i.p,{children:`Where a network's style comes from:`}),`
`,n(i.ul,{children:[`
`,t(i.li,{children:`A network opened from NDEx or a CX2 file brings its own style. When that\r
style is identical to one already in your workspace, the network uses the\r
existing style instead of adding a second copy. Names and bypasses are not\r
compared.`}),`
`,n(i.li,{children:[`A network imported from a SIF file, an edge list or a table uses\r
`,t(i.strong,{children:`Minimal`}),`.`]}),`
`,t(i.li,{children:`A duplicated network, or a network made from a selection, uses the same\r
style as the network it came from.`}),`
`]}),`
`,n(i.p,{children:[`Removing a network keeps its style in the workspace, unless you check `,t(i.strong,{children:`Also\r
remove the style no other network uses`}),` in the confirmation. The option\r
appears only when the network is the last one using a style of yours; presets\r
are never removed. Your other styles live in this browser's local workspace.`]}),`
`,t(i.h3,{children:`Use One Style on Two Networks`}),`
`,t(l,{sequence:`share-style`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Open the `,t(i.strong,{children:`STYLE`}),` tab and click the style's name, above the `,t(i.strong,{children:`NODES`}),`\r
tab.`]}),`
`,n(i.li,{children:[`In the `,t(i.strong,{children:`Styles`}),` dialog, click `,t(i.strong,{children:`Dark`}),`, one of the presets at the end.`]}),`
`,t(i.li,{children:`The network now uses Dark.`}),`
`,n(i.li,{children:[`In the `,t(i.strong,{children:`WORKSPACE`}),` tab, click the second network.`]}),`
`,n(i.li,{children:[`In the `,t(i.strong,{children:`STYLE`}),` tab, click the style name again, and click `,t(i.strong,{children:`Dark`}),`.`]}),`
`,t(i.li,{children:`Both networks now use Dark. A change to Dark changes both of them.`}),`
`]})}),`
`,t(i.h3,{children:`Styles in CX2 Files and NDEx`}),`
`,t(i.p,{children:`Saving a network to NDEx, or downloading it as a CX2 file, saves the style the\r
network uses, with its bypasses. Cytoscape Desktop, the NDEx website and\r
Cytoscape Web 1.0 draw the network with that style. Cytoscape Web also saves\r
the style's name, so opening the file again brings the style back under the\r
same name.`}),`
`,t(i.p,{children:`A CX2 file saved by an earlier version of Cytoscape Web can hold several\r
styles. Opening it adds all of them to your workspace, and the network uses\r
the one that was active.`}),`
`,t(i.h2,{children:`List of Node, Edge and Network Properties`}),`
`,t(i.p,{children:`These tables come from the application itself, so they always match the\r
version you are running.`}),`
`,t(i.h3,{children:`Node Properties`}),`
`,t(u,{group:`node`}),`
`,t(i.h3,{children:`Edge Properties`}),`
`,t(u,{group:`edge`}),`
`,t(i.h3,{children:`Network Properties`}),`
`,t(u,{group:`network`}),`
`,t(i.h2,{children:`Styles Tutorial`}),`
`,t(a,{children:n(i.p,{children:[`Use the live demo at the top of this page. It runs on a 10-node piece of\r
the `,t(i.em,{children:`galFiltered`}),` yeast network, which has gene expression columns. Press\r
`,t(i.strong,{children:`Reset`}),` at any time to start over.`]})}),`
`,t(d,{children:n(i.p,{children:[`Follow along in the editor on a network with a numeric node column. The\r
steps name the columns of the `,t(i.em,{children:`galFiltered`}),` yeast network: `,t(i.code,{children:`interaction`}),` on\r
edges and `,t(i.code,{children:`gal1RGexp`}),` on nodes.`]})}),`
`,t(i.h3,{children:`Creating a Basic Style with Discrete and Continuous Mappings`}),`
`,t(i.p,{children:`Steps 1–2 set two default values. Steps 3–5 color the edges by interaction\r
type with a discrete mapping, steps 6–8 color the nodes by expression with\r
a continuous mapping, and steps 9–10 add a bypass.`}),`
`,t(l,{sequence:`styles-tutorial`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`In the `,t(i.strong,{children:`NODES`}),` tab of the `,t(i.strong,{children:`STYLE`}),` panel, click the `,t(i.strong,{children:`Default`}),` box of\r
`,t(i.strong,{children:`Shape`}),`. Choose the ellipse, then click `,t(i.strong,{children:`Confirm`}),`.`]}),`
`,n(i.li,{children:[`Click the `,t(i.strong,{children:`Default`}),` box of `,t(i.strong,{children:`Fill Color`}),` and choose a light grey, then\r
click `,t(i.strong,{children:`Confirm`}),`.`]}),`
`,n(i.li,{children:[`Open the `,t(i.strong,{children:`EDGES`}),` tab. Click the `,t(i.strong,{children:`Mapping`}),` box of `,t(i.strong,{children:`Stroke Color`}),`.`]}),`
`,n(i.li,{children:[`Under `,t(i.strong,{children:`Column`}),`, choose `,t(i.strong,{children:`interaction`}),`. Under `,t(i.strong,{children:`Mapping Type`}),`, choose\r
`,t(i.strong,{children:`discrete`}),`. The form lists every value of the column: `,t(i.strong,{children:`pp`}),`\r
(protein–protein) and `,t(i.strong,{children:`pd`}),` (protein–DNA).`]}),`
`,n(i.li,{children:[`Click the value box of `,t(i.strong,{children:`pp`}),` and choose a dark blue. Give `,t(i.strong,{children:`pd`}),` a\r
green the same way, then click `,t(i.strong,{children:`Close`}),`.`]}),`
`,n(i.li,{children:[`Open the `,t(i.strong,{children:`NODES`}),` tab. Click the `,t(i.strong,{children:`Mapping`}),` box of `,t(i.strong,{children:`Fill Color`}),`.`]}),`
`,n(i.li,{children:[`Under `,t(i.strong,{children:`Column`}),`, choose `,t(i.strong,{children:`gal1RGexp`}),`. Under `,t(i.strong,{children:`Mapping Type`}),`, choose\r
`,t(i.strong,{children:`continuous`}),`. The nodes take colors from a default gradient at once.`]}),`
`,n(i.li,{children:[`Click the button next to `,t(i.strong,{children:`Current Palette:`}),` and choose a diverging\r
palette, so negative and positive expression read as opposite colors.\r
Click `,t(i.strong,{children:`Confirm`}),`, then `,t(i.strong,{children:`Close`}),`.`]}),`
`,t(i.li,{children:`Click one node in the network to select it.`}),`
`,n(i.li,{children:[`Click the `,t(i.strong,{children:`Bypass`}),` box of `,t(i.strong,{children:`Fill Color`}),`, then the box next to\r
`,t(i.strong,{children:`Apply the bypass value to all selected nodes:`}),`, and pick a bright\r
yellow. Only the selected node changes; the mapping still colors the\r
rest.`]}),`
`]})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=styles-B110_3W3.js.map