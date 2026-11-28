import { ButtonBase, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { Link } from "react-router";

interface SetupChecklistItemProps {
  title: string;
  description: string;
  to: string;
  done: boolean;
}

export default function SetupChecklistItem({
  title,
  description,
  to,
  done,
}: SetupChecklistItemProps) {
  return (
    <ButtonBase
      component={Link}
      to={to}
      sx={(theme) => ({
        width: "100%",
        justifyContent: "flex-start",
        gap: 1.5,
        px: 1.5,
        py: 1.25,
        borderRadius: 3,
        textAlign: "left",
        transition: theme.transitions.create("background-color"),
        "&:hover": {
          backgroundColor: alpha(theme.palette.primary.main, 0.05),
        },
      })}
    >
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={(theme) => ({
          width: 28,
          height: 28,
          flexShrink: 0,
          borderRadius: "50%",
          color: done ? theme.palette.secondary.contrastText : "transparent",
          backgroundColor: done ? theme.palette.secondary.main : "transparent",
          border: done ? "none" : `2px dashed ${theme.palette.text.disabled}`,
        })}
      >
        <CheckRoundedIcon sx={{ fontSize: 18 }} />
      </Stack>
      <Stack sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          variant="body2"
          fontWeight={700}
          sx={{
            color: done ? "text.secondary" : "text.primary",
            textDecoration: done ? "line-through" : "none",
          }}
        >
          {title}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {description}
        </Typography>
      </Stack>
      {!done ? (
        <ChevronRightRoundedIcon
          sx={{ color: "primary.main", flexShrink: 0 }}
        />
      ) : null}
    </ButtonBase>
  );
}
