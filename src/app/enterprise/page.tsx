'use client';

import { useEffect } from 'react';

export default function EnterpriseRedirectPage() {
  useEffect(() => {
    window.location.href = 'http://14.225.192.95:8227/';
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-gray-700" />
    </div>
  );
}
