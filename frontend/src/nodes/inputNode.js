// inputNode.js
import { BaseNode } from './BaseNode';
import { NODE_CONFIGS } from './nodeConfigs';

export const InputNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={{
        ...data,
        nodeConfig: NODE_CONFIGS.input,
      }}
    />
  );
};