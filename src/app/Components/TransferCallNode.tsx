// components/TransferCallNode.tsx
import { Node } from '@xyflow/react';
import { Handle, Position, useReactFlow } from '@xyflow/react';
import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from "./ui/select";
import { Label } from './ui/label';
import { models, type Model } from '../AgentPresetData';
import { Button } from './ui/button';
import { useForm, useFieldArray } from 'react-hook-form';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../Components/ui/form';
import { Textarea } from '../Components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../Components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Plus, Save, Trash2, Edit, Phone } from 'lucide-react';
import { Input } from './ui/input';

type CustomNodeProps = {
  data: {
    label: string;
    children?: Node[];
    parentId: string;
    instruction?: {
      type: 'prompt' | 'static_text';
      text: string;
    };
    model_choice?: {
      type: string;
      model: string;
      base_url: string;
      provider: string;
      api_key: string;
      high_priority: boolean;
    };
    finetune_conversation_examples?: {
      id: string;
      transcript: { content: string; role: string; }[];
    }[];
    transfer_config?: {
      phone_number?: string;
      transfer_message?: string;
      hold_music?: boolean;
    };
    tool_start_message?: string;
  };
};

export default function TransferCallNode({ data }: CustomNodeProps) {
    const { setNodes, setEdges } = useReactFlow();
    const [editingChildId, setEditingChildId] = useState<string | null>(null);
    const [instructionType, setInstructionType] = useState<'prompt' | 'static_text'>(data.instruction?.type || 'static_text');
    const [showTransitionDropdown, setShowTransitionDropdown] = useState(false);
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const [showSettingsDrawer, setShowSettingsDrawer] = useState(false);
    const [isFinetuneModalOpen, setIsFinetuneModalOpen] = useState(false);
    const [editingExampleId, setEditingExampleId] = useState<string | null>(null);
    const [selectedModel, setSelectedModel] = useState<Model>(
        models.find(m => m.model_name === data.model_choice?.model) || models[0]
    );

    const form = useForm({
      defaultValues: {
        custom_sip_headers: [
          {
            key: "",
            value: ""
          },

        ]
      }
    });
  
    const { fields, append, remove } = useFieldArray({
      control: form.control,
      name: "custom_sip_headers"
    });




    const handleInstructionTypeChange = (type: 'prompt' | 'static_text') => {
        setInstructionType(type);
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === data.parentId) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            instruction: {
                                ...(node.data.instruction || {}),
                                type: type
                            }
                        },
                    };
                }
                return node;
            })
        );
    };

    const handleInstructionTextChange = (text: string) => {
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === data.parentId) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            instruction: {
                                ...(node.data.instruction || {}),
                                text: text
                            }
                        },
                    };
                }
                return node;
            })
        );
    };



    const handleTransferConfigChange = (field: string, value: string | boolean) => {
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === data.parentId) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            transfer_config: {
                                ...(node.data.transfer_config || {}),
                                [field]: value
                            }
                        },
                    };
                }
                return node;
            })
        );
    };

    const handleToolStartMessage = (value: string ) => {
      setNodes((nds) =>
          nds.map((node) => {
              if (node.id === data.parentId) {
                  return {
                      ...node,
                      data: {
                          ...node.data,
                          tool_start_message: value || ""
                      },
                  };
              }
              return node;
          })
      );
  };

    const handleSaveModal = (formData: {custom_sip_headers: {key: string; value: string;}[]}) => {
        
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === data.parentId) {
                    const updatedCustomSipHeaders = {
                        id: editingExampleId || `fe-${Date.now()}`,
                        custom_sip_headers: formData.custom_sip_headers.map((t: {key: string; value: string}) => ({
                            key: t.key,
                            value: t.value
                        }))
                    };
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            custom_sip_headers: updatedCustomSipHeaders
                        }
                    };
                }
                return node;
            })
        );
        
    };



    const deleteNode = () => {
        setNodes((nds) => 
            nds.map((node) => {
                if (node.data.children) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            children: (Array.isArray(node.data.children) ? node.data.children : []).map((child: {id: string; edge?: {destination_node_id: string; transition_condition?: {prompt?: string; type: string}}} & Node) => ({
                                ...child,
                                edge: {
                                    ...child.edge,
                                    destination_node_id: ""
                                }
                            }))
                        }
                    };
                }
                return node;
            }).filter((node) => node.id !== data.parentId)
        );
        setShowDeleteConfirmation(false);
    };

  return (
    <div className="w-80 bg-blue-50 border-2 border-blue-500 rounded-lg shadow-md">
      {/* Input Handle */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-white border-2 border-gray-400"
        style={{ left: '-6px', top: '20px' }}
      />

      {/* Header Section */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Phone className="w-5 h-5 text-blue-600" />
          <h1 className="text-lg font-bold text-blue-800"># {data.label}</h1>
        </div>
        <div className="flex items-center gap-2">
          <svg 
            className="w-5 h-5 text-gray-600 cursor-pointer hover:text-blue-600 transition-colors" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            onClick={() => setShowSettingsDrawer(true)}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <svg 
            className="w-5 h-5 text-gray-600 cursor-pointer hover:text-red-600 transition-colors" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            onClick={() => setShowDeleteConfirmation(true)}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
      </div>


      {/* Content Type Selection */}
      <div className="flex p-4 gap-2">
        <button 
          onClick={() => handleInstructionTypeChange('prompt')}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            instructionType === 'prompt' 
              ? 'bg-blue-300 text-white' 
              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
          }`}
        >
          Prompt
        </button>
        <button 
          onClick={() => handleInstructionTypeChange('static_text')}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            instructionType === 'static_text' 
              ? 'bg-blue-300 text-white' 
              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
          }`}
        >
          Static Sentence
        </button>
      </div>

      {/* Main Content Area */}
      <div className="px-4 pb-4">
        <div className="w-full h-32 bg-white border border-gray-300 rounded-lg p-3">
          <textarea 
            className="w-full h-full resize-none border-none outline-none text-sm"
            placeholder="Enter transfer message here..."
            value={data.instruction?.text || ''}
            onChange={(e) => handleInstructionTextChange(e.target.value)}
          />
        </div>
      </div>

      {/* Transition Section */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            <h2 className="font-semibold text-gray-800">Transition</h2>
          </div>

        </div>
        
        {/* Render children inside the parent node */}
        <div className="space-y-2">
          {data.children && data.children.map((child: {id: string; edge?: {destination_node_id: string; transition_condition?: {prompt?: string; type: string}}} & Node) => (
            <div key={child.id} className="relative bg-gray-100 border border-gray-200 rounded-lg p-3">
              <div className="flex items-center gap-2">
                
                  <div 
                   
                    className="flex-1 cursor-pointer text-sm text-gray-600"
                  >
                    {child.edge?.transition_condition?.prompt}
                  </div>
                
        
              </div>
              {/* Source Handle positioned on the right side of each child node */}
              <Handle
                type="source"
                position={Position.Right}
                className="w-3 h-3 bg-green-500"
                style={{ right: '-6px', top: '50%', transform: 'translateY(-50%)' }}
                id={`${child.id}-source`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteConfirmation} onOpenChange={setShowDeleteConfirmation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Node</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this node? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={deleteNode}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Settings Drawer */}
      <Sheet open={showSettingsDrawer} onOpenChange={setShowSettingsDrawer}>
        <SheetContent side="right" className="w-96">
          <SheetHeader>
            <SheetTitle>Transfer Call Settings</SheetTitle>
          </SheetHeader>
          
          {/* Settings Content */}
          <div className="space-y-6 mt-6">
            {/* Node Label */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Node Label
              </label>
              <input
                type="text"
                value={data.label}
                onChange={(e) => {
                  setNodes((nds) =>
                    nds.map((node) =>
                      node.id === data.parentId
                        ? { ...node, data: { ...node.data, label: e.target.value } }
                        : node
                    )
                  );
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Transfer Configuration */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Transfer Configuration
              </label>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={data.transfer_config?.phone_number || ''}
                    onChange={(e) => handleTransferConfigChange('phone_number', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., +1-555-0123"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Transfer Message</label>
                  <textarea
                    value={data?.tool_start_message || ''}
                    onChange={(e) => handleToolStartMessage( e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none"
                    placeholder="Custom message before transfer..."
                  />
                </div>
                
              </div>
            </div>

            {/* Instruction Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instruction Type
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => handleInstructionTypeChange('prompt')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    instructionType === 'prompt'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  Prompt
                </button>
                <button
                  onClick={() => handleInstructionTypeChange('static_text')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    instructionType === 'static_text'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  Static Text
                </button>
              </div>
            </div>

            {/* Instruction Text */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instruction Text
              </label>
              <textarea
                value={data.instruction?.text || ''}
                onChange={(e) => handleInstructionTextChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                placeholder="Enter instruction text..."
              />
            </div>


            <Form {...form}>
						<form onSubmit={form.handleSubmit(handleSaveModal)}>
							{fields.map((fieldValue, index) => (
								<div key={fieldValue.id} className="flex items-center justify-between mb-2 gap-2">
									<FormField
										control={form.control}
										name={`custom_sip_headers.${index}.key`}
										render={({ field }) => (
											<FormItem>
												<FormControl>
													<Input
														placeholder="X-Custom-Header-Name"
													
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
                  <FormField
										control={form.control}
										name={`custom_sip_headers.${index}.value`}
										render={({ field }) => (
											<FormItem>
												<FormControl>
													<Input
														placeholder="Value"
													
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
                  <Button
											type="button"
											variant="ghost"
											size="sm"
											onClick={() => remove(index)}
											className="h-6 w-6 p-0 hover:bg-red-100"
										>
											<Trash2 className="h-3 w-3 text-red-500" />
										</Button>
								</div>
							))}


							<DialogFooter>
  
								<Button 
									type="button"
									onClick={() => append({ key: "", value: "" })}
									className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
								>
									Add more
								</Button>
							</DialogFooter>
              <br />
              <Button 
									type="submit"
									className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2  w-full rounded-lg font-medium transition-colors"
								>
									Save
								</Button>
						</form>
					</Form>

          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
