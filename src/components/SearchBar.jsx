import styles from './SearchBar.module.css';

// may need to prevent default for onChange
function SearchBar(props) {
    function runSearch(event) {
        event.preventDefault();
        props.searchSpotify();
    }

    return(
        <div>
            <input placeholder="Search Spotify for a song or artist" className={styles.searchInput} value={props.searchTerm} onChange={(e) => props.saveSearchTerm(e.target.value)}></input>
            <button onClick={runSearch}>Search Spotify</button>
        </div>
    )
}

export default SearchBar;