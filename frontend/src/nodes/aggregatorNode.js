import { BaseNode } from './BaseNode';
import { NODE_CONFIGS } from './nodeConfigs';

export const AggregatorNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={{
        ...data,
        nodeConfig: NODE_CONFIGS.aggregator,
      }}
    />
  );
};