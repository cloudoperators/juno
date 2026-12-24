import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{K as t,it as n}from"./iframe-D02E9NSs.js";import{n as r,t as i}from"./PageFooter-D2ylNgZV.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),a=t(),o={title:`Layout/PageFooter`,component:r,argTypes:{children:{control:!1,table:{type:{summary:`ReactNode`}}},copyright:{control:`text`,table:{type:{summary:`string`}}},className:{control:!1}}},s=e=>a.jsx(r,{...e}),c={render:s,parameters:{docs:{description:{story:`PageFooter with a custom copyright notice.`}}},args:{copyright:`© 2023 Custom Corporation. All rights reserved.`}},l={render:s,parameters:{docs:{description:{story:`PageFooter rendering inline links, illustrating how children can be displayed within the footer.`}}},args:{children:a.jsxs(`ul`,{className:`juno-pagefooter-items-inline`,children:[a.jsx(`li`,{children:a.jsx(`a`,{className:`juno-pagefooter-item`,href:`#`,children:`About`})}),a.jsx(`li`,{children:a.jsx(`a`,{className:`juno-pagefooter-item`,href:`#`,children:`Imprint`})}),a.jsx(`li`,{children:a.jsx(`a`,{className:`juno-pagefooter-item`,href:`#`,children:`Terms of Use`})})]})}},u={render:s,parameters:{docs:{description:{story:`An example showing two columns within the PageFooter, each with a title and list of items.`}}},args:{children:a.jsxs(a.Fragment,{children:[a.jsxs(`div`,{role:`group`,"aria-labelledby":`footer-col1-title`,children:[a.jsx(`p`,{className:`juno-pagefooter-title`,id:`footer-col1-title`,children:`Column 1`}),a.jsxs(`ul`,{className:`juno-pagefooter-items`,children:[a.jsx(`li`,{children:a.jsx(`a`,{className:`juno-pagefooter-item`,href:`#`,children:`About`})}),a.jsx(`li`,{children:a.jsx(`a`,{className:`juno-pagefooter-item`,href:`#`,children:`Imprint`})})]})]}),a.jsxs(`div`,{role:`group`,"aria-labelledby":`footer-col2-title`,children:[a.jsx(`p`,{className:`juno-pagefooter-title`,id:`footer-col2-title`,children:`Column 2`}),a.jsxs(`ul`,{className:`juno-pagefooter-items`,children:[a.jsx(`li`,{children:a.jsx(`a`,{className:`juno-pagefooter-item`,href:`#`,children:`Privacy Policy`})}),a.jsx(`li`,{children:a.jsx(`a`,{className:`juno-pagefooter-item`,href:`#`,children:`Contact`})})]})]})]})}},d={render:s,parameters:{docs:{description:{story:`An example showing three columns within the PageFooter, each with a title and list of items.`}}},args:{copyright:`© 2023 Custom Corporation. All rights reserved.`,children:a.jsxs(a.Fragment,{children:[a.jsxs(`div`,{role:`group`,"aria-labelledby":`footer-col1-title`,children:[a.jsx(`p`,{className:`juno-pagefooter-title`,id:`footer-col1-title`,children:`Column 1`}),a.jsx(`ul`,{className:`juno-pagefooter-items`,children:a.jsx(`li`,{children:a.jsx(`a`,{className:`juno-pagefooter-item`,href:`#`,children:`About`})})})]}),a.jsxs(`div`,{role:`group`,"aria-labelledby":`footer-col2-title`,children:[a.jsx(`p`,{className:`juno-pagefooter-title`,id:`footer-col2-title`,children:`Column 2`}),a.jsx(`ul`,{className:`juno-pagefooter-items`,children:a.jsx(`li`,{children:a.jsx(`a`,{className:`juno-pagefooter-item`,href:`#`,children:`Privacy Policy`})})})]}),a.jsxs(`div`,{role:`group`,"aria-labelledby":`footer-col3-title`,children:[a.jsx(`p`,{className:`juno-pagefooter-title`,id:`footer-col3-title`,children:`Column 3`}),a.jsx(`ul`,{className:`juno-pagefooter-items`,children:a.jsx(`li`,{children:a.jsx(`a`,{className:`juno-pagefooter-item`,href:`#`,children:`Contact`})})})]})]})}},f=[`WithCustomCopyright`,`InlineLinks`,`WithTwoColumns`,`WithThreeColumns`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "PageFooter with a custom copyright notice."
      }
    }
  },
  args: {
    copyright: "© 2023 Custom Corporation. All rights reserved."
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "PageFooter rendering inline links, illustrating how children can be displayed within the footer."
      }
    }
  },
  args: {
    children: <ul className="juno-pagefooter-items-inline">
        <li>
          <a className="juno-pagefooter-item" href="#">
            About
          </a>
        </li>
        <li>
          <a className="juno-pagefooter-item" href="#">
            Imprint
          </a>
        </li>
        <li>
          <a className="juno-pagefooter-item" href="#">
            Terms of Use
          </a>
        </li>
      </ul>
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "An example showing two columns within the PageFooter, each with a title and list of items."
      }
    }
  },
  args: {
    children: <>
        <div role="group" aria-labelledby="footer-col1-title">
          <p className="juno-pagefooter-title" id="footer-col1-title">
            Column 1
          </p>
          <ul className="juno-pagefooter-items">
            <li>
              <a className="juno-pagefooter-item" href="#">
                About
              </a>
            </li>
            <li>
              <a className="juno-pagefooter-item" href="#">
                Imprint
              </a>
            </li>
          </ul>
        </div>
        <div role="group" aria-labelledby="footer-col2-title">
          <p className="juno-pagefooter-title" id="footer-col2-title">
            Column 2
          </p>
          <ul className="juno-pagefooter-items">
            <li>
              <a className="juno-pagefooter-item" href="#">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="juno-pagefooter-item" href="#">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </>
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  parameters: {
    docs: {
      description: {
        story: "An example showing three columns within the PageFooter, each with a title and list of items."
      }
    }
  },
  args: {
    copyright: "© 2023 Custom Corporation. All rights reserved.",
    children: <>
        <div role="group" aria-labelledby="footer-col1-title">
          <p className="juno-pagefooter-title" id="footer-col1-title">
            Column 1
          </p>
          <ul className="juno-pagefooter-items">
            <li>
              <a className="juno-pagefooter-item" href="#">
                About
              </a>
            </li>
          </ul>
        </div>
        <div role="group" aria-labelledby="footer-col2-title">
          <p className="juno-pagefooter-title" id="footer-col2-title">
            Column 2
          </p>
          <ul className="juno-pagefooter-items">
            <li>
              <a className="juno-pagefooter-item" href="#">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
        <div role="group" aria-labelledby="footer-col3-title">
          <p className="juno-pagefooter-title" id="footer-col3-title">
            Column 3
          </p>
          <ul className="juno-pagefooter-items">
            <li>
              <a className="juno-pagefooter-item" href="#">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </>
  }
}`,...d.parameters?.docs?.source}}}})))()}p();export{l as InlineLinks,c as WithCustomCopyright,d as WithThreeColumns,u as WithTwoColumns,f as __namedExportsOrder,o as default};