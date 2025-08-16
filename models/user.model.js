import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type:String,
        required:[true,'user name is required'],
        trim:true,
        minLength: 2,
        maxLength: 50,
    },
    email: {
        type:String,
        required:[true,'email name is required'],
        unique:true,
        lowercase:true,
        trim:true,
        match: [/\S+@\S+\.\S+/,'please enter a valid email address'],
    },
    password: {
        type:String,
        required:[true,'password is required'],
        trim:true,
        minLength: 6,

    }
},{timestamps:true})

const User = await mongoose.model('User', userSchema);

export default User;