import styles from './Listname.module.css';

function Listname(props) {
    function nameChange(e) {
        props.namePlaylist(e.target.value);
    }

    return (
        <input placeholder="Name your playlist" className={styles.playlistInput} value={props.playlistName} onChange={nameChange}></input>
    )
}

export default Listname;