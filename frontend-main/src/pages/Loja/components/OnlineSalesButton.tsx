import { Button } from "@mui/material";
import PauseCircleRoundedIcon from "@mui/icons-material/PauseCircleRounded";
import PlayCircleRoundedIcon from "@mui/icons-material/PlayCircleRounded";

import { confirmAction } from "@libs/alert";

import { useChangeOnlineSalesStatus } from "../mutations/useChangeOnlineSalesStatus";

interface OnlineSalesButtonProps {
  paused: boolean;
}

export default function OnlineSalesButton({ paused }: OnlineSalesButtonProps) {
  const { mutateAsync, isPending } = useChangeOnlineSalesStatus();

  async function resumeSales() {
    await mutateAsync({ paused: false });
  }

  function pauseSales() {
    confirmAction(async () => await mutateAsync({ paused: true }), {
      title: "Pausar vendas pelo site?",
      text: "Os clientes não conseguirão fazer novos pedidos pelo site até você retomar as vendas.",
      confirmButtonText: "Pausar vendas",
      danger: true,
    });
  }

  return paused ? (
    <Button
      size="medium"
      color="success"
      startIcon={<PlayCircleRoundedIcon />}
      loading={isPending}
      onClick={resumeSales}
    >
      Retomar vendas
    </Button>
  ) : (
    <Button
      size="medium"
      color="error"
      variant="outlined"
      startIcon={<PauseCircleRoundedIcon />}
      loading={isPending}
      onClick={pauseSales}
    >
      Pausar vendas
    </Button>
  );
}
