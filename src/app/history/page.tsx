import { HistoryClient } from "@/components/history/history-client";

export default function HistoryPage() {
    return (
        <div className="relative flex flex-1 flex-col items-center">
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/history-background.png')" }}
            />
            <div className="absolute inset-0 bg-white/30" />
            <div className="relative container mx-auto flex w-full max-w-4xl flex-col py-8 md:py-12">
                <div className="mb-8 rounded-xl bg-card/80 p-6 backdrop-blur-lg border border-black/10 shadow-lg">
                    <h1 className="text-3xl font-bold font-headline text-primary md:text-4xl">Your Past Reports</h1>
                    <p className="text-muted-foreground mt-2">
                        Review your previous self-assessment results to track your journey.
                    </p>
                </div>
                <HistoryClient />
            </div>
        </div>
    );
}
