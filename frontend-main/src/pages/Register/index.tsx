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

import { useRegister } from "./mutations/useRegister";

const schema = z
  .object({
    name: z.string({ message: "Informe o Nome" }).min(1, "Informe o Nome"),
    email: z.email({ message: "Informe um Email válido" }),
    companyName: z
      .string({ message: "Informe o Nome da loja" })
      .min(1, "Informe o Nome da loja"),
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

export default function Register() {
  const { mutateAsync, isPending } = useRegister();
  const { setToken } = useAuth();
  const { goToPainel } = useGoTo();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      companyName: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(d: DataType) {
    const response = await mutateAsync({
      name: d.name,
      email: d.email,
      companyName: d.companyName,
      password: d.password,
    });
    setToken(response.token);
    goToPainel();
  }

  return (
    <AuthCard
      title="Crie sua conta"
      subtitle="Monte o cardápio digital da sua loja em minutos"
    >
      <Box sx={{ width: "100%" }}>
        <FormProvider {...form}>
          <Stack gap={1.5}>
            <TextField
              name="name"
              autoComplete="name"
              autoFocus
              required
              label="Nome"
            />
            <TextField
              type="email"
              name="email"
              placeholder="seuemail@email.com"
              autoComplete="email"
              required
              label="Email"
            />
            <TextField name="companyName" required label="Nome da loja" />
            <TextFieldPassword
              required
              label="Senha"
              name="password"
              autoComplete="new-password"
            />
            <TextFieldPassword
              required
              name="confirmPassword"
              label="Confirme a senha"
              autoComplete="new-password"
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
            Cadastrar
          </Button>
        </FormProvider>

        <Typography variant="body2" color="text.secondary" textAlign="center">
          Já tem uma conta?{" "}
          <Link
            component={RouterLink}
            to={paths.login()}
            variant="body2"
            fontWeight={600}
          >
            Entre
          </Link>
        </Typography>
      </Box>
    </AuthCard>
  );
}
