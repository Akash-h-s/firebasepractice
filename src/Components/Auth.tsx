import React, { useState } from 'react'
import { auth,  GoogleProvider } from '../firebase-config/firbase'
import { createUserWithEmailAndPassword,signInWithPopup } from 'firebase/auth'
import { } from '../firebase-config/firbase'


function Auth() {
    const [user, setUser] = useState('')
    const [password, setPassword] = useState('')
    const changeHandler = async () => {
        try {
            await createUserWithEmailAndPassword(auth, user, password)
        } catch {
            console.log("failed")
        }
    }
    const signinwithGoogle=async()=>{
         try {
            await signInWithPopup(auth,GoogleProvider)
        } catch(error){ 
            console.log("failed")
        }

    }
    return (
        <div>
            <input placeholder="email" onChange={(e) => setUser(e.target.value)} />
            <input placeholder='password' onChange={(e) => setPassword(e.target.value)} />
            <button onClick={changeHandler}>Sign In</button>
            <button onClick={signinwithGoogle}>Sign In with Google</button>
        </div>
    )
}

export default Auth
