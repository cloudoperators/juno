import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{F as t,K as n,L as r,P as i,R as a,it as o}from"./iframe-C21hc7KI.js";import{n as s,t as c}from"./AppBody-DQtWPTJz.js";import{t as l}from"./PageHeader.component-Dzk0jfin.js";import{t as u}from"./PageHeader-BjGkzJL9.js";import{n as d,t as f}from"./MainContainer-CIZ-Q2OR.js";import{n as p,t as m}from"./PageFooter-FtMth7n4.js";import{n as h,t as g}from"./HeaderContainer-BdRyKuFE.js";import{i as _,t as v}from"./SideNavigationItem.component-BoAAWfSI.js";import{t as y}from"./SideNavigation-Cdt1GsU_.js";import{t as ee}from"./SideNavigationItem-DUKoibyq.js";import{i as b,r as te,t as x}from"./TopNavigationItem.component-6gUT-6tg.js";import{t as ne}from"./TopNavigationItem-DKxmetfE.js";import{i as S,l as re,o as C,t as w}from"./TabBarItem-CX5nOu6T.js";import{n as T,t as E}from"./ContentHeading.component-UhHMKZpR.js";var D,O,k,A;function j(){return(j=e((()=>{o(),D=n(),O=`
  jn:flex
  jn:grow
`,k=`
  jn:2xl:container
  jn:2xl:mx-auto
`,A=({children:e,fullWidth:t=!1,className:n=``,...r})=>(0,D.jsx)(`div`,{className:`
        juno-main-inner
         ${O}
         ${t?`juno-main-inner-fullwidth`:k}
         ${n}`,...r,children:e});try{A.displayName=`MainContainerInner`,A.__docgenInfo={description:"`MainContainerInner` offers a structured inner wrapper for page content, enabling width constraints\nor full-width rendering as needed.",displayName:`MainContainerInner`,filePath:`/home/runner/work/juno/juno/packages/ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`}],description:`The children to render within the container.`,name:`children`,parent:{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`},required:!1,tags:{},type:{name:`ReactNode`}},fullWidth:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`}],description:`Determines if content stretches to full viewport width.`,name:`fullWidth`,parent:{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},className:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`}],description:`Custom CSS class names for stylized rendering.`,name:`className`,parent:{fileName:`ui-components/src/components/MainContainerInner/MainContainerInner.component.tsx`,name:`MainContainerInnerProps`},required:!1,tags:{default:`""`},type:{name:`string`}}},tags:{}}}catch{}})))()}function M(){return(M=e((()=>{j()})))()}var N,P;function F(){return(F=e((()=>{o(),c(),u(),f(),M(),r(),m(),g(),N=n(),P=({children:e,className:t=``,embedded:n=!1,pageHeader:r=(0,N.jsx)(l,{}),pageFooter:i=(0,N.jsx)(p,{}),fullWidthContent:o,sideNavigation:c,topNavigation:u,...f})=>{let m=n?o!==!1:o===!0;return(0,N.jsx)(s,{className:t,...f,children:n?(0,N.jsxs)(N.Fragment,{children:[u&&(0,N.jsx)(h,{fullWidth:m,children:u}),(0,N.jsx)(d,{children:(0,N.jsxs)(A,{fullWidth:m,children:[c,(0,N.jsx)(a,{children:e})]})})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(h,{fullWidth:m,children:[r&&typeof r==`string`?(0,N.jsx)(l,{applicationName:r}):r,u]}),(0,N.jsx)(d,{children:(0,N.jsxs)(A,{fullWidth:m,children:[c,(0,N.jsx)(a,{children:e})]})}),i||(0,N.jsx)(p,{})]})})};try{P.displayName=`AppShell`,P.__docgenInfo={description:"The `AppShell` component provides the foundational layout structure for the application.\nIt acts similarly to an HTML `body` element, organizing pages with headers, footers,\nnavigation, and content areas. For simpler manual layout setup, consider using `AppBody`.",displayName:`AppShell`,filePath:`/home/runner/work/juno/juno/packages/ui-components/src/components/AppShell/AppShell.component.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:`The main content of the app.`,name:`children`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:`Add a custom class name to style the component.`,name:`className`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{default:`""`},type:{name:`string`}},embedded:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:`Determines if the app should be rendered in embedded mode, reducing layout components to core content.`,name:`embedded`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},pageHeader:{defaultValue:{value:`<PageHeader />`},declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:"Pass either a `<PageHeader>` component or a string to be used as the application name in the standard page header.",name:`pageHeader`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{default:"`<PageHeader />`"},type:{name:`ReactNode`}},pageFooter:{defaultValue:{value:`<PageFooter />`},declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:"An optional `<PageFooter>` component if specified. Uses the default `<PageFooter />` if undefined.",name:`pageFooter`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{default:"`<PageFooter />`"},type:{name:`ReactNode`}},topNavigation:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:"Optional `<TopNavigation>` component. Only rendered if provided.",name:`topNavigation`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{},type:{name:`ReactNode`}},sideNavigation:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:"Optional `<SideNavigation>` component. Only rendered if provided.",name:`sideNavigation`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{},type:{name:`ReactNode`}},fullWidthContent:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`}],description:"Indicates whether the main content should span the full viewport width.\nDefaults to `false` unless embedded, allowing content to occupy full width.",name:`fullWidthContent`,parent:{fileName:`ui-components/src/components/AppShell/AppShell.component.tsx`,name:`AppShellProps`},required:!1,tags:{},type:{name:`boolean`}}},tags:{see:`https://cloudoperators.github.io/juno/?path=/docs/layout-appshell--docs
{@link AppShellProps }`}}}catch{}})))()}function I(){return(I=e((()=>{F()})))()}function L(){return(L=e((()=>{T()})))()}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{o(),I(),u(),m(),y(),ee(),te(),ne(),C(),w(),L(),i(),R=n(),z={title:`Layout/AppShell`,component:P,argTypes:{pageHeader:{control:!1},pageFooter:{control:!1},topNavigation:{control:!1},sideNavigation:{control:!1},children:{control:!1}}},B=({children:e,...n})=>(0,R.jsx)(P,{...n,children:(0,R.jsx)(t,{py:!0,children:e})}),V={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with content heading and default header and footer.`}}},args:{children:[(0,R.jsx)(E,{children:`My Page`},`1`),(0,R.jsx)(`p`,{children:`Content goes here`},`2`)]}},H={render:B,parameters:{docs:{description:{story:`Responsive shell for your application in embedded mode (typical use case for MFEs, i.e. if your app is to be embedded somewhere).`}}},args:{embedded:!0,children:[(0,R.jsx)(E,{children:`My Page`},`1`),(0,R.jsx)(`p`,{children:`Content goes here`},`2`)]}},U={render:B,parameters:{docs:{description:{story:`Responsive shell for your application in embedded mode (typical use case for MFEs, i.e. if your app is to be embedded somewhere). TopNavigation can be used in embedded mode.`}}},args:{embedded:!0,topNavigation:(0,R.jsxs)(b,{children:[(0,R.jsx)(x,{icon:`home`,label:`Home`}),(0,R.jsx)(x,{active:!0,label:`Navigation Item`})]}),children:[(0,R.jsx)(E,{children:`My Page`},`1`),(0,R.jsx)(`p`,{children:`Content goes here`},`2`)]}},W={render:B,parameters:{docs:{description:{story:`Responsive shell for your application in embedded mode (typical use case for MFEs, i.e. if your app is to be embedded somewhere). SideNavigation can be used in embedded mode.`}}},args:{embedded:!0,sideNavigation:(0,R.jsxs)(_,{children:[(0,R.jsx)(v,{selected:!0,label:`Item 1`}),(0,R.jsx)(v,{label:`Item 2`}),(0,R.jsx)(v,{label:`Item 3`})]}),children:[(0,R.jsx)(E,{children:`My Page`},`1`),(0,R.jsx)(`p`,{children:`Content goes here`},`2`)]}},G={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with provided app name for the header and default footer.`}}},args:{pageHeader:`My App`,children:[(0,R.jsx)(E,{children:`My Page`},`1`),(0,R.jsx)(`p`,{children:`Content goes here`},`2`)]}},K={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with custom page header and default footer.`}}},args:{pageHeader:(0,R.jsx)(l,{applicationName:`My Custom Header`}),children:[(0,R.jsx)(E,{children:`My Page`},`1`),(0,R.jsx)(`p`,{children:`Content goes here`},`2`)]}},q={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with default header and custom footer.`}}},args:{pageFooter:(0,R.jsx)(p,{children:`My custom footer`}),children:[(0,R.jsx)(E,{children:`My Page`},`1`),(0,R.jsx)(`p`,{children:`Content goes here`},`2`)]}},J={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with a side navigation.`}}},args:{sideNavigation:(0,R.jsxs)(_,{children:[(0,R.jsx)(v,{selected:!0,label:`Item 1`}),(0,R.jsx)(v,{label:`Item 2`}),(0,R.jsx)(v,{label:`Item 3`})]}),children:[(0,R.jsx)(E,{children:`My Page`},`1`),(0,R.jsx)(`p`,{children:`Content goes here`},`2`)]}},Y={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with top navigation.`}}},args:{topNavigation:(0,R.jsxs)(b,{children:[(0,R.jsx)(x,{icon:`home`,label:`Home`}),(0,R.jsx)(x,{active:!0,label:`Navigation Item`})]}),children:[(0,R.jsx)(E,{children:`My Page`},`1`),(0,R.jsx)(`p`,{children:`Content goes here`},`2`)]}},X={render:B,parameters:{docs:{description:{story:`Responsive shell for your application with both a top navigation and side navigation.`}}},args:{topNavigation:(0,R.jsxs)(b,{children:[(0,R.jsx)(x,{icon:`home`,label:`Home`}),(0,R.jsx)(x,{active:!0,label:`Navigation Item`})]}),sideNavigation:(0,R.jsxs)(_,{children:[(0,R.jsx)(v,{selected:!0,label:`Item 1`}),(0,R.jsx)(v,{label:`Item 2`}),(0,R.jsx)(v,{label:`Item 3`})]}),children:[(0,R.jsx)(E,{children:`My Page`},`1`),(0,R.jsx)(`p`,{children:`Content goes here`},`2`)]}},Z={render:B,parameters:{},args:{children:[(0,R.jsxs)(re,{children:[(0,R.jsx)(S,{label:`Item 1`,active:!0}),(0,R.jsx)(S,{label:`Item 2`}),(0,R.jsx)(S,{label:`Item 3`})]},`1`),(0,R.jsx)(E,{children:`My Page`},`2`)]}},Q=[`Default`,`Embedded`,`EmbeddedWithTopNav`,`EmbeddedWithSideNav`,`AppName`,`CustomPageHeader`,`CustomPageFooter`,`WithSideNavigation`,`WithTopNavigation`,`WithSideAndTopNavigation`,`WithTabBar`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as AppName,q as CustomPageFooter,K as CustomPageHeader,V as Default,H as Embedded,W as EmbeddedWithSideNav,U as EmbeddedWithTopNav,X as WithSideAndTopNavigation,J as WithSideNavigation,Z as WithTabBar,Y as WithTopNavigation,Q as __namedExportsOrder,z as default};