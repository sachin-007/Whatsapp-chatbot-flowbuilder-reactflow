import React from 'react';
import { Box, Text, VStack, Icon, Flex } from '@chakra-ui/react';
import { NODE_TYPES_CONFIG } from './Workflow/Workflow.constants';

const Sidebar = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <Box w="250px" h="100%" bg="white" borderRight="1px solid" borderColor="gray.200" p={4} overflowY="auto">
      <Text fontSize="lg" fontWeight="bold" mb={4}>Workflow Nodes</Text>

      <VStack align="stretch" spacing={4}>
        
        {/* Triggers Section */}
        <Box>
          <Text fontSize="xs" fontWeight="bold" color="gray.400" mb={2}>TRIGGERS</Text>
          <Flex
            draggable
            onDragStart={(e) => onDragStart(e, 'trigger_on_message')}
            p={3}
            bg="white"
            border="1px solid"
            borderColor="gray.200"
            borderRadius="md"
            cursor="grab"
            align="center"
            gap={3}
            _hover={{ borderColor: 'blue.400', shadow: 'sm' }}
          >
             <Icon as={NODE_TYPES_CONFIG['trigger_on_message'].icon} color={NODE_TYPES_CONFIG['trigger_on_message'].color} />
             <Text fontSize="sm">On Message</Text>
          </Flex>
        </Box>

        {/* Actions Section */}
        <Box>
          <Text fontSize="xs" fontWeight="bold" color="gray.400" mb={2}>ACTIONS</Text>
          <VStack align="stretch" spacing={2}>
            {Object.entries(NODE_TYPES_CONFIG).map(([key, config]: [string, any]) => {
               if (config.type === 'trigger') return null;
               return (
                <Flex
                  key={key}
                  draggable
                  onDragStart={(e) => onDragStart(e, key)}
                  p={3}
                  bg="white"
                  border="1px solid"
                  borderColor="gray.200"
                  borderRadius="md"
                  cursor="grab"
                  align="center"
                  gap={3}
                  _hover={{ borderColor: 'blue.400', shadow: 'sm' }}
                >
                   <Icon as={config.icon} color={config.color} />
                   <Text fontSize="sm">{config.label}</Text>
                </Flex>
               );
            })}
          </VStack>
        </Box>

      </VStack>
    </Box>
  );
};

export default Sidebar;