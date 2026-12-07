import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{r as t}from"./react-8KJKb_Eb.js";import{t as n}from"./jsx-runtime-BB9-612F.js";import{t as r}from"./Button.component-DJ_usHKi.js";import{t as i}from"./Button-CkjAT0v0.js";import{n as a,t as o}from"./FunctionalGroup-18Stm2lw.js";import{n as s,t as c}from"./InputRow-ivPcqvXd.js";var l,u,d,f,p;function m(){return(m=e((()=>{t(),c(),o(),i(),l=n(),u={title:`Layout/InputRow`,component:s,argTypes:{children:{control:!1}},parameters:{docs:{source:{transform:e=>e.replace(/jn:/g,``)}}}},d={parameters:{docs:{description:{story:`An InputRow arranges independent, loosely related controls side by side with a standard gap.`}}},args:{children:[(0,l.jsx)(r,{label:`Button1`,title:`Button1`},`1`),(0,l.jsx)(r,{label:`Button2`,title:`Button2`},`2`),(0,l.jsx)(r,{label:`Button3`,title:`Button3`},`3`)]}},f={parameters:{docs:{description:{story:"InputRow holds standalone controls and FunctionalGroups side by side. Add `jn:flex-wrap` so the row wraps onto multiple lines when horizontal space runs out."}}},render:()=>(0,l.jsxs)(s,{className:`jn:flex-wrap`,children:[(0,l.jsxs)(a,{children:[(0,l.jsx)(r,{label:`Sort by name`}),(0,l.jsx)(r,{label:`Ascending`})]}),(0,l.jsxs)(a,{children:[(0,l.jsx)(r,{icon:`moreVert`,title:`More actions`}),(0,l.jsx)(r,{label:`Create`,variant:`primary`})]}),(0,l.jsx)(r,{label:`Refresh`})]})},p=[`Default`,`WithFunctionalGroupsAndWrap`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
      <FunctionalGroup>
        <Button icon="moreVert" title="More actions" />
        <Button label="Create" variant="primary" />
      </FunctionalGroup>
      <Button label="Refresh" />
    </InputRow>
}`,...f.parameters?.docs?.source}}}})))()}m();export{d as Default,f as WithFunctionalGroupsAndWrap,p as __namedExportsOrder,u as default};