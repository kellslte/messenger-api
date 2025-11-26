import { Schema, model, Types } from "mongoose"

const messageSchema = new Schema({
    type: {
        type: String,
        enum: ['audio', 'text', 'video', 'image'],
        required: true,
    },
    requestType: {
        type: String,
        enum: ['direct_message', 'broadcast_message', 'group_chat_message'],
        required: true
    },
    groupChatMessageDetails: {
        groupChat: {
            ref: 'GroupChat',
            type: Types.ObjectId
        },
        receivers: [{
            ref: 'User',
            type: Types.ObjectId
        }]
    },
    content: {
        type: String,
        required: true,
    },
    sender: {
        ref: 'User',
        type: Types.ObjectId
    },
    receivers: [{
        ref: 'User',
        type: Types.ObjectId
    }]
}, { timestamps: true });

export const Message = model('Message', messageSchema)