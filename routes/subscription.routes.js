import {Router} from 'express';
import authorize from "../Middleware/auth.middleware.js";
import {
    createSubscription,
    deleteSubscription, getUpcomingRenewalsForUser,
    getUserSubscription,
    updateSubscription
} from "../controller/subscription.controller.js";


const subscriptionRouter = Router();

subscriptionRouter.get('/', (req,res)=> res.send({title:"Get all subscriptions"}));

subscriptionRouter.get('/:id', (req,res)=> res.send({title:"Get subscription details"}));

subscriptionRouter.post('/',authorize, createSubscription);

subscriptionRouter.put('/:id/:subscriptionId', authorize, updateSubscription);

subscriptionRouter.delete('/:id/:subscriptionId', authorize, deleteSubscription );

subscriptionRouter.get('/user/:id', authorize,getUserSubscription);

subscriptionRouter.put('/:id/cancel', (req,res)=> res.send({title:"Cancel all subscriptions"}));
subscriptionRouter.get('/upcoming-renewals/:id', authorize,getUpcomingRenewalsForUser);



export default subscriptionRouter;