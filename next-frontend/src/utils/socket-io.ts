import { io } from "socket.io-client";

const getSocketUrl = () => {
  const configuredUrl = process.env.NEXT_PUBLIC_NEST_API_URL;

  if (
    typeof configuredUrl === "string" &&
    configuredUrl !== "" &&
    configuredUrl !== "undefined" &&
    configuredUrl !== "null"
  ) {
    return configuredUrl.replace("http://nest:3000", "http://localhost:3000");
  }

  if (typeof window !== "undefined" && window.location.hostname) {
    return `http://${window.location.hostname}:3000`;
  }

  return "http://localhost:3000";
};

export const socket = io(getSocketUrl(), {
  autoConnect: false,
  transports: ["websocket", "polling"],
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
});