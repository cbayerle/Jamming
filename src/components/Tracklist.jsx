import React from 'react';
import Track from './Track.jsx'
import { useState } from 'react';
import styles from './Tracklist.module.css';

function Tracklist (props) {

    return (
        <div className={styles.trackContainer}>
            {props.selectedTracks.map((track)=>{
                return(
                    <div key={track.id}>
                        <Track track={track} isRemoval={true} onRemove={props.removeTrack} />
                    </div>
                );
            })}
        </div>
    )
}

export default Tracklist;