import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{K as t,it as n}from"./iframe-D02E9NSs.js";import{t as r}from"./Message.component-C_0P9bVZ.js";import{t as i}from"./Message-CFFRvYgx.js";import{t as a}from"./PortalProvider.component-CFwr415r.js";import{t as o}from"./PortalProvider-C0U5aE4p.js";import{t as s}from"./Stack.component-BLjJjZab.js";import{t as c}from"./Stack-UzQQYoV9.js";import{t as l}from"./Button.component-x4XzUG40.js";import{t as u}from"./Button-0oX78YJ5.js";import{t as d}from"./Checkbox.component-hRCprOhw.js";import{t as f}from"./Checkbox-JyDKV3Do.js";import{r as p,t as m}from"./SelectOption.component-BJ_OVXFv.js";import{n as h,t as g}from"./SelectOption-31bzm58t.js";import{t as _}from"./TextInput.component-C-URwFJ2.js";import{t as v}from"./TextInput-CFBIQEl_.js";var y,b,x,S;function C(){return(C=e((()=>{n(),i(),c(),y=t(),b=`
  jn:text-theme-highest
  jn:mb-4
`,x=`
  jn:font-medium
  jn:text-sm
  jn:block
  jn:text-right
  jn:mt-2
`,S=({title:e=`Sign In`,error:t=!1,resetPwUrl:n=null,className:i=``,children:a,...o})=>{let c=t===!0?`Authentication failed. Verify your credentials and try again.`:typeof t==`string`?t:null;return y.jsxs(`form`,{className:`juno-sign-in-form ${i}`,...o,children:[e!==!1&&y.jsx(`h2`,{className:`juno-sign-in-form-heading ${b}`,children:e}),c&&y.jsx(r,{variant:`error`,text:c,className:`jn:mb-4`}),y.jsx(s,{direction:`vertical`,gap:`2`,children:a}),n&&y.jsx(`a`,{href:n,className:`juno-sign-in-form-reset-link ${x}`,children:`Reset password`})]})};try{S.displayName=`SignInForm`,S.__docgenInfo={description:`A SignInForm component that renders consistent, configurable sign-in forms.
Use this component to create authentication forms with a standard layout and styling.`,displayName:`SignInForm`,filePath:`/home/runner/work/juno/juno/packages/ui-components/src/components/SignInForm/SignInForm.component.tsx`,methods:[],props:{title:{defaultValue:{value:`Sign In`},declarations:[{fileName:`ui-components/src/components/SignInForm/SignInForm.component.tsx`,name:`SignInFormProps`}],description:`Title for the sign-in form.
Pass a string to display a custom title, omit or pass nothing to display default "Sign In".
Pass \`false\` to hide the title completely.`,name:`title`,parent:{fileName:`ui-components/src/components/SignInForm/SignInForm.component.tsx`,name:`SignInFormProps`},required:!1,tags:{},type:{name:`string | false`}},error:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/SignInForm/SignInForm.component.tsx`,name:`SignInFormProps`}],description:"Error message to display when authentication fails.\nPass a string for a custom error message.\nPass `true` to display the default error message.\nPass `false` or omit to hide the error message.",name:`error`,parent:{fileName:`ui-components/src/components/SignInForm/SignInForm.component.tsx`,name:`SignInFormProps`},required:!1,tags:{},type:{name:`string | boolean`}},resetPwUrl:{defaultValue:{value:`null`},declarations:[{fileName:`ui-components/src/components/SignInForm/SignInForm.component.tsx`,name:`SignInFormProps`}],description:`URL for the password reset link.
Pass a valid URL string to display the "Reset password" link.
Pass \`null\` (default) or an empty string to hide the link.`,name:`resetPwUrl`,parent:{fileName:`ui-components/src/components/SignInForm/SignInForm.component.tsx`,name:`SignInFormProps`},required:!1,tags:{},type:{name:`string | null`}},className:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/SignInForm/SignInForm.component.tsx`,name:`SignInFormProps`}],description:`Additional CSS classes to apply to the form for custom styling.`,name:`className`,parent:{fileName:`ui-components/src/components/SignInForm/SignInForm.component.tsx`,name:`SignInFormProps`},required:!1,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/SignInForm/SignInForm.component.tsx`,name:`SignInFormProps`}],description:`Form inputs and controls to render.
These are typically TextInput components for username and password,
optional Checkbox for "Remember me", or any additional inputs.
Automatic layout and spacing is applied to children via a Stack component.`,name:`children`,parent:{fileName:`ui-components/src/components/SignInForm/SignInForm.component.tsx`,name:`SignInFormProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),C(),v(),u(),f(),g(),h(),o(),w=t(),T={title:`Forms/SignInForm`,component:S,argTypes:{children:{control:!1,table:{type:{summary:`ReactNode`}}}},decorators:[e=>w.jsx(a,{children:w.jsx(e,{})})]},E=e=>[w.jsxs(w.Fragment,{children:[w.jsx(_,{label:`Email address`,id:`email`,required:!0},`email`),w.jsx(_,{label:`Password`,id:`password`,type:`password`,required:!0},`password`),e,w.jsx(d,{label:`Remember me`,id:`remember`},`remember`)]}),w.jsx(l,{variant:`primary`,type:`button`,className:`jn:mt-4 jn:w-full`,children:`Sign In`},`submit`)],D={parameters:{docs:{description:{story:`Not the default behaviour of the SignIn form, but a typical component configuration with username/email field, password input, remember me checkbox, and password reset link.`}}},args:{title:`Sign In`,resetPwUrl:`#`,children:E()}},O={parameters:{docs:{description:{story:"Sign-in form displaying the default authentication error message when `error={true}` is passed."}}},args:{title:`Sign In`,error:!0,resetPwUrl:`#`,children:E()}},k={parameters:{docs:{description:{story:`Sign-in form with custom title and additional inputs like region selection. Demonstrates customizable configurations for platform-specific requirements.`}}},args:{title:`Sign In to Your Account`,resetPwUrl:`#`,children:E(w.jsxs(p,{placeholder:`Select Region`,id:`region`,children:[w.jsx(m,{value:`us`,children:`United States`},`r-1`),w.jsx(m,{value:`eu`,children:`Europe`},`r-2`),w.jsx(m,{value:`asia`,children:`Asia Pacific`},`r-3`)]},`region`))}},A=[`Default`,`WithError`,`AdditionalInputs`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Not the default behaviour of the SignIn form, but a typical component configuration with username/email field, password input, remember me checkbox, and password reset link."
      }
    }
  },
  args: {
    title: "Sign In",
    resetPwUrl: "#",
    children: commonFormChildren()
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Sign-in form displaying the default authentication error message when \`error={true}\` is passed."
      }
    }
  },
  args: {
    title: "Sign In",
    error: true,
    resetPwUrl: "#",
    children: commonFormChildren()
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Sign-in form with custom title and additional inputs like region selection. Demonstrates customizable configurations for platform-specific requirements."
      }
    }
  },
  args: {
    title: "Sign In to Your Account",
    resetPwUrl: "#",
    children: commonFormChildren(<Select key="region" placeholder="Select Region" id="region">
        <SelectOption value="us" key="r-1">
          United States
        </SelectOption>
        <SelectOption value="eu" key="r-2">
          Europe
        </SelectOption>
        <SelectOption value="asia" key="r-3">
          Asia Pacific
        </SelectOption>
      </Select>)
  }
}`,...k.parameters?.docs?.source}}}})))()}j();export{k as AdditionalInputs,D as Default,O as WithError,A as __namedExportsOrder,T as default};