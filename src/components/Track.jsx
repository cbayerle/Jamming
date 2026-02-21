import React from 'react';
import styles from './Track.module.css';

function Track (props) {
    function removeTrack() {
        props.onRemove(props.track)
    }

    function addTrack() {
        props.onAdd(props.track);
    }

    function addOrRemove() {
        if (props.isRemoval) {
            return (            
             <button className={styles.addTrackButton} onClick={removeTrack}>-</button>
        )} else {
            return (
                <button className={styles.addTrackButton} onClick={addTrack}>+</button>
            )
        }
        }

    return (
        <div className={styles.singleTrack}>
            <p>{props.track.title} / {props.track.artist} / {props.track.album}</p>
            {addOrRemove()}
        </div>
    )
}

export default Track;