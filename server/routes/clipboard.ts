import { Router, Request, Response } from "express";
import { catchAsync } from "../middleware/errorHandler.js";
import { createClipboard, getClipboard, addNote, editNote, deleteNote, updateSecretKey } from "../services/clipboard.js";
import { generateID } from "../utils/generateID.js";
import { IClipboard } from "../types/clipboardInterface.js";
import { hashSecretKey } from "../utils/hashSecretKey.js";
import { AppError } from "../utils/appError.js";


const router = Router();

router.post("/create", catchAsync(async (req: Request, res: Response) => {
    console.log(req.body);
    const {title, description, userEmail, secretKey} = req.body;

    if(!title || !description || !secretKey) {
        throw new AppError("all fields are required", 400);
    }
    
    const hashedSecretKey = await hashSecretKey(secretKey);
    const newClipboard: IClipboard = {
        title,
        description,
        userEmail,
        secretKey: hashedSecretKey,
        link: generateID(),
    }

    const { clipboardLink } = await createClipboard(newClipboard);

    res.status(201).json({clipboardLink});
}));

router.get("/get/:id", catchAsync(async (req: Request, res: Response) => {
    const secretKey = req.headers['x-secret-key'] as string;
    if(!secretKey) {
        throw new AppError("secret key is required", 400);
    }
    const clipboard = await getClipboard(req.params.id, secretKey);
    res.status(200).json(clipboard);
}));

router.post("/add-note", catchAsync(async (req: Request, res: Response) => {
    const { clipboardId, content, secretKey } = req.body;
    if(!clipboardId || !content || !secretKey) throw new AppError("all fields are required", 400);
    const note = await addNote(clipboardId, content, secretKey);
    res.status(201).json({ note });
}));

router.put("/edit-note", catchAsync(async (req: Request, res: Response) => {
    const { clipboardId, noteId, content, secretKey } = req.body;
    if(!clipboardId || !noteId || !content || !secretKey) throw new AppError("all fields are required", 400);
    const note = await editNote(clipboardId, noteId, content, secretKey);
    res.status(200).json({ note });
}));

router.post("/delete-note", catchAsync(async (req: Request, res: Response) => {
    const { clipboardId, noteId, secretKey } = req.body;
    if(!clipboardId || !noteId || !secretKey) throw new AppError("all fields are required", 400);
    await deleteNote(clipboardId, noteId, secretKey);
    res.status(200).json({ success: true });
}));

router.put("/update-secret-key", catchAsync(async (req: Request, res: Response) => {
    const { clipboardId, oldKey, newKey } = req.body;
    if(!clipboardId || !oldKey || !newKey) throw new AppError("all fields are required", 400);
    await updateSecretKey(clipboardId, oldKey, newKey);
    res.status(200).json({ success: true });
}));

export default router;