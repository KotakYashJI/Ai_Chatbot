import { Server } from "socket.io"
import { getaianswer, messagetovector } from "../services/ai.service.js";
import cookie from "cookie"
import jwt from "jsonwebtoken"
import usermodel from "../models/user.model.js";
import messageModel from "../models/message.model.js"
import { createMemory, queryMemory } from "../services/vector.service.js";

export const socketserver = (httpserver) => {
    const io = new Server(httpserver);

    io.use(async (socket, next) => {
        const cookies = cookie.parse(socket.handshake.headers?.cookie) || undefined;
        if (!cookies.token) return next(new Error("token not found please login first"));
        try {
            const user = jwt.verify(cookies.token, process.env.JWT_TOKEN);
            const userexist = await usermodel.findOne({ _id: user.id });
            if (!userexist) return next(new Error("user not found please register"));
            socket.user = userexist;
            next();
        } catch (error) {
            next(new Error(error));
        }
    });

    io.on("connection", (socket) => {
        console.log("A User is connected", socket.id);

        socket.on("disconnect", () => {
            console.log("A User is disconnected");
        });

        socket.on("ai-message", async (data) => {
            const chat = await chatModel.findOne({ _id: data.chat });
            if (!chat) return socket.emit(ai - error, "chat id not found please create chat first");
            const [ai_message, messagevector] = await Promise.all([
                messageModel.create({
                    chat: data.chat,
                    message: data.message,
                    user: socket.user._id,
                    role: "user"
                }),
                messagetovector(data.message)
            ]);

            const memory = await queryMemory({
                queryvector: messagevector,
                limit: 5,
                metadata: {
                    user: socket.user._id
                }
            });

            const chathistory = (await messageModel.find({ chat: data.chat }).sort({ createdAt: -1 }).limit(20).lean()).reverse();

            const stm = chathistory.map((item) => {
                return {
                    role: item.role,
                    parts: [{ text: item.message }]
                }
            });

            const ltm = [{
                role: "user",
                parts: [{
                    text: `
                    these are some previous message from the chat, use them to generate a response
                    ${memory.map((item) => item.metadata?.message).join("\n")}
                    `
                }]
            }];

            const [vectormemory, ans] = await Promise.all([
                await createMemory({
                    vectors: messagevector,
                    messageid: ai_message._id,
                    metadata: {
                        user: socket.user._id,
                        message: data.message,
                        chat: data.chat,
                    }
                }),
                await getaianswer([...ltm, ...stm])
            ]);

            const [ai_response, responsevector] = await Promise.all([
                await messageModel.create({
                    chat: data.chat,
                    message: ans,
                    user: socket.user._id,
                    role: "model"
                }),
                await messagetovector(ans)
            ]);

            await createMemory({
                vectors: responsevector,
                messageid: ai_response._id,
                metadata: {
                    user: socket.user._id,
                    message: ai_response.message,
                    chat: data.chat,
                }
            });

            socket.emit("ai-response", ans);
        });

    })
}