import styles from './SaveToSpotifyButton.module.css';

function SaveToSpotifyButton(props) {
    function saveFunc() {
        props.saveToSpotify();
    }

    return (
        <button className={styles.saveButton} onClick={saveFunc}>Save to Spotify</button>
    )

}

export default SaveToSpotifyButton;