const clientId = import.meta.env.VITE_CLIENT_ID;

const requestUrl = `https://accounts.spotify.com/authorize
  ?client_id=${clientId}
  &response_type=code
  &redirect_uri=http://127.0.0.1:5173/callback
  &state=RANDOM_STATE
  &scope=user-read-private%20user-read-email
  &code_challenge_method=S256
  &code_challenge=CODE_CHALLENGE`;

  const getAccessToken = async () => {
    const request = await fetch(url)
  }

  const searchTrack = async query => {
    const searchUrl =`https://api.spotify.com/v1/search?q=${query}&type=track&limit=10&offset=0`;
    const response = await fetch(searchUrl, {
      method: "GET",
      headers: {
        authorization: `Bearer`
      }
    })
    if(!response.ok) throw new Error('Error fetching song');
    const parsed = response.json();

    

    const result = parsed.map(item => {
      return {
        id: item.id,
        name: item.name,
        artist: item.artists,
        album: item.album,
        uri: item.uri
      }})
    return result;
  }

  const createPlaylist = async (name, tracks) => {
    const playlist = tracks.map(track => track.uri);
    const response = await fetch('https://api.spotify.com/v1/me/playlists', {
      method: 'POST',
      headers: {
        authorization: `Bearer`,
        'content-type': 'application/json'
      },
      body: {
        name
      }
    }).then(async res => {
      if(res.ok){
        const addSongs = await fetch(`https://api.spotify.com/v1/playlists/${res.id}/items`, {
          method: 'POST',
          headers:{
            authorization: `Bearer`
          },
          body: {
            uris: JSON.stringify(playlist)
          }
        })
      } else {throw new Error('Error creating playlist')}
    }).then(res => {
      if(res.ok) return true
      throw new Error('Error adding songs')
    })
  }

  export {searchTrack, getAccessToken, createPlaylist}