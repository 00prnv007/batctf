const path = require('path');

exports.handler = async (event, context) => {
    const requestPath = event.path;

    // Handle different routes
    if (requestPath === '/' || requestPath === '/index') {
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'text/html',
            },
            body: 'Redirecting to index.html'
        };
    }

    if (requestPath === '/login') {
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'text/html',
            },
            body: 'Redirecting to login.html'
        };
    }

    if (requestPath === '/admin') {
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'text/html',
            },
            body: 'Redirecting to admin page'
        };
    }

    return {
        statusCode: 404,
        body: 'Not Found'
    };
};
