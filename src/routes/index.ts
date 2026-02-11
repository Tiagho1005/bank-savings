import { Application } from 'express';
import * as accountsController from "../controllers/accountsController"

export default async (app: Application) => {
    app.post("/accounts",accountsController.createAccount); 

    app.get("/accounts/:id",accountsController.getAccountData);
    
    app.put("/accounts/:id/deposit",accountsController.depositAmmountData);

    app.put("/accounts/:id/withdraw",accountsController.withdrawAmmountData);
}



