import styles from './SearchBar.module.css';

function SearchBar(props) {
    return(
        <div>
            <input placeholder="Search Spotify for a song or artist" className={styles.searchInput} value={props.searchTerm} onChange={(e) => props.saveSearchTerm(e.target.value)}></input>
            <button>Search Spotify</button>
        </div>
    )
}

export default SearchBar;