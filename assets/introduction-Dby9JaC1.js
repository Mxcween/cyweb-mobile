import{Fn as e,In as t,Ln as n,zn as r}from"./_virtual_mf___mfe_internal__cyweb__loadShare___mf_0_mui_mf_1_material__loadShare__.js-C-MnfHBd.js";r();function i(r){let i={a:`a`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r.components},{DemoOnly:a,LiveDemo:s}=i;return a||o(`DemoOnly`,!0),s||o(`LiveDemo`,!0),n(e,{children:[t(i.h1,{children:`Introduction`}),`
`,t(`a`,{id:`introduction`}),`
`,n(i.p,{children:[`Cytoscape has been a platform for visualizing and analyzing complex networks\r
since 2003. `,t(i.a,{href:`/`,children:`Cytoscape Web`}),` is the web version of Cytoscape. It runs in the\r
browser, so there is nothing to install.`]}),`
`,t(i.p,{children:`With Cytoscape Web you can:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[`Load networks from the `,t(i.a,{href:`https://www.ndexbio.org`,children:`Network Data Exchange (NDEx)`}),`,\r
from files on your computer, or from a link.`]}),`
`,n(i.li,{children:[`Edit how a network looks with `,t(i.a,{href:`styles`,children:`styles`}),` and select parts of it with\r
`,t(i.a,{href:`filters`,children:`filters`}),`.`]}),`
`,n(i.li,{children:[`Browse and edit node, edge and network data in the\r
`,t(i.a,{href:`node-and-edge-column-data`,children:`table panel`}),`.`]}),`
`,t(i.li,{children:`Save networks and whole workspaces to NDEx, and share a network with\r
colleagues as a link instead of a file.`}),`
`,n(i.li,{children:[`Explore hierarchical networks in the `,t(i.strong,{children:`Cell View`}),`, a separate view for\r
hierarchies whose subsystems all use one interaction type.`]}),`
`,n(i.li,{children:[`Ask a large language model (LLM) to describe the genes in selected\r
subsystems of a hierarchy, with `,t(i.strong,{children:`Analysis → Run LLM Query`}),`. You choose the\r
provider (OpenAI, a local Ollama server, or another OpenAI-compatible\r
service) under `,t(i.strong,{children:`Analysis → LLM Query Options...`}),`.`]}),`
`,n(i.li,{children:[`Add features through apps, including service apps written in any\r
programming language. See `,t(i.a,{href:`extending`,children:`Extending Cytoscape Web`}),`.`]}),`
`]}),`
`,t(i.p,{children:`Your networks are kept in your browser between visits. Networks you have not\r
saved to NDEx exist only in that browser on that computer.`}),`
`,n(i.p,{children:[`Cytoscape Web does not yet offer every feature of Cytoscape Desktop. The\r
`,t(i.a,{href:`https://github.com/cytoscape/cytoscape-web/wiki/Cytoscape-Web-vs-Desktop-Feature-Comparison`,children:`Feature Comparison`}),`\r
table lists the differences. To move a network to Cytoscape Desktop, use\r
`,t(i.strong,{children:`Data → Open Network in Cytoscape Desktop`}),`.`]}),`
`,n(a,{children:[t(i.h2,{children:`Try It`}),t(s,{panels:[`renderer`,`toolbar`,`style`,`filter`,`layout`,`table`],caption:`Live demo — a small working copy of Cytoscape Web. Changes stay in this tab and never touch your workspace.`}),n(i.p,{children:[`This demo runs the real network view, side panel tabs and table on a\r
10-node yeast network. Click a node to select it: the table below shows only\r
its row. Use the `,t(i.strong,{children:`Style`}),`, `,t(i.strong,{children:`Filter`}),` and `,t(i.strong,{children:`Layout`}),` tabs to change the\r
network. Most pages of this manual have a demo like this one for the feature\r
they describe.`]})]}),`
`,t(i.h2,{children:`Getting Help`}),`
`,n(i.p,{children:[`The `,t(i.strong,{children:`Help`}),` menu has:`]}),`
`,n(i.table,{children:[t(i.thead,{children:n(i.tr,{children:[t(i.th,{children:`Menu item`}),t(i.th,{children:`What it does`})]})}),n(i.tbody,{children:[n(i.tr,{children:[t(i.td,{children:`Take a tour`}),t(i.td,{children:`A short guided tour of the main screen.`})]}),n(i.tr,{children:[t(i.td,{children:`User Manual`}),t(i.td,{children:`Opens this manual in a new tab.`})]}),n(i.tr,{children:[t(i.td,{children:`Report a Bug`}),t(i.td,{children:`Sends a bug report to the Cytoscape team.`})]})]})]}),`
`,t(`a`,{id:`requirements`}),`
`,t(i.h2,{children:`Software Requirements`}),`
`,t(i.p,{children:`Use a current version of your web browser. Cytoscape Web is developed for:`}),`
`,n(i.ul,{children:[`
`,t(i.li,{children:`Google Chrome`}),`
`,t(i.li,{children:`Mozilla Firefox`}),`
`,t(i.li,{children:`Microsoft Edge`}),`
`]}),`
`,n(i.p,{children:[`Other browsers may work, but some features may not. In Safari,\r
`,t(i.strong,{children:`Open Network in Cytoscape Desktop`}),` is not available. In the Brave browser,\r
turn off `,t(i.strong,{children:`Brave Shields`}),` for Cytoscape Web, or the connection to Cytoscape\r
Desktop may be blocked.`]}),`
`,t(i.p,{children:`Open Network in Cytoscape Desktop sends a copy of the current network to\r
Cytoscape Desktop on the same computer. It needs:`}),`
`,n(i.ul,{children:[`
`,n(i.li,{children:[t(i.a,{href:`https://cytoscape.org/download.html`,children:`Cytoscape Desktop`}),` running, with its\r
REST service on the default port 1234. You need Cytoscape 3.10 or later:\r
earlier versions cannot read the network.`]}),`
`,n(i.li,{children:[`The `,t(i.strong,{children:`CX Support`}),` core app updated to the latest version, so Cytoscape\r
Desktop can read the network.`]}),`
`]}),`
`,n(i.p,{children:[`The first time you use the menu item, Cytoscape Web explains why it needs\r
local network access. After you click `,t(i.strong,{children:`Continue`}),`, your browser may ask for\r
permission, so click `,t(i.strong,{children:`Allow`}),` to let Cytoscape Web reach Cytoscape Desktop.`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?t(n,{...e,children:t(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default};
//# sourceMappingURL=introduction-Dby9JaC1.js.map