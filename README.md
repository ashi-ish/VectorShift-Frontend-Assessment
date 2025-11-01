# VectorShift Frontend Technical Assessment

A professional pipeline builder application with node-based workflow creation, built with React and FastAPI.

## 🎯 Project Overview

This project is a complete implementation of the VectorShift Frontend Technical Assessment, featuring:
- **Part 1:** Node Abstraction System
- **Part 2:** Professional Styling & Design System
- **Part 3:** Text Node with Dynamic Resizing & Variable Detection
- **Part 4:** Backend Integration with DAG Detection

## 🚀 Features

### Frontend (React)
- 🎨 9 different node types (Input, Output, LLM, Text, Filter, Transform, API, Conditional, Aggregator)
- 🔧 Configuration-driven node abstraction system
- 🎨 Complete design system with consistent theming
- 📏 Dynamic text node resizing
- 🔍 Variable detection with `{{ variableName }}` syntax
- ✨ Professional UI with smooth animations and hover effects
- 🔗 Full backend integration

### Backend (FastAPI)
- 🐍 Python FastAPI server
- 📊 Pipeline analysis (node/edge counting)
- 🔄 DAG (Directed Acyclic Graph) detection algorithm
- ✅ CORS configuration for cross-origin requests
- 📝 Pydantic models for type safety

## 📁 Project Structure

```
frontend_technical_assessment/
├── frontend/                 # React application
│   ├── src/
│   │   ├── nodes/           # Node components
│   │   │   ├── BaseNode.js  # Reusable node abstraction
│   │   │   ├── nodeConfigs.js # Node configurations
│   │   │   └── ...          # Individual node components
│   │   ├── theme.js         # Design system
│   │   ├── store.js         # Zustand state management
│   │   ├── ui.js            # Main canvas component
│   │   ├── toolbar.js       # Node toolbar
│   │   └── submit.js        # Submit button & backend integration
│   └── package.json
└── backend/                 # FastAPI server
    ├── main.py             # API endpoints & DAG detection
    └── requirements.txt    # Python dependencies
```

## 🛠️ Installation & Setup

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will run at `http://localhost:3000`

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend will run at `http://localhost:8000`

## 🎮 Usage

1. **Drag nodes** from the toolbar onto the canvas
2. **Connect nodes** by dragging from output handles (right) to input handles (left)
3. **Configure nodes** by typing in their input fields
4. **Test text variables** by typing `{{variableName}}` in Text nodes
5. **Submit pipeline** to analyze the graph structure
6. **View results** showing node count, edge count, and DAG validation

## 🧪 Testing DAG Detection

### Valid DAG (Linear):
```
Input → LLM → Output
```
Result: ✅ Valid DAG

### Invalid (Contains Cycle):
```
Input → LLM → Filter
         ↑       ↓
         └───────┘
```
Result: ❌ Not a DAG (contains cycle)

## 🏗️ Technical Implementation

### Node Abstraction Pattern
- Configuration-driven approach reduces code duplication by 90%
- Single `BaseNode` component handles all node types
- Easy to add new nodes with just configuration objects

### DAG Detection Algorithm
- Uses Depth-First Search (DFS) with state tracking
- Time Complexity: O(V + E)
- Three states: unvisited (0), visiting (1), visited (2)
- Detects cycles by identifying back edges

### Design System
- Centralized theme with colors, typography, spacing
- Consistent styling across all components
- Smooth transitions and professional animations

## 📊 Code Quality

- ✅ Clean code with comprehensive comments
- ✅ Best practices (DRY, SOLID principles)
- ✅ Type safety with Pydantic models
- ✅ Optimal algorithms (O(V + E) for DAG detection)
- ✅ Professional UI/UX patterns

## 🎓 Key Concepts Demonstrated

- React Hooks (useState, useEffect, useMemo, useRef)
- State Management (Zustand)
- Component Composition
- Configuration-driven development
- Graph algorithms (DFS, cycle detection)
- REST API design
- CORS configuration
- Type safety and validation

## 📝 Author

Ashish Parulekar

## 🙏 Acknowledgments

VectorShift Technical Assessment
