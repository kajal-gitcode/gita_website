import Drawer from "@mui/material/Drawer";
import ReaderPanel from "./ReaderPanel";

export default function ReaderDrawer({
  open,
  onClose,
}) {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 360,
          p: 3,
          bgcolor: "#fffaf3",       // Warm cream
          borderLeft: "1px solid #fdba74",
          boxShadow: "-8px 0 24px rgba(234, 88, 12, 0.08)",
        },
      }}
    >
      <ReaderPanel />
    </Drawer>
  );
}