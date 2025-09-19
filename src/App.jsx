import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./Pages/Home";
import { About } from "./Pages/About";
import { Movies } from "./Pages/Movies";
import { Contact } from "./Pages/Contact";
import Applayout from "./component/layout/Applayout";
import { ErrorPage } from "./component/layout/ErrorPage";
import { getMoviesData } from "./api/GetAPIData";
import { MoviesDetalis } from "./component/UI/MoviesDetalis";


const App = () => {
    const router = createBrowserRouter([
      {
        path : "/",
        element : <Applayout/>,
        errorElement : <ErrorPage/>,
        children : [
          {
        path : "/",
        element : <Home/>,
      },
      {
        path:"/about",
        element : <About/>,
      },
      {
        path : "/movies",
        element : <Movies/>,
        loader: getMoviesData,
      },
      {
        path : "/movies/:movieID",
        element : <MoviesDetalis/>,
        
      },
      {
        path : "/contact",
        element : <Contact/>,
      },
        ]
      },

      
    ]);

    return<RouterProvider router={router}/>;
}

export default App;