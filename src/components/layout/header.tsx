'use client';

import Link from 'next/link';
import { MindBloomIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2 transition-transform hover:scale-105">
            <MindBloomIcon className="h-8 w-8 text-primary shadow-sm" />
            <span className="font-bold sm:inline-block font-headline text-xl tracking-tight">
              Mind <span className="text-primary">Bloom</span>
            </span>
          </Link>
        </div>
        <nav className="flex items-center space-x-8 text-sm font-medium">
          <Link
            href="/history"
            className={cn(
              'transition-all hover:text-primary relative py-1',
              pathname === '/history' ? 'text-primary' : 'text-foreground/60',
              pathname === '/history' && "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary after:rounded-full"
            )}
          >
            Past Reports
          </Link>
          <Link
            href="/doctor"
            className={cn(
              'transition-all hover:text-primary relative py-1',
              pathname === '/doctor' ? 'text-primary' : 'text-foreground/60',
              pathname === '/doctor' && "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary after:rounded-full"
            )}
          >
            Doctor Dashboard
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild className="shadow-md">
            <Link href="/assessment">Start Assessment</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}