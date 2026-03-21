import { Types } from "../lib/db.js";

export interface INote {
    title: string;
    content: string;
    clipboardId: Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}