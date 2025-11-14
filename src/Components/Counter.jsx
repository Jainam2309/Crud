import { useState } from "react"

export default function Counter({isLoggedIn}) {
    return(
        <div>
            {isLoggedIn ? <p>Welcome Back</p> : <p>Please Login</p>}
        </div>
    )
}
   