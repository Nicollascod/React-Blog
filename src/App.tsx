import { Routes, Route, Outlet } from 'react-router-dom';
import HomePage from './pages/HomePage';
import UsersPage from './pages/UsersPage';
import PostsPage from './pages/PostsPage';
import PostDetailPage from './pages/PostDetailPage';
import Header from './components/Header';
import Footer from './components/Footer';
import Breadcrumbs from './components/Breadcrumbs';

function Layout() {
  return (
    <div className="container layout">
      <Header />
      <Breadcrumbs />
      <Outlet />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="users">
          <Route index element={<UsersPage />} />
          <Route path=":userId">
            <Route index element={<PostsPage />} />
            <Route path="posts">
              <Route path=":postId" element={<PostDetailPage />} />
            </Route>
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}
