// import { 
//   MessageCircle, Send, List, Image as ImageIcon, HelpCircle, 
//   Bot, Globe, Clock, GitBranch, LayoutTemplate, MousePointerClick, 
//   ShoppingBag, MapPin, Columns, Tag, StopCircle
// } from 'lucide-react';

// // Define the shape of our Node Configuration
// export const NODE_TYPES_CONFIG: any = {
//   // --- Triggers ---
//   'trigger_on_message': { 
//     label: 'On Message', 
//     icon: MessageCircle, 
//     color: 'green.500', 
//     type: 'trigger', 
//     fields: [
//       { 
//         name: 'messageType', 
//         label: 'Message Type', 
//         type: 'select', 
//         options: ['Text', 'List Reply', 'Button Reply', 'Template Button Reply', 'All'],
//         defaultValue: 'Template Button Reply'
//       },
//       { 
//         name: 'keywords', 
//         label: 'Keywords', 
//         type: 'text', 
//         maxLength: 100,
//         helperText: 'Separate keywords with commas. Use commas for multiple keywords.' 
//       },
//       { 
//         name: 'enableFuzzy', 
//         label: 'Enable Fuzzy Matching', 
//         type: 'boolean',
//         description: 'Allow partial keyword matches with configurable sensitivity'
//       },
//       { 
//         name: 'phoneNumbers', 
//         label: 'Phone Numbers', 
//         type: 'tags', // This will trigger our new Select2-style input
//         placeholder: 'Type number and press Enter'
//       }
//     ] 
//   },
  
//   // --- Actions (Standard) ---
//   'action_send_text': { 
//     label: 'Send Text Message', 
//     icon: Send, 
//     color: 'blue.500', 
//     type: 'action', 
//     maxLength: 1024,
//     fields: [{ name: 'text', label: 'Message Text', type: 'textarea' }] 
//   },
//   'action_send_button': { 
//     label: 'Send Button Message', 
//     icon: MousePointerClick, 
//     color: 'blue.500', 
//     type: 'action', 
//     fields: [{ name: 'header', label: 'Header Text', type: 'text' }, { name: 'buttons', label: 'Buttons (comma sep)', type: 'text' }] 
//   },
//   'action_send_list': { 
//     label: 'Send List Message', 
//     icon: List, 
//     color: 'blue.500', 
//     type: 'action', 
//     fields: [{ name: 'title', label: 'List Title', type: 'text' }, { name: 'items', label: 'Items', type: 'textarea' }] 
//   },
//   'action_send_media': { 
//     label: 'Send Media Message', 
//     icon: ImageIcon, 
//     color: 'blue.500', 
//     type: 'action', 
//     fields: [{ name: 'url', label: 'Media URL', type: 'text' }] 
//   },
//   'action_ask_question': { 
//     label: 'Ask Question', 
//     icon: HelpCircle, 
//     color: 'purple.500', 
//     type: 'action', 
//     fields: [{ name: 'question', label: 'Question Text', type: 'textarea' }] 
//   },
//   'action_ai_agent': { 
//     label: 'AI Agent', 
//     icon: Bot, 
//     color: 'purple.600', 
//     type: 'action', 
//     fields: [{ name: 'prompt', label: 'System Prompt', type: 'textarea' }, { name: 'model', label: 'Model', type: 'select', options: ['GPT-4', 'Claude-3', 'Gemini'] }] 
//   },
//   'action_http': { 
//     label: 'HTTP Request', 
//     icon: Globe, 
//     color: 'orange.500', 
//     type: 'action', 
//     fields: [{ name: 'url', label: 'Request URL', type: 'text' }, { name: 'method', label: 'Method', type: 'select', options: ['GET', 'POST', 'PUT'] }] 
//   },
//   'action_delay': { 
//     label: 'Delay', 
//     icon: Clock, 
//     color: 'gray.500', 
//     type: 'action', 
//     fields: [{ name: 'duration', label: 'Duration (seconds)', type: 'number' }] 
//   },
//   'action_condition': { 
//     label: 'Condition', 
//     icon: GitBranch, 
//     color: 'yellow.500', 
//     type: 'action', 
//     fields: [{ name: 'variable', label: 'Variable', type: 'text' }, { name: 'operator', label: 'Operator', type: 'select', options: ['equals', 'contains', 'greater than'] }, { name: 'value', label: 'Value', type: 'text' }] 
//   },
//   'action_send_template': { 
//     label: 'Send Template', 
//     icon: LayoutTemplate, 
//     color: 'blue.500', 
//     type: 'action', 
//     fields: [{ name: 'templateId', label: 'Template ID', type: 'text' }] 
//   },
//   'action_send_cta': { 
//     label: 'Send CTA', 
//     icon: MousePointerClick, 
//     color: 'blue.500', 
//     type: 'action', 
//     fields: [{ name: 'text', label: 'CTA Text', type: 'text' }, { name: 'url', label: 'Link URL', type: 'text' }] 
//   },
//   'action_send_product': { 
//     label: 'Send Product', 
//     icon: ShoppingBag, 
//     color: 'pink.500', 
//     type: 'action', 
//     fields: [{ name: 'productId', label: 'Product ID', type: 'text' }] 
//   },
//   'action_ask_location': { 
//     label: 'Ask Location', 
//     icon: MapPin, 
//     color: 'purple.500', 
//     type: 'action', 
//     fields: [{ name: 'message', label: 'Request Message', type: 'text' }] 
//   },
//   'action_update_columns': { 
//     label: 'Update Columns', 
//     icon: Columns, 
//     color: 'teal.500', 
//     type: 'action', 
//     fields: [{ name: 'column', label: 'Column Name', type: 'text' }, { name: 'value', label: 'New Value', type: 'text' }] 
//   },
//   'action_update_tag': { 
//     label: 'Update Tag', 
//     icon: Tag, 
//     color: 'teal.500', 
//     type: 'action', 
//     fields: [{ name: 'tags', label: 'Add Tags', type: 'text' }] 
//   },
//   'action_stop_chatbot': { 
//     label: 'Stop Chatbot', 
//     icon: StopCircle, 
//     color: 'red.600', 
//     type: 'action', 
//     fields: [] 
//   },
// };

