import { createRoot } from 'react-dom/client'
import './index.css'
import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { routeTree } from './routing/routeTree';
import { Provider } from 'react-redux';


const queryClient = new QueryClient();
const router = createRouter({routeTree})  //hamri application app wala part


createRoot(document.getElementById('root')).render(
  <Provider store={store}>       {/*ye hum isko provide kar bus ki redux ko use karo*/}
  <QueryClientProvider client = {queryClient}>
            <RouterProvider router={router} />       {/* hamari  */}
  </QueryClientProvider>
  </Provider>
)
