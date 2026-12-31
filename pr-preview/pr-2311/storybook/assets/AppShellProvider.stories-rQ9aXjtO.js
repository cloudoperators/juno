import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{K as r,it as e}from"./iframe-BCbRMa6_.js";import{t}from"./Message.component-BQWWlufP.js";import{t as i}from"./Message-g4kvWozL.js";import{n as a,t as o}from"./AppShellProvider.component-CLnbDnj2.js";import{n as s,t as c}from"./CodeBlock.component-CEvh-v35.js";function l(){return(l=n((()=>{s()})))()}var u,d,f,p,m,h,g,_;function v(){return(v=n((()=>{e(),i(),a(),l(),u=r(),d={title:`Layout/AppShellProvider`,component:o,argTypes:{children:{control:!1}}},f={args:{children:[u.jsx(t,{children:`Juno styles are added inline`},0),u.jsx(c,{children:`
  export default (props) => {
    return (
      <AppShellProvider>
        <style>{/* app styles */}</style>
        <App {...props} />
      </AppShellProvider>
    )
  }`},1)]}},p={args:{shadowRoot:!1,children:[u.jsx(t,{children:`No ShadowRoot, but the styles are still inline (default)`},0),u.jsx(c,{children:`
  export default (props) => {
    return (
      <AppShellProvider shadowRoot={false}>
        <style>{/* app styles */}</style>
        <App {...props} />
      </AppShellProvider>
    )
  }`},1)]}},m={args:{shadowRoot:!1,stylesWrapper:`head`,children:[u.jsx(t,{children:`Juno styles are added to the head tag`},0),u.jsx(c,{children:`
  export default (props) => {
    return (
      <AppShellProvider shadowRoot={false} stylesWrapper="head">
        <style>{/* app styles */}</style>
        <App {...props} />
      </AppShellProvider>
    )
  }`},1)]}},h={args:{shadowRoot:!1,stylesWrapper:`inline`,children:[u.jsx(t,{children:`Juno style are added inline`},0),u.jsx(c,{children:`
  export default (props) => {
    return (
      <AppShellProvider shadowRoot={false} stylesWrapper="inline">
        <style>{/* app styles */}</style>
        <App {...props} />
      </AppShellProvider>
    )
  }`},1)]}},g={args:{theme:`theme-light`,children:[u.jsx(t,{children:`Light Theme`},0),u.jsx(c,{children:`
  <AppShellProvider theme="theme-light">
    <style>{/* app styles */}</style>
    <App>
      {/* App Body */}
    </App>
  </AppShellProvider>`},1)]}},_=[`Default`,`NoShadowRoot`,`StylesInHead`,`StylesInline`,`ThemeLight`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Message key={0}>Juno styles are added inline</Message>, <CodeBlock key={1}>
        {\`
  export default (props) => {
    return (
      <AppShellProvider>
        <style>{/* app styles */}</style>
        <App {...props} />
      </AppShellProvider>
    )
  }\`}
      </CodeBlock>]
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    shadowRoot: false,
    children: [<Message key={0}>No ShadowRoot, but the styles are still inline (default)</Message>, <CodeBlock key={1}>
        {\`
  export default (props) => {
    return (
      <AppShellProvider shadowRoot={false}>
        <style>{/* app styles */}</style>
        <App {...props} />
      </AppShellProvider>
    )
  }\`}
      </CodeBlock>]
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    shadowRoot: false,
    stylesWrapper: "head",
    children: [<Message key={0}>Juno styles are added to the head tag</Message>, <CodeBlock key={1}>
        {\`
  export default (props) => {
    return (
      <AppShellProvider shadowRoot={false} stylesWrapper="head">
        <style>{/* app styles */}</style>
        <App {...props} />
      </AppShellProvider>
    )
  }\`}
      </CodeBlock>]
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    shadowRoot: false,
    stylesWrapper: "inline",
    children: [<Message key={0}>Juno style are added inline</Message>, <CodeBlock key={1}>
        {\`
  export default (props) => {
    return (
      <AppShellProvider shadowRoot={false} stylesWrapper="inline">
        <style>{/* app styles */}</style>
        <App {...props} />
      </AppShellProvider>
    )
  }\`}
      </CodeBlock>]
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    theme: "theme-light",
    children: [<Message key={0}>Light Theme</Message>, <CodeBlock key={1}>{\`
  <AppShellProvider theme="theme-light">
    <style>{/* app styles */}</style>
    <App>
      {/* App Body */}
    </App>
  </AppShellProvider>\`}</CodeBlock>]
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{f as Default,p as NoShadowRoot,m as StylesInHead,h as StylesInline,g as ThemeLight,_ as __namedExportsOrder,d as default};