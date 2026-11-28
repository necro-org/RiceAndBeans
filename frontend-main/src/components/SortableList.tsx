import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { CSS } from "@dnd-kit/utilities";

import { Box, IconButton, Skeleton, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import DragIndicatorRoundedIcon from "@mui/icons-material/DragIndicatorRounded";

import { brandShadows } from "@libs/brand";

interface SortableListItem {
  id: string;
}

interface SortableListProps<TData extends SortableListItem> {
  items: TData[];
  isLoading?: boolean;
  onChange: (items: TData[]) => void;
  renderItem: (item: TData) => React.ReactNode;
}

interface SortableRowProps {
  id: string;
  position: number;
  children: React.ReactNode;
}

function SortableRow({ id, position, children }: SortableRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  return (
    <Stack
      ref={setNodeRef}
      direction="row"
      alignItems="center"
      gap={1.5}
      sx={(theme) => ({
        px: 1.5,
        py: 1,
        borderRadius: "14px",
        border: `1px solid ${isDragging ? theme.palette.primary.light : theme.palette.divider}`,
        backgroundColor: isDragging
          ? alpha(theme.palette.primary.main, 0.04)
          : theme.palette.background.paper,
        boxShadow: isDragging ? brandShadows.floating : "none",
        position: "relative",
        zIndex: isDragging ? 1 : 0,
        transform: CSS.Translate.toString(transform),
        transition,
      })}
    >
      <IconButton
        ref={setActivatorNodeRef}
        aria-label="Arrastar para reordenar"
        sx={{
          cursor: isDragging ? "grabbing" : "grab",
          color: "text.secondary",
        }}
        {...attributes}
        {...listeners}
      >
        <DragIndicatorRoundedIcon />
      </IconButton>
      <Typography
        variant="caption"
        sx={(theme) => ({
          minWidth: 28,
          height: 28,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          color: theme.palette.primary.main,
          backgroundColor: alpha(theme.palette.primary.main, 0.1),
        })}
      >
        {position}
      </Typography>
      <Box sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
    </Stack>
  );
}

export default function SortableList<TData extends SortableListItem>({
  items,
  isLoading = false,
  onChange,
  renderItem,
}: SortableListProps<TData>) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;

    const activeIndex = items.findIndex(({ id }) => id === active.id);
    const overIndex = items.findIndex(({ id }) => id === over.id);

    onChange(arrayMove(items, activeIndex, overIndex));
  }

  if (isLoading) {
    return (
      <Stack gap={1}>
        {[0, 1, 2, 3].map((index) => (
          <Skeleton key={index} variant="rounded" height={54} />
        ))}
      </Stack>
    );
  }

  if (items.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary" textAlign="center">
        Nenhum registro para ordenar
      </Typography>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[restrictToVerticalAxis]}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <Stack gap={1}>
          {items.map((item, index) => (
            <SortableRow key={item.id} id={item.id} position={index + 1}>
              {renderItem(item)}
            </SortableRow>
          ))}
        </Stack>
      </SortableContext>
    </DndContext>
  );
}
