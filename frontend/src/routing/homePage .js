import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "./routeTree.js";
import HomePage from "../pages/HomePage.jsx";


//ye hmne ek route banaya  hmne is createRoute ko import kiye aur naam diya authROute
export const homePageRoute = createRoute({
    getParentRoute: () => rootRoute,
    path:'/',
    component: HomePage
}) 