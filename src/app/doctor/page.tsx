import { DoctorDashboard } from '@/components/doctor/doctor-dashboard';

export default function DoctorPage() {
  return (
    <div className="relative flex flex-1 items-center justify-center py-8 md:py-12">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/hospital-background.png')" }}
      />
      <div className="absolute inset-0 bg-white/30" />
      <div className="relative container mx-auto flex h-full max-w-6xl flex-col items-center justify-center">
        <DoctorDashboard />
      </div>
    </div>
  );
}
