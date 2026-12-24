import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{K as t,it as n,q as r}from"./iframe-D02E9NSs.js";import{n as i,r as a,t as o}from"./PortalProvider.component-CFwr415r.js";import{t as s}from"./Button.component-x4XzUG40.js";import{t as c}from"./Button-0oX78YJ5.js";var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),l=r(),i(),c(),u=t(),d={title:`WiP/PortalProvider`,component:o,subcomponents:{"PortalProvider.Portal":o.Portal},tags:[`autodocs`],argTypes:{children:{control:!1}}},f=()=>{let e=a();return e?l.createPortal(u.jsx(s,{label:`I'm inside a portal using the usePortalref hook in a custom component.`}),e):null},p={args:{children:u.jsx(o.Portal,{children:u.jsx(s,{label:`I'm inside a portal using the Portal component as provided by PortalProvider.`})})}},m={args:{children:u.jsxs(u.Fragment,{children:[u.jsx(`span`,{children:` Some non-portalled content`}),u.jsx(f,{})]})}},h={args:{children:u.jsxs(u.Fragment,{children:[u.jsx(`div`,{children:`Some non-portaled content.`}),u.jsx(o.Portal,{children:u.jsx(s,{label:`I'm inside a portal using the Portal component as provided by PortalProvider.`})}),u.jsx(f,{})]})}},g=[`WithPortalComponent`,`WithHook`,`MultiplePortals`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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