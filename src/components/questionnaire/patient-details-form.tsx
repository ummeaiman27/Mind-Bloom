'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { addDocumentNonBlocking, useFirestore } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const patientDetailsSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  contact: z.string().min(10, {
    message: 'Contact number must be at least 10 digits.',
  }),
});

type PatientDetailsFormValues = z.infer<typeof patientDetailsSchema>;

interface PatientDetailsFormProps {
  onComplete: () => void;
}

export function PatientDetailsForm({ onComplete }: PatientDetailsFormProps) {
  const firestore = useFirestore();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<PatientDetailsFormValues>({
    resolver: zodResolver(patientDetailsSchema),
    defaultValues: {
      name: '',
      email: '',
      contact: '',
    },
  });

  async function onSubmit(values: PatientDetailsFormValues) {
    setIsLoading(true);
    try {
      if (!firestore) {
        throw new Error('Firestore is not initialized.');
      }
      const patientsCollection = collection(firestore, 'patients');
      const newPatient = {
        name: values.name,
        email: values.email,
        contact: values.contact,
        lastVisit: new Date().toLocaleDateString(), // Set current date as last visit
      };
      
      // We are not awaiting this to avoid blocking the UI
      addDocumentNonBlocking(patientsCollection, newPatient);

      toast({
        title: 'Patient details saved',
        description: 'You can now begin the assessment.',
      });
      onComplete();

    } catch (error) {
      console.error('Error saving patient details:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not save patient details. Please try again.',
      });
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full">
        <CardHeader>
            <CardTitle className="text-xl md:text-2xl font-headline">Patient Details</CardTitle>
            <CardDescription>Please enter your details before starting the assessment.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                              <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                              <Input placeholder="john.doe@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="contact"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Contact Number</FormLabel>
                          <FormControl>
                              <Input placeholder="123-456-7890" {...field} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Start Assessment
                    </Button>
                </form>
            </Form>
        </CardContent>
    </Card>
  );
}
