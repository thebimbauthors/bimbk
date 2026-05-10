import axios from 'axios';

const BASE_URL = 'https://public-api.wordpress.com/rest/v1.1/sites/techcrunch.com';

export const fetchArticles = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/posts`);
        return response.data.posts;
    } catch (error) {
        console.error('Error fetching articles from WordPress:', error);
        throw error;
    }
};

export const fetchArticle = async (id) => {
    try {
        const response = await axios.get(`${BASE_URL}/posts/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching article from WordPress:', error);
        throw error;
    }
};
