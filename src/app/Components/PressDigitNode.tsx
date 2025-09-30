// components/PressDigitNode.tsx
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
import { Plus, Save, Trash2, Edit } from 'lucide-react';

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
  };
};

export default function PressDigitNode({ data }: CustomNodeProps) {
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
        transcript: [
          {
            content: "Press 1 for sales",
            role: "user"
          },
          {
            content: "Thank you for selecting sales. How can I help you today?",
            role: "agent"
          }
        ]
      }
    });
  
    const { fields, append, remove } = useFieldArray({
      control: form.control,
      name: "transcript"
    });


    const addChildNode = (transitionType: 'prompt' | 'static_text') => {
        const newChild = {
            id: `${data.parentId}-child-${Date.now()}`,
            label: "Child Node",
            "edge": {
            "destination_node_id": "",
            "id": `edge-${data.parentId}-child-${Date.now()}`,
            "transition_condition": {
              "type": transitionType,
              "prompt": ""
            }
          },
            parentId: data.parentId,
        };

        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === data.parentId) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            children: [...(Array.isArray(node.data.children) ? node.data.children : []), newChild],
                        },
                    };
                }
                return node;
            })
        );
        setShowTransitionDropdown(false);
    };

    const updateChildPrompt = (childId: string, newPrompt: string) => {
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === data.parentId) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            children: (Array.isArray(node.data.children) ? node.data.children : []).map((child: {id: string; edge?: {destination_node_id: string; transition_condition?: {prompt?: string; type: string}}} & Node) =>
                                child.id === childId ? { 
                                    ...child, 
                                    label: newPrompt,
                                    edge: {
                                        ...child.edge,
                                        transition_condition: {
                                            ...child.edge?.transition_condition,
                                            prompt: newPrompt
                                        }
                                    }
                                } : child
                            ),
                        },
                    };
                }
                return node;
            })
        );
    };

    const handleChildPromptChange = (childId: string, newPrompt: string) => {
        updateChildPrompt(childId, newPrompt);
    };

    const handleChildLabelBlur = () => {
        setEditingChildId(null);
    };

    const handleChildLabelKeyDown = (e: React.KeyboardEvent, childId: string) => {
        if (e.key === 'Enter') {
            setEditingChildId(null);
        }
    };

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

    const handleModelChange = (modelName: string) => {
        const model = models.find(m => m.model_name === modelName);
        if (model) {
            setSelectedModel(model);
            setNodes((nds) =>
                nds.map((node) => {
                    if (node.id === data.parentId) {
                        return {
                            ...node,
                            data: {
                                ...node.data,
                                model_choice: {
                                    type: "cascading",
                                    model: model.model_name,
                                    base_url: model.base_url || "https://api.openai.com/v1",
                                    provider: model.model_provider,
                                    api_key: model.api_key || "sk-proj-1234567890",
                                    high_priority: false
                                }
                            },
                        };
                    }
                    return node;
                })
            );
        }
    };

    const handleSaveModal = (formData: {transcript: {content: string; role: string;}[]}) => {
        
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === data.parentId) {
                    const updatedExample = {
                        id: editingExampleId || `fe-${Date.now()}`,
                        transcript: formData.transcript.map((t: {content: string; role: string}) => ({
                            content: t.content,
                            role: t.role
                        }))
                    };
                    
                    if (editingExampleId) {
                        // Update existing example
                        return {
                            ...node,
                            data: {
                                ...node.data,
                                finetune_conversation_examples: (Array.isArray(node.data.finetune_conversation_examples) ? node.data.finetune_conversation_examples : []).map((example: {id: string; transcript: {content: string; role: string;}[]}) =>
                                    example.id === editingExampleId ? updatedExample : example
                                )
                            }
                        };
                    } else {
                        // Add new example
                        return {
                            ...node,
                            data: {
                                ...node.data,
                                finetune_conversation_examples: [
                                    ...(Array.isArray(node.data.finetune_conversation_examples) ? node.data.finetune_conversation_examples : []),
                                    updatedExample
                                ]
                            }
                        };
                    }
                }
                return node;
            })
        );
        
        // Reset form to default values
        form.reset({
            transcript: [
                {
                    content: "Press 1 for sales",
                    role: "user"
                },
                {
                    content: "Thank you for selecting sales. How can I help you today?",
                    role: "agent"
                }
            ]
        });
        
        setEditingExampleId(null);
        setIsFinetuneModalOpen(false);
    };

    const handleEditExample = (exampleId: string) => {
        const example = data.finetune_conversation_examples?.find((ex: {id: string; transcript: {content: string; role: string;}[]}) => ex.id === exampleId);
        if (example) {
            setEditingExampleId(exampleId);
            form.reset({
                transcript: example.transcript.map((t: {content: string; role: string}) => ({
                    content: t.content,
                    role: t.role
                }))
            });
            setIsFinetuneModalOpen(true);
        }
    };

    const handleDeleteExample = (exampleId: string) => {
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === data.parentId) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            finetune_conversation_examples: (Array.isArray(node.data.finetune_conversation_examples) ? node.data.finetune_conversation_examples : []).filter((example: {id: string; transcript: {content: string; role: string;}[]}) => example.id !== exampleId)
                        }
                    };
                }
                return node;
            })
        );
    };

    const deleteChildNode = (childId: string) => {
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === data.parentId) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            children: (Array.isArray(node.data.children) ? node.data.children : []).filter((child: {id: string; edge?: {destination_node_id: string; transition_condition?: {prompt?: string; type: string}}} & Node) => child.id !== childId)
                        },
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
    <div className="w-80 bg-purple-50 border-2 border-purple-500 rounded-lg shadow-md">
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
          <div className="w-2 h-2 bg-white border border-gray-400 rounded-full"></div>
          <h1 className="text-lg font-bold text-purple-800"># {data.label}</h1>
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
              ? 'bg-purple-300 text-white' 
              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
          }`}
        >
          Prompt
        </button>
        <button 
          onClick={() => handleInstructionTypeChange('static_text')}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            instructionType === 'static_text' 
              ? 'bg-purple-300 text-white' 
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
            placeholder="Enter your content here..."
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
          <div className="relative">
            <button 
              onClick={() => setShowTransitionDropdown(!showTransitionDropdown)} 
              className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-lg font-bold hover:bg-purple-600"
            >
              +
            </button>
            {showTransitionDropdown && (
              <div className="absolute right-0 top-8 bg-white border border-gray-300 rounded-lg shadow-lg z-10 min-w-32">
                <button
                  onClick={() => addChildNode('prompt')}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 rounded-t-lg"
                >
                  Prompt
                </button>
                <button
                  onClick={() => addChildNode('static_text')}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 rounded-b-lg"
                >
                  Static Text
                </button>
              </div>
            )}
          </div>
        </div>
        
        {/* Render children inside the parent node */}
        <div className="space-y-2">
          {data.children && data.children.map((child: {id: string; edge?: {destination_node_id: string; transition_condition?: {prompt?: string; type: string}}} & Node) => (
            <div key={child.id} className="relative bg-gray-100 border border-gray-200 rounded-lg p-3">
              <div className="flex items-center gap-2">
                
                
                {editingChildId === child.id ? (
                  <textarea
                    value={child.edge?.transition_condition?.prompt || ''}
                    onChange={(e) => handleChildPromptChange(child.id, e.target.value)}
                    onBlur={handleChildLabelBlur}
                    rows={2}
                    onKeyDown={(e) => handleChildLabelKeyDown(e, child.id)}
                    className="flex-1 bg-transparent border-none outline-none text-sm resize-none"
                    placeholder="Describe the transition condition"
                    autoFocus
                  />
                ) : (
                  <div 
                    onClick={() => setEditingChildId(child.id)}
                    className="flex-1 cursor-pointer text-sm text-gray-600"
                  >
                    {child.edge?.transition_condition?.prompt || "Describe the transition condition"}
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <svg 
                    className="w-4 h-4 text-gray-600 cursor-pointer hover:text-red-600" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    onClick={() => deleteChildNode(child.id)}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>
              </div>
              {/* Source Handle positioned on the right side of each child node */}
              <Handle
                type="source"
                position={Position.Right}
                className="w-3 h-3 bg-purple-500"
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
            <SheetTitle>Node Settings</SheetTitle>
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

            <div className="space-y-2">
						<Label className="text-base font-medium">Model</Label>
						<Select
							value={selectedModel.model_name}
							onValueChange={handleModelChange}
						>
							<SelectTrigger>
								<SelectValue placeholder="Select a model" />
							</SelectTrigger>
							<SelectContent>
								{models.map(model => (
									<SelectItem key={model.model_name} value={model.model_name}>
										{model.model_display_name || model.model_name}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						<p className="text-sm text-muted-foreground">
							Select the AI model for this conversation node
						</p>
					</div>
{/* Fine-tuning Examples */}
<div className="space-y-2">
						<Label className="text-base font-medium">Fine-tuning Examples</Label>
						<p className="text-sm text-muted-foreground">
							Add example conversations to train your AI agent how to handle specific
							scenarios
						</p>
						<Button
							variant="outline"
							onClick={() => {
								setEditingExampleId(null);
								setIsFinetuneModalOpen(true);
							}}
							className="w-full justify-start"
						>
							<Plus className="h-4 w-4 mr-2" />
							Add
						</Button>
					</div>

					{/* Fine-tuning Examples List */}
					{data.finetune_conversation_examples && data.finetune_conversation_examples.length > 0 && (
						<div className="space-y-2">
							<Label className="text-base font-medium">Existing Examples</Label>
							<div className="space-y-2 max-h-32 overflow-y-auto">
								{data.finetune_conversation_examples.map((example: {id: string; transcript: {content: string; role: string;}[]}) => (
									<div key={example.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
										<span className="text-sm text-gray-600">ID: {example.id}</span>
										<div className="flex items-center gap-1">
											<Button
												variant="ghost"
												size="sm"
												onClick={() => handleEditExample(example.id)}
												className="h-6 w-6 p-0 hover:bg-blue-100"
											>
												<Edit className="h-3 w-3 text-blue-500" />
											</Button>
											<Button
												variant="ghost"
												size="sm"
												onClick={() => handleDeleteExample(example.id)}
												className="h-6 w-6 p-0 hover:bg-red-100"
											>
												<Trash2 className="h-3 w-3 text-red-500" />
											</Button>
										</div>
									</div>
								))}
							</div>
						</div>
					)}


			{/* Fine-tuning Examples Modal */}
			<Dialog open={isFinetuneModalOpen} onOpenChange={setIsFinetuneModalOpen}>
				<DialogContent className="sm:max-w-[600px]">
					<DialogHeader>
						<DialogTitle className="flex items-center justify-between">
							<span>{editingExampleId ? 'Edit Finetune Example' : 'Add Finetune Example'}</span>
						</DialogTitle>
						<DialogDescription>
							Add example conversations to train your AI agent
						</DialogDescription>
					</DialogHeader>

					<Form {...form}>
						<form onSubmit={form.handleSubmit(handleSaveModal)}>
							{fields.map((fieldValue, index) => (
								<div key={fieldValue.id} className="mb-2">
									<div className="flex items-center justify-between mb-2">
										<FormLabel>
											{fieldValue?.role === "user" ? "User" : "Agent"}
										</FormLabel>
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
									<FormField
										control={form.control}
										name={`transcript.${index}.content`}
										render={({ field }) => (
											<FormItem>
												<FormControl>
													<Textarea
														placeholder="Enter your message..."
														rows={2}
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							))}

							<br />
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button
										type="button"
										variant="outline"
										className="w-full justify-start"
									>
										<Plus className="h-4 w-4 mr-2" />
										Add
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent className="w-full">
									<DropdownMenuItem
										onSelect={() => append({ content: "", role: "user" })}
										className="flex items-center space-x-3"
									>
										<div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
											<svg
												className="w-3 h-3 text-blue-600"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
											</svg>
										</div>
										<span>User speech</span>
									</DropdownMenuItem>
									<DropdownMenuItem
										onSelect={() => append({ content: "", role: "agent" })}
										className="flex items-center space-x-3"
									>
										<div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
											<svg
												className="w-3 h-3 text-green-600"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path
													fillRule="evenodd"
													d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
													clipRule="evenodd"
												/>
											</svg>
										</div>
										<span>Agent speech</span>
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>

							<br />
							<br />

							<DialogFooter>
								<Button
									variant="outline"
									onClick={() => setIsFinetuneModalOpen(false)}
								>
									Cancel
								</Button>
								<Button type="submit">{editingExampleId ? 'Update' : 'Save'}</Button>
							</DialogFooter>
						</form>
					</Form>
				</DialogContent>
			</Dialog>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
