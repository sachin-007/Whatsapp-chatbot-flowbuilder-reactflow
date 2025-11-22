// // import React, { useState, useEffect } from 'react';
// // import { 
// //   Box, Text, Input, Textarea, Select, Button, VStack, Flex, IconButton, 
// //   Switch, FormControl, FormLabel, FormHelperText, Tag, TagLabel, TagCloseButton, Wrap, WrapItem
// // } from '@chakra-ui/react';
// // import { CloseIcon, AddIcon } from '@chakra-ui/icons';
// // import { NODE_TYPES_CONFIG } from './Workflow.constants';
// // import { Node } from 'reactflow';

// // interface Props {
// //   nodeId: string;
// //   nodes: Node[];
// //   onSave: (id: string, data: any) => void;
// //   onClose: () => void;
// // }

// // const PropertiesPanel = ({ nodeId, nodes, onSave, onClose }: Props) => {
// //   const node = nodes.find(n => n.id === nodeId);
// //   const [formData, setFormData] = useState<any>({});
// //   const [tagInput, setTagInput] = useState('');

// //   const config = node ? NODE_TYPES_CONFIG[node.data.type] : null;

// //   useEffect(() => {
// //     if (node) setFormData(node.data);
// //   }, [nodeId, node]);

// //   if (!node || !config) return null;

// //   const handleChange = (field: string, value: any) => {
// //     setFormData((prev: any) => ({ ...prev, [field]: value }));
// //   };

// //   // --- Tag Logic ---
// //   const handleAddTag = (fieldName: string) => {
// //     if (!tagInput.trim()) return;
// //     const currentTags = formData[fieldName] || [];
// //     if (!currentTags.includes(tagInput)) {
// //       handleChange(fieldName, [...currentTags, tagInput]);
// //     }
// //     setTagInput('');
// //   };

// //   const handleRemoveTag = (fieldName: string, tagToRemove: string) => {
// //     const currentTags = formData[fieldName] || [];
// //     handleChange(fieldName, currentTags.filter((t: string) => t !== tagToRemove));
// //   };

// //   const handleTagKeyDown = (e: React.KeyboardEvent, fieldName: string) => {
// //     if (e.key === 'Enter') {
// //       e.preventDefault();
// //       handleAddTag(fieldName);
// //     }
// //   };

// //   return (
// //     <Box
// //       position="absolute"
// //       right={0}
// //       top={0}
// //       h="100%"
// //       w="380px" // Slightly wider to accommodate the UI
// //       bg="white"
// //       borderLeft="1px solid"
// //       borderColor="gray.200"
// //       boxShadow="-2px 0 10px rgba(0,0,0,0.05)"
// //       zIndex={10}
// //       display="flex"
// //       flexDirection="column"
// //     >
// //       {/* Header */}
// //       <Flex align="center" justify="space-between" p={4} borderBottom="1px solid" borderColor="gray.100">
// //         <Text fontWeight="bold" fontSize="md">Edit {config.label}</Text>
// //         <Flex gap={2}>
// //           <IconButton icon={<CloseIcon />} size="sm" variant="ghost" onClick={onClose} aria-label="Close" />
// //         </Flex>
// //       </Flex>

// //       <VStack align="stretch" p={5} spacing={6} flex="1" overflowY="auto">
        
// //         {/* Node Label */}
// //         <FormControl>
// //           <FormLabel fontSize="sm" fontWeight="bold">Node Label</FormLabel>
// //           <Input 
// //             value={formData.label || ''} 
// //             onChange={(e) => handleChange('label', e.target.value)} 
// //             borderRadius="md"
// //           />
// //         </FormControl>

// //         {/* Dynamic Fields */}
// //         {config.fields.map((field: any) => {
          
// //           // --- BOOLEAN CARD STYLE (Matches Screenshot) ---
// //           if (field.type === 'boolean') {
// //             return (
// //               <Box 
// //                 key={field.name} 
// //                 border="1px solid" 
// //                 borderColor="gray.200" 
// //                 borderRadius="lg" 
// //                 p={4}
// //               >
// //                 <Flex justify="space-between" align="center">
// //                   <Box pr={3}>
// //                     <Text fontSize="sm" fontWeight="bold" mb={1}>{field.label}</Text>
// //                     {field.description && (
// //                       <Text fontSize="xs" color="gray.500" lineHeight="1.4">
// //                         {field.description}
// //                       </Text>
// //                     )}
// //                   </Box>
// //                   <Switch 
// //                     size="md" 
// //                     colorScheme="orange"
// //                     isChecked={formData[field.name] || false}
// //                     onChange={(e) => handleChange(field.name, e.target.checked)}
// //                   />
// //                 </Flex>
// //               </Box>
// //             );
// //           }

