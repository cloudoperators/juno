import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{K as r,it as e}from"./iframe-BCbRMa6_.js";import{t}from"./Icon.component-CgWqMHyO.js";import{t as i}from"./Icon-DSDW7bq2.js";var a,o,s,c,l;function u(){return(u=n((()=>{e(),i(),a=r(),o=`
    jn:bg-theme-background-lvl-1
    jn:text-theme-high
    jn:inline-flex
    jn:items-start
    jn:p-2
    jn:rounded
    jn:border
    jn:border-theme-default
    jn:shadow-theme-default
`,s=`
    jn:mx-4
    jn:max-w-full
`,c=n=>n===`error`?`dangerous`:n,l=({variant:n=`info`,children:r,text:e=``,onDismiss:i,className:l=``,...u})=>a.jsxs(`div`,{className:`juno-toast juno-toast-${n} ${o} ${l}`,...u,children:[a.jsx(t,{icon:c(n),color:`jn:text-theme-`+n,className:`jn:shrink-0`}),a.jsx(`div`,{className:`juno-toast-text ${s}`,children:r||e}),i&&a.jsx(t,{icon:`close`,onClick:i,className:`juno-message-close-button jn:opacity-50 jn:hover:opacity-100 jn:shrink-0`})]});try{l.displayName=`Toast`,l.__docgenInfo={description:`A purely presentational Toast component. Renders toast content with semantic
styling and icons. All lifecycle logic (timers, auto-dismiss, queueing) is
delegated to NotificationManager.

Use NotificationManager with the toast() API for handling notifications.`,displayName:`Toast`,filePath:`/home/runner/work/juno/juno/packages/ui-components/src/components/Toast/Toast.component.tsx`,methods:[],props:{variant:{defaultValue:{value:`info`},declarations:[{fileName:`ui-components/src/components/Toast/Toast.component.tsx`,name:`ToastProps`}],description:`Specify a semantic variant`,name:`variant`,parent:{fileName:`ui-components/src/components/Toast/Toast.component.tsx`,name:`ToastProps`},required:!1,tags:{},type:{name:`enum`,raw:`ToastVariant`,value:[{value:`"danger"`},{value:`"error"`},{value:`"info"`},{value:`"success"`},{value:`"warning"`}]}},children:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/Toast/Toast.component.tsx`,name:`ToastProps`}],description:`Pass child nodes to be rendered as contents`,name:`children`,parent:{fileName:`ui-components/src/components/Toast/Toast.component.tsx`,name:`ToastProps`},required:!1,tags:{},type:{name:`ReactNode`}},text:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/Toast/Toast.component.tsx`,name:`ToastProps`}],description:`Pass an optional text`,name:`text`,parent:{fileName:`ui-components/src/components/Toast/Toast.component.tsx`,name:`ToastProps`},required:!1,tags:{},type:{name:`string`}},onDismiss:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/Toast/Toast.component.tsx`,name:`ToastProps`}],description:`Pass a handler that will be called when the close button is clicked`,name:`onDismiss`,parent:{fileName:`ui-components/src/components/Toast/Toast.component.tsx`,name:`ToastProps`},required:!1,tags:{},type:{name:`(() => void)`}},className:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/Toast/Toast.component.tsx`,name:`ToastProps`}],description:`Pass an optional className`,name:`className`,parent:{fileName:`ui-components/src/components/Toast/Toast.component.tsx`,name:`ToastProps`},required:!1,tags:{},type:{name:`string`}}},tags:{see:`NotificationManager - Handles all toast lifecycle and queueing
https://cloudoperators.github.io/juno/?path=/docs/wip-toast--docs
{@link ToastProps }`}}}catch{}})))()}function d(){return(d=n((()=>{u()})))()}export{l as n,u as r,d as t};