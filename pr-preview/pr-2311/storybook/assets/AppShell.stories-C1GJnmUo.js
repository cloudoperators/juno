import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{F,K,L,P,R,it as C}from"./iframe-BCbRMa6_.js";import{n as s,t}from"./AppBody-Cb0Oj3yo.js";import{t as l}from"./PageHeader.component-DtEx86QT.js";import{t as u}from"./PageHeader-DLG5rzMC.js";import{n as d,t as f}from"./MainContainer-CKygmQK0.js";import{n as p,t as m}from"./PageFooter-BVr-0Ceh.js";import{n as h,t as g}from"./HeaderContainer-6QntRqxQ.js";import{i,t as v}from"./SideNavigationItem.component-BNK_Umit.js";import{t as y}from"./SideNavigation-9ICPDZel.js";import{t as ee}from"./SideNavigationItem-43U7hzNv.js";import{i as b,r as te,t as x}from"./TopNavigationItem.component-W_2jjBSB.js";import{t as ne}from"./TopNavigationItem-Br_Vbni6.js";import{i as S,l as re,o,t as w}from"./TabBarItem-DlwVEX-v.js";import{n as T,t as E}from"./ContentHeading.component-Bk3qHqmL.js";var D,O,k,A;function j(){return(j=n((()=>{C(),D=K(),O=`
  jn:flex
  jn:grow
`,k=`
  jn:2xl:container
  jn:2xl:mx-auto
`,A=({children:n,fullWidth:F=!1,className:K=``,...L})=>D.jsx(`div`,{className:`
        juno-main-inner
         ${O}
         ${F?`juno-main-inner-fullwidth`:k}
         ${K}`,...L,children:n});try{A.displayName=`MainContainerInner`,A.__docgenInfo={description:"`MainContainerInner` offers a structured inner wrapper for page content, enabling width constraints\nor full-width rendering as needed.",displayName:`MainContainerInner`,filePath:`/home/runner/work/juno/juno/packages/ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`}],description:`The children to render within the container.`,name:`children`,parent:{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`},required:!1,tags:{},type:{name:`ReactNode`}},fullWidth:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`}],description:`Determines if content stretches to full viewport width.`,name:`fullWidth`,parent:{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},className:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`}],description:`Custom CSS class names for stylized rendering.`,name:`className`,parent:{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`},required:!1,tags:{default:`""`},type:{name:`string`}}},tags:{}}}catch{}})))()}function M(){return(M=n((()=>{j()})))()}var N,_;function c(){return(c=n((()=>{C(),t(),u(),f(),M(),L(),m(),g(),N=K(),_=({children:n,className:F=``,embedded:K=!1,pageHeader:L=N.jsx(l,{}),pageFooter:P=N.jsx(p,{}),fullWidthContent:C,sideNavigation:t,topNavigation:u,...f})=>{let m=K?C!==!1:C===!0;return N.jsx(s,{className:F,...f,children:K?N.jsxs(N.Fragment,{children:[u&&N.jsx(h,{fullWidth:m,children:u}),N.jsx(d,{children:N.jsxs(A,{fullWidth:m,children:[t,N.jsx(R,{children:n})]})})]}):N.jsxs(N.Fragment,{children:[N.jsxs(h,{fullWidth:m,children:[L&&typeof L==`string`?N.jsx(l,{applicationName:L}):L,u]}),N.jsx(d,{children:N.jsxs(A,{fullWidth:m,children:[t,N.jsx(R,{children:n})]})}),P||N.jsx(p,{})]})})};try{_.displayName=`AppShell`,_.__docgenInfo={description:"The `AppShell` component provides the foundational layout structure for the application.\nIt acts similarly to an HTML `body` element, organizing pages with headers, footers,\nnavigation, and content areas. For simpler manual layout setup, consider using `AppBody`.",displayName:`AppShell`,filePath:`/home/runner/work/juno/juno/packages/ui-components/src/components/AppShell/AppShell.component.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:`The main content of the app.`,name:`children`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:`Add a custom class name to style the component.`,name:`className`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{default:`""`},type:{name:`string`}},embedded:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:`Determines if the app should be rendered in embedded mode, reducing layout components to core content.`,name:`embedded`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},pageHeader:{defaultValue:{value:`<PageHeader />`},declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:"Pass either a `<PageHeader>` component or a string to be used as the application name in the standard page header.",name:`pageHeader`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{default:"`<PageHeader />`"},type:{name:`ReactNode`}},pageFooter:{defaultValue:{value:`<PageFooter />`},declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:"An optional `<PageFooter>` component if specified. Uses the default `<PageFooter />` if undefined.",name:`pageFooter`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{default:"`<PageFooter />`"},type:{name:`ReactNode`}},topNavigation:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:"Optional `<TopNavigation>` component. Only rendered if provided.",name:`topNavigation`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{},type:{name:`ReactNode`}},sideNavigation:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:"Optional `<SideNavigation>` component. Only rendered if provided.",name:`sideNavigation`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{},type:{name:`ReactNode`}},fullWidthContent:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:"Indicates whether the main content should span the full viewport width.\nDefaults to `false` unless embedded, allowing content to occupy full width.",name:`fullWidthContent`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{},type:{name:`boolean`}}},tags:{see:`https://cloudoperators.github.io/juno/?path=/docs/layout-appshell--docs
{@link AppShellProps }`}}}catch{}})))()}function I(){return(I=n((()=>{c()})))()}function r(){return(r=n((()=>{T()})))()}var a,z,B,V,H,U,W,G,e,q,J,Y,X,Z,Q;function $(){return($=n((()=>{C(),I(),u(),m(),y(),ee(),te(),ne(),o(),w(),r(),P(),a=K(),z={title:`Layout/AppShell`,component:_,argTypes:{pageHeader:{control:!1},pageFooter:{control:!1},topNavigation:{control:!1},sideNavigation:{control:!1},children:{control:!1}}},B=({children:n,...K})=>a.jsx(_,{...K,children:a.jsx(F,{py:!0,children:n})}),V={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with content heading and default header and footer.`}}},args:{children:[a.jsx(E,{children:`My Page`},`1`),a.jsx(`p`,{children:`Content goes here`},`2`)]}},H={render:B,parameters:{docs:{description:{story:`Responsive shell for your application in embedded mode (typical use case for MFEs, i.e. if your app is to be embedded somewhere).`}}},args:{embedded:!0,children:[a.jsx(E,{children:`My Page`},`1`),a.jsx(`p`,{children:`Content goes here`},`2`)]}},U={render:B,parameters:{docs:{description:{story:`Responsive shell for your application in embedded mode (typical use case for MFEs, i.e. if your app is to be embedded somewhere). TopNavigation can be used in embedded mode.`}}},args:{embedded:!0,topNavigation:a.jsxs(b,{children:[a.jsx(x,{icon:`home`,label:`Home`}),a.jsx(x,{active:!0,label:`Navigation Item`})]}),children:[a.jsx(E,{children:`My Page`},`1`),a.jsx(`p`,{children:`Content goes here`},`2`)]}},W={render:B,parameters:{docs:{description:{story:`Responsive shell for your application in embedded mode (typical use case for MFEs, i.e. if your app is to be embedded somewhere). SideNavigation can be used in embedded mode.`}}},args:{embedded:!0,sideNavigation:a.jsxs(i,{children:[a.jsx(v,{selected:!0,label:`Item 1`}),a.jsx(v,{label:`Item 2`}),a.jsx(v,{label:`Item 3`})]}),children:[a.jsx(E,{children:`My Page`},`1`),a.jsx(`p`,{children:`Content goes here`},`2`)]}},G={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with provided app name for the header and default footer.`}}},args:{pageHeader:`My App`,children:[a.jsx(E,{children:`My Page`},`1`),a.jsx(`p`,{children:`Content goes here`},`2`)]}},e={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with custom page header and default footer.`}}},args:{pageHeader:a.jsx(l,{applicationName:`My Custom Header`}),children:[a.jsx(E,{children:`My Page`},`1`),a.jsx(`p`,{children:`Content goes here`},`2`)]}},q={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with default header and custom footer.`}}},args:{pageFooter:a.jsx(p,{children:`My custom footer`}),children:[a.jsx(E,{children:`My Page`},`1`),a.jsx(`p`,{children:`Content goes here`},`2`)]}},J={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with a side navigation.`}}},args:{sideNavigation:a.jsxs(i,{children:[a.jsx(v,{selected:!0,label:`Item 1`}),a.jsx(v,{label:`Item 2`}),a.jsx(v,{label:`Item 3`})]}),children:[a.jsx(E,{children:`My Page`},`1`),a.jsx(`p`,{children:`Content goes here`},`2`)]}},Y={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with top navigation.`}}},args:{topNavigation:a.jsxs(b,{children:[a.jsx(x,{icon:`home`,label:`Home`}),a.jsx(x,{active:!0,label:`Navigation Item`})]}),children:[a.jsx(E,{children:`My Page`},`1`),a.jsx(`p`,{children:`Content goes here`},`2`)]}},X={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with both a top navigation and side navigation.`}}},args:{topNavigation:a.jsxs(b,{children:[a.jsx(x,{icon:`home`,label:`Home`}),a.jsx(x,{active:!0,label:`Navigation Item`})]}),sideNavigation:a.jsxs(i,{children:[a.jsx(v,{selected:!0,label:`Item 1`}),a.jsx(v,{label:`Item 2`}),a.jsx(v,{label:`Item 3`})]}),children:[a.jsx(E,{children:`My Page`},`1`),a.jsx(`p`,{children:`Content goes here`},`2`)]}},Z={render:B,parameters:{},args:{children:[a.jsxs(re,{children:[a.jsx(S,{label:`Item 1`,active:!0}),a.jsx(S,{label:`Item 2`}),a.jsx(S,{label:`Item 3`})]},`1`),a.jsx(E,{children:`My Page`},`2`)]}},Q=[`Default`,`Embedded`,`EmbeddedWithTopNav`,`EmbeddedWithSideNav`,`AppName`,`CustomPageHeader`,`CustomPageFooter`,`WithSideNavigation`,`WithTopNavigation`,`WithSideAndTopNavigation`,`WithTabBar`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "Responsive shell for your application with content heading and default header and footer."
      }
    }
  },
  args: {
    children: [<ContentHeading key="1">My Page</ContentHeading>, <p key="2">Content goes here</p>]
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "Responsive shell for your application in embedded mode (typical use case for MFEs, i.e. if your app is to be embedded somewhere)."
      }
    }
  },
  args: {
    embedded: true,
    children: [<ContentHeading key="1">My Page</ContentHeading>, <p key="2">Content goes here</p>]
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "Responsive shell for your application in embedded mode (typical use case for MFEs, i.e. if your app is to be embedded somewhere). TopNavigation can be used in embedded mode."
      }
    }
  },
  args: {
    embedded: true,
    topNavigation: <TopNavigation>
        <TopNavigationItem icon="home" label="Home" />
        <TopNavigationItem active label="Navigation Item" />
      </TopNavigation>,
    children: [<ContentHeading key="1">My Page</ContentHeading>, <p key="2">Content goes here</p>]
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "Responsive shell for your application in embedded mode (typical use case for MFEs, i.e. if your app is to be embedded somewhere). SideNavigation can be used in embedded mode."
      }
    }
  },
  args: {
    embedded: true,
    sideNavigation: <SideNavigation>
        <SideNavigationItem selected label="Item 1" />
        <SideNavigationItem label="Item 2" />
        <SideNavigationItem label="Item 3" />
      </SideNavigation>,
    children: [<ContentHeading key="1">My Page</ContentHeading>, <p key="2">Content goes here</p>]
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "Responsive shell for your application with provided app name for the header and default footer."
      }
    }
  },
  args: {
    pageHeader: "My App",
    children: [<ContentHeading key="1">My Page</ContentHeading>, <p key="2">Content goes here</p>]
  }
}`,...G.parameters?.docs?.source}}},e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "Responsive shell for your application with custom page header and default footer."
      }
    }
  },
  args: {
    pageHeader: <PageHeader applicationName="My Custom Header" />,
    children: [<ContentHeading key="1">My Page</ContentHeading>, <p key="2">Content goes here</p>]
  }
}`,...e.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "Responsive shell for your application with default header and custom footer."
      }
    }
  },
  args: {
    pageFooter: <PageFooter>My custom footer</PageFooter>,
    children: [<ContentHeading key="1">My Page</ContentHeading>, <p key="2">Content goes here</p>]
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "Responsive shell for your application with a side navigation."
      }
    }
  },
  args: {
    sideNavigation: <SideNavigation>
        <SideNavigationItem selected label="Item 1" />
        <SideNavigationItem label="Item 2" />
        <SideNavigationItem label="Item 3" />
      </SideNavigation>,
    children: [<ContentHeading key="1">My Page</ContentHeading>, <p key="2">Content goes here</p>]
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "Responsive shell for your application with top navigation."
      }
    }
  },
  args: {
    topNavigation: <TopNavigation>
        <TopNavigationItem icon="home" label="Home" />
        <TopNavigationItem active label="Navigation Item" />
      </TopNavigation>,
    children: [<ContentHeading key="1">My Page</ContentHeading>, <p key="2">Content goes here</p>]
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "Responsive shell for your application with both a top navigation and side navigation."
      }
    }
  },
  args: {
    topNavigation: <TopNavigation>
        <TopNavigationItem icon="home" label="Home" />
        <TopNavigationItem active label="Navigation Item" />
      </TopNavigation>,
    sideNavigation: <SideNavigation>
        <SideNavigationItem selected label="Item 1" />
        <SideNavigationItem label="Item 2" />
        <SideNavigationItem label="Item 3" />
      </SideNavigation>,
    children: [<ContentHeading key="1">My Page</ContentHeading>, <p key="2">Content goes here</p>]
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {},
  args: {
    children: [<TabBar key="1">
        <TabBarItem label="Item 1" active />
        <TabBarItem label="Item 2" />
        <TabBarItem label="Item 3" />
      </TabBar>, <ContentHeading key="2">My Page</ContentHeading>]
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as AppName,q as CustomPageFooter,e as CustomPageHeader,V as Default,H as Embedded,W as EmbeddedWithSideNav,U as EmbeddedWithTopNav,X as WithSideAndTopNavigation,J as WithSideNavigation,Z as WithTabBar,Y as WithTopNavigation,Q as __namedExportsOrder,z as default};