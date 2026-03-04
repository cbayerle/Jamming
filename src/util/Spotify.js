const clientId = '4c60782161f845c98f9ca21b0a0c2fdd'; // Replace with your actual Client ID
// Using loopback address - HTTP allowed for local development per Spotify docs
const redirectUri = 'http://127.0.0.1:5173/callback'; // Must match Spotify Dashboard exactly

const Spotify = {
    accessToken: null,
    codeVerifier: null,

    generateRandomString(length) {
        let text = '';
        const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < length; i++) {
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        }
        return text;
    },

    async generateCodeChallenge(codeVerifier) {
        const digest = await crypto.subtle.digest(
            'SHA-256',
            new TextEncoder().encode(codeVerifier)
        );
        return btoa(String.fromCharCode(...new Uint8Array(digest)))
            .replace(/=/g, '')
            .replace(/\+/g, '-')
            .replace(/\//g, '_');
    },

    redirectToSpotifyAuth(codeChallenge) {
        const scope = 'user-read-private user-read-email';
        const authUrl = new URL('https://accounts.spotify.com/authorize');

        const params = {
            response_type: 'code',
            client_id: clientId,
            scope: scope,
            redirect_uri: redirectUri, // Must match dashboard exactly
            code_challenge_method: 'S256',
            code_challenge: codeChallenge,
        };

        authUrl.search = new URLSearchParams(params).toString();
        window.location.href = authUrl.toString();
    },

    async getAccessToken(code, codeVerifier) {
        const response = await fetch('https://accounts.spotify.com/api/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                client_id: clientId,
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: redirectUri, // Must match dashboard exactly
                code_verifier: codeVerifier,
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Spotify Token Error:', errorData);
            // Check if error is about redirect_uri
            if (errorData.error === 'invalid_grant' || errorData.error_description?.includes('redirect_uri')) {
                console.error('Redirect URI mismatch. Ensure https://localhost:5173/auth/callback is registered in Spotify Dashboard');
            }
            throw new Error(`Failed to fetch access token: ${errorData.error_description || 'Unknown error'}`);
        }

        const data = await response.json();
        this.accessToken = data.access_token;
        return data;
    },

    async searchSpotify(term) {
        if (!this.accessToken) {
            await this.startAuthFlow();
            return [];
        }

        const response = await fetch(`https://api.spotify.com/v1/search?type=track&q=${term}`, {
            headers: {
                Authorization: `Bearer ${this.accessToken}`,
            }
        });

        if (!response.ok) {
            throw new Error('Failed to search Spotify');
        }

        const jsonResponse = await response.json();
        if (!jsonResponse.tracks) {
            return [];
        }

        return jsonResponse.tracks.items.map(track => ({
            id: track.id,
            title: track.name,
            artist: track.artists[0].name,
            album: track.album.name,
            uri: track.uri
        }));
    },

    async startAuthFlow() {
        this.codeVerifier = this.generateRandomString(64);
        localStorage.setItem('code_verifier', this.codeVerifier);
        const codeChallenge = await this.generateCodeChallenge(this.codeVerifier);
        this.redirectToSpotifyAuth(codeChallenge);
    },

    async handleRedirect() {
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');
        const codeVerifier = localStorage.getItem('code_verifier');

        if (code && codeVerifier) {
            await this.getAccessToken(code, codeVerifier);
            window.history.pushState({}, document.title, window.location.pathname);
            return true;
        }
        return false;
    }
};

// On page load, call Spotify.handleRedirect() to check for a redirect code.
// Then, call Spotify.searchSpotify(term) to search.
export default Spotify;
