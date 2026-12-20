import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{Note:a,Steps:s,UiIcon:c}=i;return a||o(`Note`,!0),s||o(`Steps`,!0),c||o(`UiIcon`,!0),n(e,{children:[t(i.h1,{children:`Sharing and Embedding Networks`}),`
`,t(i.p,{children:`Cytoscape Web offers two ways to share an interactive network that is saved on\r
NDEx:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Share a link`}),` to open the network in the full Cytoscape Web editor with\r
your current view, panels and selection.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Embed the network`}),` as a read-only interactive viewer inside another web\r
page, documentation site or blog, or share a direct read-only link.`]}),`
`]}),`
`,n(i.p,{children:[`Both options require the network to be saved on NDEx first. To upload a local\r
network, see `,t(i.a,{href:`creating-networks#save_to_NDEx`,children:`Save to NDEx`}),`.`]}),`
`,t(i.h2,{children:`Sharing a Network Link`}),`
`,n(i.p,{children:[`Click the `,t(c,{name:`share`,label:`Share button`}),` `,t(i.strong,{children:`Share`}),` button at the\r
bottom right of the network view to copy a shareable link to your clipboard.\r
For a hierarchy network, the `,t(i.strong,{children:`Sub Network Viewer`}),` has its own `,t(i.strong,{children:`Share`}),`\r
button that targets the currently shown subnetwork.`]}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Share`}),` button is inactive for local networks that have not been saved to\r
NDEx.`]}),`
`,t(i.h3,{children:`What a Shared Link Captures`}),`
`,n(i.p,{children:[`A copied share link opens `,t(i.code,{children:`/0/networks/<network UUID>`}),` in Cytoscape Web and\r
encodes the current state in its query parameters:`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Panels and tabs`}),`: whether the left, right and bottom panels are open or\r
closed, the active table tab (`,t(i.code,{children:`activeTableBrowserTab`}),`), the active network\r
view tab (`,t(i.code,{children:`activeNetworkViewTab`}),`), and the active subnetwork view\r
(`,t(i.code,{children:`activeNetworkView`}),`) for hierarchies.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Selection`}),`: the selected nodes (`,t(i.code,{children:`selectednodes`}),`) and edges\r
(`,t(i.code,{children:`selectededges`}),`), plus any selected nodes and edges in a hierarchy's\r
subnetwork (`,t(i.code,{children:`selectedSubnetworkNodes`}),`, `,t(i.code,{children:`selectedSubnetworkEdges`}),`). Selection\r
is included when no more than 300 nodes or edges are selected.`]}),`
`]}),`
`,n(i.p,{children:[`Cytoscape Web reads these parameters once when the page loads and then removes\r
them from the address bar. For the full list of supported editor URL\r
parameters, see `,t(i.a,{href:`advanced#url_parameters`,children:`URL Query Parameters`}),`.`]}),`
`,t(i.h3,{children:`Private and Unlisted Networks`}),`
`,n(i.p,{children:[`A link to a private NDEx network opens only if the recipient is signed in with\r
an NDEx account that has read access, or if the link includes an NDEx share\r
link key (`,t(i.code,{children:`accesskey`}),`). The `,t(i.strong,{children:`Share`}),` button does not add `,t(i.code,{children:`accesskey`}),`\r
automatically; to share an unlisted network without requiring sign-in, append\r
`,t(i.code,{children:`&accesskey=<key>`}),` from NDEx's share link.`]}),`
`,t(i.h2,{children:`Embedding a Network`}),`
`,n(i.p,{children:[`Embed mode (`,t(i.code,{children:`/embed/<network UUID>`}),`) shows one NDEx network in a lightweight,\r
read-only viewer. Visitors can pan, zoom, search, select nodes and edges,\r
inspect a selected node's attributes, and fit the network to the frame. For\r
hierarchy (HCX) networks, visitors can switch between `,t(i.strong,{children:`Cell View`}),` and `,t(i.strong,{children:`Tree\r
View`}),`, click subsystems to inspect their interaction networks in the `,t(i.strong,{children:`Sub\r
Network Viewer`}),`, and use filter widgets.`]}),`
`,t(i.p,{children:`Visitors cannot edit the network, its styles, its layout or its tables, and\r
embed mode does not modify their local Cytoscape Web workspace.`}),`
`,n(i.p,{children:[`An `,t(i.strong,{children:`Open in Cytoscape Web`}),` button in the bottom-right corner of the frame\r
opens the network in the full editor in a new tab, carrying the visitor's\r
current selection (and `,t(i.code,{children:`accesskey`}),` if the embed has one).`]}),`
`,t(i.h3,{children:`Using the Embed Dialog`}),`
`,t(s,{sequence:`embed-network`,children:n(i.ol,{children:[`
`,n(i.li,{children:[`Open an NDEx network and click the\r
`,t(c,{name:`embed`,label:`Embed button`}),` `,t(i.strong,{children:`Embed`}),` button at the bottom\r
right of the network view. The button is inactive for local networks that\r
have not been saved to NDEx.`]}),`
`,n(i.li,{children:[`In the `,t(i.strong,{children:`Embed Network`}),` dialog, choose `,t(i.strong,{children:`Iframe`}),` for a ready-to-paste HTML\r
`,t(i.code,{children:`<iframe>`}),` snippet or `,t(i.strong,{children:`URL`}),` for a direct link to the read-only viewer. The\r
live preview on the left updates as you change options.`]}),`
`,n(i.li,{children:[`With `,t(i.strong,{children:`Iframe`}),` selected, choose a `,t(i.strong,{children:`Frame size`}),`: `,t(i.strong,{children:`Small (400)`}),`\r
(`,t(i.code,{children:`100% × 400px`}),`), `,t(i.strong,{children:`Medium (600)`}),` (`,t(i.code,{children:`100% × 600px`}),`, the default),\r
`,t(i.strong,{children:`Large (800)`}),` (`,t(i.code,{children:`100% × 800px`}),`), or `,t(i.strong,{children:`Custom`}),` to enter any `,t(i.strong,{children:`Width`}),` and\r
`,t(i.strong,{children:`Height`}),` in `,t(i.code,{children:`px`}),`, `,t(i.code,{children:`%`}),` or plain pixel numbers.`]}),`
`,n(i.li,{children:[`Click `,t(i.strong,{children:`Copy Embed Code`}),` (or `,t(i.strong,{children:`Copy Embed URL`}),`) to copy the output to your\r
clipboard, or click `,t(i.strong,{children:`Open Preview in New Tab`}),` to view the embed page\r
directly.`]}),`
`,n(i.li,{children:[`Paste the snippet into your web page or share the link. Visitors see the\r
read-only viewer and can click `,t(i.strong,{children:`Open in Cytoscape Web`}),` in the bottom-right\r
corner to open the network in the full editor.`]}),`
`]})}),`
`,n(i.p,{children:[`When applicable, the `,t(i.strong,{children:`Options`}),` section of the dialog also offers:`]}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Include current selection`}),` (or `,t(i.strong,{children:`Include selected subsystem`}),` for\r
hierarchies): encodes the current selection in the embed URL. Selections with\r
more than 300 elements are omitted.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Include NDEx access key`}),` (shown when the network was opened with an NDEx\r
share link key): includes `,t(i.code,{children:`accesskey`}),` in the embed URL.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Initial view`}),` (hierarchies only): choose whether the embed opens on\r
`,t(i.strong,{children:`Cell View`}),` (default) or `,t(i.strong,{children:`Tree View`}),`.`]}),`
`]}),`
`,t(a,{children:t(i.p,{children:`If the network has unsaved local edits, the dialog displays a reminder: the\r
embed always shows the version saved on NDEx. Save your changes to NDEx first\r
if you want them to appear in the embed.`})}),`
`,t(i.h3,{children:`Building an Embed URL Manually`}),`
`,t(i.p,{children:`An embed address has the form:`}),`
`,t(i.pre,{children:t(i.code,{children:`https://web.cytoscape.org/embed/<network UUID>
`})}),`
`,n(i.p,{children:[`Opening `,t(i.code,{children:`https://web.cytoscape.org/embed/`}),` without a UUID displays a built-in\r
quick reference for the address format, parameters and limits.`]}),`
`,n(i.p,{children:[`You can turn any Cytoscape Web network link into an embed link by replacing\r
`,t(i.code,{children:`/<workspace>/networks/`}),` with `,t(i.code,{children:`/embed/`}),`. Embed mode reads only the parameters\r
listed below and ignores all other editor parameters (such as `,t(i.code,{children:`import`}),`,\r
`,t(i.code,{children:`installApp`}),`, panel states and filters).`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Parameter`}),t(i.th,{children:`Effect`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`selectednodes`})}),t(i.td,{children:`Node IDs to select. In a hierarchy, the first ID that is a subsystem opens its interaction network and zooms the Cell View to it.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`selectededges`})}),t(i.td,{children:`Edge IDs to select. Plain networks only.`})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`selectedSubnetworkNodes`})}),n(i.td,{children:[`Hierarchy only. Node IDs to select in the interaction network opened by `,t(i.code,{children:`selectednodes`}),`.`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`activeNetworkViewTab`})}),n(i.td,{children:[`Hierarchy only. Initial tab: `,t(i.code,{children:`0`}),` for `,t(i.strong,{children:`Tree View`}),`, `,t(i.code,{children:`1`}),` for `,t(i.strong,{children:`Cell View`}),` (default).`]})]}),n(i.tr,{children:[t(i.td,{children:t(i.code,{children:`accesskey`})}),t(i.td,{children:`NDEx share link key for an unlisted network.`})]})]})]}),`
`,n(i.p,{children:[`IDs are NDEx node and edge IDs, not names. Separate multiple IDs with spaces,\r
written `,t(i.code,{children:`+`}),` or `,t(i.code,{children:`%20`}),` in the URL.`]}),`
`,n(i.h4,{children:[`Example `,t(i.code,{children:`<iframe>`}),` Snippet`]}),`
`,t(i.p,{children:`Plain network:`}),`
`,t(i.pre,{children:t(i.code,{className:`language-html`,children:`<iframe\r
  src="https://web.cytoscape.org/embed/9a8f5326-aa6e-11ea-aaef-0ac135e8bacf"\r
  width="100%"\r
  height="600"\r
  style="border: 1px solid #ccc; border-radius: 4px;"\r
></iframe>
`})}),`
`,t(i.p,{children:`Hierarchy network with a focused subsystem and selected subnetwork node:`}),`
`,t(i.pre,{children:t(i.code,{className:`language-html`,children:`<iframe\r
  src="https://web.cytoscape.org/embed/<hierarchy UUID>?selectednodes=74&selectedSubnetworkNodes=616"\r
  width="100%"\r
  height="600"\r
  style="border: 1px solid #ccc; border-radius: 4px;"\r
></iframe>
`})}),`
`,t(i.h3,{children:`Access, Privacy and Size Limits`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.strong,{children:`Public and unlisted networks`}),`: Embed mode never signs in to NDEx. Public\r
networks load directly; unlisted networks load when `,t(i.code,{children:`accesskey`}),` is provided.\r
Private networks without a valid access key show a message that the network\r
is not found or not available.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`No workspace side effects`}),`: Embed mode runs against an isolated in-memory\r
database and never writes to the visitor's Cytoscape Web workspace or browser\r
storage.`]}),`
`,n(i.li,{children:[t(i.strong,{children:`Network size limits`}),`: Embed mode enforces the same\r
`,t(i.a,{href:`workspace-panels#network-size-limits`,children:`network size limits`}),` as Cytoscape Web.\r
If a network exceeds the limit, the embed shows a message with a link to open\r
it in Cytoscape Web instead.`]}),`
`]}),`
`,t(a,{severity:`warning`,children:n(i.p,{children:[`When you include an NDEx `,t(i.code,{children:`accesskey`}),` in an embed snippet, the key is part of\r
the iframe URL and visible in the host page's HTML. Anyone who can read the\r
host page can read the key; treat an access-key embed as unlisted, not secret.`]})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=sharing-and-embedding-CzdM8pIP.js.map