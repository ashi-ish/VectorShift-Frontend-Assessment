// submit.js
import { useState } from 'react';
import { useStore } from './store';
import { theme } from './theme';

export const SubmitButton = () => {
  const [isLoading, setIsLoading] = useState(false);
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      // Prepare pipeline data
      const pipelineData = {
        nodes: nodes.map(node => ({
          id: node.id,
          type: node.type,
          data: node.data || {}
        })),
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target
        }))
      };

      // Send to backend
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pipelineData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      // Display results in a custom alert
      showCustomAlert(result);

    } catch (error) {
      console.error('Error submitting pipeline:', error);
      alert(`Error: ${error.message}\n\nMake sure the backend is running on http://localhost:8000`);
    } finally {
      setIsLoading(false);
    }
  };

  const showCustomAlert = (result) => {
    const { num_nodes, num_edges, is_dag } = result;

    // Create custom modal
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      animation: fadeIn 0.2s ease;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
      background-color: ${theme.colors.surface};
      border-radius: ${theme.borderRadius.lg};
      padding: ${theme.spacing.xxl};
      max-width: 500px;
      box-shadow: ${theme.shadows.xl};
      animation: slideIn 0.3s ease;
    `;

    modalContent.innerHTML = `
      <style>
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      </style>
      <div style="text-align: center;">
        <div style="
          font-size: 48px;
          margin-bottom: ${theme.spacing.lg};
        ">${is_dag ? '✅' : '⚠️'}</div>
        
        <h2 style="
          font-size: ${theme.typography.fontSizeXl};
          font-weight: ${theme.typography.fontWeightBold};
          color: ${theme.colors.textPrimary};
          margin-bottom: ${theme.spacing.lg};
          font-family: ${theme.typography.fontFamily};
        ">Pipeline Analysis Results</h2>
        
        <div style="
          background-color: ${theme.colors.background};
          border-radius: ${theme.borderRadius.md};
          padding: ${theme.spacing.lg};
          margin-bottom: ${theme.spacing.lg};
        ">
          <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: ${theme.spacing.md} 0;
            border-bottom: 1px solid ${theme.colors.border};
          ">
            <span style="
              font-weight: ${theme.typography.fontWeightMedium};
              color: ${theme.colors.textSecondary};
              font-family: ${theme.typography.fontFamily};
            ">Number of Nodes:</span>
            <span style="
              font-weight: ${theme.typography.fontWeightBold};
              font-size: ${theme.typography.fontSizeLg};
              color: ${theme.colors.primary};
              font-family: ${theme.typography.fontFamily};
            ">${num_nodes}</span>
          </div>
          
          <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: ${theme.spacing.md} 0;
            border-bottom: 1px solid ${theme.colors.border};
          ">
            <span style="
              font-weight: ${theme.typography.fontWeightMedium};
              color: ${theme.colors.textSecondary};
              font-family: ${theme.typography.fontFamily};
            ">Number of Edges:</span>
            <span style="
              font-weight: ${theme.typography.fontWeightBold};
              font-size: ${theme.typography.fontSizeLg};
              color: ${theme.colors.secondary};
              font-family: ${theme.typography.fontFamily};
            ">${num_edges}</span>
          </div>
          
          <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: ${theme.spacing.md} 0;
          ">
            <span style="
              font-weight: ${theme.typography.fontWeightMedium};
              color: ${theme.colors.textSecondary};
              font-family: ${theme.typography.fontFamily};
            ">Is Valid DAG:</span>
            <span style="
              font-weight: ${theme.typography.fontWeightBold};
              font-size: ${theme.typography.fontSizeLg};
              color: ${is_dag ? theme.colors.success : theme.colors.error};
              font-family: ${theme.typography.fontFamily};
            ">${is_dag ? 'Yes ✓' : 'No ✗'}</span>
          </div>
        </div>
        
        <div style="
          padding: ${theme.spacing.md};
          background-color: ${is_dag ? theme.colors.success + '20' : theme.colors.warning + '20'};
          border-radius: ${theme.borderRadius.md};
          margin-bottom: ${theme.spacing.lg};
        ">
          <p style="
            margin: 0;
            font-size: ${theme.typography.fontSizeBase};
            color: ${theme.colors.textPrimary};
            font-family: ${theme.typography.fontFamily};
          ">
            ${is_dag 
              ? '✓ Your pipeline is valid! It forms a Directed Acyclic Graph with no circular dependencies.' 
              : '⚠ Your pipeline contains cycles! A valid pipeline must be a Directed Acyclic Graph (DAG).'}
          </p>
        </div>
        
        <button id="closeModal" style="
          padding: ${theme.spacing.md} ${theme.spacing.xl};
          font-size: ${theme.typography.fontSizeMd};
          font-weight: ${theme.typography.fontWeightBold};
          font-family: ${theme.typography.fontFamily};
          color: ${theme.colors.surface};
          background-color: ${theme.colors.primary};
          border: none;
          border-radius: ${theme.borderRadius.md};
          cursor: pointer;
          box-shadow: ${theme.shadows.md};
          transition: all ${theme.transitions.base};
          width: 100%;
        ">Close</button>
      </div>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Close button functionality
    const closeButton = document.getElementById('closeModal');
    closeButton.addEventListener('click', () => {
      document.body.removeChild(modal);
    });

    // Hover effects for close button
    closeButton.addEventListener('mouseenter', (e) => {
      e.target.style.backgroundColor = theme.colors.primaryHover;
      e.target.style.transform = 'translateY(-2px)';
      e.target.style.boxShadow = theme.shadows.lg;
    });

    closeButton.addEventListener('mouseleave', (e) => {
      e.target.style.backgroundColor = theme.colors.primary;
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = theme.shadows.md;
    });

    // Close on background click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });
  };

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderTop: `2px solid ${theme.colors.border}`,
    boxShadow: theme.shadows.sm,
  };

  const buttonStyle = {
    padding: `${theme.spacing.md} ${theme.spacing.xl}`,
    fontSize: theme.typography.fontSizeMd,
    fontWeight: theme.typography.fontWeightBold,
    fontFamily: theme.typography.fontFamily,
    color: theme.colors.surface,
    backgroundColor: isLoading ? theme.colors.textMuted : theme.colors.primary,
    border: 'none',
    borderRadius: theme.borderRadius.md,
    cursor: isLoading ? 'not-allowed' : 'pointer',
    boxShadow: theme.shadows.md,
    transition: `all ${theme.transitions.base}`,
    minWidth: '200px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
  };

  return (
    <div style={containerStyle}>
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        style={buttonStyle}
        onMouseEnter={(e) => {
          if (!isLoading) {
            e.target.style.backgroundColor = theme.colors.primaryHover;
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = theme.shadows.lg;
          }
        }}
        onMouseLeave={(e) => {
          if (!isLoading) {
            e.target.style.backgroundColor = theme.colors.primary;
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = theme.shadows.md;
          }
        }}
        onMouseDown={(e) => {
          if (!isLoading) {
            e.target.style.transform = 'translateY(0)';
          }
        }}
      >
        {isLoading ? (
          <>
            <span style={{
              display: 'inline-block',
              width: '16px',
              height: '16px',
              border: '2px solid rgba(255,255,255,0.3)',
              borderTopColor: 'white',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }}></span>
            <style>{`
              @keyframes spin {
                to { transform: rotate(360deg); }
              }
            `}</style>
            Analyzing...
          </>
        ) : (
          'Submit Pipeline'
        )}
      </button>
    </div>
  );
};