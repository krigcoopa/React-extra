import { BrowserRouter, Routes, Route } from "react-router";
import "./App.css";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import News from "./pages/News";
import Contact from "./pages/Contact";
import PageNotFound from "./pages/PageNotFound";
import Posts from "./pages/jsonplaceholder/Posts";
import PostDetail from "./pages/jsonplaceholder/PostDetail";
import Todos from "./pages/jsonplaceholder/Todos";
import Starships from "./pages/swapi/Starships";

function App() {
  return (
    <div className="bg-red-950">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="news" element={<News />} />
            <Route path="contact" element={<Contact />} />
            <Route path="posts" element={<Posts />} />
            <Route path="postDetail/:postId" element={<PostDetail />} />
            <Route path="todos" element={<Todos />} />
            <Route path="starships" element={<Starships /> } />
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
