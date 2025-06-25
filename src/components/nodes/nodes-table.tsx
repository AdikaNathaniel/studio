'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { mockNodes } from "@/lib/mock-data";
import type { Node } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Wifi } from "lucide-react";
import { cn } from '@/lib/utils';

export default function NodesTable() {
  const { toast } = useToast();
  const [selectedNode, setSelectedNode] = useState<Node | null>(mockNodes.length > 0 ? mockNodes[0] : null);

  const handlePing = (nodeId: string) => {
    toast({
      title: `Pinging ${nodeId}...`,
      description: "Sending a status request to the node.",
    });

    setTimeout(() => {
      toast({
        title: "Ping Successful!",
        description: `${nodeId} is active and responsive.`,
      });
    }, 2000);
  };
  
  const getNodeHealthColor = (node: Node): string => {
    if (node.status === 'inactive') {
      return 'border-muted-foreground/50 bg-transparent hover:bg-accent text-foreground';
    }
    switch (node.health) {
      case 'ok':
        return 'bg-green-600 text-primary-foreground hover:bg-green-600/90 border-transparent';
      case 'warning':
        return 'bg-yellow-500 text-primary-foreground hover:bg-yellow-500/90 border-transparent';
      case 'error':
        return 'bg-red-600 text-destructive-foreground hover:bg-red-600/90 border-transparent';
      default:
        return 'bg-secondary hover:bg-secondary/80 border-transparent';
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4 flex justify-between items-center">
          <span>Farm</span>
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4">
          {mockNodes.map((node) => (
            <Button
              key={node.id}
              variant="secondary"
              className={cn(
                "h-24 w-full text-lg font-bold flex items-center justify-center p-2 border-2",
                getNodeHealthColor(node),
                selectedNode?.id === node.id && 'ring-2 ring-primary ring-offset-2 ring-offset-background'
              )}
              onClick={() => setSelectedNode(node)}
            >
              {node.id.replace('FS-N', '')}
            </Button>
          ))}
        </div>
      </div>

      {selectedNode ? (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Node Details</CardTitle>
            <Button variant="outline" size="sm" onClick={() => handlePing(selectedNode.id)} disabled={selectedNode.status === 'inactive'}>
              <Wifi className="mr-2 h-4 w-4" />
              Ping
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Node ID</span>
                <span className="font-medium">{selectedNode.id}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Last Activity</span>
                <span className="font-medium">{formatDistanceToNow(new Date(selectedNode.lastPing), { addSuffix: true })}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Battery Level</span>
                <span className="font-medium">{selectedNode.battery}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Status</span>
                 <span className={cn(
                  "font-medium capitalize px-2 py-1 text-xs rounded-full",
                  selectedNode.status === 'active' 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-red-500/20 text-red-400'
                )}>
                  {selectedNode.status}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="flex items-center justify-center h-48">
            <p className="text-muted-foreground">Select a node to see its details.</p>
        </Card>
      )}
    </div>
  );
}