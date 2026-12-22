"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  ClipboardCheck,
  FileText,
  Globe,
  Search,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/src/components/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/src/components/ui/command";

const quickRoutes = [
  { label: "Services & Packages", href: "/services", icon: Briefcase },
  { label: "Professions (Doctors, Nurses, IT)", href: "/professions", icon: Stethoscope },
  { label: "Destination Corridors", href: "/destinations", icon: Globe },
  { label: "CV Studio & ATS Checklist", href: "/cv-guide", icon: FileText },
  { label: "Document Readiness Tracker", href: "/documents", icon: ClipboardCheck },
  { label: "Start Eligibility Assessment", href: "/assessment", icon: Sparkles },
];

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        className="hidden md:inline-flex items-center gap-2 text-muted-foreground"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="text-xs">Quick jump...</span>
        <kbd className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          ⌘K
        </kbd>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-0 overflow-hidden max-w-md">
          <DialogTitle className="sr-only">Quick navigation</DialogTitle>
          <Command>
            <CommandInput placeholder="Search services, professions, countries..." />
            <CommandList>
              <CommandEmpty>No matching destination found.</CommandEmpty>
              <CommandGroup heading="Workspace Navigation">
                {quickRoutes.map((item) => {
                  const Icon = item.icon;
                  return (
                    <CommandItem
                      key={item.href}
                      onSelect={() => navigate(item.href)}
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      <span>{item.label}</span>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
