'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getFirestore, collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { app } from '@/lib/firebase';
import { useAuth } from '@/context/auth-context';
import { format } from 'date-fns';
import { Skeleton } from '../ui/skeleton';
import { Bug } from 'lucide-react';

type PestLogEntry = {
    id: string;
    timestamp: { toDate: () => Date };
    pestName: string;
    description: string;
    impact: string;
    recommendations: string;
};

export default function PestLogTable() {
    const { user } = useAuth();
    const [logEntries, setLogEntries] = useState<PestLogEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!user || !user.farmInfo?.name) {
            setLoading(false);
            setError("User or farm information is not available.");
            return;
        }

        const db = getFirestore(app);
        const logCollectionRef = collection(db, `farms/${user.farmInfo.name}/pest-log`);
        const q = query(logCollectionRef, orderBy('timestamp', 'desc'));
        
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const entries = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as PestLogEntry[];
            setLogEntries(entries);
            setLoading(false);
        }, (err) => {
            console.error("Error fetching pest log:", err);
            setError("Failed to fetch pest log entries.");
            setLoading(false);
        });
        
        return () => unsubscribe();

    }, [user]);

    if (loading) {
        return <Skeleton className="h-96 w-full" />;
    }

    if (error) {
        return (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        );
    }

    return (
        <Card>
            <CardContent className="pt-6">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Pest Name</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Impact</TableHead>
                            <TableHead>Recommendations</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {logEntries.length > 0 ? (
                            logEntries.map((entry) => (
                                <TableRow key={entry.id}>
                                    <TableCell>{format(entry.timestamp.toDate(), 'PPpp')}</TableCell>
                                    <TableCell className="font-medium">
                                        <Badge><Bug className="mr-2 h-4 w-4"/>{entry.pestName}</Badge>
                                    </TableCell>
                                    <TableCell className="max-w-xs truncate">{entry.description}</TableCell>
                                    <TableCell className="max-w-xs truncate">{entry.impact}</TableCell>
                                    <TableCell className="max-w-xs truncate">{entry.recommendations}</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    No pest identifications have been logged yet.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
