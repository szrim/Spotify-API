const clientId = import.meta.env.VITE_CLIENT_ID;

  export function generateCodeVerifier() {
  const randomBytes = new Uint8Array(32);
  crypto.getRandomValues(randomBytes);

  return Array.from(randomBytes, byte =>
    byte.toString(16).padStart(2, '0')
  ).join('');
}

export async function generateCodeChallenge(verifier) {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);

  const digest = await crypto.subtle.digest('SHA-256', data);

  const bytes = new Uint8Array(digest);
  const binary = String.fromCharCode(...bytes);
  const base64 = btoa(binary);

  const challenge = base64
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  return challenge;
}

export const redirect = async () => {
  const verifier = generateCodeVerifier();
  const challenge = await generateCodeChallenge(verifier);

  sessionStorage.setItem('code_verifier', verifier);

  const params = new URLSearchParams({
    client_id: clientId,
    response_type: 'code',
    redirect_uri: 'http://127.0.0.1:5173/callback',
    scope: 'user-read-private user-read-email playlist-modify-public playlist-modify-private',
    code_challenge_method: 'S256',
    code_challenge: challenge
  });

  window.location.href =
    `https://accounts.spotify.com/authorize?${params.toString()}`;
}

export async function getAccessToken(code) {
  const verifier = sessionStorage.getItem('code_verifier');

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      client_id: clientId,
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: 'http://127.0.0.1:5173/callback',
      code_verifier: verifier
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error_description || 'Token exchange failed');
  }

  const data = await response.json();

  return data;
}