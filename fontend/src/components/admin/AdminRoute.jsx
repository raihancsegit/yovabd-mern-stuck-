import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
    const user = JSON.parse(localStorage.getItem('user'));

    // চেক করা হচ্ছে ইউজার লগইন করা কিনা এবং তার রোল 'admin' কিনা
    if (!user || user.role !== 'admin') {
        alert("Access Denied! Admins only.");
        return <Navigate to="/login" />;
    }

    return children;
};

export default AdminRoute;