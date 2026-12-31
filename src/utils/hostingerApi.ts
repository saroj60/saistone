// Optional Hostinger MySQL + PHP REST API sync helper.
// Matches endpoints in hostinger-backend/api/*.php

const TOKEN_KEY = 'saistone_hostinger_token_v1';

export function getHostingerToken(): string | null {
  try {
    return sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setHostingerToken(token: string | null): void {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore
  }
}

export async function hostingerLogin(
  apiBaseUrl: string,
  username: string,
  password: string
): Promise<{ ok: boolean; token?: string; error?: string }> {
  try {
    const base = apiBaseUrl.replace(/\/+$/, '');
    const res = await fetch(`${base}/auth.php?action=login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const json = (await res.json()) as { ok?: boolean; token?: string; error?: string };
    if (!res.ok || !json.token) {
      return { ok: false, error: json.error || 'Login failed on Hostinger API' };
    }
    setHostingerToken(json.token);
    return { ok: true, token: json.token };
  } catch {
    return { ok: false, error: 'Could not reach Hostinger API URL' };
  }
}

export async function hostingerSaveCms(
  apiBaseUrl: string,
  key: string,
  value: unknown
): Promise<boolean> {
  const token = getHostingerToken();
  if (!token) return false;
  try {
    const base = apiBaseUrl.replace(/\/+$/, '');
    const res = await fetch(`${base}/cms.php`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ key, value }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function hostingerFetchErpResource<T>(
  apiBaseUrl: string,
  resource: 'candidates' | 'job_orders' | 'invoices' | 'staff' | 'transactions' | 'accounts'
): Promise<T[] | null> {
  const token = getHostingerToken();
  if (!token) return null;
  try {
    const base = apiBaseUrl.replace(/\/+$/, '');
    const res = await fetch(`${base}/erp.php?resource=${resource}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T[] };
    return Array.isArray(json.data) ? json.data : null;
  } catch {
    return null;
  }
}
