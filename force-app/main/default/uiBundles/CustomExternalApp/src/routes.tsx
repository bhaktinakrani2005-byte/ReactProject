import type { RouteObject } from 'react-router';
import { ProtectedRoute } from "./components/ProtectedRoute";
// import { ROUTES } from "./features/authentication/authenticationConfig";
import AuthAppLayout from "./features/authentication/layouts/AuthAppLayout";
// import PrivateRoute from "./features/authentication/layouts/privateRouteLayout";
// import ChangePassword from "./features/authentication/pages/ChangePassword";
// import ForgotPassword from "./features/authentication/pages/ForgotPassword";
// import Login from "./features/authentication/pages/Login";
// import Profile from "./features/authentication/pages/Profile";
// import Register from "./features/authentication/pages/Register";
// import ResetPassword from "./features/authentication/pages/ResetPassword";
// import AccountObjectDetail from "./pages/AccountObjectDetailPage";
// import AccountSearch from "./pages/AccountSearch";
import ContactLogin from "./pages/ContactLogin";
import CreateCase from "./pages/CreateCase";
import FilterCases from "./pages/FilterCases";
import MyCases from "./pages/MyCases";
// import NotFound from './pages/NotFound';

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <AuthAppLayout />,
    children: [
      {
        index: true,
        element: <ContactLogin />,
        // element:<Login />,
        handle: { showInNavigation: true, label: "Home" }
      },
      {
        path: "cases/create",
        element: (
          <ProtectedRoute>
            <CreateCase />
          </ProtectedRoute>
        ),
        handle: { showInNavigation: false, label: "Create Case" }
      },
      {
        path: "my-cases",
        element: (
          <ProtectedRoute>
            <MyCases />
          </ProtectedRoute>
        ),
        handle: { showInNavigation: false, label: "My Cases" }
      },
      {
        path: "cases/filter",
        element: (
          <ProtectedRoute>
            <FilterCases />
          </ProtectedRoute>
        ),
        handle: { showInNavigation: false, label: "Filter Cases" }
      }
    ]
    /* children: [
      {
        index: true,
        element: <ContactLogin />,
        // element:<Login />,
        handle: { showInNavigation: true, label: "Home" }
      },
      {
        path: '*',
        element: <NotFound />
      },
      {
        path: "contact-login",
        element: <ContactLogin />,
        handle: { showInNavigation: false, label: "Contact Login" }
      },
      {
        path: "cases/create",
        element: (
          <ProtectedRoute>
            <CreateCase />
          </ProtectedRoute>
        ),
        handle: { showInNavigation: false, label: "Create Case" }
      },
      {
        path: "my-cases",
        element: (
          <ProtectedRoute>
            <MyCases />
          </ProtectedRoute>
        ),
        handle: { showInNavigation: false, label: "My Cases" }
      },
      {
        path: "cases/filter",
        element: (
          <ProtectedRoute>
            <FilterCases />
          </ProtectedRoute>
        ),
        handle: { showInNavigation: false, label: "Filter Cases" }
      },
      {
        
        path: ROUTES.REGISTER.PATH,
        element: <Register />,
        handle: { showInNavigation: false, title: ROUTES.REGISTER.TITLE }
      },
      {
        path: ROUTES.FORGOT_PASSWORD.PATH,
        element: <ForgotPassword />,
        handle: { showInNavigation: false, title: ROUTES.FORGOT_PASSWORD.TITLE }
      },
      {
        path: ROUTES.RESET_PASSWORD.PATH,
        element: <ResetPassword />,
        handle: { showInNavigation: false, title: ROUTES.RESET_PASSWORD.TITLE }
      },
      {
        element: <PrivateRoute showCardSkeleton />,
        children: [
          {
            path: ROUTES.PROFILE.PATH,
            element: <Profile />,
            handle: { showInNavigation: false, label: "Profile", title: ROUTES.PROFILE.TITLE }
          },
          {
            path: ROUTES.CHANGE_PASSWORD.PATH,
            element: <ChangePassword />,
            handle: { showInNavigation: false, title: ROUTES.CHANGE_PASSWORD.TITLE }
          }
        ]
      },
      {
        path: "accounts/:recordId",
        element: <AccountObjectDetail />
      },
      {
        path: "accounts",
        element: <AccountSearch />
      }
    ] */
  }
];






