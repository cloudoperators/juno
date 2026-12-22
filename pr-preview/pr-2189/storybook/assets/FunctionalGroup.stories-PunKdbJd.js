import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{K as t,it as n}from"./iframe-Dn_NGBej.js";import{t as r}from"./Button.component-en4NjOEx.js";import{t as i}from"./Button-sXfGjNiG.js";import{r as a,t as o}from"./SelectOption.component-BHm_JTYp.js";import{n as s,t as c}from"./FunctionalGroup-DmJkmMnc.js";import{n as l,t as u}from"./SelectOption-C0FEK88k.js";import{t as d}from"./SortButton.component-Db0m7IcA.js";import{t as f}from"./SortButton-C-6YzdPg.js";import{t as p}from"./TextInput.component-DKpzRmYM.js";import{t as m}from"./TextInput-C-sBLz4f.js";var h,g,_,v,y;function b(){return(b=e((()=>{n(),c(),i(),l(),u(),f(),m(),h=t(),g={title:`Layout/FunctionalGroup`,component:s,argTypes:{children:{control:!1}},parameters:{docs:{source:{transform:e=>e.replace(/jn:/g,``)}}}},_={parameters:{docs:{description:{story:`A FunctionalGroup couples controls that act as one unit: here a sort select and its direction button. Without the select, the direction button has nothing to sort.`}}},render:()=>h.jsxs(s,{children:[h.jsxs(a,{width:`auto`,label:`Sort by`,className:`jn:min-w-40`,children:[h.jsx(o,{value:`name`,label:`Name`}),h.jsx(o,{value:`status`,label:`Status`})]}),h.jsx(d,{})]})},v={parameters:{docs:{description:{story:`An input paired with the button that applies its value. Either part alone has no purpose.`}}},render:()=>h.jsxs(s,{children:[h.jsx(p,{label:`Page size`,width:`auto`}),h.jsx(r,{label:`Apply`})]})},y=[`Default`,`InputWithApplyButton`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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