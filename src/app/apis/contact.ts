import { ContactFormValues } from '@/app/shared/types/contact';

export async function sendContactForm(values: ContactFormValues) {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  if (!res.ok) throw new Error('送信に失敗しました');
  return res.json();
}
