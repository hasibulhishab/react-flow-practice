'use client'
import React, { useCallback, useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import WelcomeNode from "../Components/WelcomeNode";
import CustomEdge from "../Components/CustomEdge";
import ConversationalNode from "../Components/ConversationalNode";
import PressDigitNode from "../Components/PressDigitNode";
import LogicSplitNode from "../Components/LogicSplitNode";
import TransferCallNode from "../Components/TransferCallNode";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../Components/ui/sheet";
import { Label } from "../Components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../Components/ui/select";
import { models, type Model, languages, type Language } from '../AgentPresetData';


const initialNodes: Node[] = [

];
export default function App() {

   const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [showGlobalSettings, setShowGlobalSettings] = useState(false);
  const [globalDescription, setGlobalDescription] = useState("");
  const [selectedResponseModel, setSelectedResponseModel] = useState<Model | null>(null);
  const [knowledgeBaseIds, setKnowledgeBaseIds] = useState<string>("");
  const [selectedTransitionModel, setSelectedTransitionModel] = useState<Model | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);


  const onConnect = useCallback(
    (connection: Edge | Connection) => {
      setNodes((nds) => {
        return nds.map((node) => {
          if (node.data.children) {
            return {
              ...node,
              data: {
                ...node.data,
                children: (Array.isArray(node.data.children) ? node.data.children : []).map((child: {id: string; edge?: {destination_node_id: string; transition_condition?: {prompt?: string; type: string}}} & Node) => {
                  if (`${child.id}-source` === connection.sourceHandle) {
                    return {
                      ...child,
                      edge: {
                        ...child.edge,
                        destination_node_id: connection.target
                      }
                    };
                  }
                  return child;
                })
              }
            };
          }
          return node;
        });
      });
  
      setEdges((eds) => addEdge(connection, eds));
    },
    [setNodes, setEdges]
  );

  const onEdgesDelete = useCallback(
    (edgesToDelete: Edge[]) => {
      setNodes((nds) => {
        return nds.map((node) => {
          if (node.data.children) {
            return {
              ...node,
              data: {
                ...node.data,
                children: (Array.isArray(node.data.children) ? node.data.children : []).map((child: {id: string; edge?: {destination_node_id: string; transition_condition?: {prompt?: string; type: string}}} & Node) => {
                  const connectedEdge = edgesToDelete.find(edge => 
                    edge.sourceHandle === `${child.id}-source`
                  );
                  if (connectedEdge) {
                    return {
                      ...child,
                      edge: {
                        ...child.edge,
                        destination_node_id: ""
                      }
                    };
                  }
                  return child;
                })
              }
            };
          }
          return node;
        });
      });
    },
    [setNodes]
  );
  

  const handleWelcomeNode = () => {
    const id = `${Date.now()}`
    const newNode: Node = {
      id: id,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { 
        label: "Welcome ",  
        "instruction": {
        "type": "static_text",
        "text": "Hello this is customer support department, how can I help you today?"
      }, 
      children: [], 
      "model_choice": {
      },
      "finetune_conversation_examples": [
          
        ],
      parentId:id
    },
      type:'welcome',
     
    };
    setNodes((nds) => nds.concat(newNode));
  }

    const handleConversationalNode = () => {
      const id = `${Date.now()}`
      const newNode: Node = {
        id: id,
        position: { x: Math.random() * 400, y: Math.random() * 400 },
        data: { 
          label: "Conversational ",  
          "instruction": {
          "type": "static_text",
          "text": "Hello this is customer support department, how can I help you today?"
        }, 
        children: [], 
        "model_choice": {
        },
        "finetune_conversation_examples": [
            
          ],
        parentId:id
      },
        type:'conversational',
       
      };
    setNodes((nds) => nds.concat(newNode));
  }

  const handlePressDigitNode = () => {
    const id = `${Date.now()}`
    const newNode: Node = {
      id: id,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { 
        label: "Press Digit",  
        "instruction": {
        "type": "static_text",
        "text": "Please press a digit to continue..."
      }, 
      children: [], 
      "model_choice": {
      },
      "finetune_conversation_examples": [
          
        ],
      parentId:id
    },
      type:'press_digit',
     
    };
    setNodes((nds) => nds.concat(newNode));
  }

  const handleLogicSplitNode = () => {
    const id = `${Date.now()}`
    const newNode: Node = {
      id: id,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { 
        label: "Logic Split",  
         
      children: [{
        id: `${id}-child-${Date.now()}`,
        label: "Child Node",
        "edge": {
        "destination_node_id": "",
        "id": `edge-${id}-child-${Date.now()}`,
        "transition_condition": {
          "type": "else",
          "prompt": "Else"
        }
      },
        parentId: id,
    }], 
      "model_choice": {
      },
      "finetune_conversation_examples": [
          
        ],
      parentId:id
    },
      type:'logic_split',
     
    };
    setNodes((nds) => nds.concat(newNode));
  }

  const handleTransferCallNode = () => {
    const id = `${Date.now()}`
    const newNode: Node = {
      id: id,
      position: { x: Math.random() * 400, y: Math.random() * 400 },
      data: { 
        label: "Transfer Call",  
        "instruction": {
              "type": "static_text",
              "text": "I'll transfer you to our specialist department. Please hold while I connect you."
            }, 
            children: [{
              id: `${id}-child-${Date.now()}`,
              label: "Transfer failed",
              "edge": {
              "destination_node_id": "",
              "id": `edge-${id}-child-${Date.now()}`,
              "transition_condition": {
                "type": "prompt",
                "prompt": "Transfer failed"
              }
            },
              parentId: id,
          }] ,
      "model_choice": {
      },
      "custom_sip_headers": [],
      "transfer_config": {
        "phone_number": "+18563630633",
         "type": "predefined",
      },
      "tool_start_message": "wait for a moment, while transferring you to human agent.",
      "transfer_option": {
        "type": "cold_transfer",
        "show_transferee_as_caller": false
      },
      parentId:id
    },
      type:'transfer_call',
     
    };
    setNodes((nds) => nds.concat(newNode));
  }


  const handleGlobalSpaceClick = (event: React.MouseEvent) => {
    // Check if click is on the ReactFlow pane (not on nodes or controls)
    if (event.target === event.currentTarget) {
      setShowGlobalSettings(true);
    }
  };



  const handleResponseModelChoice = (modelName: string) => {

    const selectedModel = models.filter(m => m.model_name === modelName);
    setSelectedResponseModel(selectedModel[0]);


  };

  const handleTransitionModelChoice = (modelName: string) => {

    const selectedModel = models.filter(m => m.model_name === modelName);
    setSelectedTransitionModel(selectedModel[0]);
  };

  const handleKnowledgeBaseChange = (value: string) => {
    setKnowledgeBaseIds(value);
  };

  const handleLanguageChange = (languageCode: string) => {
    const language = languages.find(l => l.code === languageCode);
    if (language) {
      setSelectedLanguage(language);
    }
  };
const nodeTypes = useMemo(() => ({ welcome: WelcomeNode,conversational:ConversationalNode,press_digit:PressDigitNode,logic_split:LogicSplitNode,transfer_call:TransferCallNode }), []);
const edgeTypes = useMemo(() => ({ default: CustomEdge }), []);




const handleLog = () => {
  console.log("Nodes:", {
    "conversation_flow_id": "conversation_flow_0967cb25cb8d",
    "version": 0,
    "global_prompt": globalDescription,
     "language": selectedLanguage?.name || "English",
    "nodes": nodes,
    "start_node_id": "start-node-1757917896840",
    "tools": null,
    "response_model_choice": selectedResponseModel,
    "transition_model_choice": selectedTransitionModel,
    "customer_id": "",
    "knowledge_base_ids": [knowledgeBaseIds]
  });
  console.log("Edges:", edges);
};



  return (
    <div style={{ width: "100%", height: "100vh" }}>
     <div className="flex justify-start items-center gap-2 p-4">
           <button className="bg-green-400 rounded-lg p-2" onClick={handleWelcomeNode}>Welcome Node</button>
           <button className="bg-green-400 rounded-lg p-2" onClick={handleConversationalNode}>Conversational FLow</button>
           <button className="bg-purple-400 rounded-lg p-2" onClick={handlePressDigitNode}>Press Digit</button>
           <button className="bg-orange-400 rounded-lg p-2" onClick={handleLogicSplitNode}>Logic Split</button>
           <button className="bg-blue-400 rounded-lg p-2" onClick={handleTransferCallNode}>Transfer Call</button>
 
        <button className="bg-green-400 rounded-lg p-2"  onClick={handleLog}>Log Nodes & Edges</button>
     </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onConnect={onConnect}
        onEdgesDelete={onEdgesDelete}
        nodesDraggable={true}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        deleteKeyCode={["Backspace", "Delete"]}
        onPaneClick={handleGlobalSpaceClick}
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>

      {/* Global Settings Drawer */}
      <Sheet open={showGlobalSettings} onOpenChange={setShowGlobalSettings}>
        <SheetContent side="right" className="w-96">
          <SheetHeader>
            <SheetTitle>Global Settings</SheetTitle>
          </SheetHeader>
          
          {/* Settings Content */}
          <div className="space-y-6 mt-6">
          <div className="space-y-2">
               <Label className="text-base font-medium">Language</Label>
               <Select
                 value={selectedLanguage ? selectedLanguage.code : ""}
                 onValueChange={handleLanguageChange}
               >
                 <SelectTrigger>
                   <SelectValue placeholder="Select language" />
                 </SelectTrigger>
                 <SelectContent>
                   {languages.map((language) => (
                     <SelectItem key={language.code} value={language.code}>
                       {language.name}
                     </SelectItem>
                   ))}
                 </SelectContent>
               </Select>
             </div>
            {/* Flow Description */}
            <div>
              <textarea
                value={globalDescription}
                onChange={(e) => setGlobalDescription(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                placeholder="Enter your global prompt here"
              />
            </div>

            {/* response_model_choice */}
            <div className="space-y-2">
              <Label className="text-base font-medium">Response Model Choice</Label>
              <Select
                value={selectedResponseModel ? selectedResponseModel.model_name : ""}
                onValueChange={handleResponseModelChoice}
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
            </div>
             <div className="space-y-2">
               <Label className="text-base font-medium">Transition Model Choice</Label>
               <Select
                 value={selectedTransitionModel ? selectedTransitionModel.model_name : ""}
                 onValueChange={handleTransitionModelChoice}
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
             </div>

             <div className="space-y-2">
               <Label className="text-base font-medium">Knowledge Base IDs</Label>
               <Select
                 value={knowledgeBaseIds}
                 onValueChange={handleKnowledgeBaseChange}
               >
                 <SelectTrigger>
                   <SelectValue placeholder="Select knowledge base" />
                 </SelectTrigger>
                 <SelectContent>
                   {
                     knowledgebaseOptions.map((option) => (
                       <SelectItem key={option.value} value={option.value}>
                         {option.label}
                       </SelectItem>
                     ))
                   }
                 </SelectContent>
               </Select>
           
             </div>

             
      

          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}


const knowledgebaseOptions = [
  {
    label: "test_kb_1",
    value: "test_kb_1"
  },
  {
    label: "test_kb_2",
    value: "test_kb_2"
  },
  {
    label: "test_kb_3",
    value: "test_kb_3"
  }
]