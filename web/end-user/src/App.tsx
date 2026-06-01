import { Route, Routes } from "react-router-dom";

import { Layout } from "~components/Layout";
import { ExampleView } from "~features/example";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ExampleView />} />
      </Route>
    </Routes>
  );
}
