// This file contains functions to handle reviews API interactions.

import request from '../request';

// Fetch all reviews
export const fetchReviews = async () => {
    try {
        const response = await request.get('/api/reviews');
        return response.data;
    } catch (error) {
        console.error('Error fetching reviews:', error);
        throw error;
    }
};

// Fetch a single review by ID
export const fetchReviewById = async (id) => {
    try {
        const response = await request.get(`/api/reviews/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching review with ID ${id}:`, error);
        throw error;
    }
};

// Create a new review
export const createReview = async (reviewData) => {
    try {
        const response = await request.post('/api/reviews', reviewData);
        return response.data;
    } catch (error) {
        console.error('Error creating review:', error);
        throw error;
    }
};

// Update an existing review
export const updateReview = async (id, reviewData) => {
    try {
        const response = await request.put(`/api/reviews/${id}`, reviewData);
        return response.data;
    } catch (error) {
        console.error(`Error updating review with ID ${id}:`, error);
        throw error;
    }
};

// Delete a review
export const deleteReview = async (id) => {
    try {
        const response = await request.delete(`/api/reviews/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting review with ID ${id}:`, error);
        throw error;
    }
};