import { questions } from '@/lib/questions';
import { QuestionnaireClient } from '@/components/questionnaire/questionnaire-client';

export default function AssessmentPage() {
  return (
    <div className="relative flex flex-1 items-center justify-center py-8 md:py-12">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/assessment-background.png')" }}
      />
      <div className="absolute inset-0 bg-white/30" />
      <div className="relative container mx-auto flex h-full max-w-2xl items-center justify-center">
        <QuestionnaireClient questions={questions} />
      </div>
    </div>
  );
}
