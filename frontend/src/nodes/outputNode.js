import { BaseNode } from './BaseNode';
import { NODE_CONFIGS } from './nodeConfigs';

export const OutputNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={{
        ...data,
        nodeConfig: NODE_CONFIGS.output,
      }}
    />
  );
};