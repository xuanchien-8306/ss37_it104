import { CircularProgress } from "@mui/material";

function LoadingOverlay() {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <CircularProgress size={60} thickness={5} />
    </div>
  );
}

export default LoadingOverlay;
