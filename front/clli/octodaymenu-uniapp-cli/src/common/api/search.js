// This file handles search-related API requests.

import request from '../request';

// Function to search for items based on query
export const searchItems = async (query) => {
    try {
        const response = await request({
            url: '/api/search',
            method: 'GET',
            params: { query }
        });
        return response.data;
    } catch (error) {
        console.error('Error searching items:', error);
        throw error;
    }
};