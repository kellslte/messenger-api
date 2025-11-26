import * as z from "zod";

export const createMessageSchema = z.object({
    requestType: z.enum('direct_message', 'broadcast_message', 'group_chat_message'),
    type: z.enum('audio', 'text', 'video', 'image'),
    groupChatMessageDetails: z.object({
        groupChat: z.string(),
        receivers: z.array(z.string())
    }).optional(),
    content: z.string(),
    sender: z.string(),
    receivers: z.array(z.string())
})

export const updateMessageSchema = z.object({
    userId: z.string(),
    messageId: z.string(),
    content: z.string()
})

export const deleteMessageSchema = z.object({
    userId: z.string(),
    messageId: z.string(),
})