// //           // --- STANDARD FIELDS ---
// //           return (
// //             <FormControl key={field.name}>
// //               <FormLabel fontSize="sm" fontWeight="bold" mb={1}>
// //                 {field.label}
// //               </FormLabel>

// //               {field.type === 'textarea' && (
// //                 <Textarea 
// //                   value={formData[field.name] || ''} 
// //                   onChange={(e) => handleChange(field.name, e.target.value)}
// //                   rows={3}
// //                   borderRadius="md"
// //                 />
// //               )}

// //               {field.type === 'select' && (
// //                 <Select 
// //                   value={formData[field.name] || field.defaultValue || ''} 
// //                   onChange={(e) => handleChange(field.name, e.target.value)}
// //                   borderRadius="md"
// //                 >
// //                    {field.options.map((opt: string) => (
// //                      <option key={opt} value={opt}>{opt}</option>
// //                    ))}
// //                 </Select>
// //               )}

// //               {/* --- TAGS / SELECT2 STYLE INPUT --- */}
// //               {field.type === 'tags' && (
// //                 <Box>
// //                    {/* Tag Display Area */}
// //                    {formData[field.name] && formData[field.name].length > 0 && (
// //                     <Wrap mb={3} spacing={2}>
// //                       {formData[field.name].map((tag: string) => (
// //                         <WrapItem key={tag}>
// //                           <Tag size="md" borderRadius="full" variant="subtle" colorScheme="gray">
// //                             <TagLabel>{tag}</TagLabel>
// //                             <TagCloseButton onClick={() => handleRemoveTag(field.name, tag)} />
// //                           </Tag>
// //                         </WrapItem>
// //                       ))}
// //                     </Wrap>
// //                   )}
                  
// //                   {/* Input Area */}
// //                   <Flex gap={2}>
// //                     <Input 
// //                       placeholder={field.placeholder}
// //                       value={tagInput}
// //                       onChange={(e) => setTagInput(e.target.value)}
// //                       onKeyDown={(e) => handleTagKeyDown(e, field.name)}
// //                       borderRadius="md"
// //                     />
// //                     <IconButton 
// //                       aria-label="Add" 
// //                       icon={<AddIcon />} 
// //                       onClick={() => handleAddTag(field.name)}
// //                     />
// //                   </Flex>
// //                 </Box>
// //               )}

// //               {(field.type === 'text' || field.type === 'number') && (
// //                 <Input 
// //                   type={field.type}
// //                   maxLength={field.maxLength}
// //                   value={formData[field.name] || ''} 
// //                   onChange={(e) => handleChange(field.name, e.target.value)}
// //                   borderRadius="md"
// //                 />
// //               )}

// //               {field.helperText && (
// //                 <FormHelperText fontSize="xs" color="gray.500" mt={2}>
// //                   {field.helperText}
// //                 </FormHelperText>
// //               )}
// //             </FormControl>
// //           );
// //         })}
// //       </VStack>

// //       {/* Footer */}
// //       <Flex p={4} borderTop="1px solid" borderColor="gray.100" justify="flex-end" gap={3} bg="gray.50">
// //          <Button variant="outline" onClick={onClose} bg="white">Cancel</Button>
// //          <Button colorScheme="orange" onClick={() => onSave(nodeId, formData)}>Save</Button>
// //       </Flex>
// //     </Box>
// //   );
// // };

// // export default PropertiesPanel;

// // import React, { useState, useEffect } from 'react';
// // import { 
// //   Box, Text, Input, Textarea, Select, Button, VStack, Flex, IconButton, 
// //   Switch, FormControl, FormLabel, FormHelperText, Tag, TagLabel, TagCloseButton, Wrap, WrapItem
// // } from '@chakra-ui/react';
// // import { CloseIcon, AddIcon } from '@chakra-ui/icons';
// // import { NODE_TYPES_CONFIG } from './Workflow.constants';
// // import { Node } from 'reactflow';

