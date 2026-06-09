import { Children, createContext, useState } from "react";

export const AppContext = createContext();

export const Appprovider = ({ children }) => {


    const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : false);
    const [lang,setLang]=useState(localStorage.getItem("lang") || "en");

    

    const value = {

        token,setToken,
        lang,setLang
    }
    
    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}