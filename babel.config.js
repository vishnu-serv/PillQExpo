module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./src"],
          extensions: [".ts", ".tsx", ".js", ".json"],
          alias: {
            "@apis": "./src/apis",
            "@assets": "./src/assets",
            "@components": "./src/components",
            "@config": "./src/config",
            "@constants": "./src/constants",
            "@helpers": "./src/helpers",
            "@hooks": "./src/hooks",
            "@screens": "./src/screens",
            "@redux": "./src/redux",
            "@styles": "./src/styles",
            "@src": "./src", // ✅ added
            "@": "./",
          },
        },
      ],
    ],
  };
};
