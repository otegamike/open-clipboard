import Clipboard from "../models/Clipboard.js";
import Note from "../models/Note.js";
import { IClipboard } from "../types/clipboardInterface.js";
import { AppError } from "../utils/appError.js";
import { compareSecretKey, hashSecretKey } from "../utils/hashSecretKey.js";

export const createClipboard = async (clipboard: IClipboard): Promise<{
    newClipboard: IClipboard;
    clipboardLink: string;
}> => {
    try {
        const {title, description, userEmail, secretKey, link} = clipboard;
        const newClipboard = new Clipboard({title, description, userEmail, secretKey, link});
        await newClipboard.save();

        const clipboardLink = `${process.env.FRONTEND_URL|| 'https://open-clipboard.netlify.app'}/clipboard/${link}`;
        return {newClipboard, clipboardLink};
    } catch (error) {
        throw new AppError("couldn't create clipboard", 500);
    }
}

export const getClipboard = async (id: string, secretKey: string) => {
    try {
        // ID here is actually the link short string in the frontend ("link"). Wait, let's verify.
        // The frontend splits the URL, so it uses `link` or `_id`?
        // Actually, frontend passes `id` from the URL which is the short link usually.
        // Let's check `Clipboard.findOne({ link: id })` then fallback to `findById`.
        let clipboard = await Clipboard.findOne({ link: id });
        if(!clipboard) {
            clipboard = await Clipboard.findById(id);
        }
        
        if(!clipboard) throw new AppError("clipboard not found", 404);

        const isMatch = await compareSecretKey(secretKey, clipboard.secretKey);
        if(!isMatch) throw new AppError("Invalid secret key", 401);

        const notes = await Note.find({ clipboardId: clipboard._id });
        
        return {
            id: clipboard.link,
            title: clipboard.title,
            description: clipboard.description,
            notes: notes.map(n => ({
                id: n._id?.toString(),
                content: n.content,
                timestamp: (n as any).createdAt
            }))
        };
    } catch (error: any) {
        throw new AppError(error.message || "couldn't get clipboard", error.statusCode || 500);
    }
}

export const addNote = async (clipboardId: string, content: string, secretKey: string) => {
    try {
        let clipboard = await Clipboard.findOne({ link: clipboardId });
        if(!clipboard) clipboard = await Clipboard.findById(clipboardId);
        if(!clipboard) throw new AppError("clipboard not found", 404);

        const isMatch = await compareSecretKey(secretKey, clipboard.secretKey);
        if(!isMatch) throw new AppError("Unauthorized", 401);

        const newNote = new Note({
            title: content.substring(0, 20),
            content,
            clipboardId: clipboard._id
        });
        await newNote.save();
        
        return {
            id: newNote._id?.toString(),
            content: newNote.content,
            timestamp: (newNote as any).createdAt
        };
    } catch(error: any) {
        throw new AppError(error.message || "Failed to add note", error.statusCode || 500);
    }
}

export const editNote = async (clipboardId: string, noteId: string, content: string, secretKey: string) => {
    try {
        let clipboard = await Clipboard.findOne({ link: clipboardId });
        if(!clipboard) clipboard = await Clipboard.findById(clipboardId);
        if(!clipboard) throw new AppError("clipboard not found", 404);

        const isMatch = await compareSecretKey(secretKey, clipboard.secretKey);
        if(!isMatch) throw new AppError("Unauthorized", 401);

        const note = await Note.findById(noteId);
        if(!note || note.clipboardId.toString() !== clipboard._id.toString()) {
            throw new AppError("Note not found or does not belong to clipboard", 404);
        }

        note.content = content;
        note.title = content.substring(0, 20);
        await note.save();

        return {
            id: note._id?.toString(),
            content: note.content,
            timestamp: (note as any).createdAt
        };
    } catch(error: any) {
        throw new AppError(error.message || "Failed to edit note", error.statusCode || 500);
    }
}

export const deleteNote = async (clipboardId: string, noteId: string, secretKey: string) => {
    try {
        let clipboard = await Clipboard.findOne({ link: clipboardId });
        if(!clipboard) clipboard = await Clipboard.findById(clipboardId);
        if(!clipboard) throw new AppError("clipboard not found", 404);

        const isMatch = await compareSecretKey(secretKey, clipboard.secretKey);
        if(!isMatch) throw new AppError("Unauthorized", 401);

        const note = await Note.findById(noteId);
        if(!note || note.clipboardId.toString() !== clipboard._id.toString()) {
            throw new AppError("Note not found or does not belong to clipboard", 404);
        }

        await note.deleteOne();
        return true;
    } catch(error: any) {
        throw new AppError(error.message || "Failed to delete note", error.statusCode || 500);
    }
}

export const updateSecretKey = async (clipboardId: string, oldKey: string, newKey: string) => {
    try {
        let clipboard = await Clipboard.findOne({ link: clipboardId });
        if(!clipboard) clipboard = await Clipboard.findById(clipboardId);
        if(!clipboard) throw new AppError("clipboard not found", 404);

        const isMatch = await compareSecretKey(oldKey, clipboard.secretKey);
        if(!isMatch) throw new AppError("Unauthorized", 401);

        clipboard.secretKey = await hashSecretKey(newKey);
        await clipboard.save();
        return true;
    } catch(error: any) {
        throw new AppError(error.message || "Failed to update secret key", error.statusCode || 500);
    }
}