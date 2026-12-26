import React from "react";
import standalone from "./standalone.json";

interface RouteConfig {
  name?: string;
  path?: string;
  element?: React.ReactNode;
  children?: RouteConfig[];
}

import CombinationPage from "./pages/CombinationPage/CombinationPage";
import DemoPage from "./pages/DemoPage/DemoPage";
import HomePage from "./pages/HomePage/HomePage";
import MainPage from "./pages/MainPage/MainPage";
import JsonFormatPage from "./pages/JsonFormatPage/JsonFormatPage";
import TimerPage from "./pages/TimerPage/TimerPage";

const routes = [
  {
    name: "🔄 排列组合",
    path: "/combination",
    element: <CombinationPage />,
  },
  // {

  //   path: "/demo",
  //   element: <DemoPage />,
  // },
  {
    name: "⚡ JavaScript转TypeScript",
    path: "/ts",
    element: <HomePage />,
  },
  {
    name: "📝 json格式化",
    path: "/json",
    element: <JsonFormatPage />,
  },
  {
    name: "⏰ 火锅定时器",
    path: "/timer",
    element: <TimerPage />,
  },
  {
    path: "/",
    element: <MainPage />,
  },
];
export const toolLinks = [
  ...routes.filter(route => route.name).map(route => ({ path: route.path, name: route.name, external: false })),
  ...standalone.map(tool => ({ path: tool.url, name: tool.name, external: true })),
];
export default routes as RouteConfig[];