// // interface Props {
// //   nodeId: string;
// //   nodes: Node[];
// //   onSave: (id: string, data: any) => void;
// //   onClose: () => void;
// // }

// // const PropertiesPanel = ({ nodeId, nodes, onSave, onClose }: Props) => {
// //   const node = nodes.find(n => n.id === nodeId);
// //   const [formData, setFormData] = useState<any>({});
// //   const [tagInput, setTagInput] = useState('');

// //   const config = node ? NODE_TYPES_CONFIG[node.data.type] : null;

// //   useEffect(() => {
// //     if (node) setFormData(node.data);
// //   }, [nodeId, node]);

// //   if (!node || !config) return null;

// //   const handleChange = (field: string, value: any) => {
// //     setFormData((prev: any) => ({ ...prev, [field]: value }));
// //   };

// //   const handleAddTag = (fieldName: string) => {
// //     if (!tagInput.trim()) return;
// //     const currentTags = formData[fieldName] || [];
// //     if (!currentTags.includes(tagInput)) {
// //       handleChange(fieldName, [...currentTags, tagInput]);
// //     }
// //     setTagInput('');
// //   };

// //   const handleRemoveTag = (fieldName: string, tagToRemove: string) => {
// //     const currentTags = formData[fieldName] || [];
// //     handleChange(fieldName, currentTags.filter((t: string) => t !== tagToRemove));
// //   };

// //   const handleTagKeyDown = (e: React.KeyboardEvent, fieldName: string) => {
// //     if (e.key === 'Enter') {
// //       e.preventDefault();
// //       handleAddTag(fieldName);
// //     }
// //   };

// //   return (
// //     <Box
// //       position="absolute" right={0} top={0} h="100%" w="380px" 
// //       bg="white" borderLeft="1px solid" borderColor="gray.200"
// //       boxShadow="-2px 0 10px rgba(0,0,0,0.05)" zIndex={10}
// //       display="flex" flexDirection="column"
// //     >
// //       <Flex align="center" justify="space-between" p={4} borderBottom="1px solid" borderColor="gray.100">
// //         <Text fontWeight="bold" fontSize="md">Edit {config.label}</Text>
// //         <IconButton icon={<CloseIcon />} size="sm" variant="ghost" onClick={onClose} aria-label="Close" />
// //       </Flex>

// //       <VStack align="stretch" p={5} spacing={6} flex="1" overflowY="auto">
// //         <FormControl>
// //           <FormLabel fontSize="sm" fontWeight="bold">Node Label</FormLabel>
// //           <Input 
// //             value={formData.label || ''} 
// //             onChange={(e) => handleChange('label', e.target.value)} 
// //             borderRadius="md"
// //           />
// //         </FormControl>

// //         {config.fields.map((field: any) => {
// //           // --- BOOLEAN CARD ---
// //           if (field.type === 'boolean') {
// //             return (
// //               <Box key={field.name} border="1px solid" borderColor="gray.200" borderRadius="lg" p={4}>
// //                 <Flex justify="space-between" align="center">
// //                   <Box pr={3}>
// //                     <Text fontSize="sm" fontWeight="bold" mb={1}>{field.label}</Text>
// //                     {field.description && (
// //                       <Text fontSize="xs" color="gray.500" lineHeight="1.4">{field.description}</Text>
// //                     )}
// //                   </Box>
// //                   <Switch 
// //                     size="md" colorScheme="orange"
// //                     isChecked={formData[field.name] || false}
// //                     onChange={(e) => handleChange(field.name, e.target.checked)}
// //                   />
// //                 </Flex>
// //               </Box>
// //             );
// //           }

// //           // --- TEXTAREA WITH DYNAMIC COLOR COUNTER ---
// //           if (field.type === 'textarea') {
// //             const currentText = formData[field.name] || '';
// //             const currentLength = currentText.length;
// //             const maxLength = field.maxLength || 1024;
            
// //             // Logic: If length reaches max, turn red. Otherwise green.
// //             const isLimitReached = currentLength >= maxLength;
// //             const countColor = isLimitReached ? "red.500" : "green.500";

