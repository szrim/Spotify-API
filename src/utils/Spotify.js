import { redirect } from "./spotifyAuth";

  const searchTrack = async (query, accessToken) => {
    const searchUrl =`https://api.spotify.com/v1/search?q=${query}&type=track&limit=10&offset=0`;
    const response = await fetch(searchUrl, {
      method: "GET",
      headers: {
        authorization: `Bearer ${accessToken}`
      }
    })
    if(!response.ok) throw new Error('Error fetching song');
    const parsed = await response.json();

    console.log('tracks:')
    console.log(parsed.tracks.items)

    const result = parsed.tracks.items.map(item => {
      return {
        id: item.id,
        name: item.name,
        artist: item.artists[0].name,
        album: item.album.name,
        uri: item.uri
      }})
    return result;
  }

  const createPlaylist = async (name, tracks, accessToken) => {
    if(!accessToken) redirect()
    const playlist = tracks.map(track => track.uri);
    const response = await fetch('https://api.spotify.com/v1/me/playlists', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${accessToken}`,
        'content-type': 'application/json'
      },
      body: {
        name: JSON.stringify(name)
      }
    }).then(async res => {
      if(res.ok){
        const addSongs = await fetch(`https://api.spotify.com/v1/playlists/${result.id}/items`, {
          method: 'POST',
          headers:{
            authorization: `Bearer ${accessToken}`,
            'content-type': 'application/json'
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

  export {searchTrack, createPlaylist}