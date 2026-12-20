import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...r.components},{DemoOnly:a,LiveDemo:s,Note:c,Screenshot:l}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Note`,!0),l||o(`Screenshot`,!0),n(e,{children:[t(i.h1,{children:`Exporting Your Data`}),`
`,t(`a`,{id:`export_your_data`}),`
`,t(i.p,{children:`Cytoscape Web exports the current network view as an image (PNG, SVG or\r
PDF), the node or edge table as a CSV or TSV file, and the network itself as\r
a CX2 file.`}),`
`,t(i.h2,{children:`Exporting Networks as Static Images`}),`
`,n(i.p,{children:[`Choose `,t(i.strong,{children:`Data → Export → Network to Image...`}),`, or `,t(i.strong,{children:`Export Network to Image`}),`\r
in the network's ⋮ menu in the `,t(i.strong,{children:`WORKSPACE`}),` panel. The\r
`,t(i.strong,{children:`Export Network To Image`}),` window opens:`]}),`
`,t(l,{id:`export-image-dialog`}),`
`,n(i.ol,{children:[`
`,n(i.li,{children:[`Choose the `,t(i.strong,{children:`File type`}),`: `,t(i.strong,{children:`PNG`}),`, `,t(i.strong,{children:`SVG`}),` or `,t(i.strong,{children:`PDF`}),`.`]}),`
`,n(i.li,{children:[`Edit the `,t(i.strong,{children:`File name`}),` if you like. It starts with the network's name; the\r
extension is added for you.`]}),`
`,t(i.li,{children:`Set the options for the chosen type, listed below.`}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Export PNG`}),`, `,t(i.strong,{children:`Export SVG`}),` or `,t(i.strong,{children:`Export PDF`}),`. The browser saves the file to your downloads, or asks\r
where to save it, depending on your browser settings.`]}),`
`]}),`
`,t(i.p,{children:`The image shows the network view that is active. When a network has more than\r
one view, such as the subnetworks of a hierarchy, it exports the one you last\r
worked in.`}),`
`,n(i.p,{children:[`If the image is going into a publication, the box above the dialog's\r
buttons shows how to cite Cytoscape Web and links the paper's DOI. Its\r
`,t(i.strong,{children:`Citation`}),` button copies the references as text, and `,t(i.strong,{children:`BibTeX`}),` copies them\r
as BibTeX entries for a `,t(i.code,{children:`.bib`}),` file. `,t(i.strong,{children:`Help → Citation`}),` has the same copy\r
buttons.`]}),`
`,n(i.p,{children:[`Every exported file also carries the citation in its metadata, so it stays\r
with the figure: a PNG in its `,t(i.code,{children:`Comment`}),` text, an SVG in its `,t(i.code,{children:`<metadata>`}),`\r
element, and a PDF in its document properties (`,t(i.strong,{children:`Subject`}),`).`]}),`
`,n(a,{children:[t(s,{panels:[`renderer`],actions:[`exportImage`],height:420}),n(i.p,{children:[`Arrange the demo network, then click `,t(i.strong,{children:`Export Network to Image…`}),`. This opens\r
the same window as Data → Export → Network to Image..., and the file\r
downloads to your computer.`]})]}),`
`,t(i.h3,{children:`Export Full Network Image`}),`
`,n(i.p,{children:[`All three types have `,t(i.strong,{children:`Export full network image`}),`, checked by default. When\r
it is checked, the image contains the whole network. When it is unchecked, the\r
image contains only what is visible in the network view. To export part of a\r
network, zoom in on that part and uncheck the box.`]}),`
`,t(i.h3,{children:`PNG Options`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Option`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Transparent background`}),t(i.td,{children:`Checked by default. Uncheck it to paint the network's background color from the STYLE tab.`})]}),n(i.tr,{children:[t(i.td,{children:`Units`}),n(i.td,{children:[t(i.strong,{children:`Pixels`}),` or `,t(i.strong,{children:`Inches`}),`.`]})]}),n(i.tr,{children:[t(i.td,{children:`Size`}),n(i.td,{children:[`The image width and height. Width and height stay in proportion: change one and the other follows. In inches, choose a `,t(i.strong,{children:`DPI`}),` (72, 100, 150, 300 or 600) to set how many pixels each inch holds.`]})]}),n(i.tr,{children:[t(i.td,{children:`Zoom`}),t(i.td,{children:`Scales the image from 10% to 500% of the network view's size on screen. Changing the size changes the zoom, and the other way around.`})]})]})]}),`
`,t(i.p,{children:`For a sharp image in a publication, choose Inches, set the printed width, and\r
pick a DPI of 300 or more.`}),`
`,t(i.h3,{children:`PDF Options`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Option`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Paper size`}),n(i.td,{children:[t(i.strong,{children:`Letter`}),` (the default), `,t(i.strong,{children:`Legal`}),`, `,t(i.strong,{children:`Tabloid`}),`, `,t(i.strong,{children:`A0`}),` to `,t(i.strong,{children:`A5`}),`, or `,t(i.strong,{children:`Custom`}),`. With Custom, enter the `,t(i.strong,{children:`Page width`}),` and `,t(i.strong,{children:`Page height`}),` in inches.`]})]}),n(i.tr,{children:[t(i.td,{children:`Orientation`}),n(i.td,{children:[t(i.strong,{children:`Portrait`}),` or `,t(i.strong,{children:`Landscape`}),`.`]})]}),n(i.tr,{children:[t(i.td,{children:`Margin`}),t(i.td,{children:`The space around the network on the page, in points (72 to the inch). The default is 52.`})]})]})]}),`
`,t(i.h3,{children:`SVG Options`}),`
`,t(i.p,{children:`SVG has only Export full network image. The image has the network's background color from the STYLE tab.`}),`
`,t(c,{children:t(i.p,{children:`PDF and SVG are vector formats: they stay sharp at any size, and you can edit\r
them in programs such as Adobe Illustrator or Inkscape. We recommend PDF or\r
SVG for publications.`})}),`
`,t(`a`,{id:`export_tables`}),`
`,t(i.h2,{children:`Exporting Tables`}),`
`,n(i.p,{children:[`To use the node or edge data in a spreadsheet or a script, choose\r
`,t(i.strong,{children:`Data → Export → Table to File...`}),`. The `,t(i.strong,{children:`Export Table To File`}),` window\r
opens:`]}),`
`,n(i.ol,{children:[`
`,n(i.li,{children:[`Choose the `,t(i.strong,{children:`Table`}),`: `,t(i.strong,{children:`Nodes`}),` or `,t(i.strong,{children:`Edges`}),`.`]}),`
`,n(i.li,{children:[`Choose the `,t(i.strong,{children:`File type`}),`: `,t(i.strong,{children:`CSV (comma-separated)`}),` or\r
`,t(i.strong,{children:`TSV (tab-separated)`}),`.`]}),`
`,n(i.li,{children:[`Keep `,t(i.strong,{children:`Include element ID`}),` checked to write each node's or edge's ID in a\r
first `,t(i.code,{children:`id`}),` column. Names can repeat and an edge table may have no columns\r
at all, so the ID is what tells the rows apart. Uncheck it for the table\r
columns only.`]}),`
`,n(i.li,{children:[`To export only part of the table, select nodes or edges in the network\r
view first, then check `,t(i.strong,{children:`Selected nodes only`}),` or `,t(i.strong,{children:`Selected edges only`}),`.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Export CSV`}),` or `,t(i.strong,{children:`Export TSV`}),`. The browser saves the file to your\r
downloads, or asks where to save it, depending on your browser settings.`]}),`
`]}),`
`,n(i.p,{children:[`The file is named after the network and the table, for example\r
`,t(i.code,{children:`My Network node table.csv`}),`. Its first row holds the column names, and each\r
row after it holds one node or edge. Every column of the table is written,\r
including columns hidden in the table panel. The items of a list value are\r
separated by `,t(i.code,{children:`|`}),`, and a cell with no value is left empty. A table that has no\r
columns can be exported only with Include element ID.`]}),`
`,n(i.p,{children:[`The file loads back through `,t(i.strong,{children:`Data → Import → Table from File...`}),`; see\r
`,t(i.a,{href:`node-and-edge-column-data#import_data_table_files`,children:`Import Data Table Files`}),`.\r
Check each column's `,t(i.strong,{children:`Data Type`}),` there, because the import guesses it from\r
the values: it reads an Integer or Long integer column as Double, and a list\r
column as String. For a list column, choose its list data type and check that\r
the `,t(i.strong,{children:`List Delimiter`}),` is `,t(i.code,{children:`|`}),`. If the columns of a TSV file are not split\r
correctly, set `,t(i.strong,{children:`File Delimiter`}),` to `,t(i.strong,{children:`Tab`}),`. The `,t(i.strong,{children:`Key Column for Network`}),`\r
there lists table columns only, not the element ID, so join on a column such\r
as `,t(i.code,{children:`name`}),` and set the file's `,t(i.code,{children:`id`}),` column to `,t(i.strong,{children:`Not imported`}),`.`]}),`
`,t(c,{children:n(i.p,{children:[`Not everything reads back the same. A list item that itself contains `,t(i.code,{children:`|`}),` is\r
read back as two items, and the spaces around list items are trimmed. An empty\r
text value or an empty list is an empty cell, which the import skips, so the\r
column has no value there after the import.`]})}),`
`,t(c,{children:n(i.p,{children:[`The file holds your values as they are. A spreadsheet program may run a cell\r
that starts with `,t(i.code,{children:`=`}),`, `,t(i.code,{children:`+`}),`, `,t(i.code,{children:`-`}),` or `,t(i.code,{children:`@`}),` as a formula when it opens the file.\r
Open a table from a source you do not trust as text, or check such cells\r
first.`]})}),`
`,t(i.h2,{children:`Exporting Network Files`}),`
`,n(i.p,{children:[`To save the network itself, with its data, styles and layout, use\r
`,t(i.strong,{children:`Data → Download Network File (.cx2)`}),`. The file opens in Cytoscape desktop,\r
uploads to NDEx, and imports back into Cytoscape Web. See\r
`,t(i.a,{href:`creating-networks#download_cx2_file`,children:`Download Network File`}),`.`]}),`
`,n(i.p,{children:[`To keep networks online instead, save them to NDEx; see\r
`,t(i.a,{href:`creating-networks#save_to_NDEx`,children:`Save to NDEx`}),`. To share an interactive link or\r
embed a read-only viewer on a web page, see\r
`,t(i.a,{href:`sharing-and-embedding`,children:`Sharing and Embedding Networks`}),`.`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=export-VwpJhGot.js.map