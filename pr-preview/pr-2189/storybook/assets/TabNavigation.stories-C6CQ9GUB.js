import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{K as t,it as n}from"./iframe-Dn_NGBej.js";import{n as r,o as i,s as a,t as o}from"./TabBarItem-DAlQhxwL.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o(),s=t(),c={title:`Deprecated/TabNavigation/TabNavigation`,component:a,parameters:{docs:{description:{component:"`TabNavigation` has been renamed to `TabBar`. Please use `<TabBar>` and `<TabBarItem>` going forward. `TabNavigation` will be removed in a future major release."}}},argTypes:{children:{control:!1},onActiveItemChange:{control:!1},tabStyle:{options:[`main`,`content`],control:{type:`radio`}}}},l={args:{children:[s.jsx(r,{label:`Item 1`},`item-1`),s.jsx(r,{label:`Item 2`,active:!0},`item-2`),s.jsx(r,{label:`Item with Icon`,icon:`warning`},`item-3`),s.jsx(r,{label:`Disabled Item`,disabled:!0},`item-4`)]}},u={args:{disabled:!0,children:[s.jsx(r,{label:`Item 1`},`item-1`),s.jsx(r,{label:`Item 2`},`item-2`),s.jsx(r,{label:`Item 3`},`item-3`),s.jsx(r,{label:`Item 4`},`item-4`)]}},d={args:{activeItem:`item-3`,children:[s.jsx(r,{label:`Item 1`,value:`item-1`},`i-1`),s.jsx(r,{label:`Item 2`,value:`item-2`},`i-2`),s.jsx(r,{label:`Item 3`,value:`item-3`},`i-3`),s.jsx(r,{label:`Item 4`,value:`item-4`},`i-4`)]}},f=[`Default`,`Disabled`,`WithValues`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<TabNavigationItem label="Item 1" key="item-1"></TabNavigationItem>, <TabNavigationItem label="Item 2" key="item-2" active></TabNavigationItem>, <TabNavigationItem label="Item with Icon" key="item-3" icon="warning"></TabNavigationItem>, <TabNavigationItem label="Disabled Item" key="item-4" disabled></TabNavigationItem>]
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: [<TabNavigationItem label="Item 1" key="item-1"></TabNavigationItem>, <TabNavigationItem label="Item 2" key="item-2"></TabNavigationItem>, <TabNavigationItem label="Item 3" key="item-3"></TabNavigationItem>, <TabNavigationItem label="Item 4" key="item-4"></TabNavigationItem>]
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    activeItem: "item-3",
    children: [<TabNavigationItem label="Item 1" key="i-1" value="item-1"></TabNavigationItem>, <TabNavigationItem label="Item 2" key="i-2" value="item-2"></TabNavigationItem>, <TabNavigationItem label="Item 3" key="i-3" value="item-3"></TabNavigationItem>, <TabNavigationItem label="Item 4" key="i-4" value="item-4"></TabNavigationItem>]
  }
}`,...d.parameters?.docs?.source}}}})))()}p();export{l as Default,u as Disabled,d as WithValues,f as __namedExportsOrder,c as default};