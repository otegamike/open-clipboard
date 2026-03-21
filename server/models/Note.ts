import { db, Types } from "../lib/db.js";
import type { INote } from "../types/noteInterfaces.js";

const noteSchema = new db.Schema<INote>({
    title: {
        type: String,
        trim: true,
        index: true,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    clipboardId: {
        type: db.Schema.Types.ObjectId,
        ref: "Clipboard",
        required: true,
    }
}, { timestamps: true });

const Note = db.model<INote>("Note", noteSchema);

export default Note;