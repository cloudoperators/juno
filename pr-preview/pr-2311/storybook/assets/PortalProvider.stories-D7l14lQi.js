import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{K as o,it as e,q as a}from"./iframe-CzJEBDN9.js";import{n as i,r,t}from"./PortalProvider.component-CjDrhs2A.js";import{t as s}from"./Button.component-B6_V3Exj.js";import{t as c}from"./Button-Cgn6Bwqo.js";var l,u,d,f,p,m,h,g;function _(){return(_=n((()=>{e(),l=a(),i(),c(),u=o(),d={title:`WiP/PortalProvider`,component:t,subcomponents:{"PortalProvider.Portal":t.Portal},tags:[`autodocs`],argTypes:{children:{control:!1}}},f=()=>{let n=r();return n?l.createPortal(u.jsx(s,{label:`I'm inside a portal using the usePortalref hook in a custom component.`}),n):null},p={args:{children:u.jsx(t.Portal,{children:u.jsx(s,{label:`I'm inside a portal using the Portal component as provided by PortalProvider.`})})}},m={args:{children:u.jsxs(u.Fragment,{children:[u.jsx(`span`,{children:` Some non-portalled content`}),u.jsx(f,{})]})}},h={args:{children:u.jsxs(u.Fragment,{children:[u.jsx(`div`,{children:`Some non-portaled content.`}),u.jsx(t.Portal,{children:u.jsx(s,{label:`I'm inside a portal using the Portal component as provided by PortalProvider.`})}),u.jsx(f,{})]})}},g=[`WithPortalComponent`,`WithHook`,`MultiplePortals`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    children: <PortalProvider.Portal>
        <Button label="I'm inside a portal using the Portal component as provided by PortalProvider." />
      </PortalProvider.Portal>
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <span> Some non-portalled content</span>
        <PortalMessage />
      </>
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <div>Some non-portaled content.</div>
        <PortalProvider.Portal>
          <Button label="I'm inside a portal using the Portal component as provided by PortalProvider." />
        </PortalProvider.Portal>
        <PortalMessage />
      </>
  }
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as MultiplePortals,m as WithHook,p as WithPortalComponent,g as __namedExportsOrder,d as default};