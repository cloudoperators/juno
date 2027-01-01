import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{K as r,it as e}from"./iframe-CzJEBDN9.js";import{t}from"./Icon.component-B1lIp1Uq.js";import{t as i}from"./Icon-32MDDNmt.js";import{n as a,t as o}from"./SortButton.component-n20rUq7l.js";var s,c,l,u,d,f;function p(){return(p=n((()=>{e(),a(),i(),s=r(),c={title:`Components/SortButton`,component:o,argTypes:{order:{control:{type:`radio`,options:[`asc`,`desc`]}},disabled:{control:`boolean`},onChange:{action:`orderChanged`}}},l={args:{order:`desc`,onChange:n=>console.log(`Sort order changed to:`,n)}},u={args:{order:`asc`,disabled:!0,onChange:n=>console.log(`Attempted to change sort order to:`,n)},parameters:{docs:{description:{story:`SortButton in a disabled state, showing the initial sorting direction.`}}}},d={args:{order:`asc`,options:[{value:`asc`,label:s.jsx(t,{icon:`expandMore`})},{value:`desc`,label:s.jsx(t,{icon:`expandLess`})}],onChange:n=>console.log(`Sort order changed to:`,n)},parameters:{docs:{description:{story:`SortButton with custom icons. Note: This is an example of passing custom icons. These specific icons are not recommended foor sorting.`}}}},f=[`Default`,`Disabled`,`CustomOptions`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    order: "desc",
    onChange: order => console.log("Sort order changed to:", order)
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    order: "asc",
    disabled: true,
    onChange: order => console.log("Attempted to change sort order to:", order)
  },
  parameters: {
    docs: {
      description: {
        story: "SortButton in a disabled state, showing the initial sorting direction."
      }
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    order: "asc",
    options: [{
      value: "asc",
      label: <Icon icon="expandMore" />
    }, {
      value: "desc",
      label: <Icon icon="expandLess" />
    }],
    onChange: order => console.log("Sort order changed to:", order)
  },
  parameters: {
    docs: {
      description: {
        story: "SortButton with custom icons. Note: This is an example of passing custom icons. These specific icons are not recommended foor sorting."
      }
    }
  }
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as CustomOptions,l as Default,u as Disabled,f as __namedExportsOrder,c as default};