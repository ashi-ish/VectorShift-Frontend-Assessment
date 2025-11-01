// toolbar.js
import { DraggableNode } from './draggableNode';
import { theme } from './theme';

export const PipelineToolbar = () => {
  const toolbarStyle = {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderBottom: `2px solid ${theme.colors.border}`,
    boxShadow: theme.shadows.sm,
  };

  const titleStyle = {
    fontSize: theme.typography.fontSizeLg,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    fontFamily: theme.typography.fontFamily,
  };

  const sectionStyle = {
    marginBottom: theme.spacing.md,
  };

  const sectionTitleStyle = {
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  const nodesContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  };

  return (
    <div style={toolbarStyle}>
      <div style={titleStyle}>Pipeline Builder</div>
      
      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>Core Nodes</div>
        <div style={nodesContainerStyle}>
          <DraggableNode type='customInput' label='Input' />
          <DraggableNode type='llm' label='LLM' />
          <DraggableNode type='customOutput' label='Output' />
          <DraggableNode type='text' label='Text' />
        </div>
      </div>

      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>Processing Nodes</div>
        <div style={nodesContainerStyle}>
          <DraggableNode type='filter' label='Filter' />
          <DraggableNode type='transform' label='Transform' />
          <DraggableNode type='conditional' label='Conditional' />
          <DraggableNode type='aggregator' label='Aggregator' />
          <DraggableNode type='api' label='API' />
        </div>
      </div>
    </div>
  );
};