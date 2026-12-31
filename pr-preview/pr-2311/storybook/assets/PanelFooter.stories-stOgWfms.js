import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{K as s,it as e}from"./iframe-BCbRMa6_.js";import{n as l,t}from"./PortalProvider.component-BNaVgLlr.js";import{n as a,t as o}from"./Button.component-Bkm7_Rth.js";import{i,n as c,r,t as u}from"./PanelBody.component-B1LutTfN.js";import{n as d,t as f}from"./PanelFooter.component-CLKswsg9.js";var p,m,h,g;function _(){return(_=n((()=>{e(),a(),i(),c(),d(),l(),p=s(),m={title:`Layout/Panel/PanelFooter`,component:f,argTypes:{children:{control:!1,table:{type:{summary:`ReactNode`}}}},decorators:[n=>p.jsx(t,{children:p.jsx(`div`,{className:`jn:contrast-100`,children:p.jsx(n,{})})})]},h={render:n=>p.jsxs(`div`,{children:[p.jsx(r,{heading:`My Panel`,opened:!0,children:p.jsx(u,{footer:p.jsx(f,{...n,children:p.jsx(o,{children:`Do it`})}),children:`This is the panel body`})}),p.jsx(`div`,{className:`dummy-css-ignore jn:h-[250px]`,children:`Content Area`})]}),parameters:{docs:{description:{story:"A container for panel footer elements, typically buttons. Add the footer to the PanelBody component via its `footer` parameter."},source:{transform:n=>n.replace(/jn:/g,``)}}},args:{}},g=[`Footer`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      <Panel heading="My Panel" opened>
        <PanelBody footer={<PanelFooter {...args}>
              <Button>Do it</Button>
            </PanelFooter>}>
          This is the panel body
        </PanelBody>
      </Panel>
      <div className="dummy-css-ignore jn:h-[250px]">Content Area</div>
    </div>,
  parameters: {
    docs: {
      description: {
        story: "A container for panel footer elements, typically buttons. Add the footer to the PanelBody component via its \`footer\` parameter."
      },
      source: {
        transform: (source: string): string => {
          // Remove :jn prefix for docs, internal use only
          return source.replace(/jn:/g, "");
        }
      }
    }
  },
  args: {}
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Footer,g as __namedExportsOrder,m as default};