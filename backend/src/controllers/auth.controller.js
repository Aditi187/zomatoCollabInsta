const userModel = require('../models/user.model'); 
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const foodPartnerModel = require('../models/foodpartner.model')

async function registerUser(req, res){
     const { fullname, email, password } = req.body;

     const isUserAlreadyExists = await userModel.findOne({ email });

        if(isUserAlreadyExists){
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            fullname,
            email,
            password: hashedPassword
        });

       // user is already created . so when the user will do a request next time on server . we must know that this user is authenticated or not
       // token is a digital key that proves: “Yes, this user is already authenticated
       // we use cookies to save the token on client side

         const token = jwt.sign({
                userId: user._id,
            },process.env.JWT_SECRET);

        res.cookie("token", token);

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                fullname: user.fullname,
                email: user.email
            }
        });

}

async function loginUser(req, res){
    const { email, password } = req.body;
    const user = await userModel.findOne({ email })

    if(!user){
       return res.status(400).json({
        message: "invalid email or password"
       })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message: "invalid email or password"
              })
    }

    const token = jwt.sign({
                userId: user._id,
            },process.env.JWT_SECRET);

        res.cookie("token", token);

        res.status(200).json({
            message: "User logged in successfully",
            user: {
                id: user._id,
                fullname: user.fullname,
                email: user.email
            }
        });

}

function logoutUser(req, res){
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    });
}

async function registerFoodPartner(req , res){
      const {name , email , password} = req.body;

      const isAccountAlreadyExists = await foodPartnerModel.findOne({email});

       if(isAccountAlreadyExists){
          return res.status(400).json({
            message: "Food partner account already exists"
          });

       }

       const hashedPassword = await bcrypt.hash(password , 10);

       const foodPartner = await foodPartnerModel.create({
        name,
        email, 
        password : hashedPassword
       })

       const token = jwt.sign({
        id : foodPartner._id,
       },process.env.JWT_SECRET);

       res.cookie("token" , token);

       res.status(201).json({
        message: "Food partner registered successfully",
        foodPartner : {
            id : foodPartner._id,
            email:foodPartner.email,
            name: foodPartner.name
        }
    })
}

    async function loginFoodPartner(req , res){

        const{email , password} = req.body;
        const foodPartner = await foodPartnerModel.findOne({email});

        if(!foodPartner){
            return res.status(400).json({
                message : "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(password , foodPartner.password);
         
        if(!isPasswordValid){
            return res.status(400).json({
                message:"Invalid email or password"
            })
        }

        const token = jwt.sign({
            id: foodPartner._id,
        },process.env.JWT_SECRET);

        res.cookie("token" , token);

        res.status(200).json({
            message: "Food partner logged in successfully",
            foodPartner:{
                _id: foodPartner._id,
                email: foodPartner.email,
                name: foodPartner.name
            }
        });

}

function logoutFoodPartner(req , res){ 
    res.clearCookie("token");
    res.status(200).json({
        message: "Food partner logged out successfully"
    });
}


module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}
