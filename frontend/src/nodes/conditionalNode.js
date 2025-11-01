import { BaseNode } from './BaseNode';
import { NODE_CONFIGS } from './nodeConfigs';

export const ConditionalNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={{
        ...data,
        nodeConfig: NODE_CONFIGS.conditional,
      }}
    />
  );
};