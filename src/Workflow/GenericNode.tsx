import React, { memo } from 'react';
import { Handle, Position, NodeProps, NodeToolbar, useReactFlow } from 'reactflow';
import { Box, Flex, Text, Icon, IconButton, useColorModeValue, Badge, VStack, Divider } from '@chakra-ui/react';
import { EditIcon, CopyIcon, DeleteIcon } from '@chakra-ui/icons';
import { NODE_TYPES_CONFIG } from './Workflow.constants';

const GenericNode = ({ id, data, selected }: NodeProps) => {
  const { setNodes, getNode } = useReactFlow();
  
  const config = NODE_TYPES_CONFIG[data.type] || NODE_TYPES_CONFIG['action_send_text'];
  const IconComponent = config.icon;
  
  const bgColor = useColorModeValue('white', 'gray.700');
  const borderColor = selected ? 'blue.400' : 'gray.200';

  // --- ACTIONS ---
  const onDelete = () => {
    setNodes((nodes) => nodes.filter((n) => n.id !== id));
  };

  const onDuplicate = () => {
    const node = getNode(id);
    if (!node) return;
    
    const newNode = {
      ...node,
      id: `${node.data.type}_${Date.now()}`,
      position: { x: node.position.x + 50, y: node.position.y + 50 },
      selected: false,
    };
    setNodes((nds) => nds.concat(newNode));
  };

  const onEdit = () => {
    window.dispatchEvent(new CustomEvent('EDIT_NODE', { detail: { id } }));
  };

  return (
    <>
      {/* --- TOOLBAR --- */}
      <NodeToolbar isVisible={selected} position={Position.Top}>
        <Flex bg="white" boxShadow="md" borderRadius="md" p={1} gap={1}>
          <IconButton icon={<EditIcon />} aria-label="Edit" size="xs" onClick={onEdit} />
          <IconButton icon={<CopyIcon />} aria-label="Duplicate" size="xs" onClick={onDuplicate} />
          <IconButton icon={<DeleteIcon />} aria-label="Delete" size="xs" colorScheme="red" onClick={onDelete} />
        </Flex>
      </NodeToolbar>

      {/* --- NODE UI --- */}
      <Box
        w="280px" // Made slightly wider to fit content
        bg={bgColor}
        borderRadius="lg"
        boxShadow="md"
        border="2px solid"
        borderColor={borderColor}
        overflow="hidden"
      >
        {/* Header */}
        <Flex bg={config.color} p={2} align="center" gap={2} color="white">
          <Icon as={IconComponent} boxSize={4} />
          <Text fontSize="sm" fontWeight="bold" isTruncated>{config.label}</Text>
        </Flex>

        {/* Body: Loop through ALL fields to show preview */}
        <VStack align="stretch" p={3} spacing={2} divider={<Divider />}>
          
          {/* Always show the Node Label */}
          <Box>
            <Text fontSize="10px" fontWeight="bold" color="gray.400" letterSpacing="wide">LABEL</Text>
            <Text fontSize="sm" fontWeight="medium">{data.label || config.label}</Text>
          </Box>

          {/* Render All Configured Fields */}
          {config.fields.map((field: any) => {
            const value = data[field.name];
            
            // Skip if value is empty/null
            if (!value && value !== false) return null;

            return (
              <Box key={field.name}>
                <Text fontSize="10px" fontWeight="bold" color="gray.400" letterSpacing="wide">
                  {field.label.toUpperCase()}
                </Text>
                
                {/* Render Logic based on type */}
                {field.type === 'boolean' ? (
                  <Badge colorScheme={value ? 'green' : 'gray'}>
                    {value ? 'Enabled' : 'Disabled'}
                  </Badge>
                ) : field.type === 'tags' ? (
                  <Flex gap={1} flexWrap="wrap">
                    {Array.isArray(value) && value.map((tag: string) => (
                      <Badge key={tag} size="sm" variant="subtle" colorScheme="blue">{tag}</Badge>
                    ))}
                  </Flex>
                ) : (
                   <Text fontSize="xs" noOfLines={3} whiteSpace="pre-wrap">
                     {value.toString()}
                   </Text>
                )}
              </Box>
            );
          })}
          
          {/* Fallback if no data is set yet */}
          {Object.keys(data).filter(k => k !== 'type' && k !== 'label').length === 0 && (
             <Text fontSize="xs" color="gray.400" fontStyle="italic">No properties set</Text>
          )}

        </VStack>

        {/* --- HANDLES --- */}
        {config.type !== 'trigger' && (
          <Handle 
            type="target" 
            position={Position.Left} 
            style={{ width: '10px', height: '10px', background: '#A0AEC0' }} 
          />
        )}
        <Handle 
          type="source" 
          position={Position.Right} 
          style={{ width: '10px', height: '10px', background: '#3182CE' }} 
        />
      </Box>
    </>
  );
};

export default memo(GenericNode);