// export const initialNodes = [
//   {
//     id: 'start_1',
//     type: 'genericNode',
//     position: { x: 250, y: 100 },
//     data: { type: 'trigger_on_message', label: 'On Message' },
//   },
// ];

// export const initialEdges = [];


import { 
  MessageCircle, Send, List, Image as ImageIcon, HelpCircle, 
  Bot, Globe, Clock, GitBranch, LayoutTemplate, MousePointerClick, 
  ShoppingBag, MapPin, Columns, Tag, StopCircle
} from 'lucide-react';

// Define the shape of our Node Configuration
export const NODE_TYPES_CONFIG: any = {
  // --- Triggers ---
  'trigger_on_message': { 
    label: 'On Message', 
    icon: MessageCircle, 
    color: 'green.500', 
    type: 'trigger', 
    fields: [
      { 
        name: 'messageType', 
        label: 'Message Type', 
        type: 'select', 
        options: ['Text', 'List Reply', 'Button Reply', 'Template Button Reply', 'All'],
        defaultValue: 'Template Button Reply'
      },
      { 
        name: 'keywords', 
        label: 'Keywords', 
        type: 'text', 
        maxLength: 100,
        helperText: 'Separate keywords with commas. Use commas for multiple keywords.' 
      },
      { 
        name: 'enableFuzzy', 
        label: 'Enable Fuzzy Matching', 
        type: 'boolean',
        description: 'Allow partial keyword matches with configurable sensitivity'
      },
      { 
        name: 'phoneNumbers', 
        label: 'Phone Numbers', 
        type: 'tags', 
        placeholder: 'Type number and press Enter'
      }
    ] 
  },
  
  // --- Actions ---
  'action_send_text': { 
    label: 'Send Text Message', 
    icon: Send, 
    color: 'blue.500', 
    type: 'action', 
    maxLength: 1024,
    fields: [{ name: 'text', label: 'Message Text', type: 'textarea' }] 
  },
  
  // --- NEW UPDATED BUTTON NODE ---
  'action_send_button': { 
    label: 'Send Button Message', 
    icon: MousePointerClick, 
    color: 'blue.600', 
    type: 'action', 
    fields: [
      { 
        name: 'headerType', 
        label: 'Header Type', 
        type: 'select', 
        options: ['None', 'Text', 'Image', 'Video', 'Document'],
        defaultValue: 'None'
      },
      // Conditional Fields (Logic handled in PropertiesPanel)
      { name: 'headerText', label: 'Header Text', type: 'text' },
      { name: 'imageUrl', label: 'Image URL', type: 'text', placeholder: 'https://example.com/image.png' },
      { name: 'videoUrl', label: 'Video URL', type: 'text', placeholder: 'https://example.com/video.mp4' },
      { name: 'documentUrl', label: 'Document URL', type: 'text', placeholder: 'https://example.com/document.pdf' },
      
      // Common Body
      { 
        name: 'bodyText', 
        label: 'Body Text', 
        type: 'textarea', 
        maxLength: 1024 
      },
      
      // Button Repeater
      { 
        name: 'buttons', 
        label: 'Action Buttons', 
        type: 'button_repeater', 
        maxItems: 3,
        itemMaxLength: 20
      },
      { 
        name: 'footerText', 
        label: 'Footer Text', 
        type: 'text', 
        maxLength: 60 
      }
    ] 
  },

  'action_send_list': { 
    label: 'Send List Message', 
    icon: List, 
    color: 'blue.500', 
    type: 'action', 
    fields: [{ name: 'title', label: 'List Title', type: 'text' }, { name: 'items', label: 'Items', type: 'textarea' }] 
  },
  'action_send_media': { 
    label: 'Send Media Message', 
    icon: ImageIcon, 
    color: 'blue.500', 
    type: 'action', 
    fields: [{ name: 'url', label: 'Media URL', type: 'text' }] 
  },
  'action_ask_question': { 
    label: 'Ask Question', 
    icon: HelpCircle, 
    color: 'purple.500', 
    type: 'action', 
    fields: [{ name: 'question', label: 'Question Text', type: 'textarea' }] 
  },
  'action_ai_agent': { 
    label: 'AI Agent', 
    icon: Bot, 
    color: 'purple.600', 
    type: 'action', 
    fields: [{ name: 'prompt', label: 'System Prompt', type: 'textarea' }, { name: 'model', label: 'Model', type: 'select', options: ['GPT-4', 'Claude-3', 'Gemini'] }] 
  },
  'action_http': { 
    label: 'HTTP Request', 
    icon: Globe, 
    color: 'orange.500', 
    type: 'action', 
    fields: [{ name: 'url', label: 'Request URL', type: 'text' }, { name: 'method', label: 'Method', type: 'select', options: ['GET', 'POST', 'PUT'] }] 
  },
  'action_delay': { 
    label: 'Delay', 
    icon: Clock, 
    color: 'gray.500', 
    type: 'action', 
    fields: [{ name: 'duration', label: 'Duration (seconds)', type: 'number' }] 
  },
  'action_condition': { 
    label: 'Condition', 
    icon: GitBranch, 
    color: 'yellow.500', 
    type: 'action', 
    fields: [{ name: 'variable', label: 'Variable', type: 'text' }, { name: 'operator', label: 'Operator', type: 'select', options: ['equals', 'contains', 'greater than'] }, { name: 'value', label: 'Value', type: 'text' }] 
  },
  'action_send_template': { 
    label: 'Send Template', 
    icon: LayoutTemplate, 
    color: 'blue.500', 
    type: 'action', 
    fields: [{ name: 'templateId', label: 'Template ID', type: 'text' }] 
  },
  'action_send_cta': { 
    label: 'Send CTA', 
    icon: MousePointerClick, 
    color: 'blue.500', 
    type: 'action', 
    fields: [{ name: 'text', label: 'CTA Text', type: 'text' }, { name: 'url', label: 'Link URL', type: 'text' }] 
  },
  'action_send_product': { 
    label: 'Send Product', 
    icon: ShoppingBag, 
    color: 'pink.500', 
    type: 'action', 
    fields: [{ name: 'productId', label: 'Product ID', type: 'text' }] 
  },
  'action_ask_location': { 
    label: 'Ask Location', 
    icon: MapPin, 
    color: 'purple.500', 
    type: 'action', 
    fields: [{ name: 'message', label: 'Request Message', type: 'text' }] 
  },
  'action_update_columns': { 
    label: 'Update Columns', 
    icon: Columns, 
    color: 'teal.500', 
    type: 'action', 
    fields: [{ name: 'column', label: 'Column Name', type: 'text' }, { name: 'value', label: 'New Value', type: 'text' }] 
  },
  'action_update_tag': { 
    label: 'Update Tag', 
    icon: Tag, 
    color: 'teal.500', 
    type: 'action', 
    fields: [{ name: 'tags', label: 'Add Tags', type: 'text' }] 
  },
  'action_stop_chatbot': { 
    label: 'Stop Chatbot', 
    icon: StopCircle, 
    color: 'red.600', 
    type: 'action', 
    fields: [] 
  },
};

export const initialNodes = [
  {
    id: 'start_1',
    type: 'genericNode',
    position: { x: 250, y: 100 },
    data: { type: 'trigger_on_message', label: 'On Message' },
  },
];

export const initialEdges = [];