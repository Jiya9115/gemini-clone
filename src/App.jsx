import Main from "./components/Main/Main";
import Sidebar from "./components/Sidebar/sidebar";
import ContextProvider from "./context/Context";

const App = () => {
  return (
    <ContextProvider>
      <Sidebar />
      <Main />
    </ContextProvider>
  );
};

export default App;
