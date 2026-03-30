import { redirect } from 'next/navigation';

interface EditCardPageProps {
  params: {
    id: string;
  };
}

export default function EditCardPage({ params }: EditCardPageProps) {
  redirect(`/studio/card/${params.id}`);
}
