'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAppContext } from '@/lib/app-provider';
import { Skeleton } from '@/components/ui/skeleton';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { currentUser, isAuthLoading } = useAppContext();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isAuthLoading && !currentUser) {
      router.push(`/?redirect=${pathname}`);
    }
  }, [currentUser, isAuthLoading, router, pathname]);

  if (isAuthLoading || !currentUser) {
    return (
      <div className="p-4 md:p-8 space-y-6">
        <div className="space-y-2">
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-5 w-2/3" />
        </div>
        <Skeleton className="h-24 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Skeleton className="h-48 w-full" />
            <div className="lg:col-span-2 space-y-6">
                <Skeleton className="h-48 w-full" />
                 <Skeleton className="h-48 w-full" />
            </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
