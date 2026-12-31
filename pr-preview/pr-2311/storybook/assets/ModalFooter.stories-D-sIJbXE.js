import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{K as r,it as e}from"./iframe-BCbRMa6_.js";import{t}from"./Icon.component-CgWqMHyO.js";import{t as i}from"./Icon-DSDW7bq2.js";import{t as a}from"./Stack.component-9BMhFrS9.js";import{t as o}from"./Stack-CQlWSuEl.js";import{t as s}from"./ButtonRow.component-3A36TqxE.js";import{t as c}from"./ButtonRow-m36itKyd.js";import{t as l}from"./Button.component-Bkm7_Rth.js";import{t as u}from"./Button-BUxcsFGz.js";import{n as d,t as f}from"./ModalFooter-DMk9R9iP.js";var p,m,h,g,_,v,y,b;function x(){return(x=n((()=>{e(),f(),u(),c(),o(),i(),p=r(),m=n=>p.jsx(d,{...n}),h={title:`Components/Modal/ModalFooter`,component:d,argTypes:{children:{control:!1},confirmButtonVariant:{options:[`primary`,`primary-danger`,`default`,`subdued`],control:{type:`select`}}},parameters:{actions:{argTypesRegex:null}}},g={render:m,args:{disableConfirmButton:!1,disableCancelButton:!1}},_={render:m,args:{confirmButtonLabel:`Confirm Action`,cancelButtonLabel:`Cancel Action`}},v={render:m,args:{confirmButtonLabel:`Confirm Action`,cancelButtonLabel:`Cancel Action`,disableConfirmButton:!0,disableCancelButton:!0}},y={render:m,args:{className:`jn:justify-between jn:items-center`,children:[p.jsxs(a,{gap:`2`,children:[p.jsx(t,{}),p.jsx(`span`,{children:`Some status here`})]},`s1`),p.jsxs(s,{children:[p.jsx(l,{variant:`primary-danger`,label:`Destruction`},`b-1`),p.jsx(l,{variant:`primary`,label:`World Peace`},`b-2`),p.jsx(l,{variant:`subdued`,label:`Surprise Me!`},`b-3`)]},`br-1`)]},parameters:{docs:{source:{transform:n=>n.replace(/jn:/g,``)}}}},b=[`Default`,`Configure`,`ConfigureWithDisabledButtons`,`Custom`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    disableConfirmButton: false,
    disableCancelButton: false
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    confirmButtonLabel: "Confirm Action",
    cancelButtonLabel: "Cancel Action"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    confirmButtonLabel: "Confirm Action",
    cancelButtonLabel: "Cancel Action",
    disableConfirmButton: true,
    disableCancelButton: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    className: "jn:justify-between jn:items-center",
    children: [<Stack gap="2" key="s1">
        <Icon />
        <span>Some status here</span>
      </Stack>, <ButtonRow key="br-1">
        <Button variant="primary-danger" label="Destruction" key="b-1" />
        <Button variant="primary" label="World Peace" key="b-2" />
        <Button variant="subdued" label="Surprise Me!" key="b-3" />
      </ButtonRow>]
  },
  parameters: {
    docs: {
      source: {
        transform: (source: string): string => {
          // Remove :jn prefix for docs, internal use only
          return source.replace(/jn:/g, "");
        }
      }
    }
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as Configure,v as ConfigureWithDisabledButtons,y as Custom,g as Default,b as __namedExportsOrder,h as default};