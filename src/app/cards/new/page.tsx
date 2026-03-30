import { redirect } from 'next/navigation';

interface NewCardPageProps {
  searchParams?: {
    templateId?: string;
  };
}

export default function NewCardPage({ searchParams }: NewCardPageProps) {
  const templateId = searchParams?.templateId;
  if (templateId) {
    redirect(`/studio/card/new?templateId=${encodeURIComponent(templateId)}`);
  }

  redirect('/studio/card/new');
}
