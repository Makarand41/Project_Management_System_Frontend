import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import UserDashboard from "../pages/UserDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";
import AddProject from "../pages/AddProject";
import ViewProjects from "../pages/ListProjects";
import ViewProject from "../pages/ViewProject";
import EditProject from "../pages/EditProject";
import UserProjectView from "../pages/UserProjectView";
import MyProjects from "../pages/MyProjects";
import AddProjectUsers from "../pages/AddProjectUsers";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* USER dashboard */}
      <Route
        path="/user"
        element={
          <ProtectedRoute>
            <RoleBasedRoute role="USER">
              <UserDashboard />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />

      {/* ADMIN dashboard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <RoleBasedRoute role="ADMIN">
              <AdminDashboard />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />

      {/* Default */}
      {/* <Route path="/" element={<Navigate to="/user" replace />} /> */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="*" element={<Navigate to="/" replace />} />

        <Route
  path="/admin/add-project"
  element={
    <ProtectedRoute>
      <RoleBasedRoute role="ADMIN">
        <AddProject />
      </RoleBasedRoute>
    </ProtectedRoute>
  }

/>

<Route
  path="/admin/projects"
  element={
    <ProtectedRoute>
      <RoleBasedRoute role="ADMIN">
        <ViewProjects />
      </RoleBasedRoute>
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/projects/:id"
  element={
    <ProtectedRoute>
      <RoleBasedRoute role="ADMIN">
        <ViewProject />
      </RoleBasedRoute>
    </ProtectedRoute>
  }
/>



<Route
  path="/admin/projects/edit/:id"
  element={
    <ProtectedRoute>
      <RoleBasedRoute role="ADMIN">
        <EditProject/>
      </RoleBasedRoute>
    </ProtectedRoute>
  }
/>


<Route
  path="/user/projects"
  element={
    <ProtectedRoute>
      <RoleBasedRoute role="USER">
        <MyProjects/>
      </RoleBasedRoute>
    </ProtectedRoute>
  }
/>

<Route
  path="/user/projects/:id"
  element={
    <ProtectedRoute>
      <RoleBasedRoute role="USER">
        <UserProjectView/>
      </RoleBasedRoute>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/projects/:id/users"
  element={
    <ProtectedRoute>
      <RoleBasedRoute role="ADMIN">
        <AddProjectUsers />
      </RoleBasedRoute>
    </ProtectedRoute>
  }
/>


    </Routes>


  );
}
