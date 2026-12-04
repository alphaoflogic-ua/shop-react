import { Link } from 'react-router';

function NotFoundPage() {
    return (
        <div>
            <h1> Page Not Found </h1>
            <Link to="/"> Back to home  </Link>
        </div>
    );
}

export default NotFoundPage