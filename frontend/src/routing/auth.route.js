import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "./routeTree.js";
import AuthPage from "../pages/AuthPage.jsx";


//ye hmne ek route banaya  hmne is createRoute ko import kiye aur naam diya authROute
export const authRoute = createRoute({
    getParentRoute: () => rootRoute,
    path:'/auth',
    component: AuthPage
}) 





//ye aur bhi cheeje daal skte like beforeload load hone ke pehle
//like jab bhi check krna user authenticated or not to uske util bna skte aur before load me daal skte