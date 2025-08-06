// import { useEffect, useState } from "react";


// const JSLoader = ({ setScriptsLoaded }) => {
//   useEffect(() => {
//     const jquery = document.createElement("script");
//     jquery.src = "/assets/js/vendor/jquery.min.js";
//     jquery.async = false;

//     const plugins = document.createElement("script");
//     plugins.src = "/assets/js/plugins.js";
//     plugins.async = false;

//     const main = document.createElement("script");
//     main.src = "/assets/js/main.js";
//     main.async = false;

//     jquery.onload = () => {
//       window.$ = window.jQuery = window.$ || window.jQuery;
//       document.body.appendChild(plugins);
//     };

//     plugins.onload = () => {
//       document.body.appendChild(main);
//     };

//     main.onload = () => {
//       setScriptsLoaded(true);
//     };

//     document.body.appendChild(jquery);

//     return () => {
//       [jquery, plugins, main].forEach((s) => s.remove());
//     };
//   }, []);

//   return null;
// };



//   useEffect(() => {
//   // Load main.js
//   const mainScript = document.createElement("script");
//   mainScript.src = "/assets/js/main.js";
//   mainScript.async = true; // or false, depending on your use case
//   document.body.appendChild(mainScript);

//   // Load plugin.js
//   const pluginScript = document.createElement("script");
//   pluginScript.src = "/assets/js/plugins.js";
//   pluginScript.async = true; // or false, depending on your use case
//   pluginScript.onload = () =>{
//     setScriptsLoaded(true);
//   }
//   document.body.appendChild(pluginScript);

//   // Clean up the scripts when the component unmounts
//   return () => {
//     document.body.removeChild(mainScript);
//     document.body.removeChild(pluginScript);
//   };
// }, []);



// export default JSLoader;

import { useEffect } from "react";

const JSLoader = ({ setScriptsLoaded }) => {
  useEffect(() => {
    const loadScript = (src, isAsync = false) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.async = isAsync;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
      });
    };

    const loadScripts = async () => {
      try {
        // 1. jQuery first
        await loadScript("/assets/js/vendor/jquery.min.js");
        window.$ = window.jQuery = window.$ || window.jQuery;

        // 2. Base dependencies
        await loadScript("/assets/js/vendor/modernizr-2.8.3.min.js");
        await loadScript("/assets/js/popper.min.js");
        await loadScript("/assets/js/bootstrap.min.js");

        // 6. Your app plugins and logic
        await loadScript("/assets/js/plugins.js");
        await loadScript("/assets/js/main.js");

        // 3. Revolution core scripts

        await loadScript("/assets/revolution/js/jquery.themepunch.revolution.min.js");
        await loadScript("/assets/revolution/js/jquery.themepunch.tools.min.js");

        // 5. Revolution active config
        await loadScript("/assets/revolution/revolution-active.js");

        // 4. Revolution extensions
        await loadScript("/assets/revolution/js/extensions/revolution.extension.kenburn.min.js");
        await loadScript("/assets/revolution/js/extensions/revolution.extension.slideanims.min.js");
        await loadScript("/assets/revolution/js/extensions/revolution.extension.actions.min.js");
        await loadScript("/assets/revolution/js/extensions/revolution.extension.layeranimation.min.js");
        await loadScript("/assets/revolution/js/extensions/revolution.extension.navigation.min.js");
        await loadScript("/assets/revolution/js/extensions/revolution.extension.parallax.min.js");

        // ✅ Done
        setScriptsLoaded(true);
      } catch (err) {
        console.error("Script loading error:", err);
      }
    };

    loadScripts();

    // Optional: cleanup logic if needed
    // return () => { ... };

  }, [setScriptsLoaded]);

  return null;
};

export default JSLoader;

