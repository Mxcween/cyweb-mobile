import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...r.components},{Screenshot:a,Steps:s,UiIcon:c}=i;return a||o(`Screenshot`,!0),s||o(`Steps`,!0),c||o(`UiIcon`,!0),n(e,{children:[t(i.h1,{children:`Annotations`}),`
`,t(i.p,{children:`Annotations are text, shapes, images and arrows drawn on the network view\r
that are not part of the network: a title, a box around a group of nodes,\r
a note pointing at one node. They are the annotations of Cytoscape Desktop.\r
A network annotated in Desktop shows its annotations in Cytoscape Web, and\r
annotations made in Cytoscape Web open in Desktop.`}),`
`,t(a,{id:`annotations-view`}),`
`,t(i.h2,{children:`Viewing Annotations`}),`
`,t(i.p,{children:`Annotations load with the network, from a file or from NDEx. Each one sits\r
on one of two layers:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Layer`}),t(i.th,{children:`Drawn`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Foreground`}),t(i.td,{children:`Over the nodes and edges.`})]}),n(i.tr,{children:[t(i.td,{children:`Background`}),t(i.td,{children:`Under the nodes and edges.`})]})]})]}),`
`,n(i.p,{children:[`Annotations move and zoom with the network. Image exports draw them too:\r
`,t(i.strong,{children:`Data → Export → Network to Image...`}),` puts them in PNG, SVG and PDF files.\r
In any of the three formats, an image annotation whose server blocks\r
cross-origin reads exports as an "Image unavailable" placeholder; the browser\r
would otherwise refuse to write the file. After such an export, a message says\r
how many images were replaced. Saving the network, to a CX2 file or to NDEx, keeps them.`]}),`
`,n(i.p,{children:[`In the Hierarchy Viewer, the `,t(i.strong,{children:`Sub Network Viewer`}),` shows a subnetwork's\r
annotations but does not edit them. The subnetwork is fetched again each\r
time you select its subsystem, so an edit there would be lost. The view has\r
no `,t(i.strong,{children:`Add annotation`}),` button, a click does not select an annotation, and\r
the annotation keys do nothing while the view is active. The\r
`,t(i.strong,{children:`ANNOTATIONS`}),` tab still lists and selects its annotations, but every\r
button that changes them is disabled and rows have no right-click menu.`]}),`
`,t(i.h2,{children:`The Annotations Tab`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`ANNOTATIONS`}),` tab of the side panel lists the annotations of the\r
current network.`]}),`
`,t(a,{id:`annotation-panel`}),`
`,n(i.p,{children:[`The tab has a list for each layer, `,t(i.strong,{children:`Foreground Layer`}),` and `,t(i.strong,{children:`Background\r
Layer`}),`. The front-most annotation is at the top of each list. A group\r
lists its members under it. A row is the way to select a background\r
annotation that a node covers. When you select an annotation in the\r
network view, the tab scrolls its row into view.`]}),`
`,t(i.p,{children:`Two buttons above the lists add and edit annotations:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Button`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[n(i.td,{children:[t(i.strong,{children:`Add annotation`}),` (the note-with-plus icon)`]}),n(i.td,{children:[`Opens the same menu as the floating toolbar's `,t(i.strong,{children:`Add annotation`}),`: Text, Bounded Text, Shape, Image or Arrow. Click the network view to place it, as from the toolbar.`]})]}),n(i.tr,{children:[n(i.td,{children:[t(i.strong,{children:`Edit annotation properties`}),` (pencil)`]}),t(i.td,{children:`Opens the properties panel in the network view for the selected annotations. Disabled while nothing but groups is selected.`})]})]})]}),`
`,n(i.p,{children:[`Right-click a row for `,t(i.strong,{children:`Edit…`}),`, `,t(i.strong,{children:`Rename`}),`, `,t(i.strong,{children:`Duplicate`}),` and `,t(i.strong,{children:`Delete`}),`.\r
A right-click on a row outside the selection selects that row first; on a\r
selected row, the menu acts on the whole selection. `,t(i.strong,{children:`Duplicate`}),` adds\r
copies 15 units right and down and selects them, as Ctrl/⌘+D does.\r
`,t(i.strong,{children:`Delete`}),` removes as `,t(i.strong,{children:`Remove`}),` does.`]}),`
`,t(i.p,{children:`The buttons below the lists act on the selection:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Button`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[n(i.td,{children:[t(i.strong,{children:`Select All`}),` / `,t(i.strong,{children:`Select None`})]}),t(i.td,{children:`Selects every annotation, or none.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Group`})}),t(i.td,{children:`Groups two or more selected annotations. A click on any member in the network view selects the whole group.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Ungroup`})}),t(i.td,{children:`Splits each selected group back into its members.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Remove`})}),t(i.td,{children:`Removes the selection. Removing a group removes its members; removing a group's last member removes the group. An arrow goes with the annotation at either end.`})]}),n(i.tr,{children:[n(i.td,{children:[t(i.strong,{children:`Push to Background`}),` / `,t(i.strong,{children:`Pull to Foreground`})]}),t(i.td,{children:`Moves the selection to the front of the other layer.`})]})]})]}),`
`,n(i.p,{children:[`Every action in the tab, a rename included, is one step of `,t(i.strong,{children:`Edit → Undo`}),`.`]}),`
`,t(i.p,{children:`To add and edit an annotation from the tab alone:`}),`
`,n(i.ol,{children:[`
`,n(i.li,{children:[`Open the `,t(i.strong,{children:`ANNOTATIONS`}),` tab of the side panel.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Add annotation`}),` above the lists and pick a type.`]}),`
`,t(i.li,{children:`Click the network view where it goes. A Shape or Bounded Text can be\r
dragged out to size instead; an Arrow takes a second click for its end.\r
The new annotation is selected, its row shows in the list, and the\r
properties panel opens.`}),`
`,n(i.li,{children:[`After closing the properties panel, click the pencil button, or\r
right-click the row and pick `,t(i.strong,{children:`Edit…`}),`, to open it again.`]}),`
`,n(i.li,{children:[`Right-click the row and pick `,t(i.strong,{children:`Duplicate`}),` or `,t(i.strong,{children:`Delete`}),`.`]}),`
`]}),`
`,t(i.h3,{children:`Select and Rename in the Annotations Tab`}),`
`,t(s,{sequence:`annotations-tab-select`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Open the `,t(i.strong,{children:`ANNOTATIONS`}),` tab of the side panel.`]}),`
`,t(i.li,{children:`Click a row to select that annotation. The network view shows the same\r
selection.`}),`
`,t(i.li,{children:`Shift- or Ctrl/⌘-click another row to add it to the selection. Do the\r
same on a selected row to remove it.`}),`
`,t(i.li,{children:`Double-click a row, or select it and press Space or F2, to rename it.\r
Type the new name.`}),`
`,n(i.li,{children:[`Press Enter, or click elsewhere, to save the name. Esc cancels; a blank\r
or unchanged name is ignored. A name cannot hold `,t(i.code,{children:`|`}),` or `,t(i.code,{children:`=`}),`: Enter keeps\r
the box open and says so until you remove them, and clicking elsewhere\r
cancels the rename.`]}),`
`]})}),`
`,t(i.h3,{children:`Group and Ungroup`}),`
`,t(s,{sequence:`annotations-tab-group`,children:n(i.ol,{children:[`
`,t(i.li,{children:`Select two or more annotations in the tab. They must belong to the same\r
group, or to none.`}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Group`}),`.`]}),`
`,n(i.li,{children:[`A row named `,t(i.strong,{children:`Group 1`}),` (the lowest number no annotation uses) lists\r
the members under it, and the group is selected. A click on any member in the network view\r
now selects the whole group.`]}),`
`,n(i.li,{children:[`To split a group, select it and click `,t(i.strong,{children:`Ungroup`}),`. Its members become\r
the selection.`]}),`
`]})}),`
`,t(i.h3,{children:`Reorder, Move and Remove in the Annotations Tab`}),`
`,t(s,{sequence:`annotations-tab-arrange`,children:n(i.ol,{children:[`
`,t(i.li,{children:`Select the annotations in the tab.`}),`
`,t(i.li,{children:`Click the up arrow beside a layer's title to bring the selection on that\r
layer forward one step, or the down arrow to send it backward. The\r
arrows are disabled while nothing on that layer is selected.`}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Push to Background`}),` to move the selection to the front of the\r
background layer, under the nodes and edges. `,t(i.strong,{children:`Pull to Foreground`}),`\r
moves it back over them.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Remove`}),` to remove the selection.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Edit → Undo`}),` brings it back.`]}),`
`]})}),`
`,t(i.h2,{children:`Editing Annotations`}),`
`,t(i.p,{children:`Annotations are edited in the network view. There is no mode to turn on.\r
While an annotation is selected, a note at the top left of the view lists\r
the move, rotate and rectangle gestures.`}),`
`,n(i.p,{children:[`An annotation on the foreground layer takes the click even over a node. An\r
annotation on the background layer does not get in the way of the network:\r
a node or edge drawn over it is picked first, and a drag that starts on it\r
moves the view. Click it without dragging to select it, or select it in the\r
`,t(i.strong,{children:`ANNOTATIONS`}),` tab. Once selected, it moves and resizes like any other.`]}),`
`,t(i.h3,{children:`Select Annotations`}),`
`,t(s,{sequence:`select-annotations`,children:n(i.ol,{children:[`
`,t(i.li,{children:`Click an annotation to select it. Handles appear around it.`}),`
`,t(i.li,{children:`Shift- or Ctrl/⌘-click another annotation to add it to the selection.\r
Do the same on a selected annotation to remove it.`}),`
`,t(i.li,{children:`To select every annotation inside a rectangle, hold Shift, or Ctrl (⌘ on\r
a Mac), and drag over empty canvas. The nodes and edges inside it are\r
selected too.`}),`
`,t(i.li,{children:`Click a node, an edge or empty canvas to go back to selecting nodes and\r
edges. The annotations are deselected.`}),`
`]})}),`
`,t(i.h3,{children:`Move, Resize and Rotate`}),`
`,t(s,{sequence:`move-annotation`,children:n(i.ol,{children:[`
`,t(i.li,{children:`Click the annotation to select it.`}),`
`,t(i.li,{children:`Drag it to move it. A selected group moves with its members.`}),`
`,t(i.li,{children:`Drag a corner or side handle to resize it. Resizing a text annotation\r
changes its font size.`}),`
`,t(i.li,{children:`Drag the round handle above it to rotate it. Holding Ctrl (⌘ on a Mac)\r
and dragging a corner or side handle rotates too, and works with several\r
annotations selected.`}),`
`]})}),`
`,t(i.p,{children:`To move the selection by small steps, press an arrow key: 2 screen pixels,\r
or 15 with Shift. Presses in a row, a held key included, undo in one step.\r
Any other edit, a different selection, or a pause of more than a second\r
starts a new one.`}),`
`,t(i.h3,{children:`Edit Text and Style`}),`
`,t(s,{sequence:`edit-annotation`,children:n(i.ol,{children:[`
`,t(i.li,{children:`Double-click a Text or Bounded Text annotation. A text box opens where\r
it is.`}),`
`,t(i.li,{children:`Type the text. Shift+Enter starts a new line. Enter keeps the text; Esc\r
cancels.`}),`
`,t(i.li,{children:`Double-click a shape, image or arrow to open its properties panel.`}),`
`,n(i.li,{children:[`Change its font, colors, border, size or rotation; each change is one\r
step of `,t(i.strong,{children:`Edit → Undo`}),`. Close the panel with its `,t(i.strong,{children:`×`}),` button, or click\r
a node, an edge or empty canvas.`]}),`
`]})}),`
`,n(i.p,{children:[`A shape's `,t(i.strong,{children:`Fill`}),` is None, Colour, Linear gradient or Radial gradient. A\r
gradient has a color and a position (0-100) for each stop, `,t(i.strong,{children:`Add stop`}),`,\r
and a direction when it is linear; a gradient from Cytoscape Desktop opens\r
there unchanged until you edit it. An image also has brightness and\r
contrast, each from -100 to 100. An arrow has a line opacity, and a color\r
and opacity for each head; a head with no color of its own shows the line\r
color until you pick one. After the panel closes, a single click on an\r
annotation only selects it.`]}),`
`,t(i.h3,{children:`Restyle Several Annotations`}),`
`,t(s,{sequence:`modify-annotations`,children:n(i.ol,{children:[`
`,t(i.li,{children:`Select the annotations: click one, then Shift-click the others.`}),`
`,n(i.li,{children:[`Right-click one of them and choose `,t(i.strong,{children:`Modify Annotation...`}),`.`]}),`
`,n(i.li,{children:[`The panel shows only the properties all of them have; name, text, width\r
and height are left out, and a selected group is skipped. A property\r
they disagree on shows blank or "mixed" and stays as it is unless you\r
change it. Each change applies to all of them and is one step of\r
`,t(i.strong,{children:`Edit → Undo`}),`.`]}),`
`]})}),`
`,t(i.h3,{children:`Remove an Annotation`}),`
`,t(s,{sequence:`remove-annotation`,children:n(i.ol,{children:[`
`,t(i.li,{children:`Click the annotation to select it.`}),`
`,t(i.li,{children:`Press Delete or Backspace. The selection is removed, with each arrow\r
that starts or ends on it.`}),`
`,n(i.li,{children:[t(i.strong,{children:`Edit → Undo`}),` brings it back.`]}),`
`]})}),`
`,t(i.h3,{children:`Copy, Paste and Duplicate`}),`
`,t(s,{sequence:`copy-annotations`,children:n(i.ol,{children:[`
`,t(i.li,{children:`Select the annotations. A selected group is copied with its members.`}),`
`,t(i.li,{children:`Press Ctrl+C (⌘C on a Mac) to copy them, or Ctrl+X (⌘X) to cut them.`}),`
`,t(i.li,{children:`Press Ctrl+V (⌘V) to paste the copies, selected, into the network on\r
screen; that network can be a different one. Each further paste into\r
the same network lands a little lower and to the right. Undo removes a\r
paste in one step.`}),`
`,t(i.li,{children:`Press Ctrl+D (⌘D on a Mac) to duplicate the selection instead. The\r
copies land a little lower and to the right, in front of the rest of\r
their layer, and become the selection. Undo removes them in one step.`}),`
`]})}),`
`,t(i.p,{children:`An arrow is pasted or duplicated only with the annotation it starts from.\r
A pasted arrow points at the pasted copy of its target when that was copied\r
too. An arrow that ends on a node still ends on that node, however many\r
times you paste or duplicate. Nodes and edges are not copied, and the\r
copies stay inside Cytoscape Web: they do not reach the system clipboard.\r
Duplicating leaves what you copied with Ctrl+C alone. With no annotation\r
selected, Ctrl+C, Ctrl+X and Ctrl+D do what the browser does (⌘D adds a\r
bookmark).`}),`
`,t(i.h3,{children:`Use the Right-Click Menu`}),`
`,t(s,{sequence:`annotation-menu`,children:n(i.ol,{children:[`
`,t(i.li,{children:`Click the annotation to select it.`}),`
`,t(i.li,{children:`Right-click it. The menu lists the commands in the table below.`}),`
`,n(i.li,{children:[`Choose a command. `,t(i.strong,{children:`Push Annotations to Background Layer`}),` moves the\r
selection under the nodes and edges.`]}),`
`]})}),`
`,t(i.p,{children:`Press Ctrl+] (⌘] on a Mac) to bring the selection forward one step and\r
Ctrl+[ (⌘[) to send it backward. Add Shift to bring it to the front or\r
send it to the back. Some browsers keep Ctrl+Shift+[ and ] (⇧⌘[ and ⇧⌘]\r
on a Mac) for switching tabs; there, use the right-click menu instead.\r
With no annotation selected, the keys do what the browser does (⌘[ goes\r
back a page).`}),`
`,t(i.p,{children:`Right-click a selected annotation for these commands:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Command`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[n(i.td,{children:[t(i.strong,{children:`Bring Annotations to Front`}),` / `,t(i.strong,{children:`Send Annotations to Back`})]}),t(i.td,{children:`Moves the selection to the front or back of its layer. Keys: Ctrl+Shift+] and Ctrl+Shift+[ (⇧⌘] and ⇧⌘[ on a Mac).`})]}),n(i.tr,{children:[n(i.td,{children:[t(i.strong,{children:`Bring Annotations Forward`}),` / `,t(i.strong,{children:`Send Annotations Backward`})]}),t(i.td,{children:`Moves the selection one step. Keys: Ctrl+] and Ctrl+[ (⌘] and ⌘[ on a Mac).`})]}),n(i.tr,{children:[n(i.td,{children:[t(i.strong,{children:`Pull Annotations to Foreground Layer`}),` / `,t(i.strong,{children:`Push Annotations to Background Layer`})]}),t(i.td,{children:`Moves the selection to the other layer.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Modify Annotation...`})}),t(i.td,{children:`Opens the properties panel, for a text annotation too. With several selected, it edits them together. Disabled when the one selected is a group.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Add Arrow Annotation...`})}),t(i.td,{children:`Starts an arrow from the selected annotation.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Copy Annotation Style`})}),t(i.td,{children:`Remembers the colours, border, shape, font or arrow heads of the one selected annotation.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Paste Annotation Style`})}),t(i.td,{children:`Gives the selection the copied style. Each takes only the parts its type has; position, size and text stay.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.strong,{children:`Remove Selected Annotations`})}),t(i.td,{children:`Removes the selection.`})]})]})]}),`
`,n(i.p,{children:[`Every change to an annotation is one step of `,t(i.strong,{children:`Edit → Undo`}),`, including a\r
change an app makes.`]}),`
`,t(i.h2,{children:`Add an Annotation`}),`
`,t(s,{sequence:`add-annotation`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Click `,t(c,{name:`add-annotation`,label:`Add annotation button`}),` in\r
the toolbar at the bottom right of the network view and choose a type.`]}),`
`,t(i.li,{children:`The prompt at the top left of the view says what to click next. Click\r
the canvas where the annotation goes. Esc or a right-click cancels.`}),`
`,n(i.li,{children:[`The new annotation is selected and its properties panel opens. Each\r
change there is one step of `,t(i.strong,{children:`Edit → Undo`}),`. Close the panel with its\r
`,t(i.strong,{children:`×`}),` button.`]}),`
`]})}),`
`,n(i.p,{children:[`Right-click empty canvas to add an annotation at that point instead: choose\r
`,t(i.strong,{children:`Add Text Annotation`}),`, `,t(i.strong,{children:`Add Shape Annotation`}),` or another type.`]}),`
`,t(i.p,{children:`Each type is placed in its own way:`}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Type`}),t(i.th,{children:`How it is placed`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Text`}),t(i.td,{children:`Its top-left corner goes where you click. A text box opens there: type the text and press Enter.`})]}),n(i.tr,{children:[t(i.td,{children:`Bounded Text`}),t(i.td,{children:`Text in a box. Click to place a box of the default size, or drag to draw the box. Then type the text and press Enter.`})]}),n(i.tr,{children:[t(i.td,{children:`Shape`}),t(i.td,{children:`A rectangle, ellipse or other shape. Click to place one of the default size, or drag to draw it.`})]}),n(i.tr,{children:[t(i.td,{children:`Image`}),n(i.td,{children:[`Asks for the image's web address (`,t(i.code,{children:`https://…`}),`) or a `,t(i.code,{children:`data:`}),` URL, then centres the image where you click.`]})]}),n(i.tr,{children:[t(i.td,{children:`Arrow`}),t(i.td,{children:`Takes two clicks: first the annotation it starts from, then where it ends. The end attaches to an annotation, else a node, else the point you clicked. An arrow attached to a node follows it as you drag and keeps its node across save, export and reload.`})]})]})]}),`
`,n(i.p,{children:[`In the text box of a new Text or Bounded Text, Shift+Enter starts a new\r
line, a click outside the box keeps the text, and Esc cancels the new\r
annotation. The text and the annotation are one step of `,t(i.strong,{children:`Edit → Undo`}),`.\r
Text cannot hold `,t(i.code,{children:`|`}),` or `,t(i.code,{children:`=`}),`: Cytoscape Desktop cannot store them. The\r
canvas text box and the properties panel's fields keep such text and mark\r
it in red until you remove the character; nothing is saved meanwhile. In\r
the properties panel, Esc restores the saved text.`]}),`
`,n(i.p,{children:[`An image address may hold a query string (`,t(i.code,{children:`?w=200`}),`) or end in `,t(i.code,{children:`=`}),`, as\r
base64 `,t(i.code,{children:`data:`}),` URLs often do. The network file stores `,t(i.code,{children:`=`}),` and `,t(i.code,{children:`|`}),` in an\r
image address as `,t(i.code,{children:`%3D`}),` and `,t(i.code,{children:`%7C`}),`, and Cytoscape Web loads the address you\r
typed. Cytoscape Desktop loads the stored form, so an `,t(i.code,{children:`https`}),` image with a\r
query string may show the wrong image there. When the dialog refuses an\r
address, it says why.`]}),`
`,n(i.p,{children:[`When you delete a node, an arrow attached to it stays where it is and ends\r
on the point the node was at. `,t(i.strong,{children:`Edit → Undo`}),` brings the node back with the\r
arrow attached to it again.`]}),`
`,t(i.p,{children:`An arrow starts on a text, shape or image annotation, not on a node, a\r
group or another arrow. An annotation the arrow can start or end on is\r
highlighted while the pointer is over it. If the first click lands\r
anywhere else, the prompt says so and waits for another click.`}),`
`,t(i.p,{children:`A new annotation takes the style you last gave an annotation of its type.\r
Until then it takes the Cytoscape Desktop defaults.`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=annotations-BSlyERZr.js.map