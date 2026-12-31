import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{K as a,it as e}from"./iframe-BCbRMa6_.js";import{i,n as r,t}from"./SideNavigationItem.component-BNK_Umit.js";import{t as o}from"./SideNavigation-9ICPDZel.js";import{n as s,t as c}from"./SideNavigationList.component-B2bgfX8m.js";import{n as l,t as u}from"./SideNavigationGroup.component-Cl0HNDc0.js";var d,f,p,m,h,g;function _(){return(_=n((()=>{e(),o(),r(),s(),l(),d=a(),{action:f}=__STORYBOOK_MODULE_ACTIONS__,p={title:`Navigation/SideNavigation/Default`,component:i,decorators:[n=>d.jsx(`div`,{style:{width:250},children:d.jsx(n,{})})],argTypes:{children:{control:!1}}},m={args:{ariaLabel:`Default Side Navigation`},render:n=>d.jsx(i,{...n,children:d.jsxs(c,{children:[d.jsx(t,{label:`Home`,href:`#`}),d.jsxs(t,{label:`Messages`,onToggle:f(`onToggle`),children:[d.jsx(t,{label:`Inbox`}),d.jsx(t,{label:`Sent Items`})]}),d.jsx(t,{label:`Searches`})]})}),parameters:{docs:{description:{story:`This default setup includes a basic side navigation menu with various items, showcasing fundamental usage.`}}}},h={render:n=>d.jsx(i,{...n,children:d.jsxs(c,{children:[d.jsxs(u,{label:`Group 1`,open:!0,onToggle:f(`onToggle`),children:[d.jsx(t,{label:`Grouped-Item 1`}),d.jsx(t,{label:`Grouped-Item 2`,onToggle:f(`onToggle`),children:d.jsx(t,{label:`Grouped-Item 3`})})]}),d.jsxs(u,{label:`Group 2`,open:!0,onToggle:f(`onToggle`),children:[d.jsx(t,{label:`Grouped Item 1`}),d.jsxs(t,{label:`Grouped Item 2`,onToggle:f(`onToggle`),children:[d.jsx(t,{label:`Sub-Child 1`}),d.jsx(t,{label:`Sub-Child 2`})]})]})]})}),parameters:{docs:{description:{story:`Demonstrates a SideNavigation with nested lists and groups, showing hierarchical navigation structure.`}}}},g=[`Default`,`NavigationWithGroups`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ariaLabel: "Default Side Navigation"
  },
  render: args => <SideNavigation {...args}>
      <SideNavigationList>
        <SideNavigationItem label="Home" href="#" />
        <SideNavigationItem label="Messages" onToggle={action("onToggle")}>
          <SideNavigationItem label="Inbox" />
          <SideNavigationItem label="Sent Items" />
        </SideNavigationItem>
        <SideNavigationItem label="Searches" />
      </SideNavigationList>
    </SideNavigation>,
  parameters: {
    docs: {
      description: {
        story: "This default setup includes a basic side navigation menu with various items, showcasing fundamental usage."
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <SideNavigation {...args}>
      <SideNavigationList>
        <SideNavigationGroup label="Group 1" open onToggle={action("onToggle")}>
          <SideNavigationItem label="Grouped-Item 1" />
          <SideNavigationItem label="Grouped-Item 2" onToggle={action("onToggle")}>
            <SideNavigationItem label="Grouped-Item 3" />
          </SideNavigationItem>
        </SideNavigationGroup>
        <SideNavigationGroup label="Group 2" open onToggle={action("onToggle")}>
          <SideNavigationItem label="Grouped Item 1" />
          <SideNavigationItem label="Grouped Item 2" onToggle={action("onToggle")}>
            <SideNavigationItem label="Sub-Child 1" />
            <SideNavigationItem label="Sub-Child 2" />
          </SideNavigationItem>
        </SideNavigationGroup>
      </SideNavigationList>
    </SideNavigation>,
  parameters: {
    docs: {
      description: {
        story: "Demonstrates a SideNavigation with nested lists and groups, showing hierarchical navigation structure."
      }
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as Default,h as NavigationWithGroups,g as __namedExportsOrder,p as default};