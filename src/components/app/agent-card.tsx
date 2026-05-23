import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AGENT_AREAS } from "@/lib/agents";

export function AgentCard({
  agent,
}: {
  agent: {
    slug: string;
    name: string;
    description: string;
    area: string;
    specialty: string;
    isPremium: boolean;
  };
}) {
  const areaLabel = AGENT_AREAS.find((a) => a.value === agent.area)?.label ?? agent.area;
  return (
    <Link href={`/app/agentes/${agent.slug}`}>
      <Card className="h-full hover:border-primary transition-colors">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">{agent.name}</CardTitle>
            {agent.isPremium && <Badge variant="warning">Premium</Badge>}
          </div>
          <CardDescription>
            <span className="text-xs uppercase tracking-wider">{areaLabel}</span> · {agent.specialty}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3">{agent.description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
