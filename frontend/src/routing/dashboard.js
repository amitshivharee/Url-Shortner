import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "./routeTree.js";
import Dashboard from "../pages/Dashboard.jsx";
import { checkAuth } from "../utils/helper.js";


//ye hmne ek route banaya  hmne is createRoute ko import kiye aur naam diya authROute
export const dashboardRoute = createRoute({
    getParentRoute: () => rootRoute,
    path:'/dashboard',
    component: Dashboard,
    beforeLoad: checkAuth         //matlab jab bhi load hoga dashboard wala page to authentication check karega
}) 