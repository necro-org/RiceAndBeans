import {
  Alert,
  Button,
  Divider,
  FormControlLabel,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import { z } from "zod";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import FetchingLoading from "@components/FetchingLoading";
import FormProvider from "@components/FormProvider";
import SectionCard from "@components/SectionCard";
import TextField from "@components/TextField";
import { weekDays } from "@pages/Categorias/utils/weekDays";
import { toApiTime } from "@pages/Categorias/utils/toApiTime";

import type { CompanyResponse } from "../../api/types/CompanyResponse";
import { useUpdateDeliverySettings } from "../../mutations/useUpdateDeliverySettings";
import OnlineSalesButton from "../OnlineSalesButton";
import OpeningHoursField from "./components/OpeningHoursField";
import PaymentMethodsField from "./components/PaymentMethodsField";

const schema = z
  .object({
    deliveryEnabled: z.boolean(),
    deliveryEstimate: z.string().max(50).nullish(),
    acceptedPaymentMethods: z.array(
      z.enum(["Cash", "Pix", "CreditCard", "DebitCard", "MealVoucher"]),
    ),
    openingHours: z.array(
      z.object({
        dayOfWeek: z.enum([
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ]),
        isOpen: z.boolean(),
        opensAt: z.string().nullish(),
        closesAt: z.string().nullish(),
      }),
    ),
  })
  .superRefine((d, ctx) => {
    if (!d.deliveryEnabled) return;

    if (!d.deliveryEstimate?.trim()) {
      ctx.addIssue({
        code: "custom",
        message: "Informe o tempo estimado de entrega ou retirada",
        path: ["deliveryEstimate"],
      });
    }

    if (d.acceptedPaymentMethods.length === 0) {
      ctx.addIssue({
        code: "custom",
        message: "Marque ao menos uma forma de pagamento",
        path: ["acceptedPaymentMethods"],
      });
    }

    if (!d.openingHours.some((hour) => hour.isOpen)) {
      ctx.addIssue({
        code: "custom",
        message: "Marque ao menos um dia de funcionamento",
        path: ["openingHours"],
      });
    }

    d.openingHours.forEach((hour, index) => {
      if (!hour.isOpen) return;

      if (!hour.opensAt || !hour.closesAt) {
        ctx.addIssue({
          code: "custom",
          message: "Informe a abertura e o fechamento",
          path: ["openingHours", index, "closesAt"],
        });
      } else if (hour.opensAt === hour.closesAt) {
        ctx.addIssue({
          code: "custom",
          message: "O fechamento deve ser diferente da abertura",
          path: ["openingHours", index, "closesAt"],
        });
      }
    });
  });

type DataType = z.infer<typeof schema>;

const emptyOpeningHours: DataType["openingHours"] = weekDays.map((day) => ({
  dayOfWeek: day.value,
  isOpen: false,
  opensAt: "",
  closesAt: "",
}));

function toFormValues(company: CompanyResponse): DataType {
  return {
    deliveryEnabled: company.deliveryEnabled,
    deliveryEstimate: company.deliveryEstimate ?? "",
    acceptedPaymentMethods: company.acceptedPaymentMethods,
    openingHours: weekDays.map((day) => {
      const hour = company.openingHours.find((h) => h.dayOfWeek === day.value);

      return {
        dayOfWeek: day.value,
        isOpen: !!hour,
        opensAt: hour?.opensAt.slice(0, 5) ?? "",
        closesAt: hour?.closesAt.slice(0, 5) ?? "",
      };
    }),
  };
}

interface DeliverySettingsCardProps {
  company?: CompanyResponse;
  isFetching: boolean;
}

export default function DeliverySettingsCard({
  company,
  isFetching,
}: DeliverySettingsCardProps) {
  const { mutateAsync, isPending } = useUpdateDeliverySettings();

  const form = useForm<DataType>({
    resolver: zodResolver(schema),
    values: company ? toFormValues(company) : undefined,
    defaultValues: {
      deliveryEnabled: false,
      deliveryEstimate: "",
      acceptedPaymentMethods: [],
      openingHours: emptyOpeningHours,
    },
  });

  const deliveryEnabled = useWatch({
    control: form.control,
    name: "deliveryEnabled",
  });

  async function onSubmit(d: DataType) {
    await mutateAsync({
      deliveryEnabled: d.deliveryEnabled,
      deliveryEstimate: d.deliveryEstimate?.trim() || null,
      acceptedPaymentMethods: d.acceptedPaymentMethods,
      openingHours: d.openingHours
        .filter(
          (hour) =>
            hour.isOpen &&
            hour.opensAt &&
            hour.closesAt &&
            hour.opensAt !== hour.closesAt,
        )
        .map((hour) => ({
          dayOfWeek: hour.dayOfWeek,
          opensAt: toApiTime(hour.opensAt)!,
          closesAt: toApiTime(hour.closesAt)!,
        })),
    });
  }

  return (
    <SectionCard
      title="Entrega, retirada e funcionamento"
      subtitle="Pedidos pelo site com horário de funcionamento, tempo estimado e formas de pagamento"
      action={
        company?.deliveryEnabled ? (
          <OnlineSalesButton paused={company.onlineSalesPaused} />
        ) : null
      }
      sx={{ position: "relative" }}
    >
      <FetchingLoading loading={isFetching} />
      <FormProvider {...form}>
        <Stack gap={2.5}>
          {company?.deliveryEnabled && company.onlineSalesPaused ? (
            <Alert severity="warning">
              As vendas pelo site estão pausadas. Nenhum pedido de fora será
              aceito até você retomar. As mesas continuam pedindo pelo QR Code.
            </Alert>
          ) : null}
          <Controller
            name="deliveryEnabled"
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Switch
                    checked={!!field.value}
                    onChange={(_, checked) => field.onChange(checked)}
                  />
                }
                label={
                  <Stack>
                    <Typography variant="body2" fontWeight={700}>
                      A loja faz entrega ou retirada
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Desativado: a loja funciona sem restrição de horário e
                      essas informações não aparecem para o cliente.
                    </Typography>
                  </Stack>
                }
              />
            )}
          />
          {deliveryEnabled ? (
            <>
              <Divider />
              <TextField
                label="Tempo estimado de entrega ou retirada"
                name="deliveryEstimate"
                placeholder="Ex.: 40 a 60 min"
                required
                slotProps={{ htmlInput: { maxLength: 50 } }}
              />
              <PaymentMethodsField name="acceptedPaymentMethods" />
              <Divider />
              <OpeningHoursField name="openingHours" />
            </>
          ) : null}
          <Stack direction="row" justifyContent="end">
            <Button
              type="submit"
              loading={isPending}
              onClick={form.handleSubmit(onSubmit)}
            >
              Salvar alterações
            </Button>
          </Stack>
        </Stack>
      </FormProvider>
    </SectionCard>
  );
}
