const clientId = '4c60782161f845c98f9ca21b0a0c2fdd';
const redirectUri = 'https://localhost:5173/auth/callback'; // https://localhost:5173/

const Spotify = {
    getAccessToken() {
        /**
         * Generates a random string for PKCE code verifier and challenge.
         */
        function generateRandomString(length) {
        let text = '';
        const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

        for (let i = 0; i < length; i++) {
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        }
        return text;
        }

        /**
         * Generates a PKCE code challenge from a code verifier.
         */
        async function generateCodeChallenge(codeVerifier) {
        const digest = await crypto.subtle.digest(
            'SHA-256',
            new TextEncoder().encode(codeVerifier)
        );
        return btoa(String.fromCharCode(...new Uint8Array(digest)))
            .replace(/=/g, '')
            .replace(/\+/g, '-')
            .replace(/\//g, '_');
        }

        /**
         * Redirects the user to Spotify for authorization.
         */
        function redirectToSpotifyAuth(clientId, redirectUri, codeChallenge) {
        const scope = 'user-read-private user-read-email';
        const authUrl = new URL('https://accounts.spotify.com/authorize');

        const params = {
            response_type: 'code',
            client_id: clientId,
            scope: scope,
            redirect_uri: redirectUri,
            code_challenge_method: 'S256',
            code_challenge: codeChallenge,
        };

        authUrl.search = new URLSearchParams(params).toString();
        window.location.href = authUrl.toString();
        }

        /**
         * Exchanges the authorization code for an access token.
         */
        async function getAccessToken(clientId, redirectUri, code, codeVerifier) {
        const response = await fetch('https://accounts.spotify.com/api/token', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
            client_id: clientId,
            grant_type: 'authorization_code',
            code: code,
            redirect_uri: redirectUri,
            code_verifier: codeVerifier,
            }),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch access token');
        }

        return response.json();
        }

        // Example usage:
        // 1. Generate code verifier and challenge
        const codeVerifier = generateRandomString(64);
        generateCodeChallenge(codeVerifier).then((codeChallenge) => {
        // 2. Redirect to Spotify for authorization
        redirectToSpotifyAuth('YOUR_CLIENT_ID', 'YOUR_REDIRECT_URI', codeChallenge);
        });

        // After redirect, extract the code from the URL and call:
        // getAccessToken('YOUR_CLIENT_ID', 'YOUR_REDIRECT_URI', codeFromUrl, codeVerifier)
        //   .then((data) => console.log('Access Token:', data.access_token));

    },

    searchSpotify (term) {
        const access_token = Spotify.getAccessToken();
        return fetch(`https://api.spotify.com/v1/search?type=track&q=${term}`, {
                headers: {
                    Authorization: `Bearer ${access_token}`,
                }
            }).then(response => {
                return response.json();
            }).then(jsonResponse => {
                if (!jsonResponse.tracks) {
                    return [];
                }
                return jsonResponse.tracks.items.map(track => ({
                    // return a map of the track objects into an array which will be used by setter
                    id: track.id,
                    title: track.name,
                    artist: track.artists[0].name,
                    album: track.album.name,
                    uri: track.uri 
                }))
            });
    },
}


export default Spotify;