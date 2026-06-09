// import { useEffect, useRef, useState } from "react";
// import {
//   extendSession,
//   forceLogout,
//   getWarningCountdownMs,
//   WARNING_TIME,
//   SESSION_TIME
// } from "./sessionManager";
// import { formatDuration } from "./formatDuretion";

// const SessionWarningModal = ({ open, onClose }) => {
//   const [secondsLeft, setSecondsLeft] = useState(0);
//   const intervalRef = useRef(null);

//   useEffect(() => {
//     // 🧹 always cleanup old interval
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = null;
//     }

//     if (!open) return;

//     const updateCountdown = () => {
//       const msLeft = getWarningCountdownMs();
//       const secs = Math.max(Math.ceil(msLeft / 1000), 0);
//       setSecondsLeft(secs);
//     };

//     // ⏱️ initial sync
//     updateCountdown();

//     // ⏱️ update every second
//     intervalRef.current = setInterval(updateCountdown, 1000);

//     return () => {
//       if (intervalRef.current) {
//         clearInterval(intervalRef.current);
//         intervalRef.current = null;
//       }
//     };
//   }, [open]);

//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//       <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
//         <h3 className="text-lg font-semibold text-gray-800 mb-2">

//           Session Expiring ⚠️

//         </h3>

//         <p className="text-gray-600 mb-6">
//           You have been inactive for{" "}
          
//           <b className="text-red-500">

//             {Math.floor(WARNING_TIME / 60000)}
//           </b>{" "}
//           minute(s).

//           <br />

//           Do you want to continue your session?
//         </p>

//         <div className="flex justify-end gap-3">
//           <button
//             onClick={forceLogout}
//             className="px-4 py-2 text-sm rounded-md bg-red-500 text-white hover:bg-red-600"
//           >
//             Logout in {formatDuration(secondsLeft)}
//           </button>

//           <button
//             onClick={async () => {
//               await extendSession();
//               onClose();
//             }}
//             className="px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700"
//           >
//             Continue
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SessionWarningModal;
