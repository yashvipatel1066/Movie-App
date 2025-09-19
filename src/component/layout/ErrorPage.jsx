import { NavLink, useRouteError } from "react-router-dom"

export const ErrorPage = () => {
    const error = useRouteError();

    if(error.status === 404){
        return(
            <section className=" items-center justify-center text-center h-screen">
                <div>
                <figure className="flex items-center justify-center">
                <img
                    src="https://cdn.dribbble.com/users/722246/screenshots/3066818/404-page.gif"
                    alt="404 page"
                    className="mx-auto"
                />
                </figure>
                    <div className="teaxt-center font-bold">
                        <p className="p-4 text-center">The Page you were looking for could not be found</p>
                        <p className="p-4 text-center">....Back to previous page</p>
                    </div>
                </div>
                <NavLink to = "/" className="items-center bg-blue-400 text-white p-4 rounded-lg justify-center ml-40">
                    Go to Home page
                </NavLink>
            </section>
        );
    }
    
    return<h1>The page you are looking does not exist</h1>;
};