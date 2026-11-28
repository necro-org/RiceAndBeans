import { useRef, useState } from "react";

import { Box, Button, LinearProgress, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import AddPhotoAlternateRoundedIcon from "@mui/icons-material/AddPhotoAlternateRounded";
import PhotoCameraRoundedIcon from "@mui/icons-material/PhotoCameraRounded";

import { brand } from "@libs/brand";

interface ImageUploadProps {
  src?: string | null;
  alt: string;
  isLoading?: boolean;
  disabled?: boolean;
  helperText?: string;
  shape?: "rounded" | "circular";
  onChange: (file: File) => Promise<unknown>;
}

const ACCEPTED_TYPES = ".jpg, .jpeg, .png, .webp";

export default function ImageUpload({
  src,
  alt,
  isLoading = false,
  disabled = false,
  helperText,
  shape = "rounded",
  onChange,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [version, setVersion] = useState(0);

  const imageSrc = src && version > 0 ? `${src}?v=${version}` : src;
  const isCircular = shape === "circular";

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    await onChange(file);
    setVersion((prev) => prev + 1);
  }

  function openFilePicker() {
    if (!disabled && !isLoading) inputRef.current?.click();
  }

  return (
    <Stack alignItems="center" gap={1.5}>
      <Box
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={src ? "Alterar imagem" : "Enviar imagem"}
        onClick={openFilePicker}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") openFilePicker();
        }}
        sx={(theme) => ({
          position: "relative",
          width: "100%",
          maxWidth: isCircular ? 180 : 260,
          aspectRatio: "1 / 1",
          borderRadius: isCircular ? "50%" : "24px",
          overflow: "hidden",
          cursor: disabled ? "not-allowed" : "pointer",
          border: `1px dashed ${src ? "transparent" : theme.palette.divider}`,
          backgroundColor: alpha(theme.palette.primary.main, 0.04),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: disabled ? 0.6 : 1,
          "&:hover .image-upload-overlay, &:focus-visible .image-upload-overlay":
            {
              opacity: disabled ? 0 : 1,
            },
        })}
      >
        {imageSrc ? (
          <Box
            component="img"
            src={imageSrc}
            alt={alt}
            sx={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <Stack alignItems="center" gap={0.5} sx={{ color: "text.secondary" }}>
            <AddPhotoAlternateRoundedIcon sx={{ fontSize: 40 }} />
            <Typography variant="caption">Nenhuma imagem</Typography>
          </Stack>
        )}
        <Box
          className="image-upload-overlay"
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "common.white",
            backgroundColor: alpha(brand.bean, 0.45),
            opacity: 0,
            transition: "opacity 150ms",
          }}
        >
          <PhotoCameraRoundedIcon sx={{ fontSize: 32 }} />
        </Box>
      </Box>

      {isLoading ? (
        <LinearProgress sx={{ width: "100%", maxWidth: 260 }} />
      ) : null}

      <Button
        variant="outlined"
        startIcon={<PhotoCameraRoundedIcon />}
        onClick={openFilePicker}
        disabled={disabled}
        loading={isLoading}
      >
        {src ? "Alterar imagem" : "Enviar imagem"}
      </Button>

      {helperText ? (
        <Typography variant="caption" color="text.secondary" textAlign="center">
          {helperText}
        </Typography>
      ) : null}

      <input
        ref={inputRef}
        type="file"
        hidden
        accept={ACCEPTED_TYPES}
        onChange={handleFileChange}
      />
    </Stack>
  );
}