// //             return (
// //               <FormControl key={field.name}>
// //                 <FormLabel fontSize="sm" fontWeight="bold" mb={1} color="red.400">
// //                   {field.label}
// //                 </FormLabel>
// //                 <Box>
// //                   <Textarea 
// //                     value={currentText} 
// //                     onChange={(e) => handleChange(field.name, e.target.value)}
// //                     rows={4}
// //                     maxLength={maxLength}
// //                     borderRadius="md"
// //                     borderColor="orange.400"
// //                     _hover={{ borderColor: 'orange.500' }}
// //                     _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
// //                   />
// //                   <Text 
// //                     fontSize="xs" 
// //                     color={countColor} // Apply dynamic color here
// //                     fontWeight={isLimitReached ? "bold" : "normal"}
// //                     textAlign="right" 
// //                     mt={1}
// //                   >
// //                     {currentLength}/{maxLength} characters used
// //                   </Text>
// //                 </Box>
// //               </FormControl>
// //             );
// //           }

// //           // --- STANDARD FIELDS ---
// //           return (
// //             <FormControl key={field.name}>
// //               <FormLabel fontSize="sm" fontWeight="bold" mb={1}>{field.label}</FormLabel>

// //               {field.type === 'select' && (
// //                 <Select 
// //                   value={formData[field.name] || field.defaultValue || ''} 
// //                   onChange={(e) => handleChange(field.name, e.target.value)}
// //                 >
// //                    {field.options.map((opt: string) => (
// //                      <option key={opt} value={opt}>{opt}</option>
// //                    ))}
// //                 </Select>
// //               )}

// //               {field.type === 'tags' && (
// //                 <Box>
// //                    {formData[field.name] && formData[field.name].length > 0 && (
// //                     <Wrap mb={3} spacing={2}>
// //                       {formData[field.name].map((tag: string) => (
// //                         <WrapItem key={tag}>
// //                           <Tag size="md" borderRadius="full" variant="subtle" colorScheme="gray">
// //                             <TagLabel>{tag}</TagLabel>
// //                             <TagCloseButton onClick={() => handleRemoveTag(field.name, tag)} />
// //                           </Tag>
// //                         </WrapItem>
// //                       ))}
// //                     </Wrap>
// //                   )}
// //                   <Flex gap={2}>
// //                     <Input 
// //                       placeholder={field.placeholder}
// //                       value={tagInput}
// //                       onChange={(e) => setTagInput(e.target.value)}
// //                       onKeyDown={(e) => handleTagKeyDown(e, field.name)}
// //                     />
// //                     <IconButton aria-label="Add" icon={<AddIcon />} onClick={() => handleAddTag(field.name)} />
// //                   </Flex>
// //                 </Box>
// //               )}

// //               {(field.type === 'text' || field.type === 'number') && (
// //                 <Input 
// //                   type={field.type}
// //                   maxLength={field.maxLength}
// //                   value={formData[field.name] || ''} 
// //                   onChange={(e) => handleChange(field.name, e.target.value)}
// //                 />
// //               )}

// //               {field.helperText && (
// //                 <FormHelperText fontSize="xs" color="gray.500" mt={2}>{field.helperText}</FormHelperText>
// //               )}
// //             </FormControl>
// //           );
// //         })}
// //       </VStack>

// //       <Flex p={4} borderTop="1px solid" borderColor="gray.100" justify="flex-end" gap={3} bg="gray.50">
// //          <Button variant="outline" onClick={onClose} bg="white">Cancel</Button>
// //          <Button colorScheme="orange" onClick={() => onSave(nodeId, formData)}>Save</Button>
// //       </Flex>
// //     </Box>
// //   );
// // };

// // export default PropertiesPanel;

// import React, { useState, useEffect } from 'react';
// import { 
//   Box, Text, Input, Textarea, Select, Button, VStack, Flex, IconButton, 
//   Switch, FormControl, FormLabel, FormHelperText, Tag, TagLabel, TagCloseButton, Wrap, WrapItem,
//   InputGroup, InputRightElement
// } from '@chakra-ui/react';
// import { CloseIcon, AddIcon, DeleteIcon } from '@chakra-ui/icons';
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

//   // --- Button Repeater Logic ---
//   const handleAddButton = () => {
//     const buttons = formData.buttons || [];
//     if (buttons.length < 3) {
//       handleChange('buttons', [...buttons, { id: `btn_${Date.now()}`, title: '' }]);
//     }
//   };

