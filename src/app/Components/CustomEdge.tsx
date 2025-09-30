'use client'
import React, { memo } from 'react';
import { BaseEdge, EdgeProps, getBezierPath } from '@xyflow/react';
import { useReactFlow } from '@xyflow/react';
import './CustomEdge.css';

const CustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}: EdgeProps) => {
  const { deleteElements } = useReactFlow();
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const handleEdgeDelete = (event: React.MouseEvent) => {
    event.stopPropagation();
    event.preventDefault();
    console.log('Deleting edge:', id);
    deleteElements({ edges: [{ id }] });
  };

  return (
    <g className="react-flow__edge">
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={style} />
      {/* Invisible path for broader hover area */}
      <path
        id={id}
        className="react-flow__edge-path"
        d={edgePath}
        strokeWidth={20}
        stroke="transparent"
        fill="none"
        style={style}
      />
      <foreignObject
        width={24}
        height={24}
        x={labelX - 12}
        y={labelY - 12}
        className="nodrag nopan"
        style={{ pointerEvents: 'auto' }}
      >
        <div 
          className="flex items-center justify-center w-full h-full"
          onClick={handleEdgeDelete}
          style={{ cursor: 'pointer' }}
        >
          <svg
            className="w-6 h-6 text-red-500 bg-white rounded-full p-1 shadow-md border border-red-200 opacity-0 transition-opacity duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            style={{ pointerEvents: 'none' }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>
      </foreignObject>
    </g>
  );
};

export default memo(CustomEdge);
