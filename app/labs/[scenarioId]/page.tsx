import { notFound } from "next/navigation";
import { ScenarioWorkspace } from "@/components/agent-labs/scenario-workspace";
import { RoleGate } from "@/components/auth/role-gate";
import { hasAnyRole } from "@/lib/auth/guards";
import { getCurrentProfile } from "@/lib/auth/session";
import { mockLabProgress, mockLabScenarios } from "@/lib/agent-labs/mock-data";
import { mockCompetencies, mockRubrics } from "@/lib/evaluation-engine/mock-data";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ scenarioId: string }> };

export default async function LabScenarioPage({ params }: Props) {
  const user = await getCurrentProfile();
  if (!hasAnyRole(user, ["admin"])) return <RoleGate roles={["admin"]} user={user}>{null}</RoleGate>;
  const { scenarioId } = await params;
  const scenario = mockLabScenarios.find((item) => item.id === scenarioId);
  const progress = mockLabProgress.find((item) => item.lab_scenario_id === scenarioId);
  const rubric = scenario ? mockRubrics.find((item) => item.id === scenario.evaluation_rubric_id) : undefined;
  if (!scenario || !progress || !rubric) notFound();

  return <ScenarioWorkspace competencies={mockCompetencies} progress={progress} rubric={rubric} scenario={scenario} />;
}