//   const handleRemoveButton = (index: number) => {
//     const buttons = formData.buttons || [];
//     const newButtons = [...buttons];
//     newButtons.splice(index, 1);
//     handleChange('buttons', newButtons);
//   };

//   const handleButtonTitleChange = (index: number, val: string) => {
//     const buttons = formData.buttons || [];
//     const newButtons = [...buttons];
//     newButtons[index] = { ...newButtons[index], title: val };
//     handleChange('buttons', newButtons);
//   };

//   // --- Tags Logic ---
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

//   // --- Validation Helpers ---
//   const isValidUrl = (url: string, type: 'image' | 'video' | 'document') => {
//     if (!url) return true; // Empty is valid until typed (or use required)
//     // Simple regex for extensions - Backend does real validation
//     if (type === 'image') return /\.(jpg|jpeg|png|gif|webp)$/i.test(url);
//     if (type === 'video') return /\.(mp4|3gp|mov|avi)$/i.test(url);
//     if (type === 'document') return /\.(pdf|doc|docx|ppt|pptx|xls|xlsx)$/i.test(url);
//     return true;
//   };

//   return (
//     <Box
//       position="absolute" right={0} top={0} h="100%" w="380px" 
//       bg="white" borderLeft="1px solid" borderColor="gray.200"
//       boxShadow="-2px 0 10px rgba(0,0,0,0.05)" zIndex={10}
//       display="flex" flexDirection="column"
//     >
//       <Flex align="center" justify="space-between" p={4} borderBottom="1px solid" borderColor="gray.100">
//         <Text fontWeight="bold" fontSize="md">Edit {config.label}</Text>
//         <IconButton icon={<CloseIcon />} size="sm" variant="ghost" onClick={onClose} aria-label="Close" />
//       </Flex>

//       <VStack align="stretch" p={5} spacing={6} flex="1" overflowY="auto">
//         <FormControl>
//           <FormLabel fontSize="sm" fontWeight="bold">Node Label</FormLabel>
//           <Input 
//             value={formData.label || ''} 
//             onChange={(e) => handleChange('label', e.target.value)} 
//             borderRadius="md"
//           />
//         </FormControl>

//         {config.fields.map((field: any) => {
          
//           // --- CONDITIONAL VISIBILITY FOR HEADER FIELDS ---
//           const currentHeaderType = formData.headerType || 'None';
          
//           if (field.name === 'headerText' && currentHeaderType !== 'Text') return null;
//           if (field.name === 'imageUrl' && currentHeaderType !== 'Image') return null;
//           if (field.name === 'videoUrl' && currentHeaderType !== 'Video') return null;
//           if (field.name === 'documentUrl' && currentHeaderType !== 'Document') return null;

//           // --- URL VALIDATION LOGIC ---
//           let isInvalid = false;
//           if (field.name === 'imageUrl') isInvalid = !isValidUrl(formData.imageUrl, 'image');
//           if (field.name === 'videoUrl') isInvalid = !isValidUrl(formData.videoUrl, 'video');
//           if (field.name === 'documentUrl') isInvalid = !isValidUrl(formData.documentUrl, 'document');

//           // --- BUTTON REPEATER ---
//           if (field.type === 'button_repeater') {
//             const buttons = formData.buttons || [];
//             return (
//               <Box key={field.name}>
//                 <FormLabel fontSize="sm" fontWeight="bold" mb={2}>{field.label}</FormLabel>
//                 <VStack align="stretch" spacing={2}>
//                   {buttons.map((btn: any, index: number) => (
//                     <InputGroup key={index} size="sm">
//                       <Input 
//                         placeholder={`Button ${index + 1}`}
//                         value={btn.title}
//                         maxLength={field.itemMaxLength}
//                         onChange={(e) => handleButtonTitleChange(index, e.target.value)}
//                       />
//                       <InputRightElement>
//                         <IconButton 
//                           aria-label="Remove" 
//                           icon={<DeleteIcon />} 
//                           size="xs" variant="ghost" colorScheme="red"
//                           onClick={() => handleRemoveButton(index)}
//                         />
//                       </InputRightElement>
//                     </InputGroup>
//                   ))}
//                   {buttons.length < field.maxItems && (
//                     <Button size="sm" leftIcon={<AddIcon />} onClick={handleAddButton} variant="outline" borderStyle="dashed">
//                       Add Button
//                     </Button>
//                   )}
//                 </VStack>
//               </Box>
//             );
//           }

