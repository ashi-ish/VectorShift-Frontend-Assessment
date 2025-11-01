// textNode.js
import { useState, useEffect, useRef, useMemo } from "react";
import { Handle, Position } from "reactflow";
import { useStore } from "../store";
import { theme, nodeColors } from "../theme";

/**
 * TextNode with dynamic resizing and variable detection
 *
 * Features:
 * 1. Auto-resizes based on content
 * 2. Detects {{ variableName }} and creates handles dynamically
 */
export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [nodeDimensions, setNodeDimensions] = useState({
    width: 200,
    height: 100,
  });

  const updateNodeField = useStore((state) => state.updateNodeField);
  const textareaRef = useRef(null);

  // Update store when text changes
  useEffect(() => {
    updateNodeField(id, "text", currText);
  }, [currText, id, updateNodeField]);

  // Extract variables from text using regex
  // Pattern matches {{ variableName }} where variableName follows JS variable naming rules
  const variables = useMemo(() => {
    // Regex: {{ followed by valid JS identifier, followed by }}
    // Valid JS identifier: starts with letter, $, or _, followed by letters, digits, $, or _
    const variablePattern = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [];
    let match;

    while ((match = variablePattern.exec(currText)) !== null) {
      const varName = match[1];
      // Avoid duplicates
      if (!matches.includes(varName)) {
        matches.push(varName);
      }
    }

    return matches;
  }, [currText]);

  // Dynamic resizing based on content
  useEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;

      // Reset height to auto to get the correct scrollHeight
      textarea.style.height = "auto";

      // Calculate new dimensions based on content
      const newHeight = Math.max(
        100,
        Math.min(400, textarea.scrollHeight + 60)
      ); // Min 100px, Max 400px
      const textLength = currText.length;
      const newWidth = Math.max(
        200,
        Math.min(500, 200 + Math.floor(textLength / 20) * 20)
      ); // Grows with text length

      setNodeDimensions({
        width: newWidth,
        height: newHeight,
      });
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Calculate handle positions dynamically based on number of variables
  const getHandleStyle = (index, total) => {
    if (total === 1) {
      return { top: "50%" };
    }
    // Distribute handles evenly
    const step = 100 / (total + 1);
    return { top: `${step * (index + 1)}%` };
  };

  const colors = nodeColors.text;

  return (
    <div
      style={{
        width: nodeDimensions.width,
        height: nodeDimensions.height,
        border: `2px solid ${colors.border}`,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        backgroundColor: colors.background,
        boxShadow: theme.shadows.md,
        transition: `width ${theme.transitions.base}, height ${theme.transitions.base}`,
        fontFamily: theme.typography.fontFamily,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Dynamic input handles for variables */}
      {variables.map((varName, index) => (
        <Handle
          key={varName}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{
            ...getHandleStyle(index, variables.length),
            width: "12px",
            height: "12px",
            backgroundColor: theme.colors.accent,
            border: `2px solid ${theme.colors.surface}`,
          }}
        />
      ))}

      {/* Node header */}
      <div
        style={{
          fontSize: theme.typography.fontSizeMd,
          fontWeight: theme.typography.fontWeightBold,
          color: theme.colors.surface,
          backgroundColor: colors.headerBg,
          padding: theme.spacing.sm,
          borderRadius: theme.borderRadius.sm,
          marginBottom: theme.spacing.sm,
          textAlign: "center",
        }}
      >
        Text
      </div>

      {/* Text input area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <label
          style={{
            display: "block",
            fontSize: theme.typography.fontSizeSm,
            fontWeight: theme.typography.fontWeightMedium,
            color: theme.colors.textPrimary,
            marginBottom: theme.spacing.xs,
          }}
        >
          Text:
        </label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          style={{
            flex: 1,
            width: "100%",
            minHeight: "60px",
            resize: "none",
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius.sm,
            padding: theme.spacing.sm,
            fontSize: theme.typography.fontSizeBase,
            fontFamily: theme.typography.fontFamily,
            backgroundColor: theme.colors.surface,
            color: theme.colors.textPrimary,
            overflow: "auto",
            transition: `border-color ${theme.transitions.fast}`,
          }}
          placeholder="Enter text with variables like {{name}}"
          onFocus={(e) => {
            e.target.style.borderColor = theme.colors.primary;
            e.target.style.boxShadow = `0 0 0 2px ${theme.colors.primaryLight}33`;
          }}
          onBlur={(e) => {
            e.target.style.borderColor = theme.colors.border;
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      {/* Display detected variables */}
      {variables.length > 0 && (
        <div
          style={{
            marginTop: theme.spacing.sm,
            fontSize: theme.typography.fontSizeSm,
            color: theme.colors.textSecondary,
            padding: theme.spacing.xs,
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.sm,
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <strong>Variables:</strong> {variables.join(", ")}
        </div>
      )}

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          width: "12px",
          height: "12px",
          backgroundColor: colors.headerBg,
          border: `2px solid ${theme.colors.surface}`,
        }}
      />
    </div>
  );
};
