import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{K as a,it as e}from"./iframe-BCbRMa6_.js";import{t}from"./Button.component-Bkm7_Rth.js";import{t as i}from"./Button-BUxcsFGz.js";import{r,t as o}from"./SelectOption.component-DmiFcAQK.js";import{n as s,t as c}from"./FunctionalGroup-CG8GSMPG.js";import{n as l,t as u}from"./SelectOption-Qj1swI2d.js";import{t as d}from"./SortButton.component-CXS_m_Uk.js";import{t as f}from"./SortButton-Bw-nKOf-.js";import{t as p}from"./TextInput.component-BKK2mmKL.js";import{t as m}from"./TextInput-6HFxWJ48.js";var h,g,_,v,y;function b(){return(b=n((()=>{e(),c(),i(),l(),u(),f(),m(),h=a(),g={title:`Layout/FunctionalGroup`,component:s,argTypes:{children:{control:!1}},parameters:{docs:{source:{transform:n=>n.replace(/jn:/g,``)}}}},_={parameters:{docs:{description:{story:`A FunctionalGroup couples controls that act as one unit: here a sort select and its direction button. Without the select, the direction button has nothing to sort.`}}},render:()=>h.jsxs(s,{children:[h.jsxs(r,{width:`auto`,label:`Sort by`,className:`jn:min-w-40`,children:[h.jsx(o,{value:`name`,label:`Name`}),h.jsx(o,{value:`status`,label:`Status`})]}),h.jsx(d,{})]})},v={parameters:{docs:{description:{story:`An input paired with the button that applies its value. Either part alone has no purpose.`}}},render:()=>h.jsxs(s,{children:[h.jsx(p,{label:`Page size`,width:`auto`}),h.jsx(t,{label:`Apply`})]})},y=[`Default`,`InputWithApplyButton`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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