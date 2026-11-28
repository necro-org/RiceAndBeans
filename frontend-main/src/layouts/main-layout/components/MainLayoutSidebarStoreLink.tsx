import { alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";

import { useStoreUrl } from "@hooks/useStoreUrl";

interface MainLayoutSidebarStoreLinkProps {
  mini: boolean;
}

export default function MainLayoutSidebarStoreLink({
  mini,
}: MainLayoutSidebarStoreLinkProps) {
  const storeUrl = useStoreUrl();

  if (!storeUrl) return null;

  return (
    <Box sx={{ px: 1.5, pb: 1.5 }}>
      <Tooltip
        title={mini ? "Abrir minha loja" : ""}
        placement="right"
        disableInteractive
      >
        <ButtonBase
          component="a"
          href={storeUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Abrir minha loja"
          sx={(theme) => ({
            width: "100%",
            justifyContent: mini ? "center" : "flex-start",
            gap: 1.25,
            p: mini ? 1 : 1.25,
            borderRadius: 3.5,
            textAlign: "left",
            border: `1px solid ${alpha(theme.palette.primary.main, 0.18)}`,
            background: `linear-gradient(135deg, ${alpha(theme.palette.warning.light, 0.35)}, ${alpha(theme.palette.primary.light, 0.18)})`,
            transition: theme.transitions.create("box-shadow"),
            "&:hover": {
              boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.18)}`,
            },
          })}
        >
          <Box
            component="img"
            src="/rice-and-beans-mark.svg"
            alt=""
            aria-hidden
            sx={{ width: 32, height: 32, flexShrink: 0 }}
          />
          {!mini ? (
            <>
              <Stack sx={{ minWidth: 0, flex: 1 }}>
                <Typography variant="body2" fontWeight={700} noWrap>
                  Abrir minha loja
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  Veja como o cliente vê
                </Typography>
              </Stack>
              <OpenInNewRoundedIcon
                sx={{ color: "primary.main", flexShrink: 0 }}
              />
            </>
          ) : null}
        </ButtonBase>
      </Tooltip>
    </Box>
  );
}
