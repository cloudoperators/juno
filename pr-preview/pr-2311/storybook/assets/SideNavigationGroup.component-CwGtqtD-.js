import{n,o}from"./rolldown-runtime-tkvu1Uhr.js";import{K as e,it as r}from"./iframe-CzJEBDN9.js";import"./SideNavigationItem.component-B0BGAQJ7.js";import{t}from"./Icon.component-B1lIp1Uq.js";import{t as a}from"./Icon-32MDDNmt.js";var i,s,c,l,u,d,f,p;function m(){return(m=n((()=>{i=o(r()),a(),s=e(),c=`
  jn:flex
  jn:items-start
  jn:justify-between
  jn:pl-[0.5rem]
  jn:text-theme-default
  jn:w-full
  jn:rounded
  jn:border-l-[0.25rem]
  jn:border-transparent
  jn:text-sm
`,l=`
  jn:cursor-pointer
  jn:hover:bg-theme-sidenav-item-hover
`,u=`
  jn:flex
  jn:items-center
  jn:flex-grow
  jn:min-w-0
  jn:min-h-[1.875rem]
`,d=`
  jn:text-left
  jn:line-clamp-2
  jn:[overflow-wrap:anywhere]
`,f=`
  jn:flex
  jn:items-center
  jn:min-h-[1.875rem]
`,p=({children:n,label:o=``,open:e=!1,onToggle:r})=>{let[a,p]=i.useState(e);i.useEffect(()=>{p(e)},[e]);let m=n=>{n.stopPropagation();let o=!a;p(o),r?.(o)},h=!!n&&i.Children.count(n)>0,g=typeof o==`string`&&o.length>0?o:void 0,_=()=>s.jsx(`span`,{className:u,children:s.jsx(`span`,{className:`${d}`,children:o})});return s.jsxs(`li`,{className:`juno-sidenavigation-group-element`,children:[(()=>{let n=`juno-sidenavigation-group ${c} ${a?`juno-sidenavigation-group-open`:``}`;return h?s.jsxs(`button`,{type:`button`,onClick:m,"aria-expanded":a,className:`${n} ${l}`,title:g,children:[_(),h?s.jsx(`span`,{className:f,"aria-hidden":`true`,children:s.jsx(t,{size:`24`,icon:a?`expandMore`:`chevronRight`})}):null]}):s.jsx(`div`,{className:n,title:g,children:_()})})(),a&&h&&s.jsx(`ul`,{children:n})]})};try{p.displayName=`SideNavigationGroup`,p.__docgenInfo={description:`SideNavigationGroup is a component designed to encapsulate and organize multiple
SideNavigationItem components, forming a logical grouping within a side navigation structure.

This component is used to create and manage expandable and collapsible sections of navigation,
allowing users to efficiently navigate hierarchical menus.`,displayName:`SideNavigationGroup`,filePath:`/home/runner/work/juno/juno/packages/ui-components/src/components/SideNavigationGroup/SideNavigationGroup.component.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/SideNavigationGroup/SideNavigationGroup.component.tsx`,name:`SideNavigationGroupProps`}],description:`Represents the nested components within the navigation group.`,name:`children`,parent:{fileName:`ui-components/src/components/SideNavigationGroup/SideNavigationGroup.component.tsx`,name:`SideNavigationGroupProps`},required:!1,tags:{},type:{name:`ReactElement<SideNavigationItemProps, string | JSXElementConstructor<any>> | ReactElement<SideNavigationItemProps, string | JSXElementConstructor<...>>[]`}},label:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/SideNavigationGroup/SideNavigationGroup.component.tsx`,name:`SideNavigationGroupProps`}],description:`Label displayed for the navigation group.`,name:`label`,parent:{fileName:`ui-components/src/components/SideNavigationGroup/SideNavigationGroup.component.tsx`,name:`SideNavigationGroupProps`},required:!1,tags:{},type:{name:`ReactNode`}},open:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/SideNavigationGroup/SideNavigationGroup.component.tsx`,name:`SideNavigationGroupProps`}],description:`Sets the open state of the navigation group. The component owns the open state internally but re-syncs to this prop whenever the parent updates it, so it can be used either as the initial value or to drive the state from the outside.`,name:`open`,parent:{fileName:`ui-components/src/components/SideNavigationGroup/SideNavigationGroup.component.tsx`,name:`SideNavigationGroupProps`},required:!1,tags:{},type:{name:`boolean`}},onToggle:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/SideNavigationGroup/SideNavigationGroup.component.tsx`,name:`SideNavigationGroupProps`}],description:`Fired when the user clicks the group to toggle it. Receives the next open state.`,name:`onToggle`,parent:{fileName:`ui-components/src/components/SideNavigationGroup/SideNavigationGroup.component.tsx`,name:`SideNavigationGroupProps`},required:!1,tags:{},type:{name:`((_isOpen: boolean) => void)`}}},tags:{see:`https://cloudoperators.github.io/juno/?path=/docs/navigation-sidenavigation-sidenavigationgroup--docs
{@link SideNavigationGroupProps }`}}}catch{}})))()}export{m as n,p as t};