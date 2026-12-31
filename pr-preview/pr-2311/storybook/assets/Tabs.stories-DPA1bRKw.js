import{n,o}from"./rolldown-runtime-tkvu1Uhr.js";import{K as e,it as i}from"./iframe-BCbRMa6_.js";import{r,t}from"./TabList.component-MuGa-MPM.js";import{t as a}from"./Tabs-BE4hZX7U.js";import{t as s}from"./TabList-CSYIJx_X.js";import{n as c,t as l}from"./Tab.component-BvcTrN2r.js";import{n as u,t as d}from"./TabPanel-D9NojpKB.js";var f,p,m,h,g,_,v;function y(){return(y=n((()=>{f=o(i()),a(),c(),s(),d(),p=e(),m={title:`Deprecated/Tabs/Tabs`,component:r,parameters:{docs:{description:{component:"`Tabs` and its child components `Tab`, `TabList`, and `TabPanel` are deprecated and may be removed in any of the next major releases. Once `TabBar` is refactored to being representational-only, you will be able to use `TabBar` in combination with `react-tabs` directly if you want to keep the `react-tabs` internal logic."}}},argTypes:{variant:{options:[`content`,`main`],control:{type:`radio`}},children:{control:!1,table:{type:{summary:`ReactNode`}}},tabs:{table:{disable:!0}},tabpanels:{table:{disable:!0}}},render:({tabs:n,tabpanels:o,...e})=>p.jsxs(r,{...e,children:[p.jsx(t,{children:n}),o]})},h={args:{tabs:[p.jsx(l,{children:`Tab 1`},`t-1`),p.jsx(l,{children:`Tab 2`},`t-2`),p.jsx(l,{children:`Tab 3`},`t-3`)],tabpanels:[p.jsx(u,{children:`Content 1`},`tp-1`),p.jsx(u,{children:`Content 2`},`tp-2`),p.jsx(u,{children:`Content 3`},`tp-3`)]}},g={args:{tabs:[p.jsx(l,{icon:`warning`,children:`Warning`},`t-1`),p.jsx(l,{icon:`danger`,children:`Danger`},`t-2`),p.jsx(l,{icon:`info`,children:`Info`},`t-3`)],tabpanels:[p.jsx(u,{children:`Warning Content`},`tp-1`),p.jsx(u,{children:`Danger Content`},`tp-2`),p.jsx(u,{children:`Info Content`},`tp-3`)]}},_={render:({selectedIndex:n,onSelect:o,tabs:e,tabpanels:i,...a})=>{let[s,c]=f.useState(n||0);f.useEffect(()=>{c(n)},[n]);let l=n=>{c(n),o&&o(n)};return p.jsxs(r,{...a,selectedIndex:s,onSelect:l,children:[p.jsx(t,{children:e}),i]})},args:{tabs:[p.jsx(l,{children:`Tab 1`},`t-1`),p.jsx(l,{children:`Tab 2`},`t-2`),p.jsx(l,{children:`Tab 3`},`t-3`)],tabpanels:[p.jsx(u,{children:`Content 1`},`tp-1`),p.jsx(u,{children:`Content 2`},`tp-2`),p.jsx(u,{children:`Content 3`},`tp-3`)],selectedIndex:1,onSelect:()=>{}}},v=[`Default`,`TabsWithIcons`,`ControlledTabs`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [<Tab key="t-1">Tab 1</Tab>, <Tab key="t-2">Tab 2</Tab>, <Tab key="t-3">Tab 3</Tab>],
    tabpanels: [<TabPanel key="tp-1">Content 1</TabPanel>, <TabPanel key="tp-2">Content 2</TabPanel>, <TabPanel key="tp-3">Content 3</TabPanel>]
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [<Tab key="t-1" icon="warning">
        Warning
      </Tab>, <Tab key="t-2" icon="danger">
        Danger
      </Tab>, <Tab key="t-3" icon="info">
        Info
      </Tab>],
    tabpanels: [<TabPanel key="tp-1">Warning Content</TabPanel>, <TabPanel key="tp-2">Danger Content</TabPanel>, <TabPanel key="tp-3">Info Content</TabPanel>]
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: ({
    selectedIndex,
    onSelect,
    tabs,
    tabpanels,
    ...args
  }) => {
    const [i, setI] = useState<number | undefined>(selectedIndex || 0);
    useEffect(() => {
      setI(selectedIndex);
    }, [selectedIndex]);
    const handleSelect = (idx: number) => {
      setI(idx);
      onSelect && onSelect(idx);
    };
    return <Tabs {...args} selectedIndex={i} onSelect={handleSelect}>
        <TabList>{tabs}</TabList>
        {tabpanels}
      </Tabs>;
  },
  args: {
    tabs: [<Tab key="t-1">Tab 1</Tab>, <Tab key="t-2">Tab 2</Tab>, <Tab key="t-3">Tab 3</Tab>],
    tabpanels: [<TabPanel key="tp-1">Content 1</TabPanel>, <TabPanel key="tp-2">Content 2</TabPanel>, <TabPanel key="tp-3">Content 3</TabPanel>],
    selectedIndex: 1,
    onSelect: () => {}
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as ControlledTabs,h as Default,g as TabsWithIcons,v as __namedExportsOrder,m as default};