//           // --- TEXTAREA ---
//           if (field.type === 'textarea') {
//             const currentLength = (formData[field.name] || '').length;
//             const remaining = field.maxLength ? field.maxLength - currentLength : 0;
//             const isLimit = remaining <= 0;

//             return (
//               <FormControl key={field.name}>
//                 <FormLabel fontSize="sm" fontWeight="bold" mb={1} color={field.name === 'text' || field.name === 'bodyText' ? "red.400" : "gray.700"}>
//                   {field.label}
//                 </FormLabel>
//                 <Box>
//                   <Textarea 
//                     value={formData[field.name] || ''} 
//                     onChange={(e) => handleChange(field.name, e.target.value)}
//                     rows={4}
//                     maxLength={field.maxLength}
//                     borderRadius="md"
//                     borderColor="orange.400"
//                     _focus={{ borderColor: 'orange.500', boxShadow: '0 0 0 1px var(--chakra-colors-orange-500)' }}
//                   />
//                   {field.maxLength && (
//                     <Text fontSize="xs" color={isLimit ? "red.500" : "green.500"} textAlign="right" mt={1} fontWeight="medium">
//                       {remaining} characters left
//                     </Text>
//                   )}
//                 </Box>
//               </FormControl>
//             );
//           }

//           // --- SELECT ---
//           if (field.type === 'select') {
//             return (
//               <FormControl key={field.name}>
//                 <FormLabel fontSize="sm" fontWeight="bold" mb={1}>{field.label}</FormLabel>
//                 <Select 
//                   value={formData[field.name] || field.defaultValue || ''} 
//                   onChange={(e) => handleChange(field.name, e.target.value)}
//                 >
//                    {field.options.map((opt: string) => (
//                      <option key={opt} value={opt}>{opt}</option>
//                    ))}
//                 </Select>
//               </FormControl>
//             );
//           }

//           // --- TEXT INPUTS (with Validation) ---
//           if (field.type === 'text' && field.name !== 'keywords') {
//              return (
//               <FormControl key={field.name} isInvalid={isInvalid}>
//                 <FormLabel fontSize="sm" fontWeight="bold" mb={1}>{field.label}</FormLabel>
//                 <Input 
//                   placeholder={field.placeholder}
//                   value={formData[field.name] || ''} 
//                   onChange={(e) => handleChange(field.name, e.target.value)}
//                   borderColor={isInvalid ? 'red.500' : 'gray.200'}
//                   _hover={{ borderColor: isInvalid ? 'red.600' : 'gray.300' }}
//                 />
//                 {isInvalid && <FormHelperText color="red.500">Invalid URL format</FormHelperText>}
//               </FormControl>
//              );
//           }

//           // --- TAGS ---
//           if (field.type === 'tags' || field.name === 'keywords') {
//              // Reuse tag logic for Keywords as well if desired, or keep simple text for keywords
//              // For 'keywords', prompt said "max 100 chars", text input is fine.
//              if (field.name === 'keywords') {
//                 return (
//                   <FormControl key={field.name}>
//                     <FormLabel fontSize="sm" fontWeight="bold">{field.label}</FormLabel>
//                     <Input 
//                       value={formData[field.name] || ''}
//                       maxLength={field.maxLength}
//                       onChange={(e) => handleChange(field.name, e.target.value)}
//                     />
//                     <FormHelperText>{field.helperText}</FormHelperText>
//                   </FormControl>
//                 )
//              }

//              return (
//               <FormControl key={field.name}>
//                 <FormLabel fontSize="sm" fontWeight="bold" mb={1}>{field.label}</FormLabel>
//                 <Box>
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
//                   <Flex gap={2}>
//                     <Input 
//                       placeholder={field.placeholder}
//                       value={tagInput}
//                       onChange={(e) => setTagInput(e.target.value)}
//                       onKeyDown={(e) => handleTagKeyDown(e, field.name)}
//                     />
//                     <IconButton aria-label="Add" icon={<AddIcon />} onClick={() => handleAddTag(field.name)} />
//                   </Flex>
//                 </Box>
//               </FormControl>
//              );
//           }

