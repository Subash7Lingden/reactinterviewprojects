import { auth } from "../../firebaseconfig";
import AuthPage from "./auth-page";
import UnauthPage from "./unauth-page";
import { useAuthState} from "react-firebase-hooks/auth";
import './authapplication.css';


function FirebaseAuth() {

    const [user, loading, error] = useAuthState(auth)

    console.log(user, loading, error, 'Raj');


    const content = loading ? <h1>Loading! please wait</h1> :
    user ? <AuthPage /> : <div>
            <UnauthPage />
        </div>
    
    return (
        <div className="firebase-auth-container">
            <h1>Firebase Auth</h1>
            {content}
        </div>
    );
}
export default FirebaseAuth;

