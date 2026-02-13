
const adminMiddleware = (request, response, next) =>{
    const isUserAdmin = request.userIsAdmin

    if (!isUserAdmin) {
        return response.status(401).json({ error: 'user not authorized'})
    }
    
    return next();
    
};

export default adminMiddleware