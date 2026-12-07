'use client';

import useLocalStorage from '@/hooks/use-local-storage';
import { type ReportData } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ReportView } from '../report/report-view';
import { Button } from '../ui/button';
import { Trash2 } from 'lucide-react';

export function HistoryClient() {
  const [reports, setReports] = useLocalStorage<ReportData[]>('mind-bloom-reports', []);

  const handleDelete = (idToDelete: string) => {
    setReports(reports.filter(report => report.id !== idToDelete));
  };

  if (reports.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-dashed rounded-lg">
        <p className="text-muted-foreground">You don't have any saved reports yet.</p>
      </div>
    );
  }

  // Sort reports from newest to oldest
  const sortedReports = [...reports].sort((a, b) => b.date - a.date);

  return (
    <Accordion type="single" collapsible className="w-full space-y-4">
      {sortedReports.map((report) => (
        <AccordionItem key={report.id} value={report.id} className="border-b-0">
          <div className="border rounded-lg overflow-hidden">
            <AccordionTrigger className="p-4 hover:no-underline bg-card hover:bg-secondary/50 transition-colors w-full flex justify-between items-center">
              <div className="text-left">
                <p className="font-semibold text-primary">Assessment from {new Date(report.date).toLocaleDateString()}</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(report.date).toLocaleTimeString()}
                </p>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(report.id);
                }}
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 mr-2"
                aria-label={`Delete report from ${new Date(report.date).toLocaleDateString()}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </AccordionTrigger>
            <AccordionContent className="p-4 md:p-6 bg-background">
              <ReportView reportId={report.id} />
            </AccordionContent>
          </div>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
