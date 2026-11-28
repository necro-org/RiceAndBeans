import { LinearProgress, Stack, Typography } from "@mui/material";

import SectionCard from "@components/SectionCard";

import type { SetupStep } from "../../types/SetupStep";

import SetupChecklistItem from "./components/SetupChecklistItem";

interface SetupChecklistProps {
  steps: SetupStep[];
}

export default function SetupChecklist({ steps }: SetupChecklistProps) {
  const doneCount = steps.filter((step) => step.done).length;
  const progress = (doneCount / steps.length) * 100;

  return (
    <SectionCard
      title="Deixe sua loja pronta"
      subtitle={`${doneCount} de ${steps.length} etapas concluídas`}
      action={
        <Typography variant="h6" color="secondary.dark">
          {Math.round(progress)}%
        </Typography>
      }
    >
      <Stack gap={1.5}>
        <LinearProgress
          variant="determinate"
          color="secondary"
          value={progress}
          sx={{ height: 8 }}
        />
        <Stack gap={0.25} sx={{ mx: -1.5 }}>
          {steps.map((step) => (
            <SetupChecklistItem
              key={step.title}
              title={step.title}
              description={step.description}
              to={step.to}
              done={step.done}
            />
          ))}
        </Stack>
      </Stack>
    </SectionCard>
  );
}
