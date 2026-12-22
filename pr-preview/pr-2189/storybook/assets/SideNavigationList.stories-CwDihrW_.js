import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{K as t,it as n}from"./iframe-Dn_NGBej.js";import{i as r,t as i}from"./SideNavigationItem.component-DQ7nVWFO.js";import{t as a}from"./SideNavigation-lJ_oUDxL.js";import{t as o}from"./SideNavigationItem-BKo-P6s_.js";import{n as s,t as c}from"./SideNavigationList.component-Cs6-QSMr.js";import{n as l,t as u}from"./SideNavigationGroup.component-DfWSRfn1.js";function d(){return(d=e((()=>{l()})))()}var f,p,m,h;function g(){return(g=e((()=>{n(),s(),o(),d(),a(),f=t(),p={title:`Navigation/SideNavigation/SideNavigationList`,component:c,decorators:[e=>f.jsx(r,{children:f.jsx(e,{})})]},m={render:()=>f.jsxs(c,{children:[f.jsx(i,{label:`Overview`,icon:`home`}),f.jsxs(i,{label:`Settings`,children:[f.jsx(i,{label:`Profile`,icon:`home`}),f.jsx(i,{label:`Preferences`})]}),f.jsxs(u,{label:`Team`,open:!0,children:[f.jsx(i,{label:`Members`}),f.jsxs(i,{label:`Projects`,children:[f.jsx(i,{label:`Current`}),f.jsx(i,{label:`Archived`,disabled:!0})]})]})]}),parameters:{docs:{description:{story:`Illustrates a nested navigation structure using SideNavigationItems and SideNavigationGroups, enabling complex hierarchies and visual organization within side navigation menus.`}}}},h=[`NestedNavigationExample`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <SideNavigationList>
      <SideNavigationItem label="Overview" icon="home" />
      <SideNavigationItem label="Settings">
        <SideNavigationItem label="Profile" icon="home" />
        <SideNavigationItem label="Preferences" />
      </SideNavigationItem>
      <SideNavigationGroup label="Team" open={true}>
        <SideNavigationItem label="Members" />
        <SideNavigationItem label="Projects">
          <SideNavigationItem label="Current" />
          <SideNavigationItem label="Archived" disabled={true} />
        </SideNavigationItem>
      </SideNavigationGroup>
    </SideNavigationList>,
  parameters: {
    docs: {
      description: {
        story: "Illustrates a nested navigation structure using SideNavigationItems and SideNavigationGroups, enabling complex hierarchies and visual organization within side navigation menus."
      }
    }
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as NestedNavigationExample,h as __namedExportsOrder,p as default};