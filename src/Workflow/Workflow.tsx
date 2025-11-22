import React, { useState, useRef, useCallback, useEffect } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  Connection,
  Edge,
  Node,
  Panel, // Required for the top-right user menu
} from 'reactflow';
import 'reactflow/dist/style.css'; 
import { Box, Flex, Button, Input, HStack, Text, useToast } from '@chakra-ui/react'; 

// --- Local Imports ---
// Ensure these files exist in the same directory
import Sidebar from '../sidebar';
import GenericNode from './GenericNode';
import CustomEdge from './CustomEdge'; 
import { initialNodes, initialEdges, NODE_TYPES_CONFIG } from './Workflow.constants';
import PropertiesPanel from './PropertiesPanel';

// 1. Register Node Types
// We use a single 'GenericNode' that changes appearance based on data
const nodeTypes = {
  genericNode: GenericNode,
};

// 2. Register Edge Types 
// This is CRITICAL for the delete button (X) to appear on connections
const edgeTypes = {
  customEdge: CustomEdge,
};

// Key prefix for localStorage (simulating a database)
const FLOW_STORAGE_KEY = 'workflow-flow-';

const WorkflowContent = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  
  // React Flow State
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
  
  // UI State
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [userId, setUserId] = useState<string>('user_1');
  
  const toast = useToast();

  // --- EVENT LISTENER: Open Edit Panel ---
  // Listens for the custom event dispatched by GenericNode.tsx
  useEffect(() => {
    const handleEditNode = (e: any) => setEditingNodeId(e.detail.id);
    window.addEventListener('EDIT_NODE', handleEditNode);
    return () => window.removeEventListener('EDIT_NODE', handleEditNode);
  }, []);

  // --- CONNECTION HANDLER ---
  const onConnect = useCallback(
    (params: Connection) => {
      // CRITICAL: We force the type to 'customEdge' here. 
      // If we don't do this, it defaults to a standard line with no button.
      const newEdge = { ...params, type: 'customEdge', animated: true };
      setEdges((eds) => addEdge(newEdge, eds));
    },
    [setEdges]
  );

  // --- DRAG & DROP HANDLERS ---
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      const config = NODE_TYPES_CONFIG[type];

      if (typeof type === 'undefined' || !type || !config) return;

      // Calculate position relative to the canvas
      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: `${type}_${Date.now()}`,
        type: 'genericNode', // Always genericNode
        position,
        data: { 
          type: type, // The specific type (e.g., 'trigger_on_message') is stored in data
          label: config.label 
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  // --- NODE CLICK HANDLER (Center View) ---
  const onNodeClick = (event: React.MouseEvent, node: Node) => {
    reactFlowInstance.setCenter(
      node.position.x + 125, // Center X (approx half node width)
      node.position.y + 50,  // Center Y
      { zoom: 1, duration: 800 }
    );
  };

  // --- SAVE DATA FROM PANEL ---
  const onSaveNodeData = (id: string, newData: any) => {
     setNodes(nds => nds.map(n => n.id === id ? { ...n, data: newData } : n));
     setEditingNodeId(null);
  };

  // --- SAVE FLOW (Simulate DB) ---
  const onSaveFlow = useCallback(() => {
    if (reactFlowInstance) {
      const flow = reactFlowInstance.toObject();
      // Save to localStorage using the User ID as part of the key
      localStorage.setItem(FLOW_STORAGE_KEY + userId, JSON.stringify(flow));
      
      toast({
        title: 'Flow Saved',
        description: `Saved for User: ${userId}`,
        status: 'success',
        duration: 2000,
        isClosable: true,
        position: 'top',
      });
    }
  }, [reactFlowInstance, userId, toast]);

  // --- LOAD FLOW (Simulate DB) ---
  const onRestoreFlow = useCallback(() => {
    const flowStr = localStorage.getItem(FLOW_STORAGE_KEY + userId);

    if (flowStr) {
      const flow = JSON.parse(flowStr);
      const { x = 0, y = 0, zoom = 1 } = flow.viewport;
      
      setNodes(flow.nodes || []);
      setEdges(flow.edges || []);
      reactFlowInstance.setViewport({ x, y, zoom });
      
      toast({
        title: 'Flow Loaded',
        description: `Restored for User: ${userId}`,
        status: 'info',
        duration: 2000,
        isClosable: true,
        position: 'top',
      });
    } else {
      toast({
        title: 'No Data Found',
        description: `No flow found for User: ${userId}`,
        status: 'warning',
        duration: 2000,
        isClosable: true,
        position: 'top',
      });
    }
  }, [reactFlowInstance, userId, setNodes, setEdges, toast]);

  // --- CLEAR FLOW ---
  const onClearFlow = useCallback(() => {
      setNodes([]);
      setEdges([]);
  }, [setNodes, setEdges]);

  return (
    <Flex h="100vh" w="100vw">
      {/* LEFT SIDEBAR */}
      <Sidebar />
      
      {/* MAIN CANVAS AREA */}
      <Box flex="1" h="100%" ref={reactFlowWrapper} position="relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes} // Pass custom edge types here
          fitView
        >
          <Controls />
          <Background color="#aaa" gap={16} />
          <MiniMap 
            position="bottom-right" 
            nodeStrokeColor={(n) => NODE_TYPES_CONFIG[n.data.type]?.color || '#eee'}
            nodeColor={(n) => '#fff'}
          />

          {/* --- TOP RIGHT USER PANEL --- */}
          <Panel position="top-right">
            <Box bg="white" p={2} borderRadius="md" shadow="md" border="1px solid" borderColor="gray.200">
              <HStack spacing={2}>
                <Text fontSize="xs" fontWeight="bold" color="gray.500">USER:</Text>
                <Input 
                  size="sm" 
                  w="100px" 
                  value={userId} 
                  onChange={(e) => setUserId(e.target.value)} 
                  placeholder="User ID"
                  bg="white"
                />
                <Button size="sm" colorScheme="blue" onClick={onSaveFlow}>
                  Save
                </Button>
                <Button size="sm" variant="outline" onClick={onRestoreFlow}>
                  Load
                </Button>
                <Button size="sm" colorScheme="red" variant="ghost" onClick={onClearFlow}>
                  Clear
                </Button>
              </HStack>
            </Box>
          </Panel>
        </ReactFlow>

        {/* --- RIGHT SIDE EDIT PANEL (OVERLAY) --- */}
        {editingNodeId && (
          <PropertiesPanel 
            nodeId={editingNodeId} 
            nodes={nodes} 
            onSave={onSaveNodeData} 
            onClose={() => setEditingNodeId(null)} 
          />
        )}
      </Box>
    </Flex>
  );
};

export const Workflow = () => (
  <ReactFlowProvider>
    <WorkflowContent />
  </ReactFlowProvider>
);