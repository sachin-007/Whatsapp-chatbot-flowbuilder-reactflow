import React from 'react';
import { 
  BezierEdge, 
  EdgeLabelRenderer, 
  EdgeProps, 
  getBezierPath, 
  useReactFlow 
} from 'reactflow';
import { IconButton } from '@chakra-ui/react';
import { CloseIcon } from '@chakra-ui/icons';

export default function CustomEdge(props: EdgeProps) {
  const {
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style = {},
    markerEnd,
  } = props;

  const { setEdges } = useReactFlow();

  // Calculate the path logic for the bezier curve
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const onEdgeClick = (evt: React.MouseEvent) => {
    evt.stopPropagation(); // Prevent clicking the canvas
    setEdges((edges) => edges.filter((edge) => edge.id !== id));
  };

  return (
    <>
      <BezierEdge {...props} style={{ ...style, strokeWidth: 2 }} />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 12,
            // everything inside EdgeLabelRenderer has no pointer events by default
            // if you have an interactive element, set pointer-events: all
            pointerEvents: 'all',
            zIndex: 1000 
          }}
        >
          <IconButton
            aria-label="Delete connection"
            icon={<CloseIcon />}
            size="xs"
            colorScheme="red"
            variant="solid"
            isRound
            w="16px"
            h="16px"
            minW="16px"
            fontSize="8px"
            onClick={onEdgeClick}
            boxShadow="md"
          />
        </div>
      </EdgeLabelRenderer>
    </>
  );
}