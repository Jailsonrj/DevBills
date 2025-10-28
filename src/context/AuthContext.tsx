import { createContext,useContext,useEffect,useState,type ReactNode } from "react";
import type { AuthState } from "../types/auth";
import { signInWithPopup, onAuthStateChanged, signOut as fireBaseSignOut } from "firebase/auth";
import { fireBaseAuth, googleAuthProvider } from "../config/firebase";

interface AuthContextProps {
    authState: AuthState,
    singWhithGoogle: () => Promise<void>,
    signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined)

export const AuthProvider = ({children} : {children: ReactNode}) => {
    
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        error: null,
        loading: false     
    })

    useEffect(() =>{

        
      const unsubscribe = onAuthStateChanged(fireBaseAuth, (user) => {
            if(user) { console.log(user)
                setAuthState({
                    user: {
                        uid: user.uid,
                        email: user.email,
                        displayNeme: user.displayName,
                        photoURL: user.photoURL,
                    },
                    error: null,
                    loading: false
                })
            } else {
                setAuthState({
                        user: null,
                        error: null,
                        loading: false   
                })
            }
        }, (error) => {
            console.error('Erro na autenticação do usuario'),
            setAuthState({ user: null, error: error.message , loading: false })
        }
    )

    return () => unsubscribe()

    }, [])


    const singWhithGoogle = async (): Promise<void> => {
        
         setAuthState((prev) => ({...prev, loading: true}))
        
        try {
            await signInWithPopup(fireBaseAuth, googleAuthProvider)
            
        } catch (err) {
           const message = err instanceof Error ? err.message : 'Erro ao tentar logar'
            setAuthState((prev) => ({...prev, loading: false, error: message}))
        }
    }

    const signOut = async (): Promise<void> => {
        
        setAuthState((prev) => ({...prev, loading: true}))
        
        try {
            await fireBaseSignOut(fireBaseAuth)
        } catch (err) {
             const message = err instanceof Error ? err.message : 'Erro ao tentar logar'
            setAuthState((prev) => ({...prev, loading: false, error: message}))
            
        }
    }
     
    return <AuthContext.Provider value={{authState, singWhithGoogle, signOut}}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
    const context = useContext(AuthContext)

    if(!context){
        throw new Error('useAuth deve ser usado dentro de um AuthProvider')
    }

    return context
}