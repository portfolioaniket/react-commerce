import { Outlet } from "react-router";
import Header from "./components/Header";
import { ToastProvider } from "./utils/contexts/ToastContext";
import { Provider } from "react-redux";
import appStore from "./utils/store/appStore";
const App = () => {
  return (
    <Provider store={appStore}>
      <ToastProvider>
        <div className="app-shell">
          <Header />
          <main className="site-main">
            <Outlet />
          </main>
        </div>
      </ToastProvider>
    </Provider>
  );
};
export default App;
