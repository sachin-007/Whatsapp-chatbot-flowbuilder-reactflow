// import React, { useState, useEffect } from 'react';
// import { 
//   Box, Text, Input, Textarea, Select, Button, VStack, Flex, IconButton, 
//   Switch, FormControl, FormLabel, FormHelperText, Tag, TagLabel, TagCloseButton, Wrap, WrapItem
// } from '@chakra-ui/react';
// import { CloseIcon, AddIcon } from '@chakra-ui/icons';
// import { NODE_TYPES_CONFIG } from './Workflow.constants';
// import { Node } from 'reactflow';

// interface Props {
//   nodeId: string;
//   nodes: Node[];
//   onSave: (id: string, data: any) => void;
//   onClose: () => void;
// }

// const PropertiesPanel = ({ nodeId, nodes, onSave, onClose }: Props) => {
//   const node = nodes.find(n => n.id === nodeId);
//   const [formData, setFormData] = useState<any>({});
//   const [tagInput, setTagInput] = useState('');

//   const config = node ? NODE_TYPES_CONFIG[node.data.type] : null;

//   useEffect(() => {
//     if (node) setFormData(node.data);
//   }, [nodeId, node]);

//   if (!node || !config) return null;

//   const handleChange = (field: string, value: any) => {
//     setFormData((prev: any) => ({ ...prev, [field]: value }));
//   };

//   // --- Tag Logic ---
//   const handleAddTag = (fieldName: string) => {
//     if (!tagInput.trim()) return;
//     const currentTags = formData[fieldName] || [];
//     if (!currentTags.includes(tagInput)) {
//       handleChange(fieldName, [...currentTags, tagInput]);
//     }
//     setTagInput('');
//   };

//   const handleRemoveTag = (fieldName: string, tagToRemove: string) => {
//     const currentTags = formData[fieldName] || [];
//     handleChange(fieldName, currentTags.filter((t: string) => t !== tagToRemove));
//   };

//   const handleTagKeyDown = (e: React.KeyboardEvent, fieldName: string) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       handleAddTag(fieldName);
//     }
//   };

//   return (
//     <Box
//       position="absolute"
//       right={0}
//       top={0}
//       h="100%"
//       w="380px" // Slightly wider to accommodate the UI
//       bg="white"
//       borderLeft="1px solid"
//       borderColor="gray.200"
//       boxShadow="-2px 0 10px rgba(0,0,0,0.05)"
//       zIndex={10}
//       display="flex"
//       flexDirection="column"
//     >
//       {/* Header */}
//       <Flex align="center" justify="space-between" p={4} borderBottom="1px solid" borderColor="gray.100">
//         <Text fontWeight="bold" fontSize="md">Edit {config.label}</Text>
//         <Flex gap={2}>
//           <IconButton icon={<CloseIcon />} size="sm" variant="ghost" onClick={onClose} aria-label="Close" />
//         </Flex>
//       </Flex>

//       <VStack align="stretch" p={5} spacing={6} flex="1" overflowY="auto">
        
//         {/* Node Label */}
//         <FormControl>
//           <FormLabel fontSize="sm" fontWeight="bold">Node Label</FormLabel>
//           <Input 
//             value={formData.label || ''} 
//             onChange={(e) => handleChange('label', e.target.value)} 
//             borderRadius="md"
//           />
//         </FormControl>

//         {/* Dynamic Fields */}
//         {config.fields.map((field: any) => {
          
//           // --- BOOLEAN CARD STYLE (Matches Screenshot) ---
//           if (field.type === 'boolean') {
//             return (
//               <Box 
//                 key={field.name} 
//                 border="1px solid" 
//                 borderColor="gray.200" 
//                 borderRadius="lg" 
//                 p={4}
//               >
//                 <Flex justify="space-between" align="center">
//                   <Box pr={3}>
//                     <Text fontSize="sm" fontWeight="bold" mb={1}>{field.label}</Text>
//                     {field.description && (
//                       <Text fontSize="xs" color="gray.500" lineHeight="1.4">
//                         {field.description}
//                       </Text>
//                     )}
//                   </Box>
//                   <Switch 
//                     size="md" 
//                     colorScheme="orange"
//                     isChecked={formData[field.name] || false}
//                     onChange={(e) => handleChange(field.name, e.target.checked)}
//                   />
//                 </Flex>
//               </Box>
//             );
//           }

//           // --- STANDARD FIELDS ---
//           return (
//             <FormControl key={field.name}>
//               <FormLabel fontSize="sm" fontWeight="bold" mb={1}>
//                 {field.label}
//               </FormLabel>

//               {field.type === 'textarea' && (
//                 <Textarea 
//                   value={formData[field.name] || ''} 
//                   onChange={(e) => handleChange(field.name, e.target.value)}
//                   rows={3}
//                   borderRadius="md"
//                 />
//               )}

