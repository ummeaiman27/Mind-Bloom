'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Sparkles } from 'lucide-react';

export function Welcome() {
  return (
    <div className="flex flex-col items-center text-center max-w-2xl">
      <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-primary/10 text-primary mb-6">
        <Sparkles className="mr-2 h-4 w-4" />
        AI-Powered Mental Wellness
      </div>
      <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl md:text-6xl text-foreground">
        Welcome to <span className="text-primary">Mind Bloom</span>
      </h1>
      <p className="mt-6 text-lg leading-8 text-foreground/80">
        Your personal space for self-reflection. This tool is designed to help you understand your emotional well-being through a series of thoughtful questions and AI-driven insights.
      </p>
      <div className="mt-10">
        <Button asChild size="lg" className="h-12 px-8 text-lg font-semibold">
          <Link href="/assessment">Start Self-Assessment</Link>
        </Button>
      </div>

      <Card className="mt-12 w-full text-left bg-white/40 backdrop-blur-md border-white/20 shadow-xl overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-destructive" />
        <CardHeader className="flex-row items-center gap-4">
          <AlertTriangle className="w-8 h-8 text-destructive shrink-0" />
          <div>
            <CardTitle className="text-destructive font-bold">Important Disclaimer</CardTitle>
            <CardDescription className="text-foreground/70 font-medium">Please read carefully before you begin.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground/80 leading-relaxed">
          <p>
            <strong>This tool is for self-awareness and informational purposes only.</strong> It is NOT a substitute for professional medical advice, diagnosis, or treatment.
          </p>
          <p>
            The results are based on your responses and are intended to be a starting point for self-reflection. They do not constitute a clinical diagnosis.
          </p>
          <p className="font-semibold text-destructive/90 bg-destructive/5 p-3 rounded-lg border border-destructive/10">
            If you are in crisis, experiencing thoughts of self-harm, or need immediate assistance, please contact a crisis hotline or seek help from a qualified professional right away. Your life is valuable.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}