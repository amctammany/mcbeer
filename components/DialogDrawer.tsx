"use client";
import { useState } from "react";
import useMediaQuery from "@/hooks/useMediaQuery";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export type DialogDrawerProps = {
  trigger: React.ReactElement;
  children: React.ReactNode | React.ReactNode[];
  title: string;
};
export const DialogDrawer = ({
  title,
  trigger: _trigger,
  children,
}: DialogDrawerProps) => {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  const trigger = _trigger ?? <Button variant="outline" />;

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen} swipeDirection="up">
        <DrawerTrigger render={trigger}></DrawerTrigger>
        <DrawerContent>
          <DrawerHeader className="text-left">
            <DrawerTitle>{title}</DrawerTitle>
          </DrawerHeader>

          {children}
        </DrawerContent>
      </Drawer>
    );
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />
      {/* <DialogContent className="max`-w-12"> */}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
};
