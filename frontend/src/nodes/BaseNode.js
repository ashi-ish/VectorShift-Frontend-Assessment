// BaseNode.js
import { useState, useEffect } from "react";
import { Handle } from "reactflow";
import { useStore } from "../store";
import { theme, nodeColors } from "../theme";

export const BaseNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  // Get Configuration from data
  const config = data?.nodeConfig || {};
  const {
    title = "Node",
    fields = [],
    handles = [],
    defaultValues = {},
    width = 200,
    height = 80,
    description = null,
  } = config;

  // Initialize state for all fields dynamically
  const [fieldValues, setFieldValues] = useState(() => {
    const initialValues = {};
    fields.forEach((field) => {
      initialValues[field.name] =
        data?.[field.name] ||
        defaultValues[field.name] ||
        field.defaultValue ||
        "";
    });
    return initialValues;
  });

  // Update store whenever field values change
  useEffect(() => {
    Object.entries(fieldValues).forEach(([fieldName, fieldValue]) => {
      updateNodeField(id, fieldName, fieldValue);
    });
  }, [fieldValues, id, updateNodeField]);

  // Generic field change handler
  const handleFieldChange = (fieldName, value) => {
    setFieldValues((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  // Render a single field based on its type
  const renderField = (field, baseStyle) => {
    const { name, type, options, placeholder } = field;
    const value = fieldValues[name] || "";

    const focusStyle = {
      outline: 'none',
      borderColor: theme.colors.primary,
      boxShadow: `0 0 0 2px ${theme.colors.primaryLight}33`,
    };

    switch (type) {
      case "text":
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleFieldChange(name, e.target.value)}
            placeholder={placeholder || ""}
            style={baseStyle}
            onFocus={(e) => Object.assign(e.target.style, focusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = theme.colors.border;
              e.target.style.boxShadow = 'none';
            }}
          />
        );

      case "select":
        return (
          <select
            value={value}
            onChange={(e) => handleFieldChange(name, e.target.value)}
            style={baseStyle}
            onFocus={(e) => Object.assign(e.target.style, focusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = theme.colors.border;
              e.target.style.boxShadow = 'none';
            }}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case "textarea":
        return (
          <textarea
            value={value}
            onChange={(e) => handleFieldChange(name, e.target.value)}
            placeholder={placeholder || ""}
            rows={field.rows || 3}
            style={{
              ...baseStyle,
              resize: 'vertical',
              minHeight: '60px',
            }}
            onFocus={(e) => Object.assign(e.target.style, focusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = theme.colors.border;
              e.target.style.boxShadow = 'none';
            }}
          />
        );

      case "number":
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleFieldChange(name, e.target.value)}
            placeholder={placeholder}
            min={field.min}
            max={field.max}
            style={baseStyle}
            onFocus={(e) => Object.assign(e.target.style, focusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = theme.colors.border;
              e.target.style.boxShadow = 'none';
            }}
          />
        );
      default:
        return null;
    }
  };

  // Render handles dynamically
  const renderHandles = () => {
    return handles.map((handle) => (
      <Handle
        key={`${handle.type}-${handle.id}`}
        type={handle.type}
        position={handle.position}
        id={`${id}-${handle.id}`}
        style={{
          width: '12px',
          height: '12px',
          backgroundColor: handle.type === 'source' ? theme.colors.success : theme.colors.accent,
          border: `2px solid ${theme.colors.surface}`,
          ...(handle.style || {}),
        }}
      />
    ));
  };

  // Get node type from data to apply color scheme
  const nodeType = data?.nodeType || 'customInput';
  const colors = nodeColors[nodeType] || {
    background: theme.colors.surface,
    border: theme.colors.border,
    headerBg: theme.colors.primary,
  };

  const containerStyle = {
    width,
    height,
    border: `2px solid ${colors.border}`,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    backgroundColor: colors.background,
    boxShadow: theme.shadows.md,
    fontFamily: theme.typography.fontFamily,
    display: 'flex',
    flexDirection: 'column',
  };

  const headerStyle = {
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.surface,
    backgroundColor: colors.headerBg,
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  };

  const descriptionStyle = {
    fontSize: theme.typography.fontSizeSm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    fontStyle: 'italic',
  };

  const fieldContainerStyle = {
    flex: 1,
    overflowY: 'auto',
  };

  const fieldWrapperStyle = {
    marginBottom: theme.spacing.sm,
  };

  const labelStyle = {
    display: 'block',
    fontSize: theme.typography.fontSizeSm,
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  };

  const inputBaseStyle = {
    width: '100%',
    padding: theme.spacing.sm,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.borderRadius.sm,
    fontSize: theme.typography.fontSizeBase,
    fontFamily: theme.typography.fontFamily,
    backgroundColor: theme.colors.surface,
    color: theme.colors.textPrimary,
    transition: `border-color ${theme.transitions.fast}`,
  };

  return (
    <div style={containerStyle}>
      {renderHandles()}
      
      <div style={headerStyle}>{title}</div>
      
      {description && <div style={descriptionStyle}>{description}</div>}
      
      <div style={fieldContainerStyle}>
        {fields.map((field) => (
          <div key={field.name} style={fieldWrapperStyle}>
            {field.label && <label style={labelStyle}>{field.label}:</label>}
            <div style={{ position: 'relative' }}>
              {renderField(field, inputBaseStyle)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};