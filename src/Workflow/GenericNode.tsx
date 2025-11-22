// import React, { memo } from 'react';
// import { Handle, Position, NodeProps, NodeToolbar, useReactFlow } from 'reactflow';
// import { Box, Flex, Text, Icon, IconButton, useColorModeValue, Badge, VStack, Divider } from '@chakra-ui/react';
// import { EditIcon, CopyIcon, DeleteIcon } from '@chakra-ui/icons';
// import { NODE_TYPES_CONFIG } from './Workflow.constants';

// const GenericNode = ({ id, data, selected }: NodeProps) => {
//   const { setNodes, getNode } = useReactFlow();
  
//   const config = NODE_TYPES_CONFIG[data.type] || NODE_TYPES_CONFIG['action_send_text'];
//   const IconComponent = config.icon;
  
//   const bgColor = useColorModeValue('white', 'gray.700');
//   const borderColor = selected ? 'blue.400' : 'gray.200';

//   // --- ACTIONS ---
//   const onDelete = () => {
//     setNodes((nodes) => nodes.filter((n) => n.id !== id));
//   };

//   const onDuplicate = () => {
//     const node = getNode(id);
//     if (!node) return;
    
//     const newNode = {
//       ...node,
//       id: `${node.data.type}_${Date.now()}`,
//       position: { x: node.position.x + 50, y: node.position.y + 50 },
//       selected: false,
//     };
//     setNodes((nds) => nds.concat(newNode));
//   };

//   const onEdit = () => {
//     window.dispatchEvent(new CustomEvent('EDIT_NODE', { detail: { id } }));
//   };

//   return (
//     <>
//       {/* --- TOOLBAR --- */}
//       <NodeToolbar isVisible={selected} position={Position.Top}>
//         <Flex bg="white" boxShadow="md" borderRadius="md" p={1} gap={1}>
//           <IconButton icon={<EditIcon />} aria-label="Edit" size="xs" onClick={onEdit} />
//           <IconButton icon={<CopyIcon />} aria-label="Duplicate" size="xs" onClick={onDuplicate} />
//           <IconButton icon={<DeleteIcon />} aria-label="Delete" size="xs" colorScheme="red" onClick={onDelete} />
//         </Flex>
//       </NodeToolbar>

//       {/* --- NODE UI --- */}
//       <Box
//         w="280px" // Made slightly wider to fit content
//         bg={bgColor}
//         borderRadius="lg"
//         boxShadow="md"
//         border="2px solid"
//         borderColor={borderColor}
//         overflow="hidden"
//       >
//         {/* Header */}
//         <Flex bg={config.color} p={2} align="center" gap={2} color="white">
//           <Icon as={IconComponent} boxSize={4} />
//           <Text fontSize="sm" fontWeight="bold" isTruncated>{config.label}</Text>
//         </Flex>

//         {/* Body: Loop through ALL fields to show preview */}
//         <VStack align="stretch" p={3} spacing={2} divider={<Divider />}>
          
//           {/* Always show the Node Label */}
//           <Box>
//             <Text fontSize="10px" fontWeight="bold" color="gray.400" letterSpacing="wide">LABEL</Text>
//             <Text fontSize="sm" fontWeight="medium">{data.label || config.label}</Text>
//           </Box>

//           {/* Render All Configured Fields */}
//           {config.fields.map((field: any) => {
//             const value = data[field.name];
            
//             // Skip if value is empty/null
//             if (!value && value !== false) return null;

//             return (
//               <Box key={field.name}>
//                 <Text fontSize="10px" fontWeight="bold" color="gray.400" letterSpacing="wide">
//                   {field.label.toUpperCase()}
//                 </Text>
                
//                 {/* Render Logic based on type */}
//                 {field.type === 'boolean' ? (
//                   <Badge colorScheme={value ? 'green' : 'gray'}>
//                     {value ? 'Enabled' : 'Disabled'}
//                   </Badge>
//                 ) : field.type === 'tags' ? (
//                   <Flex gap={1} flexWrap="wrap">
//                     {Array.isArray(value) && value.map((tag: string) => (
//                       <Badge key={tag} size="sm" variant="subtle" colorScheme="blue">{tag}</Badge>
//                     ))}
//                   </Flex>
//                 ) : (
//                    <Text fontSize="xs" noOfLines={3} whiteSpace="pre-wrap">
//                      {value.toString()}
//                    </Text>
//                 )}
//               </Box>
//             );
//           })}
          
//           {/* Fallback if no data is set yet */}
//           {Object.keys(data).filter(k => k !== 'type' && k !== 'label').length === 0 && (
//              <Text fontSize="xs" color="gray.400" fontStyle="italic">No properties set</Text>
//           )}

//         </VStack>

//         {/* --- HANDLES --- */}
//         {config.type !== 'trigger' && (
//           <Handle 
//             type="target" 
//             position={Position.Left} 
//             style={{ width: '10px', height: '10px', background: '#A0AEC0' }} 
//           />
//         )}
//         <Handle 
//           type="source" 
//           position={Position.Right} 
//           style={{ width: '10px', height: '10px', background: '#3182CE' }} 
//         />
//       </Box>
//     </>
//   );
// };

// export default memo(GenericNode);


