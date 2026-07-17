import { Outlet } from "react-router";
import Header from "./components/Header";
import Toast from "./components/Toast";
import { useState } from "react";
import ItemContext, { ItemProvider } from "./utils/contexts/ItemContext";
import { ToastProvider } from "./utils/contexts/ToastContext";
import { Provider } from "react-redux";
import appStore from "./utils/store/appStore";
const App = () => {
  const [itemData, setItemData] = useState([]);
  return (
    <Provider store={appStore}>
      <ToastProvider>
        <ItemProvider>
          <Header />
          <div className="mt-15 p-2 py-3">
            <Outlet />
          </div>
        </ItemProvider>
      </ToastProvider>
    </Provider>
  );
};
export default App;
