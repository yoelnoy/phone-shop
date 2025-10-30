import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import MainLayout from "./layouts/MainLayout";

const App = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <AppRouter />
      </MainLayout>
    </BrowserRouter>
  );
};

export default App;