import React, { memo } from 'react';
import { Handle, Position, NodeProps, NodeToolbar, useReactFlow } from 'reactflow';
import { Box, Flex, Text, Icon, IconButton, useColorModeValue, Badge, VStack, Divider, Image } from '@chakra-ui/react';
import { EditIcon, CopyIcon, DeleteIcon, AttachmentIcon } from '@chakra-ui/icons';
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

  // --- RENDER HELPERS ---
  const renderHeaderPreview = () => {
    if (data.headerType === 'Image' && data.imageUrl) {
      return (
        <Box h="100px" w="100%" bg="gray.100" borderRadius="md" overflow="hidden" mb={2} position="relative">
            <Image src={data.imageUrl} w="100%" h="100%" objectFit="cover" fallbackSrc="https://via.placeholder.com/280x100?text=Invalid+Image+URL" />
        </Box>
      );
    }
    if (data.headerType === 'Video' && data.videoUrl) {
      return (
        <Box p={2} bg="gray.100" borderRadius="md" mb={2} display="flex" alignItems="center" justifyContent="center">
          <Text fontSize="xs" fontWeight="bold">VIDEO HEADER</Text>
        </Box>
      );
    }
    if (data.headerType === 'Document' && data.documentUrl) {
       return (
        <Box p={2} bg="gray.100" borderRadius="md" mb={2} display="flex" alignItems="center" gap={2}>
          <AttachmentIcon w={3} h={3}/>
          <Text fontSize="xs" isTruncated>{data.documentUrl.split('/').pop()}</Text>
        </Box>
      );
    }
    if (data.headerType === 'Text' && data.headerText) {
      return <Text fontSize="sm" fontWeight="bold" mb={1}>{data.headerText}</Text>;
    }
    return null;
  };

  return (
    <>
      <NodeToolbar isVisible={selected} position={Position.Top}>
        <Flex bg="white" boxShadow="md" borderRadius="md" p={1} gap={1}>
          <IconButton icon={<EditIcon />} aria-label="Edit" size="xs" onClick={onEdit} />
          <IconButton icon={<CopyIcon />} aria-label="Duplicate" size="xs" onClick={onDuplicate} />
          <IconButton icon={<DeleteIcon />} aria-label="Delete" size="xs" colorScheme="red" onClick={onDelete} />
        </Flex>
      </NodeToolbar>

      <Box
        w="280px"
        bg={bgColor}
        borderRadius="lg"
        boxShadow="md"
        border="2px solid"
        borderColor={borderColor}
        overflow="hidden"
      >
        {/* Header Bar */}
        <Flex bg={config.color} p={2} align="center" gap={2} color="white">
          <Icon as={IconComponent} boxSize={4} />
          <Text fontSize="sm" fontWeight="bold" isTruncated>{config.label}</Text>
        </Flex>

        {/* Content Body */}
        <VStack align="stretch" p={3} spacing={2} divider={<Divider />}>
          
          {/* Label */}
          <Box>
            <Text fontSize="10px" fontWeight="bold" color="gray.400" letterSpacing="wide">LABEL</Text>
            <Text fontSize="sm" fontWeight="medium">{data.label || config.label}</Text>
          </Box>

          {/* Special Preview for Button Node */}
          {data.type === 'action_send_button' ? (
             <Box>
                <Text fontSize="10px" fontWeight="bold" color="gray.400" letterSpacing="wide" mb={1}>PREVIEW</Text>
                
                {renderHeaderPreview()}

                {/* Body Text */}
                <Text fontSize="sm" whiteSpace="pre-wrap" mb={3}>
                  {data.bodyText || data.text || 'No body text set...'}
                </Text>

                {/* Buttons List Preview & Handles */}
                <VStack spacing={2} align="stretch" mt={2}>
                  {data.buttons && data.buttons.map((btn: any, idx: number) => (
                    <Box 
                      key={btn.id || idx} 
                      bg="gray.50" 
                      p={2} 
                      borderRadius="md" 
                      border="1px solid" 
                      borderColor="gray.200" 
                      position="relative"
                      textAlign="center"
                    >
                      <Text fontSize="xs" fontWeight="bold" color="blue.600">{btn.title || 'Button'}</Text>
                      {/* CRITICAL: Individual Source Handles for each button 
                         The id MUST be unique for edges to connect properly
                      */}
                      <Handle
                        type="source"
                        position={Position.Right}
                        id={`handle-${btn.id || idx}`} // e.g. handle-btn_12345
                        style={{ 
                          top: '50%', 
                          right: '-12px', // Pull it out slightly
                          background: '#3182CE',
                          width: '10px',
                          height: '10px'
                        }}
                      />
                    </Box>
                  ))}
                  {(!data.buttons || data.buttons.length === 0) && (
                    <Text fontSize="xs" color="gray.400" fontStyle="italic">No buttons added</Text>
                  )}
                </VStack>
             </Box>
          ) : (
             /* Standard Fields Render for other nodes */
             config.fields.map((field: any) => {
              const value = data[field.name];
              if (!value && value !== false) return null;
              if (field.type === 'button_repeater') return null; // Handled specially above

              return (
                <Box key={field.name}>
                  <Text fontSize="10px" fontWeight="bold" color="gray.400" letterSpacing="wide">
                    {field.label.toUpperCase()}
                  </Text>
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
            })
          )}

        </VStack>

        {/* --- MAIN INPUT HANDLE (Left) --- */}
        {config.type !== 'trigger' && (
          <Handle 
            type="target" 
            position={Position.Left} 
            style={{ width: '10px', height: '10px', background: '#A0AEC0' }} 
          />
        )}
        
        {/* --- DEFAULT OUTPUT HANDLE (Right) --- 
            Only show this if it's NOT a button node, OR if you want a 'fallthrough' path.
            Usually button nodes only exit via buttons. We hide the default handle for button nodes.
        */}
        {data.type !== 'action_send_button' && (
          <Handle 
            type="source" 
            position={Position.Right} 
            style={{ width: '10px', height: '10px', background: '#3182CE' }} 
          />
        )}
      </Box>
    </>
  );
};

export default memo(GenericNode);