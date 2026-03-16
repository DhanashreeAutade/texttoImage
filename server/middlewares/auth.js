import jwt from 'jsonwebtoken';

const userAuth = async (req, res, next) => {
        let token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            token = req.headers.token;  // Assign to token variable
        }
        if (!token) {
            return res.json({ success: false, message: "Unauthorized: No token provided" });
        }
        try{
            const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
            if(tokenDecode.id){
                req.user = { userId: tokenDecode.id };
            }else{
                return res.json({ success: false, message: "Unauthorized: Invalid token" });
            }
            next();

        }catch(error){
            res.json({ success: false, message: error.message });
        }
    };
export default userAuth;