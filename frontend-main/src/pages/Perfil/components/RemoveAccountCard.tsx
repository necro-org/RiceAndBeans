import { Button, Card, CardContent, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";

import useAuth from "@hooks/useAuth";
import { confirmMessage, confirmPassword } from "@libs/alert";

import { useRemoveAccount } from "../mutations/useRemoveAccount";

export default function RemoveAccountCard() {
  const { mutateAsync, isPending } = useRemoveAccount();
  const { logout } = useAuth();

  function handleRemoveAccount() {
    confirmPassword(async (password) => {
      await mutateAsync(password);
      confirmMessage(logout, {
        title: "Conta removida com sucesso!",
        text: "Você será redirecionado para a página inicial.",
      });
    });
  }

  return (
    <Card
      sx={(theme) => ({
        borderColor: alpha(theme.palette.error.main, 0.4),
        backgroundColor: alpha(theme.palette.error.main, 0.02),
      })}
    >
      <CardContent sx={{ "&:last-child": { pb: 2 } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          gap={2}
        >
          <Stack gap={0.5}>
            <Typography variant="subtitle1" color="error.main">
              Remover conta
            </Typography>
            <Typography variant="body2" color="text.secondary">
              No momento não realizamos backup das contas. Ao remover sua
              conta, ela e sua loja serão excluídas permanentemente.
            </Typography>
          </Stack>
          <Button
            color="error"
            startIcon={<DeleteForeverRoundedIcon />}
            loading={isPending}
            onClick={handleRemoveAccount}
            sx={{ flexShrink: 0 }}
          >
            Remover conta
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
