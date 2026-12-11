import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBetaSignupOpen, useSignup } from "@/components/SignupDialog";
import { betaAccess } from "@/content/site";

/** Opens the beta signup dialog. Hidden while Talva's beta form is closed. */
export function BetaForm() {
  const openSignup = useSignup();
  const betaOpen = useBetaSignupOpen();
  if (!betaOpen) return null;
  return (
    <Button size="lg" className="gap-2" onClick={() => openSignup()}>
      {betaAccess.label} <ArrowRight className="h-4 w-4" aria-hidden />
    </Button>
  );
}
