import { CircularProgress } from "@mui/material";

interface FetchingLoadingProps {
  loading: boolean;
}

export default function FetchingLoading({ loading }: FetchingLoadingProps) {
  return (
    <CircularProgress
      sx={{
        display: loading ? "block" : "none",
        position: "absolute",
        right: 16,
        top: -40,
        zIndex: 1,
      }}
      size={24}
    />
  );
}
