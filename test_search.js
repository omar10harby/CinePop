import axios from 'axios';

const token = process.env.VITE_TMDB_READ_ACCESS_TOKEN;

async function testApi() {
    try {
        const response = await axios.get('https://api.themoviedb.org/3/search/multi', {
            params: {
                query: 'matrix',
                page: 1,
                include_adult: false,
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        
        console.log('API call success.');
        console.log('Keys in response data:', Object.keys(response.data));
        console.log('Type of results:', Array.isArray(response.data.results) ? 'array' : typeof response.data.results);
        if (response.data.results && response.data.results.length > 0) {
            console.log('Sample item media_type:', response.data.results[0].media_type);
        }
    } catch (error) {
        console.error('API Error:', error.message);
    }
}

testApi();
