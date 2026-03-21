import Note from "../models/Note.js";
import { INote } from "../types/noteInterfaces.js";
import { AppError } from "../utils/appError.js";

export const createNote = async (note: INote) => {
    try {
        const newNote = new Note(note);
        await newNote.save();
        return newNote;
    } catch (error) {
        throw new AppError("couldn't create note", 500);
    }
}



export const getNotes = async (clipboardId: string) => {
    try {
        const notes = await Note.find({ clipboardId });
        return notes;
    } catch (error) {
        throw new AppError("couldn't get notes", 500);
    }
}

export const updateNote = async (id: string, note: INote) => {
    try {
        const updatedNote = await Note.findByIdAndUpdate(id, note, { new: true });
        return updatedNote;
    } catch (error) {
        throw new AppError("couldn't update note", 500);
    }
}

export const deleteNote = async (id: string) => {
    try {
        const deletedNote = await Note.findByIdAndDelete(id);
        return deletedNote;
    } catch (error) {
        throw new AppError("couldn't delete note", 500);
    }
}