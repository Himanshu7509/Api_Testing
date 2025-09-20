import express from 'express'
import checkToken from '../middleware/middleware.js'
import { createUserForm, getAllDetails, getUserForms, updateUserForm, deleteUserForm } from '../controllers/user-form.controller.js'

const userFormRouter  = express.Router();

userFormRouter.post('/user-form',checkToken, createUserForm)
userFormRouter.get('/user-detail/:userId',checkToken, getUserForms)
userFormRouter.put('/update-user/:userId',checkToken, updateUserForm)
userFormRouter.delete('/delete-form/:userId',checkToken, deleteUserForm)
userFormRouter.get('/all-users',checkToken, getAllDetails)

export default userFormRouter;