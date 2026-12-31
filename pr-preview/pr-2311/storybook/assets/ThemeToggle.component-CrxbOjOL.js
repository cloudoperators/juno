import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{H as o,K as e,U as a,it as i}from"./iframe-BCbRMa6_.js";import{r,t}from"./Icon.component-CgWqMHyO.js";var s,c,l;function u(){return(u=n((()=>{i(),a(),r(),s=e(),c=`
  jn:inline-flex 
  jn:justify-center 
  jn:items-center
  jn:rounded
  jn:py-[0.4375rem]
  jn:px-[0.625rem]
  jn:hover:text-theme-accent
  jn:focus:outline-hidden 
  jn:focus-visible:ring-2
  jn:focus-visible:ring-theme-focus
  jn:focus-visible:ring-offset-1
  jn:focus-visible:ring-offset-theme-focus
  jn:disabled:opacity-50
  jn:disabled:cursor-not-allowed
  jn:active:bg-theme-background-lvl-4
`,l=({className:n=``,disabled:e=!1,id:a,name:i,onToggleTheme:r,...l})=>{let u=o.useStyles();u||console.warn(`Juno ThemeToggle requires a StyleProvider context in order to work. Use ThemeToggle in a Juno AppShell or include StyleProvider manually.`);let{currentTheme:d,setThemeClass:f}=u||{};return s.jsx(t,{className:`juno-theme-toggle ${c} ${n}`,disabled:e,icon:d===`theme-light`?`nightsStay`:`wbSunny`,id:a,name:i,onClick:()=>{let n=d===`theme-dark`?`theme-light`:`theme-dark`;f&&f(n),r&&r(n)},...l})};try{l.displayName=`ThemeToggle`,l.__docgenInfo={description:`ThemeToggle is a button component that toggles between Light and Dark UI Themes.
This component requires a StyleProvider context to function, which is automatically provided by the Juno AppShell.
If not using the AppShell, include a StyleProvider manually.`,displayName:`ThemeToggle`,filePath:`/home/runner/work/juno/juno/packages/ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,methods:[],props:{className:{defaultValue:{value:``},declarations:[{fileName:`ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,name:`ThemeToggleProps`}],description:`Additional CSS classes for custom styling.`,name:`className`,parent:{fileName:`ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,name:`ThemeToggleProps`},required:!1,tags:{},type:{name:`string`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,name:`ThemeToggleProps`}],description:`If true, the ThemeToggle will be disabled and not respond to user input.`,name:`disabled`,parent:{fileName:`ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,name:`ThemeToggleProps`},required:!1,tags:{},type:{name:`boolean`}},id:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,name:`ThemeToggleProps`}],description:`HTML id attribute for the ThemeToggle.`,name:`id`,parent:{fileName:`ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,name:`ThemeToggleProps`},required:!1,tags:{},type:{name:`string`}},name:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,name:`ThemeToggleProps`}],description:`HTML name attribute for the ThemeToggle.`,name:`name`,parent:{fileName:`ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,name:`ThemeToggleProps`},required:!1,tags:{},type:{name:`string`}},onToggleTheme:{defaultValue:null,declarations:[{fileName:`ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,name:`ThemeToggleProps`}],description:`Callback function that is called when the theme is toggled.`,name:`onToggleTheme`,parent:{fileName:`ui-components/src/components/ThemeToggle/ThemeToggle.component.tsx`,name:`ThemeToggleProps`},required:!1,tags:{},type:{name:`((newTheme: string) => void)`}}},tags:{see:`https://cloudoperators.github.io/juno/?path=/docs/wip-themetoggle--docs
{@link ThemeToggleProps }`}}}catch{}})))()}export{u as n,l as t};