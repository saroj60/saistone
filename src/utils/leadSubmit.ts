export interface LeadSubmissionPayload {
  type: 'employer' | 'candidate' | 'internship' | 'contact';
  subject: string;
  recipientEmail: string;
  customEndpoint?: string;
  fields: Record<string, string>;
  file?: File | null;
}

export interface LeadSubmissionResult {
  delivered: boolean;
  providerMessage: string;
  fallbackMailto: string;
  whatsappUrl: string;
}

export function buildWhatsAppLink(phoneDigits: string, text: string) {
  const cleanPhone = phoneDigits.replace(/[^\d]/g, '') || '971569493770';
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export async function submitLead(payload: LeadSubmissionPayload): Promise<LeadSubmissionResult> {
  const bodyLines = Object.entries(payload.fields)
    .filter(([, v]) => Boolean(v && v.trim()))
    .map(([k, v]) => `${k}: ${v}`);

  const plainTextBody = bodyLines.join('\n');
  const fallbackMailto = `mailto:${payload.recipientEmail}?subject=${encodeURIComponent(
    payload.subject
  )}&body=${encodeURIComponent(plainTextBody)}`;
  const whatsappUrl = buildWhatsAppLink(
    '971569493770',
    `${payload.subject}\n\n${plainTextBody}`
  );

  const endpoint =
    payload.customEndpoint?.trim() ||
    `https://formsubmit.co/ajax/${encodeURIComponent(payload.recipientEmail)}`;

  try {
    const formData = new FormData();
    formData.append('_subject', payload.subject);
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    formData.append('Lead Type', payload.type.toUpperCase());

    Object.entries(payload.fields).forEach(([key, value]) => {
      if (value && value.trim()) {
        formData.append(key, value);
      }
    });

    if (payload.file) {
      formData.append('attachment', payload.file, payload.file.name);
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    });

    if (!res.ok) {
      return {
        delivered: false,
        providerMessage:
          'Your submission has been saved in our Admin Leads Inbox. Please confirm via Email or WhatsApp below for immediate response.',
        fallbackMailto,
        whatsappUrl,
      };
    }

    const json = (await res.json().catch(() => null)) as
      | { success?: string | boolean; message?: string }
      | null;

    if (json && json.success === 'false') {
      return {
        delivered: false,
        providerMessage:
          json.message ||
          'Form email endpoint needs one-time activation. Your lead is saved locally — use Email or WhatsApp below for immediate delivery.',
        fallbackMailto,
        whatsappUrl,
      };
    }

    return {
      delivered: true,
      providerMessage: `Successfully delivered to ${payload.recipientEmail} and logged in the Admin Leads Inbox.`,
      fallbackMailto,
      whatsappUrl,
    };
  } catch {
    return {
      delivered: false,
      providerMessage:
        'Could not reach the email relay right now. Your lead has been saved locally — click Email or WhatsApp below to send instantly.',
      fallbackMailto,
      whatsappUrl,
    };
  }
}
