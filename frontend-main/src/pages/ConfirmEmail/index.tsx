import { useEffect, useRef, useState } from "react";

import {
  Alert,
  AlertTitle,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { Navigate, useSearchParams } from "react-router";

import AuthCard from "@components/AuthCard";
import { useGoTo } from "@hooks/useGoTo";
import { extractError } from "@libs/alert";
import { paths } from "@libs/paths";

import { useConfirmEmail } from "./mutations/useConfirmEmail";

const REDIRECT_SECONDS = 5;

export default function ConfirmEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [countdown, setCountdown] = useState(REDIRECT_SECONDS);
  const hasRequestedRef = useRef(false);

  const { goToLogin } = useGoTo();
  const { mutate, isPending, error, isSuccess } = useConfirmEmail();

  useEffect(() => {
    if (!token || hasRequestedRef.current) return;
    hasRequestedRef.current = true;
    mutate(token);
  }, [token, mutate]);

  useEffect(() => {
    if (!isSuccess) return;

    const interval = setInterval(() => {
      setCountdown((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [isSuccess]);

  useEffect(() => {
    if (isSuccess && countdown === 0) goToLogin();
  }, [isSuccess, countdown, goToLogin]);

  if (!token) {
    return <Navigate to={paths.login()} replace />;
  }

  const extractedError = error ? extractError(error) : null;

  return (
    <AuthCard title="Confirmação de email">
      <Stack gap={2} alignItems="stretch">
        {isPending ? (
          <Stack alignItems="center" gap={1.5} sx={{ py: 2 }}>
            <CircularProgress size={32} />
            <Typography variant="body2" color="text.secondary">
              Confirmando seu email...
            </Typography>
          </Stack>
        ) : null}

        {extractedError ? (
          <Alert severity="error" variant="outlined">
            <AlertTitle>{extractedError.title}</AlertTitle>
            {extractedError.messages.join(" ")}
          </Alert>
        ) : null}

        {isSuccess ? (
          <Alert severity="success" variant="outlined">
            <AlertTitle>Email confirmado com sucesso!</AlertTitle>
            Redirecionando em {countdown}...
          </Alert>
        ) : null}

        {!isPending ? (
          <Button size="medium" fullWidth onClick={goToLogin}>
            Ir para o login
          </Button>
        ) : null}
      </Stack>
    </AuthCard>
  );
}
