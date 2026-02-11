import {Request, Response} from "express";

const accounts:{
    id : number,
    usserName : string,
    balance : number
} [] = []

export const createAccount=(req : Request, res : Response)=> {
    const accountInfo = {
        id : accounts.length+1,
        usserName : req.body.usserName,
        balance : req.body.ammount
    }

    accounts.push(accountInfo)
    console.log(accounts);
    res.status(201).json(accountInfo)

} 

export const getAccountData=(req : Request, res : Response)=> {
    const id = Number (req.params.id)
    const accountInfo = accounts.find(account=>account.id==id)
    if (!accountInfo) {
        res.json ({
            error : "No exist"
        })
    } 
    res.status(200).json(accountInfo)
}

export const depositAmmountData=(req : Request, res : Response)=>{
    const ammount = req.body.ammount
    const usserId = Number (req.params.id)
    const accountInfo = accounts.find(account=>account.id==usserId)
     if (!accountInfo||accountInfo==undefined) {
        res.json ({ 
            error : "No exist"
        })
    } 
    if (accountInfo?.balance) {
        accountInfo.balance = accountInfo?.balance + ammount 
    }
    res.json(accountInfo)
}

export const withdrawAmmountData=(req : Request, res : Response)=>{
    const ammount = req.body.ammount
    const usserId = Number (req.params.id)
     const accountInfo = accounts.find(account=>account.id==usserId)
     if (!accountInfo||accountInfo==undefined) {
        res.json ({ 
            error : "No exist"
        })
    } 
    if (accountInfo?.balance && accountInfo?.balance < ammount) {
        res.json ({
            error : "Insuficient funds"
        })
    }
    if (accountInfo?.balance) {
        accountInfo.balance = accountInfo?.balance - ammount 
    }
    res.json(accountInfo)
}