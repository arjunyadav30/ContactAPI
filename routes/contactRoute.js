import express from "express";
import {getContacts, save,getContactById, updateContactById, deleteContactById} from "./../controller/contactController.js"
import { Contact } from "../model/Contact.js";
import { isAuthenticate } from "./../middlewares/auth.js";

const router = express.Router();

router.post("/save",isAuthenticate,save);
router.get("/getAllcontacts",getContacts);
router.get("/:id",getContactById);
router.put("/:id",updateContactById);
router.delete("/:id",deleteContactById);


export const contactRoutes = router;

