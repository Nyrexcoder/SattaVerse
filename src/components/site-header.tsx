import { Trophy } from 'lucide-react';
import Link from 'next/link';
import { UserAuthButton } from './user-auth-button';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center">
            <Trophy className="h-6 w-6 mr-2 text-primary" />
            <span className="font-bold text-lg">SattaVerse</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <UserAuthButton />
          </nav>
        </div>
      </div>
    </header>
  );
}
