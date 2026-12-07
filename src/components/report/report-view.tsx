'use client';

import { useEffect, useState, useMemo } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';
import { type ReportData, type QuestionCategory } from '@/lib/types';
import { getScoreLevel, getLevelClass, CATEGORY_DETAILS } from '@/lib/helpers';
import { getFeedback } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, Info, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { ScorePieChart } from './score-pie-chart';

interface ReportViewProps {
  reportId?: string;
}

export function ReportView({ reportId: propReportId }: ReportViewProps) {
  const [reports] = useLocalStorage<ReportData[]>('mind-bloom-reports', []);
  const [currentReportId] = useLocalStorage<string | null>('mind-bloom-current-report-id', null);
  const [report, setReport] = useState<ReportData | null>(null);
  const [isSelfHarmAlertOpen, setIsSelfHarmAlertOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLoadingFeedback, setIsLoadingFeedback] = useState(false);

  useEffect(() => {
    const idToFind = propReportId || currentReportId;
    if (idToFind) {
      const foundReport = reports.find(r => r.id === idToFind);
      if (foundReport) {
        setReport(foundReport);
        if (foundReport.scores.selfHarmRisk) {
          setIsSelfHarmAlertOpen(true);
        }
      }
    }
  }, [reports, currentReportId, propReportId]);

  useEffect(() => {
    if (report && !feedback && !isLoadingFeedback) {
      const fetchFeedback = async () => {
        setIsLoadingFeedback(true);
        const result = await getFeedback({ scores: report.scores, answers: report.answers });
        if (result.success && result.data) {
          // A simple markdown to HTML converter
          const toHtml = (md: string) => md
              .replace(/^### (.*$)/gim, '<h3>$1</h3>')
              .replace(/^## (.*$)/gim, '<h2>$1</h2>')
              .replace(/^# (.*$)/gim, '<h1>$1</h1>')
              .replace(/^\* (.*$)/gim, '<ul><li>$1</li></ul>') // Basic list support
              .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
              .replace(/\*(.*)\*/gim, '<em>$1</em>')
              .replace(/\n/g, '<br />');

          setFeedback(toHtml(result.data.feedback));
        } else {
          toast({
            variant: 'destructive',
            title: 'Error generating feedback',
            description: result.error || 'Could not generate the personalized summary.',
          });
          setFeedback('Could not load personalized feedback at this time.');
        }
        setIsLoadingFeedback(false);
      };
      fetchFeedback();
    }
  }, [report, feedback, isLoadingFeedback]);

  const scoreEntries = useMemo(() => {
    if (!report) return [];
    return (Object.entries(report.scores).filter(([key]) => key.endsWith('Score')) as [QuestionCategory, number][])
      .filter(([key]) => key !== 'selfHarmRiskScore' && key !== 'positiveStatesScore');
  }, [report]);

  if (!report) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-24 w-full" />
        <div className="grid gap-6 md:grid-cols-2">
          {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-48 w-full" />)}
        </div>
      </div>
    );
  }

  const { scores } = report;

  const getTips = (category: QuestionCategory, score: number) => {
    const level = getScoreLevel(score);
    const details = CATEGORY_DETAILS[category];
    if (!details.tips) return [];
    if (category === 'Positive States') {
        return level === 'High' ? details.tips.high : details.tips.moderate;
    }
    if (level === 'Low') {
        return details.tips.low;
    }
    return level === 'Moderate' ? details.tips.moderate : details.tips.high;
  }

  return (
    <div className="space-y-8">
      <AlertDialog open={isSelfHarmAlertOpen} onOpenChange={setIsSelfHarmAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle /> Urgent Safety Notice
            </AlertDialogTitle>
            <AlertDialogDescription>
              {scores.selfHarmMessage || "Your responses indicate you may be having thoughts of self-harm. Please know that your safety is the top priority."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="text-sm text-foreground">
            It is crucial to talk to someone right away. You are not alone, and help is available.
            <ul className="mt-4 list-disc pl-5 space-y-2">
              <li>Contact a crisis hotline or emergency services in your area.</li>
              <li>Reach out to a trusted friend, family member, or mental health professional.</li>
            </ul>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction>I Understand</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div>
        <h1 className="text-3xl font-bold font-headline text-primary md:text-4xl">Your Assessment Report</h1>
        <p className="text-muted-foreground mt-2">
          Generated on {new Date(report.date).toLocaleDateString()}
        </p>
      </div>
      
      <Card className="bg-primary/5">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Sparkles className="text-primary" />
            Overall Wellness Summary
          </CardTitle>
          <CardDescription>
            This AI-generated summary is based on your responses. Remember, this is a tool for self-reflection, not a diagnosis.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {isLoadingFeedback && (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            )}
            {feedback && !isLoadingFeedback && (
                 <div
                    className="prose prose-sm max-w-none text-foreground/80"
                    dangerouslySetInnerHTML={{ __html: feedback }}
                />
            )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Score Breakdown</CardTitle>
          <CardDescription>
            A visual breakdown of your assessment scores. Higher values indicate a greater presence of symptoms in that area.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 text-sm text-muted-foreground space-y-2">
            <p><strong>Score Index:</strong></p>
            <ul className="list-disc pl-5">
              <li><span className="font-semibold text-green-600">Low (0-5):</span> Indicates few or no symptoms.</li>
              <li><span className="font-semibold text-yellow-600">Moderate (6-10):</span> Indicates some symptoms that may cause mild distress.</li>
              <li><span className="font-semibold text-red-600">High (11+):</span> Indicates a significant presence of symptoms that may be causing distress. Professional consultation is recommended.</li>
            </ul>
          </div>
          <ScorePieChart scores={scores} />
        </CardContent>
      </Card>


      <div className="grid gap-6 md:grid-cols-2">
        {scoreEntries.map(([key, score]) => {
          const category = key.replace(/Score$/, '') as QuestionCategory;
          const details = CATEGORY_DETAILS[category];
          if (!details) return null;
          const level = getScoreLevel(score);
          const levelClass = getLevelClass(level);
          const tips = getTips(category, score);

          return (
            <Card key={category}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <details.icon className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline">{category}</CardTitle>
                  </div>
                  <Badge className={cn("text-xs", levelClass)}>{level}</Badge>
                </div>
                <CardDescription className="pt-2">{details.explanation}</CardDescription>
              </CardHeader>
              <CardContent>
                {tips && tips.length > 0 && (
                  <>
                    <h4 className="font-semibold mb-2">Self-care Tips:</h4>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                      {tips.map((tip, i) => <li key={i}>{tip}</li>)}
                    </ul>
                  </>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

       <Alert variant="destructive">
          <Info className="h-4 w-4" />
          <AlertTitle>Disclaimer</AlertTitle>
          <AlertDescription>
            This tool is not a substitute for professional medical advice. If you are concerned about your mental health, please consult a qualified healthcare provider.
          </AlertDescription>
        </Alert>

      <div className="text-center mt-8">
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  );
}

    