import { SiteHeader } from '@/components/site-header';
import { SignupForm } from '@/components/signup-form';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
            <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                    Create an account
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-primary hover:text-primary/90">
                        Sign in
                    </Link>
                </p>
            </div>
            <SignupForm />
        </div>
      </main>
    </div>
  );
}
