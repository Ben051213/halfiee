import React from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

const Auth = ({ user }) => {
    const handleLogin = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (error) {
            console.error("Error signing in:", error);
            alert("Failed to sign in. Check console for details.");
        }
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Error signing out:", error);
        }
    };

    return (
        <div className="auth-container">
            {user ? (
                <div className="user-profile">
                    <img
                        src={user.photoURL}
                        alt={user.displayName}
                        className="user-avatar"
                    />
                    <button onClick={handleLogout} className="btn-logout">
                        Sign Out
                    </button>
                </div>
            ) : (
                <button onClick={handleLogin} className="btn-login">
                    <span className="google-icon">G</span> Sign in to Sync
                </button>
            )}
        </div>
    );
};

export default Auth;
