import request from '../request';

const getBaseUrl = () => {
    return (
        (request && request.defaults && request.defaults.baseURL) ||
        (import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
        'http://127.0.0.1:4444'
    );
};

export const uploadMenuImage = ({ filePath, token, restaurant_id, window_number }) => {
    return new Promise((resolve, reject) => {
        uni.uploadFile({
            url: `${getBaseUrl()}/api/upload/menu`,
            filePath,
            name: 'image',
            formData: {
                restaurant_id: restaurant_id || '',
                window_number: window_number || '',
            },
            header: token ? { Authorization: `Bearer ${token}` } : {},
            success: (res) => {
                try {
                    const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
                    resolve({ statusCode: res.statusCode, data });
                } catch (e) {
                    reject(e);
                }
            },
            fail: reject,
        });
    });
};

export const getMenuResult = (uploadId) => {
    return request({
        url: `/api/upload/menu/${uploadId}/result`,
        method: 'GET',
    });
};