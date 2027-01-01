import{n,o}from"./rolldown-runtime-tkvu1Uhr.js";import{K as e,it as l}from"./iframe-CzJEBDN9.js";import{t}from"./Button.component-B6_V3Exj.js";import{t as a}from"./Button-Cgn6Bwqo.js";import{c,i,o as s,r,t as u}from"./DataGridHeadCell.component-BcMlcZ27.js";import{n as d,t as f}from"./DataGridHeadCell-De2rpR7V.js";import{t as p}from"./DataGrid-B2pqu8XZ.js";import{n as m,r as h}from"./DataGridCell.stories-DMvkcbtT.js";var g,_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{g=o(l()),d(),r(),h(),p(),a(),f(),_=e(),v=5,y={title:`Components/DataGrid/DataGridRow`,component:s,argTypes:{items:{table:{disable:!0}},children:{control:!1,table:{type:{summary:`ReactNode`}}}},decorators:[n=>_.jsx(c,{columns:v,children:_.jsx(n,{})})],parameters:{docs:{source:{excludeDecorators:!1}}}},b={render:({items:n,...o})=>_.jsx(s,{...o,children:n.map((n,o)=>g.createElement(i,{...n,key:o}))}),args:{isSelected:!1,items:Array(v).fill({...m.args}),onClick:void 0},parameters:{docs:{description:{story:`Juno DataGridRow for use in DataGrid`}}}},x={render:n=>_.jsxs(c,{columns:3,gridColumnTemplate:`270px 270px 270px`,children:[_.jsxs(s,{children:[_.jsx(u,{children:`ID`}),_.jsx(u,{children:`Name`}),_.jsx(u,{children:`Status`})]}),Array.from({length:4},(o,e)=>g.createElement(s,{...n,key:`row_${e}`,onClick:()=>alert(`Row ${e+1} clicked (HoverableRow)`)},_.jsx(i,{children:`ID-${e+1}`},`cell_id_${e}`),_.jsx(i,{children:`Name-${e+1}`},`cell_name_${e}`),_.jsx(i,{children:`Status-${e+1}`},`cell_status_${e}`)))]}),args:{items:Array.from({length:3},(n,o)=>({content:`Cell Content ${o+1}`}))},parameters:{docs:{description:{story:"When `onClick` is set in `DataGridRow`, it exhibits visual feedback on hover, enhancing interactivity."}}}},S={render:n=>_.jsxs(c,{columns:4,gridColumnTemplate:`210px 210px 210px 210px`,children:[_.jsxs(s,{children:[_.jsx(u,{children:`ID`}),_.jsx(u,{children:`Name`}),_.jsx(u,{children:`Status`}),_.jsx(u,{children:`Action`})]}),Array.from({length:4},(o,e)=>g.createElement(s,{...n,key:`row_${e}`,onClick:()=>alert(`DataGridRow Event for Row ${e+1}!`)},_.jsx(i,{children:`ID-${e+1}`},`cell_id_${e}`),_.jsx(i,{children:`Name-${e+1}`},`cell_name_${e}`),_.jsx(i,{children:`Status-${e+1}`},`cell_status_${e}`),_.jsx(i,{children:e===0?_.jsx(t,{label:`Trigger button event only`,onClick:n=>{n.stopPropagation(),alert(`Button clicked in Row 1`)}}):`None`},`cell_button_${e}`)))]}),args:{items:Array.from({length:3},(n,o)=>({content:`Cell Content ${o+1}`}))},parameters:{docs:{description:{story:"You can enhance `DataGridRow` by incorporating interactive elements such as `Button`. Remember to add `event.stopPropogation()` to the event handler of the interactive element."}}}},C={render:({items:n,...o})=>_.jsxs(_.Fragment,{children:[_.jsx(s,{isSelected:!0,...o,children:n.map((n,o)=>g.createElement(i,{...n,key:o}))}),_.jsx(s,{...o,children:n.map((n,o)=>g.createElement(i,{...n,key:o}))})]}),args:{items:Array(v).fill({...m.args})},parameters:{docs:{description:{story:"When `isSelected` is set, the entire `DataGridRow` persists to be active."}}}},w=[`Default`,`HoverableRow`,`HoverableRowWithInteractableElements`,`SelectedRow`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: ({
    items,
    ...args
  }) => <DataGridRow {...args}>
      {items.map((item, i) => <DataGridCell {...item} key={i} />)}
    </DataGridRow>,
  args: {
    isSelected: false,
    items: Array(columns).fill({
      ...DataGridCellStory.args
    }),
    onClick: undefined
  },
  parameters: {
    docs: {
      description: {
        story: "Juno DataGridRow for use in DataGrid"
      }
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:'{\n  render: args => <DataGrid columns={3} gridColumnTemplate="270px 270px 270px">\n      <DataGridRow>\n        <DataGridHeadCell>ID</DataGridHeadCell>\n        <DataGridHeadCell>Name</DataGridHeadCell>\n        <DataGridHeadCell>Status</DataGridHeadCell>\n      </DataGridRow>\n      {Array.from({\n      length: 4\n    }, (_, rowIndex) => <DataGridRow {...args} key={`row_${rowIndex}`} onClick={() => alert(`Row ${rowIndex + 1} clicked (HoverableRow)`)}>\n          <DataGridCell key={`cell_id_${rowIndex}`}>{`ID-${rowIndex + 1}`}</DataGridCell>\n          <DataGridCell key={`cell_name_${rowIndex}`}>{`Name-${rowIndex + 1}`}</DataGridCell>\n          <DataGridCell key={`cell_status_${rowIndex}`}>{`Status-${rowIndex + 1}`}</DataGridCell>\n        </DataGridRow>)}\n    </DataGrid>,\n  args: {\n    items: Array.from({\n      length: 3\n    }, (_, i) => ({\n      content: `Cell Content ${i + 1}`\n    }))\n  },\n  parameters: {\n    docs: {\n      description: {\n        story: "When `onClick` is set in `DataGridRow`, it exhibits visual feedback on hover, enhancing interactivity."\n      }\n    }\n  }\n}',...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:'{\n  render: args => <DataGrid columns={4} gridColumnTemplate="210px 210px 210px 210px">\n      <DataGridRow>\n        <DataGridHeadCell>ID</DataGridHeadCell>\n        <DataGridHeadCell>Name</DataGridHeadCell>\n        <DataGridHeadCell>Status</DataGridHeadCell>\n        <DataGridHeadCell>Action</DataGridHeadCell>\n      </DataGridRow>\n      {Array.from({\n      length: 4\n    }, (_, rowIndex) => <DataGridRow {...args} key={`row_${rowIndex}`} onClick={() => alert(`DataGridRow Event for Row ${rowIndex + 1}!`)}>\n          <DataGridCell key={`cell_id_${rowIndex}`}>{`ID-${rowIndex + 1}`}</DataGridCell>\n          <DataGridCell key={`cell_name_${rowIndex}`}>{`Name-${rowIndex + 1}`}</DataGridCell>\n          <DataGridCell key={`cell_status_${rowIndex}`}>{`Status-${rowIndex + 1}`}</DataGridCell>\n          <DataGridCell key={`cell_button_${rowIndex}`}>\n            {rowIndex === 0 ? <Button label="Trigger button event only" onClick={e => {\n          e.stopPropagation();\n          alert(`Button clicked in Row 1`);\n        }} /> : `None`}\n          </DataGridCell>\n        </DataGridRow>)}\n    </DataGrid>,\n  args: {\n    items: Array.from({\n      length: 3\n    }, (_, i) => ({\n      content: `Cell Content ${i + 1}`\n    }))\n  },\n  parameters: {\n    docs: {\n      description: {\n        story: "You can enhance `DataGridRow` by incorporating interactive elements such as `Button`. Remember to add `event.stopPropogation()` to the event handler of the interactive element."\n      }\n    }\n  }\n}',...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: ({
    items,
    ...args
  }) => <>
      <DataGridRow isSelected {...args}>
        {items.map((item, i) => <DataGridCell {...item} key={i} />)}
      </DataGridRow>
      <DataGridRow {...args}>
        {items.map((item, i) => <DataGridCell {...item} key={i} />)}
      </DataGridRow>
    </>,
  args: {
    items: Array(columns).fill({
      ...DataGridCellStory.args
    })
  },
  parameters: {
    docs: {
      description: {
        story: "When \`isSelected\` is set, the entire \`DataGridRow\` persists to be active."
      }
    }
  }
}`,...C.parameters?.docs?.source}}}})))()}T();export{b as Default,x as HoverableRow,S as HoverableRowWithInteractableElements,C as SelectedRow,w as __namedExportsOrder,y as default};