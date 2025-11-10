import React, { createContext, useState, useEffect } from 'react' // Added useState, useEffect
import axios from 'axios';

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [blogData, setBlogData] = useState([]);
    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(storedUser);
        }
    }, []);

    useEffect(() => {
        const allBlogs = async () => {
            try {
                const res = await axios.get("http://localhost:4000/blog/all");
                console.log("res", res);
                if (res.data.success) {
                    setBlogData(res.data.blogs);
                }
            } catch (error) {
                console.log("error in all blogs api", error);
            }
        };
        allBlogs();
    }, []);

    const loginUser = (user, token) => {
        setUser(user);
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token);
    }

    const logoutUser = (user, token) => {
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
    }

    const contextValue = { blogData, user, loginUser, logoutUser };
    return (
        <StoreContext.Provider value={contextValue}>
            {children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
