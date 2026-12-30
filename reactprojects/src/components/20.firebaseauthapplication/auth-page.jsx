// import { useAuthState } from "react-firebase-hooks/auth";
// import { logout, db, auth } from "../../firebaseconfig";
// import { useEffect, useState } from "react";
// import { collection, getDocs, query, where } from "firebase/firestore";
// import FireBaseTodo from "../19.firebasetodo";


// function AuthPage() {

//     const [user, loading, error] = useAuthState(auth); 
//     const [userInfo, setUserInfo] = useState(null);

//     async function fetchUserDetails() {
//         try {
//             const q = query(collection(db, 'users'), where('uid', '==', user?.uid))
//             const extractCurrentDocument = await getDocs(q)
//             const data = extractCurrentDocument.docs[0].data()

//             setUserInfo(data);
            
//         } catch (error) {
//             console.log(error);
            
//         }
//     }

//     useEffect(() => {
//         if (user) fetchUserDetails()
//     }, [user, loading])


//     console.log(loading , 'userInfo');
    

//     return (
//         <div>
//             <h1>Auth Page</h1>
//             {
//                 userInfo ? <div>
//                 <p>User Name: {userInfo?.name}</p>
//                 <p>User Email: {userInfo?.email}</p>
//             </div> : null
//             }
//             <FireBaseTodo  authInfo={user}/>
//             <button onClick={logout}>Logout</button>
//         </div>
//     )    
// }
// export default AuthPage;




import { useAuthState } from "react-firebase-hooks/auth";
import { logout, db, auth } from "../../firebaseconfig";
import { useEffect, useState } from "react";
import {
    collection,
    getDocs,
    query,
    where
} from "firebase/firestore";

import FireBaseTodo from "../19.firebasetodo";

function AuthPage() {

    const [user, loading, error] = useAuthState(auth);
    const [userInfo, setUserInfo] = useState(null);
    const [userLoading, setUserLoading] = useState(false);

    async function fetchUserDetails() {
        try {
            setUserLoading(true);

            const q = query(
                collection(db, "users"),
                where("uid", "==", user.uid)
            );

            const result = await getDocs(q);

            if (!result.empty) {
                setUserInfo(result.docs[0].data());
            } else {
                setUserInfo(null);
            }

        } catch (error) {
            console.log(error);
        } finally {
            setUserLoading(false);
        }
    }

    useEffect(() => {
        if (user) {
            fetchUserDetails();
        } else {
            setUserInfo(null);
        }
    }, [user]);

    if (loading) {
        return <h2>Checking authentication...</h2>;
    }

    if (error) {
        return <p>Error: {error.message}</p>;
    }

    return (
        <div>
            <h1>Auth Page</h1>

            {userLoading ? (
                <p>Loading user details...</p>
            ) : userInfo ? (
                <div>
                    <p>User Name: {userInfo.name}</p>
                    <p>User Email: {userInfo.email}</p>
                </div>
            ) : (
                <p>User information not found.</p>
            )}

            <FireBaseTodo authInfo={user} />

            <button onClick={logout}>Logout</button>
        </div>
    );
}

export default AuthPage;

