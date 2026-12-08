import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSignup } from "@/components/SignupDialog";
import { betaAccess } from "@/content/site";

/** Opens the beta signup dialog. */
export function BetaForm() {
  const openSignup = useSignup();
  return (
    <Button size="lg" className="gap-2" onClick={() => openSignup()}>
      {betaAccess.label} <ArrowRight className="h-4 w-4" aria-hidden />
    </Button>
  );
}
