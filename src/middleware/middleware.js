import jwt from 'jsonwebtoken'

const JWT_SECRET = "your_secret_key";

const checkToken = async(req, res, next)=>{
    try {
        const token = req.headers.authorization;
        if(!token){
            return res.status(401).json({message: "access denied: no token provided"});
        }

        const decoded = jwt.verify(token.split(" ")[1], JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({message: "invaild or expired token"});
    }
}

export default checkToken;