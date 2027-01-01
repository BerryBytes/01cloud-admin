import React from "react";
import { ThemeModeProvider } from "../theme/ThemeModeProvider";
import { SidebarProvider } from "./layout/SidebarContext";
import MainRouter from "./MainRouter";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ClearCache from "react-clear-cache";

function App() {
  return (
    <div className="masterContainer">
      <ClearCache auto={true}>
        {({ isLatestVersion, emptyCacheStorage }) => (
          <div className="Cache-block">
            {!isLatestVersion && (
              <p> Click here for&nbsp;
                <button
                  href="#"
                  onClick={e => {
                    e.preventDefault();
                    emptyCacheStorage();
                  }}
                >
                  Updated version
                </button>
                &nbsp;of app
              </p>
            )}
          </div>
        )}
      </ClearCache>
      <ThemeModeProvider>
        <SidebarProvider>
          <MainRouter />
        </SidebarProvider>
        <ToastContainer
          position="top-center"
          autoClose={4000}
          hideProgressBar
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnVisibilityChange
          draggable
          pauseOnHover
        />
      </ThemeModeProvider>
    </div>
  );
}

export default App;
