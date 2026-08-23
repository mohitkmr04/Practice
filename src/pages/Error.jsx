import { useRouteError } from "react-router-dom";

function Error() {
    const error = useRouteError();

    console.log(error);

    return(
        <div>
            <h1>Oops! Page Not Found</h1>
            <p>{error.status}</p>
            <p>{error.statusText}</p>
        </div>
    )
}

export default Error;