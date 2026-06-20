import mongoose from 'mongoose'


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
    },
    role: {
        type: String,
        enum: ['user', 'seller'],
        default: 'user'
    }
})


const userModel = mongoose.model('User', userSchema);