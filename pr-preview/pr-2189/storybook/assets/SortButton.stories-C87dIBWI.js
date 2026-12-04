import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{K as t,it as n}from"./iframe-xIfM-i06.js";import{t as r}from"./Icon.component-DLNMuP43.js";import{t as i}from"./Icon-coMYpeJP.js";import{n as a,t as o}from"./SortButton.component-CFW_EO1a.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{n(),a(),i(),s=t(),c={title:`Components/SortButton`,component:o,argTypes:{order:{control:{type:`radio`,options:[`asc`,`desc`]}},disabled:{control:`boolean`},onChange:{action:`orderChanged`}}},l={args:{order:`desc`,onChange:e=>console.log(`Sort order changed to:`,e)}},u={args:{order:`asc`,disabled:!0,onChange:e=>console.log(`Attempted to change sort order to:`,e)},parameters:{docs:{description:{story:`SortButton in a disabled state, showing the initial sorting direction.`}}}},d={args:{order:`asc`,options:[{value:`asc`,label:(0,s.jsx)(r,{icon:`expandMore`})},{value:`desc`,label:(0,s.jsx)(r,{icon:`expandLess`})}],onChange:e=>console.log(`Sort order changed to:`,e)},parameters:{docs:{description:{story:`SortButton with custom icons. Note: This is an example of passing custom icons. These specific icons are not recommended foor sorting.`}}}},f=[`Default`,`Disabled`,`CustomOptions`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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