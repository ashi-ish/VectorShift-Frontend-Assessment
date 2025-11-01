// nodeConfigs.js
import { Position } from 'reactflow';

/**
 * Node Configurations
 * Each configuration defines a node's structure and behavior
 */

export const NODE_CONFIGS = {
  // Original nodes refactored
  input: {
    title: 'Input',
    width: 200,
    height: 120,
    fields: [
      {
        name: 'inputName',
        label: 'Name',
        type: 'text',
        defaultValue: 'input_',
      },
      {
        name: 'inputType',
        label: 'Type',
        type: 'select',
        defaultValue: 'Text',
        options: [
          { label: 'Text', value: 'Text' },
          { label: 'File', value: 'File' },
        ],
      },
    ],
    handles: [
      {
        type: 'source',
        position: Position.Right,
        id: 'value',
      },
    ],
    defaultValues: {
      inputName: 'input_',
      inputType: 'Text',
    },
  },

  output: {
    title: 'Output',
    width: 200,
    height: 120,
    fields: [
      {
        name: 'outputName',
        label: 'Name',
        type: 'text',
        defaultValue: 'output_',
      },
      {
        name: 'outputType',
        label: 'Type',
        type: 'select',
        defaultValue: 'Text',
        options: [
          { label: 'Text', value: 'Text' },
          { label: 'Image', value: 'Image' },
        ],
      },
    ],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'value',
      },
    ],
    defaultValues: {
      outputName: 'output_',
      outputType: 'Text',
    },
  },

  llm: {
    title: 'LLM',
    description: 'This is a LLM.',
    width: 200,
    height: 100,
    fields: [],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'system',
        style: { top: '33%' },
      },
      {
        type: 'target',
        position: Position.Left,
        id: 'prompt',
        style: { top: '66%' },
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'response',
      },
    ],
    defaultValues: {},
  },

  text: {
    title: 'Text',
    width: 200,
    height: 100,
    fields: [
      {
        name: 'text',
        label: 'Text',
        type: 'text',
        defaultValue: '{{input}}',
        placeholder: 'Enter text...',
      },
    ],
    handles: [
      {
        type: 'source',
        position: Position.Right,
        id: 'output',
      },
    ],
    defaultValues: {
      text: '{{input}}',
    },
  },

  // NEW NODE 1: Filter Node
  filter: {
    title: 'Filter',
    description: 'Filter data based on conditions',
    width: 220,
    height: 140,
    fields: [
      {
        name: 'filterField',
        label: 'Field',
        type: 'text',
        placeholder: 'field name',
      },
      {
        name: 'filterOperator',
        label: 'Operator',
        type: 'select',
        defaultValue: 'equals',
        options: [
          { label: 'Equals', value: 'equals' },
          { label: 'Contains', value: 'contains' },
          { label: 'Greater Than', value: 'gt' },
          { label: 'Less Than', value: 'lt' },
        ],
      },
      {
        name: 'filterValue',
        label: 'Value',
        type: 'text',
        placeholder: 'comparison value',
      },
    ],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'input',
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'passed',
        style: { top: '33%' },
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'failed',
        style: { top: '66%' },
      },
    ],
    defaultValues: {
      filterField: '',
      filterOperator: 'equals',
      filterValue: '',
    },
  },

  // NEW NODE 2: Transform Node
  transform: {
    title: 'Transform',
    description: 'Transform data using JavaScript',
    width: 220,
    height: 150,
    fields: [
      {
        name: 'transformCode',
        label: 'Transform Function',
        type: 'textarea',
        placeholder: 'return data.toUpperCase();',
        rows: 4,
      },
    ],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'input',
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'output',
      },
    ],
    defaultValues: {
      transformCode: 'return data;',
    },
  },

  // NEW NODE 3: API Node
  api: {
    title: 'API Call',
    description: 'Make HTTP requests',
    width: 220,
    height: 160,
    fields: [
      {
        name: 'apiMethod',
        label: 'Method',
        type: 'select',
        defaultValue: 'GET',
        options: [
          { label: 'GET', value: 'GET' },
          { label: 'POST', value: 'POST' },
          { label: 'PUT', value: 'PUT' },
          { label: 'DELETE', value: 'DELETE' },
        ],
      },
      {
        name: 'apiUrl',
        label: 'URL',
        type: 'text',
        placeholder: 'https://api.example.com',
      },
      {
        name: 'apiTimeout',
        label: 'Timeout (ms)',
        type: 'number',
        defaultValue: '5000',
        min: 100,
        max: 60000,
      },
    ],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'trigger',
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'response',
        style: { top: '40%' },
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'error',
        style: { top: '60%' },
      },
    ],
    defaultValues: {
      apiMethod: 'GET',
      apiUrl: '',
      apiTimeout: '5000',
    },
  },

  // NEW NODE 4: Conditional Node
  conditional: {
    title: 'Conditional',
    description: 'Branch based on condition',
    width: 220,
    height: 140,
    fields: [
      {
        name: 'condition',
        label: 'Condition',
        type: 'text',
        placeholder: 'value > 10',
      },
      {
        name: 'conditionType',
        label: 'Type',
        type: 'select',
        defaultValue: 'javascript',
        options: [
          { label: 'JavaScript', value: 'javascript' },
          { label: 'Simple', value: 'simple' },
        ],
      },
    ],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'input',
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'true',
        style: { top: '33%' },
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'false',
        style: { top: '66%' },
      },
    ],
    defaultValues: {
      condition: '',
      conditionType: 'javascript',
    },
  },

  // NEW NODE 5: Aggregator Node
  aggregator: {
    title: 'Aggregator',
    description: 'Combine multiple inputs',
    width: 220,
    height: 140,
    fields: [
      {
        name: 'aggregationType',
        label: 'Operation',
        type: 'select',
        defaultValue: 'concat',
        options: [
          { label: 'Concatenate', value: 'concat' },
          { label: 'Merge', value: 'merge' },
          { label: 'Sum', value: 'sum' },
          { label: 'Average', value: 'average' },
        ],
      },
      {
        name: 'separator',
        label: 'Separator',
        type: 'text',
        placeholder: ', ',
        defaultValue: ', ',
      },
    ],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: 'input1',
        style: { top: '25%' },
      },
      {
        type: 'target',
        position: Position.Left,
        id: 'input2',
        style: { top: '50%' },
      },
      {
        type: 'target',
        position: Position.Left,
        id: 'input3',
        style: { top: '75%' },
      },
      {
        type: 'source',
        position: Position.Right,
        id: 'output',
      },
    ],
    defaultValues: {
      aggregationType: 'concat',
      separator: ', ',
    },
  },
};

// Helper function to get config by node type
export const getNodeConfig = (nodeType) => {
  return NODE_CONFIGS[nodeType] || null;
};