import React from 'react'
import { getAuth } from '../helper';
import { Navigate } from 'react-router';
import Decode_Token from '../utils/index';

function Guard({children}) {
    const token=getAuth();
    const UserData=Decode_Token(token);
    if(token === undefined) return <Navigate to={"/login"} />;
    if(UserData.UserType === '2') return <Navigate to={"/Dashboard"} />;
    if(UserData.UserType === '3') return <Navigate to={"/Doc-Dashboard"} />;
    if(UserData.UserType === '1') return <Navigate to={"/Super-Admin-Dashboard"} />;
    return children
}

export default Guard
