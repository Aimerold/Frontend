const API_URL = import.meta.env.VITE_API_URL || 'https://bouanga.onrender.com';

export interface SubmissionPayload {
  type: 'join' | 'buy' | 'contact';
  project_id?: string | null;
  project_title?: string | null;
  first_name: string;
  last_name: string;
  email: string;
  reason: string;
}

export async function submitProjectRequest(payload: SubmissionPayload) {
  const res = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => null);
    throw new Error(error?.detail || "Erreur lors de l'envoi de la demande");
  }

  return res.json();
}
