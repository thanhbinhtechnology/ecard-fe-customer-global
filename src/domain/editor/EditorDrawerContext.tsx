'use client';

import { createContext, useContext } from 'react';

export type EditorDrawerId = 'components' | 'templates' | 'images' | 'music' | 'bg' | 'widgets';

type EditorDrawerContextValue = {
  openDrawer: (drawerId: EditorDrawerId) => void;
};

const EditorDrawerContext = createContext<EditorDrawerContextValue | null>(null);

export function EditorDrawerProvider({
  openDrawer,
  children,
}: {
  openDrawer: (drawerId: EditorDrawerId) => void;
  children: React.ReactNode;
}) {
  return (
    <EditorDrawerContext.Provider value={{ openDrawer }}>
      {children}
    </EditorDrawerContext.Provider>
  );
}

export function useEditorDrawer() {
  const ctx = useContext(EditorDrawerContext);
  return ctx;
}