//               {field.type === 'select' && (
//                 <Select 
//                   value={formData[field.name] || field.defaultValue || ''} 
//                   onChange={(e) => handleChange(field.name, e.target.value)}
//                   borderRadius="md"
//                 >
//                    {field.options.map((opt: string) => (
//                      <option key={opt} value={opt}>{opt}</option>
//                    ))}
//                 </Select>
//               )}

//               {/* --- TAGS / SELECT2 STYLE INPUT --- */}
//               {field.type === 'tags' && (
//                 <Box>
//                    {/* Tag Display Area */}
//                    {formData[field.name] && formData[field.name].length > 0 && (
//                     <Wrap mb={3} spacing={2}>
//                       {formData[field.name].map((tag: string) => (
//                         <WrapItem key={tag}>
//                           <Tag size="md" borderRadius="full" variant="subtle" colorScheme="gray">
//                             <TagLabel>{tag}</TagLabel>
//                             <TagCloseButton onClick={() => handleRemoveTag(field.name, tag)} />
//                           </Tag>
//                         </WrapItem>
//                       ))}
//                     </Wrap>
//                   )}
                  
//                   {/* Input Area */}
//                   <Flex gap={2}>
//                     <Input 
//                       placeholder={field.placeholder}
//                       value={tagInput}
//                       onChange={(e) => setTagInput(e.target.value)}
//                       onKeyDown={(e) => handleTagKeyDown(e, field.name)}
//                       borderRadius="md"
//                     />
//                     <IconButton 
//                       aria-label="Add" 
//                       icon={<AddIcon />} 
//                       onClick={() => handleAddTag(field.name)}
//                     />
//                   </Flex>
//                 </Box>
//               )}

//               {(field.type === 'text' || field.type === 'number') && (
//                 <Input 
//                   type={field.type}
//                   maxLength={field.maxLength}
//                   value={formData[field.name] || ''} 
//                   onChange={(e) => handleChange(field.name, e.target.value)}
//                   borderRadius="md"
//                 />
//               )}

//               {field.helperText && (
//                 <FormHelperText fontSize="xs" color="gray.500" mt={2}>
//                   {field.helperText}
//                 </FormHelperText>
//               )}
//             </FormControl>
//           );
//         })}
//       </VStack>

//       {/* Footer */}
//       <Flex p={4} borderTop="1px solid" borderColor="gray.100" justify="flex-end" gap={3} bg="gray.50">
//          <Button variant="outline" onClick={onClose} bg="white">Cancel</Button>
//          <Button colorScheme="orange" onClick={() => onSave(nodeId, formData)}>Save</Button>
//       </Flex>
//     </Box>
//   );
// };

// export default PropertiesPanel;

import React, { useState, useEffect } from 'react';
import { 
  Box, Text, Input, Textarea, Select, Button, VStack, Flex, IconButton, 
  Switch, FormControl, FormLabel, FormHelperText, Tag, TagLabel, TagCloseButton, Wrap, WrapItem
} from '@chakra-ui/react';
import { CloseIcon, AddIcon } from '@chakra-ui/icons';
import { NODE_TYPES_CONFIG } from './Workflow.constants';
import { Node } from 'reactflow';

interface Props {
  nodeId: string;
  nodes: Node[];
  onSave: (id: string, data: any) => void;
  onClose: () => void;
}

