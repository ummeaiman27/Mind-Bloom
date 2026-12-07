'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { type Question, type Answers, type ReportData } from '@/lib/types';
import { LIKERT_OPTIONS } from '@/lib/questions';
import useLocalStorage from '@/hooks/use-local-storage';
import { getScores } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { PatientDetailsForm } from './patient-details-form';

interface QuestionnaireClientProps {
  questions: Question[];
}

export function QuestionnaireClient({ questions }: QuestionnaireClientProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [assessmentStarted, setAssessmentStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [isLoading, setIsLoading] = useState(false);
  const [reports, setReports] = useLocalStorage<ReportData[]>('mind-bloom-reports', []);
  const [, setCurrentReportId] = useLocalStorage<string | null>('mind-bloom-current-report-id', null);

  const handleStartAssessment = () => {
    setAssessmentStarted(true);
  };

  if (!assessmentStarted) {
    return <PatientDetailsForm onComplete={handleStartAssessment} />;
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    const result = await getScores({ responses: answers });
    setIsLoading(false);

    if (result.success && result.data) {
      const newReport: ReportData = {
        id: crypto.randomUUID(),
        date: Date.now(),
        scores: result.data,
        answers,
      };
      setReports(prevReports => [...prevReports, newReport]);
      setCurrentReportId(newReport.id);
      router.push('/report');
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'An unknown error occurred.',
      });
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="w-full mb-4">
          <div className="flex justify-between mb-1 text-sm text-muted-foreground">
            <span>Progress</span>
            <span>Question {currentIndex + 1} of {questions.length}</span>
          </div>
          <Progress value={progress} aria-label={`${Math.round(progress)}% complete`} />
        </div>
        <CardTitle className="text-xl md:text-2xl font-headline">
          {currentQuestion.category}
        </CardTitle>
        <CardDescription>{currentQuestion.text}</CardDescription>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={answers[currentQuestion.id] || ''}
          onValueChange={handleAnswer}
          className="space-y-4"
          aria-label={currentQuestion.text}
        >
          {currentQuestion.type === 'likert'
            ? LIKERT_OPTIONS.map((option) => (
                <div key={option.value} className="flex items-center space-x-3">
                  <RadioGroupItem value={option.value} id={`${currentQuestion.id}-${option.value}`} />
                  <Label htmlFor={`${currentQuestion.id}-${option.value}`} className="cursor-pointer text-base">
                    {option.label}
                  </Label>
                </div>
              ))
            : [
                { value: 'yes', label: 'Yes' },
                { value: 'no', label: 'No' },
              ].map((option) => (
                <div key={option.value} className="flex items-center space-x-3">
                  <RadioGroupItem value={option.value} id={`${currentQuestion.id}-${option.value}`} />
                  <Label htmlFor={`${currentQuestion.id}-${option.value}`} className="cursor-pointer text-base">
                    {option.label}
                  </Label>
                </div>
              ))}
        </RadioGroup>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={handleBack} disabled={currentIndex === 0 || isLoading}>
          Back
        </Button>
        <div className="flex items-center gap-2">
          {currentIndex < questions.length - 1 ? (
            <>
              <Button variant="ghost" onClick={handleNext} disabled={isLoading}>
                Skip
              </Button>
              <Button onClick={handleNext} disabled={!answers[currentQuestion.id]}>
                Next
              </Button>
            </>
          ) : (
            <Button onClick={handleSubmit} disabled={!answers[currentQuestion.id] || isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Finish & View Report
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
