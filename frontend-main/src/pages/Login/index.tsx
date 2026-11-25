import { Box, Button, Link, Stack, Typography } from "@mui/material";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link as RouterLink } from "react-router";

import AuthCard from "@components/AuthCard";
import FormProvider from "@components/FormProvider";
import TextField from "@components/TextField";
import TextFieldPassword from "@components/TextFieldPassword";
import useAuth from "@hooks/useAuth";
import { useGoTo } from "@hooks/useGoTo";
import { paths } from "@libs/paths";

import { useLogin } from "./mutations/useLogin";

const schema = z.object({
  email: z.email({ message: "Informe um Email válido" }),
  password: z
    .string({ message: "Informe a senha" })
    .min(1, "Informe a senha"),
});

type DataType = z.infer<typeof schema>;

export default function Login() {
  const { mutateAsync, isPending } = useLogin();
  const { setToken } = useAuth();
  const { goToPainel } = useGoTo();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(d: DataType) {
    const response = await mutateAsync(d);
    setToken(response.token);
    goToPainel();
  }

  return (
    <AuthCard
      title="Bem-vindo de volta"
      subtitle="Entre para gerenciar o cardápio da sua loja"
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
            <TextFieldPassword
              name="password"
              autoComplete="current-password"
              required
              label="Senha"
            />
          </Stack>

          <Stack direction="row" justifyContent="flex-end" sx={{ mt: 1 }}>
            <Link
              component={RouterLink}
              to={paths.forgotPassword()}
              variant="body2"
              fontWeight={500}
            >
              Esqueceu a senha?
            </Link>
          </Stack>

          <Button
            loading={isPending}
            type="submit"
            sx={{ mt: 3, mb: 2 }}
            fullWidth
            size="medium"
            onClick={form.handleSubmit(onSubmit)}
          >
            Entrar
          </Button>
        </FormProvider>

        <Typography variant="body2" color="text.secondary" textAlign="center">
          Não tem uma conta?{" "}
          <Link
            component={RouterLink}
            to={paths.register()}
            variant="body2"
            fontWeight={600}
          >
            Cadastre-se
          </Link>
        </Typography>
      </Box>
    </AuthCard>
  );
}
