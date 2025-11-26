import { Router } from "express";
import { deleteMessage, editMessage, getMessage, getMessages, sendMessage } from "./messages.controller.js";
const router = Router();

router.get('/:userId', getMessages);

router.get('/:userId/conversations/:messageId', getMessage);

router.post('/', sendMessage);

router.put('/:userId/conversations/:messageId', editMessage);

router.delete('/:userId/conversations/messageId', deleteMessage);

export const messagesRouter = router;