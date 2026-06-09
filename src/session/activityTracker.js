// // src/session/activityTracker.js
// import { startSession } from "./sessionManager";

// const EVENTS = ["mousemove", "keydown", "click", "scroll"];

// let activityStarted = false;
// let lastActivity = Date.now();

// let isWarningOpen = false;
// export const setWarningState = (state) => {
//     isWarningOpen = state;
// };


// export const startActivityTracking = () => {
//     if (activityStarted) return;

//     activityStarted = true;

//     EVENTS.forEach((e) => {
//         window.addEventListener(e, handleActivity);
//     });
// };

// export const stopActivityTracking = () => {
//     EVENTS.forEach((e) => {
//         window.removeEventListener(e, handleActivity);
//     });

//     activityStarted = false;
// };

// export const handleActivity = () => {
//     if (isWarningOpen) return;
//     if (typeof startSession !== "function") return;
//     const now = Date.now();

//     // throttle: max once per second
//     if (now - lastActivity < 1000) return;

//     lastActivity = now;
//     startSession();
// };
