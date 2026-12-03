import {
  Checkbox,
  Divider,
  FormControlLabel,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
} from "@mui/material";

import type { QrCodeTarget } from "@pages/QrCode/types/QrCodeTarget";

interface QrCodeTargetSelectorProps {
  targets: QrCodeTarget[];
  selectedIds: string[];
  onChange: (selectedIds: string[]) => void;
}

export default function QrCodeTargetSelector({
  targets,
  selectedIds,
  onChange,
}: QrCodeTargetSelectorProps) {
  const allSelected = selectedIds.length === targets.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  function toggle(targetId: string) {
    onChange(
      selectedIds.includes(targetId)
        ? selectedIds.filter((id) => id !== targetId)
        : [...selectedIds, targetId],
    );
  }

  return (
    <Paper variant="outlined">
      <FormControlLabel
        sx={{ m: 0, px: 1, py: 0.5, width: "100%" }}
        label="Selecionar todos"
        control={
          <Checkbox
            checked={allSelected}
            indeterminate={someSelected}
            onChange={() =>
              onChange(allSelected ? [] : targets.map((target) => target.id))
            }
          />
        }
      />
      <Divider />
      <List dense disablePadding sx={{ maxHeight: 280, overflowY: "auto" }}>
        {targets.map((target) => (
          <ListItem key={target.id} disablePadding>
            <ListItemButton onClick={() => toggle(target.id)} sx={{ px: 1 }}>
              <ListItemIcon sx={{ minWidth: 0 }}>
                <Checkbox
                  edge="start"
                  tabIndex={-1}
                  disableRipple
                  checked={selectedIds.includes(target.id)}
                  sx={{ ml: 0 }}
                />
              </ListItemIcon>
              <ListItemText
                primary={target.label}
                secondary={target.tableName ? null : "Sem mesa"}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
