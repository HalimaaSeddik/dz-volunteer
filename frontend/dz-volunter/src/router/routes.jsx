
import Home from "../pages/Home";
import About from "../pages/About";
import Signin from "../pages/Signin";
import Signup from "../pages/Signup";
import Mission from "../pages/Mission";
import MissionDetail from "../pages/MissionDetail";
import Dashboard from "../pages/Dashboard";
import OrgDashboard from "../pages/OrgDashboard";

const routes =[
  {
    path: '/',
    element: <Home />,
  },
    {
    path: "/login",
    element: <Signup volunteer={true}  SignupPage={false} text={""} path={"/Signupvolunteer"} btnlable={"Sign In"}/>,
  },
     {
    path: "/loginorg",
    element: <Signup volunteer={false} SignupPage={false} text={""} path={"/Signuporg"} btnlable={"Sign In"} />,
  },
    {
    path: "/Signupvolunteer",
    element: <Signup volunteer={true}  SignupPage={true} text={"Personal informations"} path={"/login"} btnlable={"Sign Up"}/>,
  },
    {
    path: "/Signuporg",
    element: <Signup volunteer={false} SignupPage={true} text={"Organisation’s informations"} path={"/loginorg"} btnlable={"Sign Up"}/>,
  },  
    {
    path: "/about",
    element: <About />,
  }, 
     {
    path: "/missions",
    element: <Mission />,
  },
      {
    path: "/mission-detail/:id",
    element: <MissionDetail />,
  },  
      {
    path: "/dashboard-volunteer",
    element: <Dashboard  profile={true} />,
  }, 
       {
    path: "/profile-volunteer",
    element: <Dashboard profile={false} />,
  }, 
       {
    path: "/dashboard-org",
    element: <OrgDashboard />,
  }, 
];

export default routes;