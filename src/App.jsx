import "./App.css";
import NavBar from "./shared/core/components/layouts/NavBar";
import Footer from "./shared/core/components/layouts/Footer";
import RootRouter from "./RootRouter";

function App() {
  const appName = "IBMConnector";
  return (
    <>
      <NavBar appName={appName}></NavBar>
      <RootRouter></RootRouter>
      <Footer></Footer>
    </>
  );
}

export default App;
