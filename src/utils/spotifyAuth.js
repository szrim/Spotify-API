const clientId = import.meta.env.VITE_CLIENT_ID;
const redirectUri = import.meta.env.DEV
  ? 'http://127.0.0.1:5173/callback'
  : 'https://jammming-api.netlify.app/callback';

const createVerifier = () => {
  const makeBytes = new Uint8Array(32);
  crypto.getRandomValues(makeBytes);

  return Array.from(makeBytes, byte => byte.toString(16).padStart(2, '0')).join('')
}

const generateChallenge = async verifier => {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);

  const result = await crypto.subtle.digest('SHA-256', data);
  const bytes = new Uint8Array(result)

  const binary = String.fromCharCode(...bytes);
  const base64 = btoa(binary);

  const challenge = base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

  return challenge;
}

const redirect = async () => {
  const verifier = createVerifier();
  const challenge = await generateChallenge(verifier)
  sessionStorage.setItem('code_verifier', verifier)

  const searchParams = new URLSearchParams({
    client_id: clientId,
    response_type: 'code',
    redirect_uri: redirectUri,
    scope: 'user-read-private user-read-email playlist-modify-public playlist-modify-private',
    code_challenge_method: 'S256',
    code_challenge: challenge
  })
  window.location.href = `https://accounts.spotify.com/authorize?${searchParams.toString()}`
}

const getAuthCode = () => {
  const params = new URLSearchParams(window.location.search)
  const code = params.get('code');
  return code;
}

const getAccessToken = async code => {
  const params = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: redirectUri,
    client_id: clientId,
    code_verifier: sessionStorage.getItem('code_verifier')
  });

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: params
  })
  if(!response.ok) throw new Error(parse.error)
  const parse = await response.json();

  // sessionStorage.setItem('refresh_token', parse.refresh_token)
  // sessionStorage.setItem('expires_at', Date.now() + parse.expires_in * 1000)
  return parse;
}

const getRefreshToken = async (token) => {
  const params = new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: token,
      client_id: clientId
    }
  )
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: params
  })

  if(response.ok) return await response.json()
    throw new Error('Error getting refresh token')
}

export {getAccessToken, redirect, getAuthCode, getRefreshToken}