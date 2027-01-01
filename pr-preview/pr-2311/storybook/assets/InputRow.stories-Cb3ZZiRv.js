import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{K as r,it as e}from"./iframe-CzJEBDN9.js";import{t}from"./Button.component-B6_V3Exj.js";import{t as i}from"./Button-Cgn6Bwqo.js";import{n as a,t as o}from"./FunctionalGroup-DiCF_esL.js";import{n as s,t as c}from"./InputRow-B9JuX6Bg.js";var l,u,d,f,p;function m(){return(m=n((()=>{e(),c(),o(),i(),l=r(),u={title:`Layout/InputRow`,component:s,argTypes:{children:{control:!1}},parameters:{docs:{source:{transform:n=>n.replace(/jn:/g,``)}}}},d={parameters:{docs:{description:{story:`An InputRow arranges independent, loosely related controls side by side with a standard gap.`}}},args:{children:[l.jsx(t,{label:`Button1`,title:`Button1`},`1`),l.jsx(t,{label:`Button2`,title:`Button2`},`2`),l.jsx(t,{label:`Button3`,title:`Button3`},`3`)]}},f={parameters:{docs:{description:{story:"InputRow holds standalone controls and FunctionalGroups side by side. Add `jn:flex-wrap` so the row wraps onto multiple lines when horizontal space runs out."}}},render:()=>l.jsxs(s,{className:`jn:flex-wrap`,children:[l.jsxs(a,{children:[l.jsx(t,{label:`Sort by name`}),l.jsx(t,{label:`Ascending`})]}),l.jsx(t,{label:`Refresh`}),l.jsx(t,{label:`Create`,variant:`primary`})]})},p=[`Default`,`WithFunctionalGroupsAndWrap`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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