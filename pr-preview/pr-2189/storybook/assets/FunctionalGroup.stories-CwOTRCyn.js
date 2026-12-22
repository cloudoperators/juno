import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{K as t,it as n}from"./iframe-DmQ0ASv2.js";import{t as r}from"./Button.component-CcJUfLGM.js";import{t as i}from"./Button-BWXpsmA0.js";import{r as a,t as o}from"./SelectOption.component-B79x7ya9.js";import{n as s,t as c}from"./FunctionalGroup-CNOeTXiH.js";import{n as l,t as u}from"./SelectOption-C3lPRGhW.js";import{t as d}from"./SortButton.component-CLoW7GRx.js";import{t as f}from"./SortButton-O2dn3G0G.js";import{t as p}from"./TextInput.component-g85QyBmQ.js";import{t as m}from"./TextInput-C5R6akd0.js";var h,g,_,v,y;function b(){return(b=e((()=>{n(),c(),i(),l(),u(),f(),m(),h=t(),g={title:`Layout/FunctionalGroup`,component:s,argTypes:{children:{control:!1}},parameters:{docs:{source:{transform:e=>e.replace(/jn:/g,``)}}}},_={parameters:{docs:{description:{story:`A FunctionalGroup couples controls that act as one unit: here a sort select and its direction button. Without the select, the direction button has nothing to sort.`}}},render:()=>(0,h.jsxs)(s,{children:[(0,h.jsxs)(a,{width:`auto`,label:`Sort by`,className:`jn:min-w-40`,children:[(0,h.jsx)(o,{value:`name`,label:`Name`}),(0,h.jsx)(o,{value:`status`,label:`Status`})]}),(0,h.jsx)(d,{})]})},v={parameters:{docs:{description:{story:`An input paired with the button that applies its value. Either part alone has no purpose.`}}},render:()=>(0,h.jsxs)(s,{children:[(0,h.jsx)(p,{label:`Page size`,width:`auto`}),(0,h.jsx)(r,{label:`Apply`})]})},y=[`Default`,`InputWithApplyButton`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "A FunctionalGroup couples controls that act as one unit: here a sort select and its direction button. Without the select, the direction button has nothing to sort."
      }
    }
  },
  render: () => <FunctionalGroup>
      <Select width="auto" label="Sort by" className="jn:min-w-40">
        <SelectOption value="name" label="Name" />
        <SelectOption value="status" label="Status" />
      </Select>
      <SortButton />
    </FunctionalGroup>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "An input paired with the button that applies its value. Either part alone has no purpose."
      }
    }
  },
  render: () => <FunctionalGroup>
      <TextInput label="Page size" width="auto" />
      <Button label="Apply" />
    </FunctionalGroup>
}`,...v.parameters?.docs?.source}}}})))()}b();export{_ as Default,v as InputWithApplyButton,y as __namedExportsOrder,g as default};