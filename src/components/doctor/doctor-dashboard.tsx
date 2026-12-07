'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, Loader2, Bot, Pill, ClipboardList, AlertCircle, UserSquare, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { extractReportInfo } from '@/lib/actions';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"

type Patient = {
  id: string;
  name: string;
  lastVisit: string;
  email: string;
  contact: string;
};

type ExtractedData = {
    extractedText: string;
    suggestedMedicines: string[];
};

function PatientList() {
    const firestore = useFirestore();
    const patientsQuery = useMemoFirebase(() => collection(firestore, 'patients'), [firestore]);
    const { data: patients, isLoading } = useCollection<Patient>(patientsQuery);
    const { toast } = useToast();

    const handleSendAlert = (patient: Patient) => {
        // Placeholder for sending email. In a real app, this would trigger a backend service.
        toast({
          title: "Email Generation Pending",
          description: `An email to ${patient.name} about their appointment is being prepared.`,
        });
    };

    if (isLoading) {
        return (
            <div className="space-y-2">
                {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                ))}
            </div>
        );
    }

    return (
        <ul className="space-y-2">
            {patients && patients.length > 0 ? (
                patients.map(patient => (
                  <li key={patient.id} className="border p-3 rounded-lg flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <UserSquare className="mr-2 h-6 w-6 text-primary/80 flex-shrink-0"/>
                      <div className="text-left">
                        <p className="font-semibold">{patient.name}</p>
                        <p className="text-xs text-muted-foreground">{patient.email}</p>
                        <p className="text-xs text-muted-foreground">{patient.contact}</p>
                        <p className="text-xs text-muted-foreground">Last Visit: {patient.lastVisit}</p>
                      </div>
                    </div>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Mail className="h-5 w-5 text-primary"/>
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Send Alert to {patient.name}?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will generate and send an email alert. This action cannot be undone. Are you sure you want to proceed?
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleSendAlert(patient)}>Send Email</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                  </li>
                ))
            ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No patients found.</p>
            )}
        </ul>
    );
}

export function DoctorDashboard() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setExtractedData(null);
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !previewUrl) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please select an image file to analyze.',
      });
      return;
    }

    setIsLoading(true);
    setExtractedData(null);

    const result = await extractReportInfo({ reportImage: previewUrl });

    setIsLoading(false);

    if (result.success && result.data) {
      setExtractedData(result.data);
      toast({
        title: 'Analysis Complete',
        description: "The patient's report has been analyzed successfully.",
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: result.error || 'An unknown error occurred.',
      });
    }
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Patient List */}
      <Card className="md:col-span-1 bg-white/50 border-black/10 backdrop-blur-lg">
        <CardHeader>
          <CardTitle>Patient List</CardTitle>
          <CardDescription>Select a patient to view their details.</CardDescription>
        </CardHeader>
        <CardContent>
          <PatientList />
        </CardContent>
      </Card>

      {/* Report Uploader and Analyzer */}
      <Card className="md:col-span-2 bg-white/50 border-black/10 backdrop-blur-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="text-primary" /> AI Report Analyzer
          </CardTitle>
          <CardDescription>
            Upload an image of a patient's report to extract text and get medication suggestions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="relative flex flex-col items-center justify-center border-2 border-dashed border-primary/50 rounded-lg p-8 space-y-4">
            <Upload className="h-12 w-12 text-primary/70" />
            <p className="text-center text-muted-foreground">
              {selectedFile ? `Selected: ${selectedFile.name}` : 'Drag & drop or click to upload'}
            </p>
            <input
              type="file"
              accept="image/*"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileChange}
              disabled={isLoading}
            />
          </div>

          {previewUrl && (
            <div className="text-center">
              <img src={previewUrl} alt="Report preview" className="max-h-60 rounded-md mx-auto shadow-lg" />
            </div>
          )}

          <div className="text-center">
            <Button onClick={handleUpload} disabled={!selectedFile || isLoading} size="lg">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...
                </>
              ) : (
                'Analyze Report'
              )}
            </Button>
          </div>
          
          {extractedData && (
            <div className="space-y-6 pt-4 border-t">
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-2"><ClipboardList /> Extracted Text (OCR)</h3>
                <p className="text-sm bg-secondary/50 p-4 rounded-md whitespace-pre-wrap font-mono">{extractedData.extractedText || "No text could be extracted."}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-2"><Pill /> Suggested Medications</h3>
                 {extractedData.suggestedMedicines.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-2">
                        {extractedData.suggestedMedicines.map((med, index) => (
                            <li key={index} className="text-sm">{med}</li>
                        ))}
                    </ul>
                 ) : (
                    <p className="text-sm text-muted-foreground">No specific medications were suggested based on the report.</p>
                 )}
              </div>
               <div className="flex items-start gap-2 p-3 text-sm text-destructive border border-destructive/50 rounded-lg bg-destructive/10">
                    <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0"/>
                    <p><strong>Disclaimer:</strong> This is an AI-generated suggestion and not a prescription. The final decision must be made by a qualified medical professional.</p>
                </div>
            </div>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
