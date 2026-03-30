'use client';

import { useMemo } from 'react';
import { useParams } from 'next/navigation';

export function useEditorCardId(): string | undefined {
  const params = useParams<{ id?: string | string[] }>();

  return useMemo(() => {
    const rawId = Array.isArray(params?.id) ? params.id[0] : params?.id;
    if (!rawId || rawId === 'new') return undefined;
    return rawId;
  }, [params]);
}
