import { Welcome } from '@/components/welcome';

export default function Home() {
  return (
    <div className="relative flex flex-1 items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/hospital-background.png')" }}
      />
      <div className="absolute inset-0 bg-white/30" />
      <div className="relative container mx-auto flex h-full items-center justify-center p-4">
        <div className="bg-white/20 backdrop-blur-lg rounded-xl p-8 border border-black/10 shadow-lg">
          <Welcome />
        </div>
      </div>
    </div>
  );
}
