import { Box, Button, Link, Stack, Typography } from "@mui/material";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link as RouterLink } from "react-router";

import AuthCard from "@components/AuthCard";
import FormProvider from "@components/FormProvider";
import TextField from "@components/TextField";
import { useGoTo } from "@hooks/useGoTo";
import { confirmMessage } from "@libs/alert";
import { paths } from "@libs/paths";

import { useRecoverPassword } from "./mutations/useRecoverPassword";

const schema = z.object({
  email: z.email({ message: "Informe um Email válido" }),
});

type DataType = z.infer<typeof schema>;

export default function ForgotPassword() {
  const { mutateAsync, isPending } = useRecoverPassword();
  const { goToLogin } = useGoTo();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  async function onSubmit(d: DataType) {
    await mutateAsync(d.email);
    confirmMessage(goToLogin, {
      title: "Email de recuperação enviado com sucesso",
      text: "Você deve receber as instruções para recuperação de senha em poucos instantes em seu email.",
    });
  }

  return (
    <AuthCard
      title="Esqueceu a senha?"
      subtitle="Informe seu email para receber as instruções de recuperação"
    >
      <Box sx={{ width: "100%" }}>
        <FormProvider {...form}>
          <Stack gap={1.5}>
            <TextField
              type="email"
              name="email"
              placeholder="seuemail@email.com"
              autoComplete="email"
              autoFocus
              required
              label="Email"
            />
          </Stack>

          <Button
            loading={isPending}
            type="submit"
            sx={{ mt: 3, mb: 2 }}
            fullWidth
            size="medium"
            onClick={form.handleSubmit(onSubmit)}
          >
            Enviar recuperação de senha
          </Button>
        </FormProvider>

        <Typography variant="body2" color="text.secondary" textAlign="center">
          Lembrou a senha?{" "}
          <Link
            component={RouterLink}
            to={paths.login()}
            variant="body2"
            fontWeight={600}
          >
            Voltar para o login
          </Link>
        </Typography>
      </Box>
    </AuthCard>
  );
}
