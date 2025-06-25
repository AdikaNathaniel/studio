'use client';

import React from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { predictBirdActivityAction } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AlertCircle, Loader2, Feather } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Feather className="mr-2 h-4 w-4" />}
      Predict Activity
    </Button>
  );
}

export default function BirdActivityPredictor() {
  const initialState = { message: null, result: null };
  const [state, dispatch] = useFormState(predictBirdActivityAction, initialState);

  return (
    <Card>
      <form action={dispatch}>
        <CardHeader>
          <CardTitle>Bird Activity Prediction</CardTitle>
          <CardDescription>Use weather data to predict potential bird activity with AI.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="temperature">Temperature (°C)</Label>
            <Input id="temperature" name="temperature" type="number" step="0.1" placeholder="e.g., 25.5" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="humidity">Humidity (%)</Label>
            <Input id="humidity" name="humidity" type="number" step="0.1" placeholder="e.g., 60" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rainfall">Rainfall (mm)</Label>
            <Input id="rainfall" name="rainfall" type="number" step="0.1" placeholder="e.g., 0" required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton />
          {state.message && (
             <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
          {state.result && (
            <Alert>
              <Feather className="h-4 w-4" />
              <AlertTitle className="capitalize">Predicted Activity: {state.result.activityLevel}</AlertTitle>
              <AlertDescription>{state.result.reasoning}</AlertDescription>
            </Alert>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
