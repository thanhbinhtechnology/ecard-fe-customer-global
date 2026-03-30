import { redirect } from 'next/navigation';

// Legacy route kept to avoid breaking existing links
export default function EditorLegacyRedirect() {
  redirect('/studio/template/new');
}
