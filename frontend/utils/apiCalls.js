const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const handleGetApiCall = async (url) => {
    try {
        const response = await fetch(`${BASE_URL}${url}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    }
    catch (err) {
        console.error('Error', err);
        throw err;
    }
}

export const handlePostApiCall = async (url, body) => {
    try {
        const response = await fetch(`${BASE_URL}${url}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    }
    catch (err) {
        console.error('Error', err);
        throw err;
    }
}

export const handlePutApiCall = async (url, body) => {
    try {
        const response = await fetch(`${BASE_URL}${url}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    }
    catch (err) {
        console.error('Error', err);
        throw err;
    }
}
