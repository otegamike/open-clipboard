import { db, Types } from "../lib/db.js";
import type { IClipboard } from "../types/clipboardInterface.js";

const clipboardSchema = new db.Schema<IClipboard>({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    secretKey: {
        type: String,
        required: true,
    },
    link: {
        type: String,
        required: true,
    },
    userId: {
        type: String,
    },
    userEmail: {
        type: String,
    },
}, { timestamps: true });

const Clipboard = db.model<IClipboard>("Clipboard", clipboardSchema);

export default Clipboard;