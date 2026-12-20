import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

/* The site is one page. Old page addresses go to the matching section. */
const oldRoutes: [string, string][] = [
  ["/work", "experience"],
  ["/portfolio", "experience"],
  ["/experience", "experience"],
  ["/about", "about"],
  ["/studying", "about"],
  ["/contact", "contact"],
];

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      {oldRoutes.map(([path, id]) => (
        <Route key={path} path={path} element={<Navigate to={{ pathname: "/", hash: `#${id}` }} replace />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
