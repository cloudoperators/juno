import{n,o}from"./rolldown-runtime-tkvu1Uhr.js";import{K as e,it as i}from"./iframe-CzJEBDN9.js";import{r,t}from"./Icon.component-B1lIp1Uq.js";import{n as a,t as s}from"./Label.component-Bvm3II4p.js";import{n as c,t as l}from"./FormHint.component-DXM1IhvS.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=n((()=>{u=o(i()),a(),r(),c(),d=e(),f=`
    jn:rounded-full
    jn:relative
    jn:p-0
    jn:leading-0
    jn:border
    jn:g-theme-default
    jn:focus:outline-hidden
    jn:focus:ring-2
    jn:focus:ring-theme-focus
    jn:disabled:opacity-50
    jn:disabled:cursor-not-allowed
`,p=`
    jn:border-theme-switch-default
`,m=`
    jn:flex
    jn:flex-row
    jn:items-center
`,h=`
    jn:inline-block
    jn:absolute
    jn:top-[1px]
    jn:rounded-full
    jn:bg-theme-switch-handle
    jn:border-theme-default
`,g=`
    jn:right-[1px] 
    jn:bg-theme-switch-handle-checked
`,_=`
    jn:left-[1px]
`,v=`
    jn:border-theme-success
`,y=`
    jn:border-theme-error
`,b=`
    jn:inline-block 
    jn:ml-1 
    jn:leading-1
    jn:mt-[-.2rem]
`,x=`
    jn:mt-0
`,S=n=>typeof n==`string`&&n.trim().length>0,C=n=>{switch(n){case`small`:return`jn:w-[1.75rem] jn:h-4`;case`large`:return`jn:w-[3.125rem] jn:h-[1.6875rem]`;default:return`jn:w-switch-default jn:h-switch-default`}},w=n=>{switch(n){case`small`:return`jn:w-[0.75rem] jn:h-[0.75rem]`;case`large`:return`jn:w-[1.4375rem] jn:h-[1.4375rem]`;default:return`jn:w-switch-handle-default jn:h-switch-handle-default`}},T=(n,o,e)=>{let i=`1.125rem`,r=`${b} ${e?`jn:opacity-50`:``}`;return n?d.jsx(t,{icon:`dangerous`,color:`jn:text-theme-error`,size:i,className:r}):o?d.jsx(t,{icon:`checkCircle`,color:`jn:text-theme-success`,size:i,className:r}):null},E=(n,o,e)=>S(n)?d.jsx(l,{text:n,variant:`error`,className:x}):S(o)?d.jsx(l,{text:o,variant:`success`,className:x}):S(e)?d.jsx(l,{text:e,className:x}):null,D=({name:n=``,id:o=``,label:e,required:i=!1,size:r=`default`,on:t=!1,disabled:a=!1,invalid:c=!1,valid:l=!1,helptext:b=``,errortext:x=``,successtext:D=``,className:O=``,onChange:k,onClick:A,wrapperClassName:j=``,...M})=>{let N=u.useId(),[P,F]=u.useState(t),[I,L]=u.useState(!1),[R,z]=u.useState(!1);u.useEffect(()=>{F(t)},[t]);let B=u.useMemo(()=>c||!!S(x),[c,x]),V=u.useMemo(()=>l||!!S(D),[l,D]);u.useEffect(()=>{L(B)},[B]),u.useEffect(()=>{z(V)},[V]);let H=n=>{F(!P),A&&A(n),k&&k(n)},U=o||`juno-switch-`+N;return d.jsxs(`div`,{children:[d.jsxs(`span`,{className:`
          juno-switch-wrapper 
          ${m}
          ${j}
        `,children:[d.jsx(`button`,{type:`button`,role:`switch`,name:n,id:U,"aria-checked":P,disabled:a,onClick:H,className:`
            juno-switch 
            juno-switch-${r} 
            ${f} 
            ${C(r)} 
            ${I?`juno-switch-invalid `+y:``} 
            ${R?`juno-switch-valid `+v:``} 
            ${R||I?``:p} 
            ${O}`,...M,children:d.jsx(`span`,{className:`juno-switch-handle ${h} ${w(r)} ${P?g:_}`})}),d.jsx(s,{text:e,htmlFor:U,className:`jn:ml-2`,disabled:a,required:i}),T(I,R,a)]}),E(x,D,b)]})};try{D.displayName=`Switch`,D.__docgenInfo={description:`A basic switch component for toggling between two options.
Use this component for interactions that produce immediate results.
For form scenarios requiring submission, use checkboxes instead.`,displayName:`Switch`,filePath:`/home/runner/work/juno/juno/packages/ui-components/src/components/Switch/Switch.component.tsx`,methods:[],props:{name:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`HTML name attribute for the switch button`,name:`name`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`string`}},id:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`HTML id attribute for the switch button`,name:`id`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Label to display next to the Switch component`,name:`label`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`string`}},required:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Indicates if the Switch is required`,name:`required`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`boolean`}},size:{defaultValue:{value:`default`},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Specifies the size of the Switch component`,name:`size`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`enum`,raw:`SwitchSize`,value:[{value:`"default"`},{value:`"small"`},{value:`"large"`}]}},on:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Sets the initial checked state of the Switch component for use in uncontrolled mode`,name:`on`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`boolean`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Disabled state of the Switch component`,name:`disabled`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`boolean`}},invalid:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Indicates if the Switch has an error state`,name:`invalid`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`boolean`}},valid:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Indicates if the Switch has been validated successfully`,name:`valid`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`boolean`}},helptext:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Help text to provide additional information about the Switch`,name:`helptext`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`ReactNode`}},errortext:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Text to display when the Switch has validation errors`,name:`errortext`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`ReactNode`}},successtext:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Text to display when the Switch has been validated successfully`,name:`successtext`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Custom class name to apply to the internal button element`,name:`className`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`string`}},onChange:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Callback function to handle changes to the switch state`,name:`onChange`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`((event: ChangeEvent<HTMLButtonElement, Element>) => void)`}},onClick:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Callback function to handle click events on the switch`,name:`onClick`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)`}},wrapperClassName:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`}],description:`Custom class name to apply to the wrapper element
Useful for styling and positioning the outermost element of the component`,name:`wrapperClassName`,parent:{fileName:`ui-components/src/components/Switch/Switch.component.tsx`,name:`SwitchProps`},required:!1,tags:{},type:{name:`string`}}},tags:{see:`https://cloudoperators.github.io/juno/?path=/docs/forms-switch--docs
{@link SwitchProps }`}}}catch{}})))()}export{O as n,D as t};