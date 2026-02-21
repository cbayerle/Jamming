import React from 'react';
import Track from './Track.jsx'
import { useState } from 'react';
import styles from './SearchResults.module.css';

function SearchResults (props) {

    return (
        <div className={styles.searchContainer}>
            {props.searchResults.map((track)=>{
                return(
                    <div key={track.id}>
                        <Track track={track} onAdd={props.addTrack} />
                    </div>
                );
            })}
        </div>
    )
}

export default SearchResults;