import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{K as t,it as n}from"./iframe-D02E9NSs.js";import{t as r}from"./Button.component-x4XzUG40.js";import{t as i}from"./Button-0oX78YJ5.js";import{n as a,t as o}from"./FunctionalGroup-D56V8IUe.js";import{n as s,t as c}from"./InputRow-D5KnJiof.js";var l,u,d,f,p;function m(){return(m=e((()=>{n(),c(),o(),i(),l=t(),u={title:`Layout/InputRow`,component:s,argTypes:{children:{control:!1}},parameters:{docs:{source:{transform:e=>e.replace(/jn:/g,``)}}}},d={parameters:{docs:{description:{story:`An InputRow arranges independent, loosely related controls side by side with a standard gap.`}}},args:{children:[l.jsx(r,{label:`Button1`,title:`Button1`},`1`),l.jsx(r,{label:`Button2`,title:`Button2`},`2`),l.jsx(r,{label:`Button3`,title:`Button3`},`3`)]}},f={parameters:{docs:{description:{story:"InputRow holds standalone controls and FunctionalGroups side by side. Add `jn:flex-wrap` so the row wraps onto multiple lines when horizontal space runs out."}}},render:()=>l.jsxs(s,{className:`jn:flex-wrap`,children:[l.jsxs(a,{children:[l.jsx(r,{label:`Sort by name`}),l.jsx(r,{label:`Ascending`})]}),l.jsx(r,{label:`Refresh`}),l.jsx(r,{label:`Create`,variant:`primary`})]})},p=[`Default`,`WithFunctionalGroupsAndWrap`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "An InputRow arranges independent, loosely related controls side by side with a standard gap."
      }
    }
  },
  args: {
    children: [<Button key="1" label="Button1" title="Button1" />, <Button key="2" label="Button2" title="Button2" />, <Button key="3" label="Button3" title="Button3" />]
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "InputRow holds standalone controls and FunctionalGroups side by side. Add \`jn:flex-wrap\` so the row wraps onto multiple lines when horizontal space runs out."
      }
    }
  },
  render: () => <InputRow className="jn:flex-wrap">
      <FunctionalGroup>
        <Button label="Sort by name" />
        <Button label="Ascending" />
      </FunctionalGroup>
      <Button label="Refresh" />
      <Button label="Create" variant="primary" />
    </InputRow>
}`,...f.parameters?.docs?.source}}}})))()}m();export{d as Default,f as WithFunctionalGroupsAndWrap,p as __namedExportsOrder,u as default};