import { Box, Button, Stack } from "@mui/material";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Navigate, useSearchParams } from "react-router";

import AuthCard from "@components/AuthCard";
import FormProvider from "@components/FormProvider";
import TextFieldPassword from "@components/TextFieldPassword";
import { useGoTo } from "@hooks/useGoTo";
import { confirmMessage } from "@libs/alert";
import { paths } from "@libs/paths";

import { useResetPassword } from "./mutations/useResetPassword";

const schema = z
  .object({
    password: z
      .string({ message: "Informe a senha" })
      .min(1, "Informe a senha"),
    confirmPassword: z
      .string({ message: "Informe a confirmação da senha" })
      .min(1, "Informe a confirmação da senha"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não correspondem",
    path: ["confirmPassword"],
  });

type DataType = z.infer<typeof schema>;

export default function RecoverPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const { mutateAsync, isPending } = useResetPassword();
  const { goToLogin } = useGoTo();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  if (!token) {
    return <Navigate to={paths.login()} replace />;
  }

  async function onSubmit(d: DataType) {
    await mutateAsync({ token: token as string, newPassword: d.password });
    confirmMessage(goToLogin, {
      title: "A sua senha foi alterada com sucesso",
      text: "Você será redirecionado para a página inicial para entrar no sistema novamente.",
    });
  }

  return (
    <AuthCard
      title="Defina uma nova senha"
      subtitle="Escolha uma senha segura para acessar sua conta"
    >
      <Box sx={{ width: "100%" }}>
        <FormProvider {...form}>
          <Stack gap={1.5}>
            <TextFieldPassword
              required
              autoFocus
              label="Nova senha"
              name="password"
              autoComplete="new-password"
            />
            <TextFieldPassword
              required
              name="confirmPassword"
              label="Confirme a nova senha"
              autoComplete="new-password"
            />
          </Stack>

          <Button
            loading={isPending}
            type="submit"
            sx={{ mt: 3 }}
            fullWidth
            size="medium"
            onClick={form.handleSubmit(onSubmit)}
          >
            Alterar senha
          </Button>
        </FormProvider>
      </Box>
    </AuthCard>
  );
}
