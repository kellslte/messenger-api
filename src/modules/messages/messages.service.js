import { Message } from "./messages.model.js";


export const getMessagesBySenderId = async (userId) => {
    return await Message.find({ 
        where: {
            sender: userId
        }
    }).exec()
}

export const getGroupChatMessages = async (groupChatId) => {
    return await Message.find({
        groupChatMessageDetails: {
            groupChatId
        }
    }).exec();
}

export const getMessageBySenderId = async (userId) => {
    return await Message.findOne({
        sender: userId
    })
}

export const createMessage = async (payload) => {
    return await Message.create(payload);
}

export const updateMessage = async (userId, messageId, content) => {
    return await Message.findOneAndUpdate({
        sender: userId,
        _id: messageId
    }, { content }, { new: true, lean: true });
}

export const deleteMessage = async (userId, messageId) => {
    return await Message.findOneAndDelete({ 
        sender: userId,
        _id: messageId
    });
}