//           // --- BOOLEAN ---
//           if (field.type === 'boolean') {
//             return (
//               <Box key={field.name} border="1px solid" borderColor="gray.200" borderRadius="lg" p={4}>
//                 <Flex justify="space-between" align="center">
//                   <Box pr={3}>
//                     <Text fontSize="sm" fontWeight="bold" mb={1}>{field.label}</Text>
//                     {field.description && (
//                       <Text fontSize="xs" color="gray.500" lineHeight="1.4">{field.description}</Text>
//                     )}
//                   </Box>
//                   <Switch 
//                     size="md" colorScheme="orange"
//                     isChecked={formData[field.name] || false}
//                     onChange={(e) => handleChange(field.name, e.target.checked)}
//                   />
//                 </Flex>
//               </Box>
//             );
//           }

//           return null;
//         })}
//       </VStack>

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
  Switch, FormControl, FormLabel, FormHelperText, Tag, TagLabel, TagCloseButton, Wrap, WrapItem,
  InputGroup, InputRightElement, FormErrorMessage
} from '@chakra-ui/react';
import { CloseIcon, AddIcon, DeleteIcon } from '@chakra-ui/icons';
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

  // --- Button Repeater Logic ---
  const handleAddButton = () => {
    const buttons = formData.buttons || [];
    if (buttons.length < 3) {
      // Create a unique ID for the button to use as a handle ID
      const newBtnId = `btn_${Date.now()}`;
      handleChange('buttons', [...buttons, { id: newBtnId, title: '' }]);
    }
  };

  const handleRemoveButton = (index: number) => {
    const buttons = formData.buttons || [];
    const newButtons = [...buttons];
    newButtons.splice(index, 1);
    handleChange('buttons', newButtons);
  };

  const handleButtonTitleChange = (index: number, val: string) => {
    const buttons = formData.buttons || [];
    const newButtons = [...buttons];
    newButtons[index] = { ...newButtons[index], title: val };
    handleChange('buttons', newButtons);
  };

  // --- Tags Logic ---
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

  // --- Validation Helpers ---
  const isValidUrl = (url: string, type: 'image' | 'video' | 'document') => {
    if (!url) return true; // Allow empty initially or handle required check separately
    
    // Extensions based regex
    if (type === 'image') return /\.(jpg|jpeg|png|gif|webp)$/i.test(url);
    if (type === 'video') return /\.(mp4|3gp|mov|avi)$/i.test(url);
    if (type === 'document') return /\.(pdf|doc|docx|ppt|pptx|xls|xlsx)$/i.test(url);
    
    return true; 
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
          
          // --- CONDITIONAL VISIBILITY FOR HEADER FIELDS ---
          // We check the current value of 'headerType' in formData
          const currentHeaderType = formData.headerType || 'None';
          
          if (field.name === 'headerText' && currentHeaderType !== 'Text') return null;
          if (field.name === 'imageUrl' && currentHeaderType !== 'Image') return null;
          if (field.name === 'videoUrl' && currentHeaderType !== 'Video') return null;
          if (field.name === 'documentUrl' && currentHeaderType !== 'Document') return null;

          // --- URL VALIDATION LOGIC ---
          let isInvalid = false;
          let errorMessage = '';
          
          if (field.name === 'imageUrl' && formData.imageUrl) {
            isInvalid = !isValidUrl(formData.imageUrl, 'image');
            errorMessage = 'Invalid image URL (must end in .jpg, .png, etc)';
          }
          if (field.name === 'videoUrl' && formData.videoUrl) {
            isInvalid = !isValidUrl(formData.videoUrl, 'video');
            errorMessage = 'Invalid video URL (must end in .mp4, .avi, etc)';
          }
          if (field.name === 'documentUrl' && formData.documentUrl) {
            isInvalid = !isValidUrl(formData.documentUrl, 'document');
            errorMessage = 'Invalid document URL (must end in .pdf, .docx, etc)';
          }

          // --- BUTTON REPEATER ---
          if (field.type === 'button_repeater') {
            const buttons = formData.buttons || [];
            return (
              <Box key={field.name} p={3} border="1px dashed" borderColor="gray.300" borderRadius="md">
                <FormLabel fontSize="sm" fontWeight="bold" mb={2}>{field.label}</FormLabel>
                <VStack align="stretch" spacing={2} mb={3}>
                  {buttons.map((btn: any, index: number) => (
                    <InputGroup key={index} size="sm">
                      <Input 
                        placeholder={`Button ${index + 1} Title`}
                        value={btn.title}
                        maxLength={field.itemMaxLength}
                        onChange={(e) => handleButtonTitleChange(index, e.target.value)}
                      />
                      <InputRightElement>
                        <IconButton 
                          aria-label="Remove" 
                          icon={<DeleteIcon />} 
                          size="xs" variant="ghost" colorScheme="red"
                          onClick={() => handleRemoveButton(index)}
                        />
                      </InputRightElement>
                    </InputGroup>
                  ))}
                </VStack>
                {buttons.length < field.maxItems ? (
                    <Button size="sm" leftIcon={<AddIcon />} onClick={handleAddButton} w="full" variant="outline">
                      Add Button ({buttons.length}/3)
                    </Button>
                  ) : (
                    <Text fontSize="xs" color="orange.500" textAlign="center">Max 3 buttons allowed</Text>
                  )
                }
              </Box>
            );
          }

          // --- TEXTAREA WITH DYNAMIC COUNT ---
          if (field.type === 'textarea') {
            const currentText = formData[field.name] || '';
            const currentLength = currentText.length;
            const maxLength = field.maxLength || 1024;
            const remaining = maxLength - currentLength;
            
            return (
              <FormControl key={field.name}>
                <FormLabel fontSize="sm" fontWeight="bold" mb={1}>
                  {field.label}
                </FormLabel>
                <Box>
                  <Textarea 
                    value={currentText} 
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    rows={4}
                    maxLength={maxLength}
                    borderRadius="md"
                    borderColor="gray.300"
                    _focus={{ borderColor: 'blue.500', boxShadow: '0 0 0 1px var(--chakra-colors-blue-500)' }}
                  />
                  <Text 
                    fontSize="xs" 
                    color={remaining < 0 ? "red.500" : "green.600"} 
                    textAlign="right" mt={1} fontWeight="medium"
                  >
                    {remaining} characters left
                  </Text>
                </Box>
              </FormControl>
            );
          }

          // --- SELECT ---
          if (field.type === 'select') {
            return (
              <FormControl key={field.name}>
                <FormLabel fontSize="sm" fontWeight="bold" mb={1}>{field.label}</FormLabel>
                <Select 
                  value={formData[field.name] || field.defaultValue || ''} 
                  onChange={(e) => handleChange(field.name, e.target.value)}
                >
                   {field.options.map((opt: string) => (
                     <option key={opt} value={opt}>{opt}</option>
                   ))}
                </Select>
              </FormControl>
            );
          }

          // --- VALIDATED TEXT INPUTS ---
          if (field.type === 'text' && (field.name.includes('Url') || field.name === 'headerText')) {
             return (
              <FormControl key={field.name} isInvalid={isInvalid}>
                <FormLabel fontSize="sm" fontWeight="bold" mb={1}>{field.label}</FormLabel>
                <Input 
                  placeholder={field.placeholder}
                  value={formData[field.name] || ''} 
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  borderColor={isInvalid ? 'red.500' : 'gray.200'}
                  _hover={{ borderColor: isInvalid ? 'red.600' : 'gray.300' }}
                  focusBorderColor={isInvalid ? 'red.500' : 'blue.500'}
                />
                {isInvalid && <FormErrorMessage fontSize="xs">{errorMessage}</FormErrorMessage>}
              </FormControl>
             );
          }

          // --- STANDARD TEXT/TAGS ---
          if (field.type === 'tags') {
             return (
              <FormControl key={field.name}>
                <FormLabel fontSize="sm" fontWeight="bold" mb={1}>{field.label}</FormLabel>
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
              </FormControl>
             );
          }
          
           // --- STANDARD TEXT (Generic fallback) ---
           if (field.type === 'text' && !field.name.includes('Url')) {
              return (
                <FormControl key={field.name}>
                  <FormLabel fontSize="sm" fontWeight="bold" mb={1}>{field.label}</FormLabel>
                  <Input 
                      placeholder={field.placeholder}
                      value={formData[field.name] || ''} 
                      maxLength={field.maxLength}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                  />
                  {field.helperText && <FormHelperText fontSize="xs">{field.helperText}</FormHelperText>}
                </FormControl>
              )
           }

          // --- BOOLEAN ---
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

          return null;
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