const PropertiesPanel = ({ nodeId, nodes, onSave, onClose }: Props) => {
  const node = nodes.find(n => n.id === nodeId);
  const [formData, setFormData] = useState<any>({});
  const [tagInput, setTagInput] = useState('');

  const config = node ? NODE_TYPES_CONFIG[node.data.type] : null;

  useEffect(() => {
    if (node) setFormData(node.data);
  }, [nodeId, node]);

  if (!node || !config) return null;

  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleAddTag = (fieldName: string) => {
    if (!tagInput.trim()) return;
    const currentTags = formData[fieldName] || [];
    if (!currentTags.includes(tagInput)) {
      handleChange(fieldName, [...currentTags, tagInput]);
    }
    setTagInput('');
  };

  const handleRemoveTag = (fieldName: string, tagToRemove: string) => {
    const currentTags = formData[fieldName] || [];
    handleChange(fieldName, currentTags.filter((t: string) => t !== tagToRemove));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent, fieldName: string) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag(fieldName);
    }
  };

  return (
    <Box
      position="absolute" right={0} top={0} h="100%" w="380px" 
      bg="white" borderLeft="1px solid" borderColor="gray.200"
      boxShadow="-2px 0 10px rgba(0,0,0,0.05)" zIndex={10}
      display="flex" flexDirection="column"
    >
      <Flex align="center" justify="space-between" p={4} borderBottom="1px solid" borderColor="gray.100">
        <Text fontWeight="bold" fontSize="md">Edit {config.label}</Text>
        <IconButton icon={<CloseIcon />} size="sm" variant="ghost" onClick={onClose} aria-label="Close" />
      </Flex>

      <VStack align="stretch" p={5} spacing={6} flex="1" overflowY="auto">
        <FormControl>
          <FormLabel fontSize="sm" fontWeight="bold">Node Label</FormLabel>
          <Input 
            value={formData.label || ''} 
            onChange={(e) => handleChange('label', e.target.value)} 
            borderRadius="md"
          />
        </FormControl>

        {config.fields.map((field: any) => {
          // --- BOOLEAN CARD ---
          if (field.type === 'boolean') {
            return (
              <Box key={field.name} border="1px solid" borderColor="gray.200" borderRadius="lg" p={4}>
                <Flex justify="space-between" align="center">
                  <Box pr={3}>
                    <Text fontSize="sm" fontWeight="bold" mb={1}>{field.label}</Text>
                    {field.description && (
                      <Text fontSize="xs" color="gray.500" lineHeight="1.4">{field.description}</Text>
                    )}
                  </Box>
                  <Switch 
                    size="md" colorScheme="orange"
                    isChecked={formData[field.name] || false}
                    onChange={(e) => handleChange(field.name, e.target.checked)}
                  />
                </Flex>
              </Box>
            );
          }

          // --- TEXTAREA WITH DYNAMIC COLOR COUNTER ---
          if (field.type === 'textarea') {
            const currentText = formData[field.name] || '';
            const currentLength = currentText.length;
            const maxLength = field.maxLength || 1024;
            
            // Logic: If length reaches max, turn red. Otherwise green.
            const isLimitReached = currentLength >= maxLength;
            const countColor = isLimitReached ? "red.500" : "green.500";

            return (
              <FormControl key={field.name}>
                <FormLabel fontSize="sm" fontWeight="bold" mb={1} color="red.400">
                  {field.label}
                </FormLabel>
                <Box>
                  <Textarea 
                    value={currentText} 
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    rows={4}
                    maxLength={maxLength}
                    borderRadius="md"
                    borderColor="orange.400"
                    _hover={{ borderColor: 'orange.500' }}
                    _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
                  />
                  <Text 
                    fontSize="xs" 
                    color={countColor} // Apply dynamic color here
                    fontWeight={isLimitReached ? "bold" : "normal"}
                    textAlign="right" 
                    mt={1}
                  >
                    {currentLength}/{maxLength} characters used
                  </Text>
                </Box>
              </FormControl>
            );
          }

          // --- STANDARD FIELDS ---
          return (
            <FormControl key={field.name}>
              <FormLabel fontSize="sm" fontWeight="bold" mb={1}>{field.label}</FormLabel>

              {field.type === 'select' && (
                <Select 
                  value={formData[field.name] || field.defaultValue || ''} 
                  onChange={(e) => handleChange(field.name, e.target.value)}
                >
                   {field.options.map((opt: string) => (
                     <option key={opt} value={opt}>{opt}</option>
                   ))}
                </Select>
              )}

              {field.type === 'tags' && (
                <Box>
                   {formData[field.name] && formData[field.name].length > 0 && (
                    <Wrap mb={3} spacing={2}>
                      {formData[field.name].map((tag: string) => (
                        <WrapItem key={tag}>
                          <Tag size="md" borderRadius="full" variant="subtle" colorScheme="gray">
                            <TagLabel>{tag}</TagLabel>
                            <TagCloseButton onClick={() => handleRemoveTag(field.name, tag)} />
                          </Tag>
                        </WrapItem>
                      ))}
                    </Wrap>
                  )}
                  <Flex gap={2}>
                    <Input 
                      placeholder={field.placeholder}
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => handleTagKeyDown(e, field.name)}
                    />
                    <IconButton aria-label="Add" icon={<AddIcon />} onClick={() => handleAddTag(field.name)} />
                  </Flex>
                </Box>
              )}

              {(field.type === 'text' || field.type === 'number') && (
                <Input 
                  type={field.type}
                  maxLength={field.maxLength}
                  value={formData[field.name] || ''} 
                  onChange={(e) => handleChange(field.name, e.target.value)}
                />
              )}

              {field.helperText && (
                <FormHelperText fontSize="xs" color="gray.500" mt={2}>{field.helperText}</FormHelperText>
              )}
            </FormControl>
          );
        })}
      </VStack>

      <Flex p={4} borderTop="1px solid" borderColor="gray.100" justify="flex-end" gap={3} bg="gray.50">
         <Button variant="outline" onClick={onClose} bg="white">Cancel</Button>
         <Button colorScheme="orange" onClick={() => onSave(nodeId, formData)}>Save</Button>
      </Flex>
    </Box>
  );
};

export default PropertiesPanel;