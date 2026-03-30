'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Studio() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/studio/templates');
  }, [router]);

  return <div></div>;
}
