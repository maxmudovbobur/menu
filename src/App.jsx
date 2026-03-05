import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// CSS importi
import "./index.css";

// Viloyatlar importi
import Andijon from "./pages/Andijon";
import Buxoro from "./pages/Buxoro";
import Fargona from "./pages/Fargona";
import Jizzax from "./pages/Jizzax";
import Xorazm from "./pages/Xorazm";
import Namangan from "./pages/Namangan";
import Navoiy from "./pages/Navoiy";
import Qashqadaryo from "./pages/Qashqadaryo";
import Samarqand from "./pages/Samarqand";
import Sirdaryo from "./pages/Sirdaryo";
import Surxondaryo from "./pages/Surxondaryo";
import Toshkent from "./pages/Toshkent";

// Yo'nalishlar xaritasi (Routes Map)
const regionRoutes = [
  { path: "/andijon", element: <Andijon /> },
  { path: "/buxoro", element: <Buxoro /> },
  { path: "/fargona", element: <Fargona /> },
  { path: "/jizzax", element: <Jizzax /> },
  { path: "/xorazm", element: <Xorazm /> },
  { path: "/namangan", element: <Namangan /> },
  { path: "/navoiy", element: <Navoiy /> },
  { path: "/qashqadaryo", element: <Qashqadaryo /> },
  { path: "/samarqand", element: <Samarqand /> },
  { path: "/sirdaryo", element: <Sirdaryo /> },
  { path: "/surxondaryo", element: <Surxondaryo /> },
  { path: "/toshkent", element: <Toshkent /> },
];

const App = () => {
  return (
    <Routes>
      {/* Asosiy sahifaga kirganda avtomatik Toshkentga yo'naltirish */}
      <Route path="/" element={<Navigate to="/toshkent" replace />} />

      {/* Viloyatlar yo'llarini avtomatik generatsiya qilish */}
      {regionRoutes.map((route) => (
        <Route 
          key={route.path} 
          path={route.path} 
          element={route.element} 
        />
      ))}

      {/* Noto'g'ri URL yozilganda 404 o'rniga Toshkentga qaytarish (ixtiyoriy) */}
      <Route path="*" element={<Navigate to="/toshkent" replace />} />
    </Routes>
  );
};

export default App;