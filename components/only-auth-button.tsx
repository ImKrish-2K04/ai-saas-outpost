import { Button } from "@/components/ui/button";
import { Show, SignInButton } from "@clerk/nextjs";
import type { RemixiconComponentType } from "@remixicon/react";
import Link from "next/link";

type OnlyAuthBtnProps = {
  text: string;
  icon?: RemixiconComponentType;
};

export function OnlyAuthBtn({ text, icon: Icon }: OnlyAuthBtnProps) {
  return (
    <>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <Button size="lg" className="h-10 px-4">
            {Icon && (
              <Icon
                aria-hidden="true"
                className="size-4 shrink-0"
                data-icon="inline-start"
              />
            )}
            {text}
          </Button>
        </SignInButton>
      </Show>
      <Show when="signed-in">
        <Button asChild size="lg" className="h-10 px-4">
          <Link href="/dashboard">
            {text}
            {Icon && (
              <Icon
                aria-hidden="true"
                className="size-4 shrink-0"
                data-icon="inline-start"
              />
            )}
          </Link>
        </Button>
      </Show>
    </>
  );
}
