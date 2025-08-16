import Subscription from "../models/subscription.model.js";


export const createSubscription = async (req, res,next) => {
    try{
        const subscription = await Subscription.create({
            ...req.body,
            user:req.user._id,

        });
        res.status(201).json({ success: true, data: subscription });
    }catch(e){
        next(e);
    }
};

export const getUserSubscription = async (req, res,next) => {
    try{
        // check if the user is same as the token
        if(req.user._id != req.params.id){
            const error = new Error('You are not the owner of this account');
            error.statusCode=401;
            throw error;
        }
        const subscriptions = await Subscription.find({user: req.params.id});
        res.status(200).json({success: true, data: subscriptions});

    }catch(e){
        next(e);
    }
}

export const updateSubscription = async (req, res,next) => {
    try{
        if(req.user._id !=req.params.id){
            const error = new Error('You are not the owner of this account');
            error.statusCode=401;
            throw error;
        }
        const {id,subscriptionId} = req.params;
        const updateData=req.body;
        const subscription=await Subscription.findByIdAndUpdate({user:id,_id:subscriptionId},updateData,{new:true,runValidators:true});
        if(!subscription){
            const error = new Error('Subscription not found');
            error.statusCode=404;
            throw error;
        }
        res.status(200).json({success: true,message:"updated successfully", data: subscription});

    }catch(e){
        next(e);
    }
};

export const deleteSubscription = async (req, res,next) => {
    try{
        if(req.user._id != req.params.id){
            const error = new Error('You are not the owner of this account');
            error.statusCode=401;
            throw error;
        }
        const {id,subscriptionId} = req.params;
        const subscription = await Subscription.findByIdAndDelete({user:id,_id:subscriptionId},{new:true,runValidators:true});
        if(!subscription){
            const error = new Error('Subscription not found');
            error.statusCode=404;
            throw error;
        }
        res.status(200).json({success: true,message:"deleted successfully", data: subscription});

    }catch(e){
        next(e);
    }
};

export const getUpcomingRenewalsForUser = async (req, res,next) => {
    try{
        if(req.user._id != req.params.id){
            const error = new Error('You are not the owner of this account');
            error.statusCode=401;
            throw error;
        }
        const {id} = req.params;
        const daysAhead= parseInt(req.query.days);
        const today=new Date();
        const futureDate=new Date();
        futureDate.setDate(today.getDate()+daysAhead);
        const upcomingRenewals= await Subscription.find({
            user:id,
            renewalDate:{$gte:today,$lte:futureDate},
            status:"active",
        }).sort({renewalDate:1});

        res.status(200).json({
            success: true,
            message:`upcoming renewals withing next ${daysAhead}`,
            data: upcomingRenewals,
        })


    }catch(e){
        next(e);
    }
};