import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s,Steps:c,UiIcon:l}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),c||o(`Steps`,!0),l||o(`UiIcon`,!0),n(e,{children:[t(i.h1,{children:`Node and Edge Column Data`}),`
`,t(`a`,{id:`node_and_edge_column_data`}),`
`,n(i.p,{children:[`A network becomes more useful when its nodes and edges carry data: a gene's\r
annotation, an expression value, the confidence of an interaction. Cytoscape\r
Web stores this data in tables, one row per node or edge and one column per\r
attribute. You can view and edit the tables, add columns, and import columns\r
from a file. To save a table as a CSV or TSV file, see\r
`,t(i.a,{href:`export#export_tables`,children:`Exporting Tables`}),`.`]}),`
`,n(i.p,{children:[`Column data can drive how the network looks. A mapping turns a column's\r
values into colors, sizes, shapes or labels. See\r
`,t(i.a,{href:`styles#how-mappings-work`,children:`How Mappings Work`}),` on the Styles page.`]}),`
`,n(a,{children:[t(s,{panels:[`renderer`,`table`],caption:`Live demo — the real table on a 10-node yeast network. Changes stay in this tab and never touch your workspace.`}),t(i.p,{children:`Try the table on the demo network:`}),n(i.ul,{children:[`
`,n(i.li,{children:[`Select nodes in the network. The `,t(i.strong,{children:`Nodes`}),` tab narrows to their rows.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Insert new column`}),` to add a column, or select a column header to\r
sort, rename or delete it.`]}),`
`,n(i.li,{children:[`Switch to the `,t(i.strong,{children:`Edges`}),` tab to see the edge table.`]}),`
`]})]}),`
`,t(`a`,{id:`table_panel`}),`
`,t(i.h2,{children:`Table Panel`}),`
`,t(i.p,{children:`The table panel sits below the network view. It has three tabs:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Tab`}),t(i.th,{children:`Shows`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Nodes`}),t(i.td,{children:`One row per node.`})]}),n(i.tr,{children:[t(i.td,{children:`Edges`}),t(i.td,{children:`One row per edge.`})]}),n(i.tr,{children:[t(i.td,{children:`Network`}),t(i.td,{children:`The network's name, description and properties.`})]})]})]}),`
`,n(i.p,{children:[`The down-arrow button at the right of the tabs (`,t(i.strong,{children:`Close panel`}),`) hides the\r
panel.`]}),`
`,t(i.h3,{children:`What the Tables Show`}),`
`,n(i.p,{children:[`When nothing is selected, the Nodes and Edges tabs list every node and edge.\r
When you select nodes or edges in the network view, the matching tab lists\r
only the selected ones. Its label shows how many, for example\r
`,t(i.strong,{children:`Nodes (12)`}),`. Clear the selection to see every row again. Hover over a tab\r
label for a reminder.`]}),`
`,t(i.p,{children:`Some columns are read-only and shown in gray:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`ID`}),` — the element's internal ID, in both tables.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Source Node`}),` and `,t(i.strong,{children:`Target Node`}),` — the names of an edge's two nodes, in\r
the Edges table.`]}),`
`]}),`
`,t(i.p,{children:`Hover over a column header to see the full column name and its data type.`}),`
`,t(i.p,{children:`Each column has one of these data types:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Data type`}),t(i.th,{children:`Holds`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`String`}),t(i.td,{children:`Text`})]}),n(i.tr,{children:[t(i.td,{children:`Integer`}),t(i.td,{children:`Whole numbers`})]}),n(i.tr,{children:[t(i.td,{children:`Long integer`}),t(i.td,{children:`Large whole numbers`})]}),n(i.tr,{children:[t(i.td,{children:`Double`}),t(i.td,{children:`Decimal numbers`})]}),n(i.tr,{children:[t(i.td,{children:`Boolean`}),t(i.td,{children:`true or false`})]}),n(i.tr,{children:[t(i.td,{children:`List of strings, integers, long integers, floating point numbers or booleans`}),t(i.td,{children:`Several values of that type in one cell`})]})]})]}),`
`,t(i.p,{children:`Text that is a web address is shown as a link.`}),`
`,n(i.p,{children:[`The Network tab shows the network's name, visibility, version, owner and\r
dates, then its `,t(i.strong,{children:`Description`}),` and `,t(i.strong,{children:`Properties`}),`. It is read-only.`]}),`
`,t(i.h3,{children:`Arranging Columns and Rows`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Action`}),t(i.th,{children:`How`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Move a column`}),t(i.td,{children:`Drag its header to a new position.`})]}),n(i.tr,{children:[t(i.td,{children:`Resize a column`}),t(i.td,{children:`Drag the edge of its header.`})]}),n(i.tr,{children:[t(i.td,{children:`Sort`}),n(i.td,{children:[`Click a column header, then click `,t(i.strong,{children:`Sort Asc`}),` or `,t(i.strong,{children:`Sort Desc`}),` in the toolbar above the table.`]})]})]})]}),`
`,t(i.p,{children:`Cytoscape Web remembers the column order, widths and sort for each network.`}),`
`,t(i.h3,{children:`Editing Values`}),`
`,n(i.ul,{children:[`
`,t(i.li,{children:`Double-click a cell to edit it. Press Enter or click outside the cell to\r
save, or press Esc to cancel.`}),`
`,t(i.li,{children:`A Boolean cell is a checkbox. Click it to switch between true and false.`}),`
`,t(i.li,{children:`An integer or long integer column does not accept decimal values. A decimal\r
typed into it is ignored.`}),`
`,t(i.li,{children:`Copy and paste work with the usual keyboard shortcuts. Pasted values that do\r
not fit a column's data type are skipped.`}),`
`]}),`
`,n(i.p,{children:[`To edit a list cell, double-click it. The `,t(i.strong,{children:`Edit list`}),` dialog opens with two\r
tabs:`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Manual`}),` — one row per item. Use `,t(i.strong,{children:`Add item`}),` and the delete button on\r
each row, then `,t(i.strong,{children:`Save`}),`.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Paste`}),` — paste many items at once. Choose a `,t(i.strong,{children:`Separator`}),` (`,t(i.strong,{children:`New line`}),`,\r
`,t(i.strong,{children:`Comma`}),`, `,t(i.strong,{children:`Tab`}),` or `,t(i.strong,{children:`Semicolon`}),`), or leave it on `,t(i.strong,{children:`Auto-detect`}),`. The\r
preview marks each recognized item, and each value that does not fit the\r
list's type. `,t(i.strong,{children:`Append`}),` adds the items to the list; `,t(i.strong,{children:`Replace`}),` replaces it.`]}),`
`]}),`
`,n(i.p,{children:[`Cell edits can be undone with `,t(i.strong,{children:`Edit → Undo`}),`.`]}),`
`,t(i.h3,{children:`Applying One Value to Many Rows`}),`
`,t(i.p,{children:`Select a cell, then use one of these toolbar buttons:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Apply Value to Column`}),` — copies the cell's value into every row of the\r
column.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Apply Value to Selected Nodes`}),` (or `,t(i.strong,{children:`Selected Edges`}),`) — copies the\r
value into the rows of the nodes (or edges) selected in the network. The\r
button is disabled until you select nodes (or edges) in the network.`]}),`
`]}),`
`,n(i.p,{children:[`The same actions are in the menu that opens when you right-click a cell:\r
`,t(i.strong,{children:`Apply to entire column`}),` and `,t(i.strong,{children:`Apply to selected nodes`}),`. The ID, Source\r
Node and Target Node columns cannot be filled this way.`]}),`
`,t(i.h3,{children:`Selecting Nodes and Edges from the Table`}),`
`,n(i.p,{children:[`Tick the checkboxes at the left of the rows you want, then click `,t(i.strong,{children:`Select\r
Nodes`}),` (or `,t(i.strong,{children:`Select Edges`}),`) in the toolbar. The network view selects those\r
elements and nothing else.`]}),`
`,t(i.p,{children:`Right-clicking a cell offers more:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Menu item`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Copy`}),t(i.td,{children:`Copy the cell's value.`})]}),n(i.tr,{children:[t(i.td,{children:`Paste`}),t(i.td,{children:`Paste into the table.`})]}),n(i.tr,{children:[t(i.td,{children:`Copy Selected`}),t(i.td,{children:`Copy the selected cells.`})]}),n(i.tr,{children:[t(i.td,{children:`Copy Node ID (or Copy Edge ID)`}),t(i.td,{children:`Copy the row's ID.`})]}),n(i.tr,{children:[t(i.td,{children:`Select This Node in Viewport (or Edge)`}),t(i.td,{children:`Select only this element in the network view.`})]}),n(i.tr,{children:[t(i.td,{children:`Select nodes from selection (or edges)`}),t(i.td,{children:`Select the elements of every row in your table selection.`})]})]})]}),`
`,t(i.h2,{children:`Working with Columns`}),`
`,t(i.h3,{children:`Adding a Column`}),`
`,n(i.p,{children:[`Click the `,t(i.strong,{children:`Insert new column`}),` button at the left of the table toolbar. In\r
the `,t(i.strong,{children:`Create New Column`}),` dialog, enter:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Field`}),t(i.th,{children:`Value`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Column Name`}),n(i.td,{children:[`Must be unique in the table, ignoring case: `,t(i.code,{children:`NAME`}),` is the same as `,t(i.code,{children:`name`}),`. `,t(i.code,{children:`id`}),` is reserved, in any case.`]})]}),n(i.tr,{children:[t(i.td,{children:`Data type`}),t(i.td,{children:`One of the types listed above.`})]}),n(i.tr,{children:[t(i.td,{children:`Default value`}),n(i.td,{children:[`The value every row starts with. It must match the data type. For a list type, click the field to open the `,t(i.strong,{children:`Edit list`}),` dialog.`]})]})]})]}),`
`,n(i.p,{children:[`Click `,t(i.strong,{children:`Confirm`}),`. The new column is added after the existing columns, which\r
keep their order. It is selected, and the table scrolls to it if it is out of\r
view.`]}),`
`,t(i.h3,{children:`Duplicating, Renaming and Deleting a Column`}),`
`,t(i.p,{children:`Click a column header to select the column. The toolbar then shows:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Button`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Duplicate`}),n(i.td,{children:[`Adds a copy of the column next to it and selects the copy. The copy's name is the original name followed by `,t(i.code,{children:`_copy_`}),` and a number.`]})]}),n(i.tr,{children:[t(i.td,{children:`Edit Column Name`}),n(i.td,{children:[`Opens the `,t(i.strong,{children:`Rename Column`}),` dialog. The new name must be unique in the table, ignoring case, and cannot be `,t(i.code,{children:`id`}),`. Changing only the case of a column's own name is allowed. The data type cannot be changed.`]})]}),n(i.tr,{children:[t(i.td,{children:`Delete Column`}),t(i.td,{children:`Removes the column and its values from the network.`})]})]})]}),`
`,t(i.p,{children:`When a style mapping reads the column, the rename and delete dialogs list the\r
affected visual properties and ask what to do with the mappings:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Option`}),t(i.th,{children:`Effect`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Update the style mapping(s)`}),t(i.td,{children:`Point the mappings at the new name (rename only; this is the default).`})]}),n(i.tr,{children:[t(i.td,{children:`Delete the style mapping(s)`}),t(i.td,{children:`Remove the mappings.`})]}),n(i.tr,{children:[t(i.td,{children:`Leave the mapping(s) as is`}),t(i.td,{children:`Keep the mappings unchanged. They then read a column that no longer exists, and the network cannot be saved to NDEx until you fix them.`})]})]})]}),`
`,n(i.p,{children:[`Renaming and deleting can be undone with `,t(i.strong,{children:`Edit → Undo`}),`. An undone delete or\r
rename leaves the column where it was in the table, at the same width, and\r
shown or hidden as before, and puts back the style mappings it updated or\r
deleted. `,t(i.strong,{children:`Edit → Redo`}),` repeats the rename or delete together with your\r
choice for the mappings. Adding and duplicating a column cannot be undone.`]}),`
`,t(`a`,{id:`import_data_table_files`}),`
`,t(i.h2,{children:`Import Data Table Files`}),`
`,t(i.p,{children:`You can add columns to a network's node or edge table from a delimited text\r
file. Each row of the file is matched to a node or edge through a key column:\r
a column in the file whose values match a column in the network, such as gene\r
names.`}),`
`,t(i.p,{children:t(i.em,{children:`Sample Data Table`})}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`GENE`}),t(i.th,{children:`COMMON`}),t(i.th,{children:`gal1RGexp`}),t(i.th,{children:`gal1RGsig`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`YHR051W`}),t(i.td,{children:`COX6`}),t(i.td,{children:`-0.034`}),t(i.td,{children:`0.37`})]}),n(i.tr,{children:[t(i.td,{children:`YHR124W`}),t(i.td,{children:`NDT80`}),t(i.td,{children:`-0.09`}),t(i.td,{children:`0.27`})]}),n(i.tr,{children:[t(i.td,{children:`YKL181W`}),t(i.td,{children:`PRS1`}),t(i.td,{children:`-0.167`}),t(i.td,{children:`0.0062`})]})]})]}),`
`,n(i.p,{children:[`Here `,t(i.code,{children:`GENE`}),` can be the key column: its values match the `,t(i.code,{children:`name`}),` column of a\r
yeast network.`]}),`
`,n(i.p,{children:[`The file must be `,t(i.code,{children:`.csv`}),`, `,t(i.code,{children:`.tsv`}),` or `,t(i.code,{children:`.txt`}),`, and smaller than 5 MB. The first\r
row can hold the column names.`]}),`
`,t(`a`,{id:`basic_operation`}),`
`,t(i.h3,{children:`Basic Operation`}),`
`,t(c,{sequence:`import-table`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`
`,n(i.p,{children:[`Open the network you want to add data to. See\r
`,t(i.a,{href:`creating-networks`,children:`Creating Networks`}),`.`]}),`
`]}),`
`,n(i.li,{children:[`
`,n(i.p,{children:[`Choose `,t(i.strong,{children:`Data → Import → Table from File...`}),`, or click the\r
`,t(i.strong,{children:`Import table from file...`}),` button`]}),`
`,t(l,{name:`import-table`,label:`Import table from file button`}),`
`,t(i.p,{children:`in the table toolbar.`}),`
`]}),`
`,n(i.li,{children:[`
`,n(i.p,{children:[`In `,t(i.strong,{children:`Upload Tabular Data File`}),`, click `,t(i.strong,{children:`Browse`}),` or drag the file onto\r
the dialog. If the file has parsing errors, a dialog lists them and asks\r
whether to continue.`]}),`
`]}),`
`,n(i.li,{children:[`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Edit Column Definitions`}),` dialog opens with a preview of the file.`]}),`
`]}),`
`,n(i.li,{children:[`
`,n(i.p,{children:[`Under `,t(i.strong,{children:`Import data as`}),`, choose `,t(i.strong,{children:`Node table columns`}),` or `,t(i.strong,{children:`Edge table\r
columns`}),`.`]}),`
`]}),`
`,n(i.li,{children:[`
`,n(i.p,{children:[`Under `,t(i.strong,{children:`Key Column for Network`}),`, choose the network column to match\r
against. Only String, Integer and Long integer columns are listed.`]}),`
`]}),`
`,n(i.li,{children:[`
`,n(i.p,{children:[`Leave `,t(i.strong,{children:`Case sensitive key values`}),` on to require an exact match. Turn it\r
off to treat `,t(i.code,{children:`YHR051W`}),` and `,t(i.code,{children:`yhr051w`}),` as the same key.`]}),`
`]}),`
`,n(i.li,{children:[`
`,t(i.p,{children:`Click the header of the file's key column.`}),`
`]}),`
`,n(i.li,{children:[`
`,n(i.p,{children:[`Under `,t(i.strong,{children:`Meaning`}),`, click the key button. Exactly one column can be the\r
key, and it must be a String, Integer or Long integer column.`]}),`
`]}),`
`,n(i.li,{children:[`
`,t(i.p,{children:`For each other column, choose its Meaning:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Attribute`}),` — import the column. This is the default.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Not imported`}),` — skip the column.`]}),`
`]}),`
`,n(i.p,{children:[t(i.strong,{children:`Select All`}),` marks every column as an attribute; `,t(i.strong,{children:`Select None`}),` marks\r
every column as not imported. Both reset the data types to String.`]}),`
`]}),`
`,n(i.li,{children:[`
`,n(i.p,{children:[`Check each column's `,t(i.strong,{children:`Data Type`}),`. Cytoscape Web guesses the type from\r
the values; empty or space-only cells do not count, and a column with no\r
values at all is String. Click a header to change it. For a list type, set the `,t(i.strong,{children:`List\r
Delimiter`}),` that separates the items within a cell (default `,t(i.code,{children:`|`}),`). Spaces\r
around each list item, and around a Boolean value, are ignored; a String\r
value is kept exactly as it is in the file, except a cell of only spaces,\r
which counts as empty.`]}),`
`]}),`
`,n(i.li,{children:[`
`,n(i.p,{children:[`Check the preview. Rows that match a node or edge are shown in bold;\r
rows that match nothing are dimmed. Values that do not fit their\r
column's data type are shown in red, and the column header shows a\r
warning icon. A message reports how many rows will be joined, for example\r
`,t(i.strong,{children:`120 / 150 rows will be joined to the table`}),`.`]}),`
`]}),`
`,n(i.li,{children:[`
`,n(i.p,{children:[`Click `,t(i.strong,{children:`Confirm`}),`.`]}),`
`]}),`
`]})}),`
`,t(i.p,{children:`Confirm stays disabled until one column is the key and every imported\r
value fits its data type. Hover over it to see why.`}),`
`,t(i.p,{children:`New columns are added after the existing ones. If the table panel shows the\r
table you imported into, it scrolls to the first new column. A collapsed table\r
panel stays collapsed.`}),`
`,n(i.p,{children:[`When several rows of the file share a key, the last of them supplies the\r
values. An import cannot be undone with `,t(i.strong,{children:`Edit → Undo`}),`.`]}),`
`,n(i.p,{children:[`Column names are compared ignoring case, as in Cytoscape Desktop. A file\r
column spelled like an existing column, such as `,t(i.code,{children:`Name`}),` for `,t(i.code,{children:`name`}),`, writes to\r
that column and no second column is created. The same happens for two file\r
columns of one name: the first keeps its spelling and type, and the last value\r
in the row wins. An empty cell never erases a value. If the column types differ\r
and a value would be written, the import stops and nothing changes.`]}),`
`,t(i.h3,{children:`Advanced Settings`}),`
`,n(i.p,{children:[`Click `,t(i.strong,{children:`Advanced Settings`}),` in the Edit Column Definitions dialog to change\r
how the file is read. The preview updates as you change them.`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Setting`}),t(i.th,{children:`Options`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`File Delimiter`}),n(i.td,{children:[t(i.strong,{children:`Auto-detect`}),` (default), `,t(i.strong,{children:`Comma (,)`}),`, `,t(i.strong,{children:`Semicolon (;)`}),`, `,t(i.strong,{children:`Pipe (|)`}),`, `,t(i.strong,{children:`Tab`}),`, `,t(i.strong,{children:`Space`}),`, or `,t(i.strong,{children:`Custom`}),` (one character).`]})]}),n(i.tr,{children:[t(i.td,{children:`Decimal Delimiter`}),n(i.td,{children:[t(i.strong,{children:`Dot (e.g. 1.23)`}),` (default), `,t(i.strong,{children:`Comma (e.g. 1,23)`}),`, or Custom. Use Comma for files written with European number formats.`]})]}),n(i.tr,{children:[t(i.td,{children:`Use first row as column names`}),n(i.td,{children:[`On by default. When off, the columns are named `,t(i.strong,{children:`Column 1`}),`, `,t(i.strong,{children:`Column 2`}),`, and so on.`]})]}),n(i.tr,{children:[t(i.td,{children:`Skip first N lines`}),t(i.td,{children:`Ignore lines at the top of the file, such as comments before the header.`})]})]})]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=node-and-edge-column-data-ByTzKInb.js.map