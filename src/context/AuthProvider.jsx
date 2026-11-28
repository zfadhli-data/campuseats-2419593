import {
    createContext,
    useEffect,
    useState,
} from 'react'

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup,
} from 'firebase/auth'

import { auth } from '../firebase.js'

import {
    ensureUserProfile,
    subscribeToProfile,
} from '../services/users.js'

export const AuthContext = createContext(null)

function AuthProvider({ children }) {

    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] =
        useState(true)

    useEffect(() => {
        let stopProfile = () => { }

        const stopAuth =
            onAuthStateChanged(
                auth,
                async (firebaseUser) => {

                    stopProfile()

                    setUser(firebaseUser)

                    if (!firebaseUser) {
                        setProfile(null)
                        setLoading(false)
                        return
                    }

                    setLoading(true)

                    try {
                        await ensureUserProfile(
                            firebaseUser
                        )
                    } catch (err) {
                        console.error(err)
                    }

                    stopProfile =
                        subscribeToProfile(
                            firebaseUser.uid,
                            (profile) => {
                                setProfile(profile)
                                setLoading(false)
                            },
                            (error) => {
                                console.error(error)
                                setLoading(false)
                            }
                        )
                }
            )

        return () => {
            stopAuth()
            stopProfile()
        }
    }, [])

    async function register(
        name,
        email,
        password
    ) {

        const credential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            )

        await updateProfile(
            credential.user,
            {
                displayName: name,
            }
        )

        await ensureUserProfile(
            credential.user,
            name
        )

        return credential
    }

    async function login(
        email,
        password
    ) {
        return signInWithEmailAndPassword(
            auth,
            email,
            password
        )
    }

    async function loginWithGoogle() {

        const provider =
            new GoogleAuthProvider()

        const credential =
            await signInWithPopup(
                auth,
                provider
            )

        await ensureUserProfile(
            credential.user
        )

        return credential
    }

    async function logout() {
        return signOut(auth)
    }

    const role =
        profile?.role ?? null

    const value = {
        user,
        profile,
        role,
        loading,
        register,
        login,
        loginWithGoogle,
        logout,
    }

    return (
        <AuthContext.Provider
            value={value}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider