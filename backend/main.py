# main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI()

# CORS Configuration - Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request/Response Models
class Edge(BaseModel):
    """Edge model representing a connection between nodes"""
    source: str
    target: str
    id: str


class Node(BaseModel):
    """Node model representing a pipeline node"""
    id: str
    type: str
    data: Dict[str, Any] = {}


class PipelineData(BaseModel):
    """Pipeline data containing nodes and edges"""
    nodes: List[Node]
    edges: List[Edge]


class PipelineResponse(BaseModel):
    """Response model for pipeline analysis"""
    num_nodes: int
    num_edges: int
    is_dag: bool


@app.get('/')
def read_root():
    """Health check endpoint"""
    return {'Ping': 'Pong', 'status': 'Backend is running'}


@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineData) -> PipelineResponse:
    try:
        # Count nodes and edges
        num_nodes = len(pipeline.nodes)
        num_edges = len(pipeline.edges)
        
        # Check if the graph is a DAG
        is_dag = check_is_dag(pipeline.nodes, pipeline.edges)
        
        return PipelineResponse(
            num_nodes=num_nodes,
            num_edges=num_edges,
            is_dag=is_dag
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing pipeline: {str(e)}")


def check_is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    # Build adjacency list representation of the graph
    graph = {node.id: [] for node in nodes}
    for edge in edges:
        if edge.source in graph:
            graph[edge.source].append(edge.target)
    
    # State tracking: 0 = unvisited, 1 = visiting, 2 = visited
    state = {node.id: 0 for node in nodes}
    
    def has_cycle(node_id: str) -> bool:
        if state[node_id] == 1:  # Currently visiting - cycle detected!
            return True
        
        if state[node_id] == 2:  # Already visited - no cycle from this node
            return False
        
        # Mark as visiting
        state[node_id] = 1
        
        # Visit all neighbors
        for neighbor in graph.get(node_id, []):
            if neighbor in state and has_cycle(neighbor):
                return True
        
        # Mark as visited
        state[node_id] = 2
        return False
    
    # Check all nodes (handles disconnected components)
    for node in nodes:
        if state[node.id] == 0:  # Unvisited
            if has_cycle(node.id):
                return False  # Cycle found - not a DAG
    
    return True  # No cycles found - it's a DAG!
