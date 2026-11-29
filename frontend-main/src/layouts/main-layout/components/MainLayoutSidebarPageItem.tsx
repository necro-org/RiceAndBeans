import * as React from "react";
import { alpha } from "@mui/material/styles";
import Badge from "@mui/material/Badge";
import Chip from "@mui/material/Chip";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Tooltip from "@mui/material/Tooltip";
import { Link } from "react-router";

import MainLayoutSidebarContext from "../context/MainLayoutSidebarContext";

export interface MainLayoutSidebarPageItemProps {
  title: string;
  icon: React.ReactNode;
  href: string;
  selected?: boolean;
  badge?: number;
}

export default function MainLayoutSidebarPageItem({
  title,
  icon,
  href,
  selected = false,
  badge = 0,
}: MainLayoutSidebarPageItemProps) {
  const sidebarContext = React.useContext(MainLayoutSidebarContext);
  if (!sidebarContext) {
    throw new Error("Sidebar context was used without a provider.");
  }
  const { mini, onPageItemClick } = sidebarContext;

  return (
    <ListItem disablePadding sx={{ display: "block", px: 1.5, py: 0.25 }}>
      <Tooltip title={mini ? title : ""} placement="right" disableInteractive>
        <ListItemButton
          component={Link}
          to={href}
          selected={selected}
          onClick={onPageItemClick}
          aria-label={title}
          sx={(theme) => ({
            position: "relative",
            minHeight: 42,
            px: 2,
            borderRadius: 2.5,
            justifyContent: mini ? "center" : "flex-start",
            color: theme.palette.text.secondary,
            transition: theme.transitions.create(
              ["background-color", "color"],
              { duration: theme.transitions.duration.shortest },
            ),
            "&:hover": {
              backgroundColor: alpha(theme.palette.primary.main, 0.06),
              color: theme.palette.text.primary,
              "& .MuiListItemIcon-root": {
                color: theme.palette.primary.main,
              },
            },
            "&.Mui-selected": {
              color: theme.palette.primary.dark,
              backgroundColor: alpha(theme.palette.primary.main, 0.1),
              "&:hover": {
                backgroundColor: alpha(theme.palette.primary.main, 0.14),
              },
            },
          })}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: mini ? 0 : 1.75,
              color: selected ? "primary.main" : "inherit",
              "& svg": { fontSize: 20 },
            }}
          >
            <Badge
              color="primary"
              variant="dot"
              invisible={!mini || !badge}
            >
              {icon}
            </Badge>
          </ListItemIcon>
          {!mini ? (
            <ListItemText
              primary={title}
              slotProps={{
                primary: {
                  variant: "body2",
                  noWrap: true,
                  fontWeight: selected ? 700 : 600,
                },
              }}
            />
          ) : null}
          {!mini && badge ? (
            <Chip
              label={badge}
              size="small"
              color="primary"
              sx={{ height: 22, minWidth: 22, fontSize: 12 }}
            />
          ) : null}
        </ListItemButton>
      </Tooltip>
    </ListItem>
  );
}
