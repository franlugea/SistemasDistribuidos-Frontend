import  { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
    const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
    const [viewAsAdmin, setViewAsAdmin] = useState(false);

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            loginWithRedirect();
        }
    }, [isLoading, isAuthenticated, loginWithRedirect]);


    return viewAsAdmin ? (
        <AdminDashboard onToggleView={() => setViewAsAdmin(!viewAsAdmin)} />
    ) : (
        <UserDashboard onToggleView={() => setViewAsAdmin(!viewAsAdmin)} />
    );
}

export default App;