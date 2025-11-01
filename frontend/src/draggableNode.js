// draggableNode.js
import { theme, nodeColors } from './theme';

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  // Get node-specific colors
  const colors = nodeColors[type] || {
    background: theme.colors.surface,
    border: theme.colors.border,
    headerBg: theme.colors.primary,
  };

  const nodeStyle = {
    cursor: 'grab',
    minWidth: '100px',
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    borderRadius: theme.borderRadius.md,
    backgroundColor: colors.background,
    border: `2px solid ${colors.border}`,
    padding: theme.spacing.sm,
    transition: `all ${theme.transitions.base}`,
    boxShadow: theme.shadows.sm,
    fontFamily: theme.typography.fontFamily,
  };

  const labelStyle = {
    fontSize: theme.typography.fontSizeBase,
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.textPrimary,
    textAlign: 'center',
    userSelect: 'none',
  };

  const iconStyle = {
    width: '24px',
    height: '24px',
    borderRadius: theme.borderRadius.sm,
    backgroundColor: colors.headerBg,
    marginBottom: theme.spacing.xs,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.colors.surface,
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightBold,
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      style={nodeStyle}
      draggable
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = theme.shadows.md;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = theme.shadows.sm;
      }}
    >
      <div style={iconStyle}>{label.charAt(0)}</div>
      <span style={labelStyle}>{label}</span>
    </div>
  );
};