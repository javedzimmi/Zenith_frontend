// import api from "../api/api.jsx";
// import { setWarningState } from "./activityTracker.js";
// import { toast } from "react-toastify";

// export const SESSION_TIME = 10 * 60 * 1000;
// export const WARNING_TIME = 1 * 60 * 1000;

// let warningTimer = null;
// let logoutTimer = null;
// let warningShownAt = null;
// let isLoggingOut = false;
// let isRefreshing = false;

// let showModalCallback = null;
// export const registerSessionModal = (cb) => {
//   showModalCallback = cb;
// };

// export const getWarningCountdownMs = () => {
//   if (!warningShownAt) return WARNING_TIME;
//   const elapsed = Date.now() - warningShownAt;
//   return Math.max(SESSION_TIME - WARNING_TIME - elapsed, 0);
// };

// export const startSession = () => {
//   if (isRefreshing || isLoggingOut) return;
//   if (warningTimer) clearTimeout(warningTimer);
//   if (logoutTimer) clearTimeout(logoutTimer);

//   warningShownAt = null;
//   setWarningState(false);
//   showModalCallback?.(false);

//   // ✅ warning only near expiry
//   warningTimer = setTimeout(showWarning, WARNING_TIME);
//   logoutTimer = setTimeout(forceLogout, SESSION_TIME);
// };

// const showWarning = () => {
//   warningShownAt = Date.now();
//   setWarningState(true);
//   showModalCallback?.(true);
// };

// export const extendSession = async () => {
//   if (isRefreshing || isLoggingOut) return;   // 👈 block double click
//   isRefreshing = true;
//   try {
//     if (warningTimer) clearTimeout(warningTimer);
//     if (logoutTimer) clearTimeout(logoutTimer);

//     warningShownAt = null;
//     setWarningState(false);
//     showModalCallback?.(false);

//     const res = await api.post("/api/refresh");

//     localStorage.setItem("token", res.data.access_token);
//     localStorage.setItem("expires_at", res.data.expires_at);

//     isLoggingOut = false; // ✅ reset flag

//     startSession();      // ✅ restart fresh timers
//   } catch (err) {
//     console.error("Refresh failed", err);
//     toast.error("Session refresh failed");
//     forceLogout();
//   }
//   finally {
//     isRefreshing = false
//   }
// };

// export const forceLogout = async () => {
//   if (isLoggingOut) return;
//   isLoggingOut = true;

//   clearTimeout(warningTimer);
//   clearTimeout(logoutTimer);

//   warningShownAt = null;
//   setWarningState(false);
//   showModalCallback?.(false);

//   try {
//     await api.post("/api/logout");
//   } catch (error) {
//     console.warn("Logout API failed", error);
//   } finally {
//     localStorage.removeItem("token");
//     localStorage.removeItem("roles");
//     localStorage.removeItem("permissions");
//     localStorage.removeItem("expires_at");
//     localStorage.removeItem("lang");

//     // ✅ HARD RESET = no ghost timers / modal
//     window.location.href = "/account";
//   }
// };
