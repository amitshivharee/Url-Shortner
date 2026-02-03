//jiske andar wo saare routes define krne wale
// ki ye hompage ka ye dashboard ka
//app.jsx ko rootlayout bhi bol sakte
import { createRootRoute } from '@tanstack/react-router'       //ye hamara main startgin route hoga
import RootLayout from "../RootLayout.jsx"
import { authRoute } from './auth.route.js'
import { dashboardRoute } from './dashboard.js'
import { homePageRoute } from './homepage.js'


//ye main parent auth.route.js ka
export const rootRoute = createRootRoute({            //ye hamara main component hai jiske andar wo saare routes aane waale hai
    component:  RootLayout             //isme root rootlayout yaani app.jsx dala
  })


// const routeTree = rootRoute.addChildren([indexRoute, aboutRoute])
export const routeTree = rootRoute.addChildren([
          homePageRoute,
          authRoute,
          dashboardRoute
])

//krna padega warna hum isko main.jsx me kese use karenge
