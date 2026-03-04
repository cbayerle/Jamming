import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SearchResults from './components/SearchResults.jsx'
import Tracklist from './components/Tracklist.jsx'
import Listname from './components/Listname.jsx'
import SaveToSpotify from './components/SaveToSpotifyButton.jsx';
import SearchBar from './components/SearchBar.jsx';
import Spotify from './util/Spotify.js';

function App(props) {
  const [count, setCount] = useState(0)
  const [playlistName, setPlaylistName] = useState("");
  const [selectedTracks, setSelectedTracks] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  // const [uris, setUris] = useState([]);
  // const searchResults = props.tracks;
  // let uris = [];
  const [searchTerm, setSearchTerm] = useState("");

  function addTrack(track) {
    if (selectedTracks.some(savedTrack => savedTrack.id === track.id)) {
      return;
    }
    setSelectedTracks((prev) => [...prev, track])
    console.log("Selected tracks: ", selectedTracks);
  }

  // this function needs to be updated to remove the track
  function removeTrack(track) {
    setSelectedTracks((selectedTracks.filter(selectedTrack => selectedTrack.id !== track.id)));
  }

  function namePlaylist(name) {
    setPlaylistName(name);
  }

  function saveSearchTerm(term) {
    setSearchTerm(term);
  }

  function searchSpotify() {
    Spotify.searchSpotify(searchTerm).then(setSearchResults);
    console.log("Search results: ", searchResults);
  }

  function saveToSpotify() {
  //  uris = selectedTracks.map(track => track.uri);
  }

  return (
    <>
      <div className="app">
        <div className="searchBarSection">
          <SearchBar searchSpotify={searchSpotify} saveSearchTerm={saveSearchTerm} />
        </div>
        <div className="fullPanel">
          <div className="appSection">
            <div>
              <h2>Results</h2>
            </div>
            <SearchResults searchResults={searchResults} addTrack={addTrack} />
          </div>
          <div className="appSection">
            <Listname playlistName={playlistName} namePlaylist={namePlaylist}/>
            <Tracklist selectedTracks={selectedTracks} removeTrack={removeTrack} />
            <SaveToSpotify saveToSpotify={saveToSpotify} />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
