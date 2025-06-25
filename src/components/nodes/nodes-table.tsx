'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { mockNodes } from "@/lib/mock-data";
import { formatDistanceToNow } from 'date-fns';
import { Wifi } from "lucide-react";

export default function NodesTable() {
  const { toast } = useToast();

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

  const getStatusBadge = (status: 'active' | 'inactive') => {
    return status === 'active' ? (
      <Badge className="bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-green-500/30 hover:bg-green-500/30">Active</Badge>
    ) : (
      <Badge variant="destructive">Inactive</Badge>
    );
  };
  
  const getHealthBadge = (health: 'ok' | 'warning' | 'error') => {
    switch (health) {
        case 'ok':
            return <Badge variant="secondary" className="bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-green-500/30 hover:bg-green-500/30">OK</Badge>
        case 'warning':
            return <Badge variant="outline" className="bg-yellow-400/20 text-yellow-600 border-yellow-400/50">Warning</Badge>
        case 'error':
            return <Badge variant="destructive">Error</Badge>
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Node ID</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Ping</TableHead>
              <TableHead>Battery</TableHead>
              <TableHead>Health</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockNodes.map((node) => (
              <TableRow key={node.id}>
                <TableCell className="font-medium">{node.id}</TableCell>
                <TableCell>{`(${node.location.x}, ${node.location.y})`}</TableCell>
                <TableCell>{getStatusBadge(node.status)}</TableCell>
                <TableCell>{formatDistanceToNow(new Date(node.lastPing), { addSuffix: true })}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress value={node.battery} className="w-24" />
                    <span>{node.battery}%</span>
                  </div>
                </TableCell>
                <TableCell>{getHealthBadge(node.health)}</TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm" onClick={() => handlePing(node.id)}>
                    <Wifi className="mr-2 h-4 w-4" />
                    Ping
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
