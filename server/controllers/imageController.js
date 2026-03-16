import userModel from "../models/userModel.js";
import FormData from 'form-data';
import axios from 'axios';

export const generateImage = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!req.user) {
            return res.json({ success: false, message: "Auth failed" });
        }

        const { userId } = req.user;
        const user = await userModel.findById(userId);

        if (!user || !prompt) {
            return res.json({ success: false, message: 'Missing details' });
        }

        if (user.creditBalance <= 0) {
            return res.json({
                success: false,
                message: 'No credit balance',
                creditBalance: user.creditBalance
            });
        }

        const formData = new FormData();
        formData.append('prompt', prompt);

        const response = await axios.post(
            "https://clipdrop-api.co/text-to-image/v1",
            formData,
            {
                headers: {
                    ...formData.getHeaders(),
                    "x-api-key": process.env.CLIPDROP_API
                },
                validateStatus: () => true,   // do NOT throw errors on non-200
                responseType: "arraybuffer"
            }
        );

        // If ClipDrop returned an error (JSON inside binary)
        const contentType = response.headers["content-type"];

        if (contentType.includes("application/json")) {
            const jsonError = JSON.parse(Buffer.from(response.data).toString());
            return res.json({ success: false, message: jsonError.error });
        }

        // Otherwise it's an image
        const base64Image = Buffer.from(response.data).toString("base64");
        const mimeType = response.headers["content-type"]; // jpg/png automatically

        const resultImage = `data:${mimeType};base64,${base64Image}`;

        // Deduct credits
        const updatedUser = await userModel.findByIdAndUpdate(
            user._id,
            { creditBalance: user.creditBalance - 1 },
            { new: true }
        );

        return res.json({
            success: true,
            message: "Image Generated",
            creditBalance: updatedUser.creditBalance,
            resultImage
        });

    } catch (error) {
        console.log("ClipDrop Error:", error);
        return res.json({
            success: false,
            message: "Error generating image"
        });
    }
};
