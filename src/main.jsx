import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "./index.css";
import Home from "./components/Home.jsx";
import Logins from "./components/Login.jsx";
import { AuthProvider } from "./components/useAuthContext.jsx";
import { useRef } from "react";
import Jobs from "./components/Jobs.jsx";

const AnimatedRoutes = () => {
  const location = useLocation();
  const nodeRef = useRef(null); // 🟢 bu joyda ref yaratamiz

  return (
    <TransitionGroup component={null}>
      <CSSTransition
        key={location.pathname}
        nodeRef={nodeRef} // 🟢 bu joyda ref ni beramiz
        timeout={500}
        classNames="page"
        unmountOnExit
      >
        <div ref={nodeRef}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Logins />} />
            <Route path="/jobs" element={<Jobs />} />
          </Routes>
        </div>
      </CSSTransition>
    </TransitionGroup>
  );
};

const App = () => {
  return <AnimatedRoutes />;
};

const router = createBrowserRouter([
  {
    path: "/*",
    element: <App />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
