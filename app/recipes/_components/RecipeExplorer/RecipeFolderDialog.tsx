import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { RecipeFolderType } from "@/types/Recipe";
import IconButton from "@/components/Button/IconButton";
import { Plus, PlusIcon, Save } from "lucide-react";
import { createRecipeFolder } from "../../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { DialogDrawer } from "@/components/DialogDrawer";
export type RecipeDialogFormProps = { folder: RecipeFolderType };
export const RecipeFolderDialog = ({ folder }: RecipeDialogFormProps) => {
  const action = createRecipeFolder;
  return (
    <DialogDrawer
      title="New Folder"
      trigger={
        <Button
          // label="Add Folder"
          // icon={Plus}
          variant="outline"
          className="bg-green-200 text-black"
        >
          <PlusIcon /> Add Folder
        </Button>
      }
    >
      <div className="grid ">
        <div className="w-full mx-auto max-w-md text-center justify-center border border-black rounded">
          <form action={action}>
            <FieldGroup>
              <Field
                className="w-full bg-white rounded-md"
                orientation="responsive"
                // data-invalid={!!fieldState.error}
              >
                <FieldContent className="grid w-full gap-2 ">
                  <FieldLabel htmlFor="newFolderName">Name</FieldLabel>

                  {/* <FieldDescription>{description}</FieldDescription> */}
                </FieldContent>
                <Input
                  className="grow w-full"
                  type="text"
                  id="newFolderName"
                  name="name"
                />
              </Field>
            </FieldGroup>

            <input type="hidden" name="parentId" value={folder?.id} />
            <input type="hidden" name="breweryId" value={folder?.breweryId} />
            <input type="hidden" name="pathname" value={folder?.pathname} />
            {/* <IconButton icon={Save} label="Save" type="submit" /> */}
            <Button type="submit">
              <Save /> Save
            </Button>
          </form>
        </div>
      </div>
    </DialogDrawer>
  );
};
export type RecipeFolderDialogProps = { folder: RecipeFolderType };
/**
export const RecipeFolderDialog1 = ({ folder }: RecipeFolderDialogProps) => {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const path = folder?.pathname;
  return isDesktop ? (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            // label="Add Folder"
            // icon={Plus}
            variant="outline"
            className="bg-green-200 text-black"
          />
        }
      >
        <PlusIcon /> Add Folder
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Folder</DialogTitle>
        </DialogHeader>
        <RecipeDialogForm folder={folder} action={createRecipeFolder} />
      </DialogContent>
    </Dialog>
  ) : (
    <Drawer open={open} onOpenChange={setOpen} swipeDirection="up">
      <DrawerTrigger render={<Button variant="outline" />}>
        <PlusIcon /> Add Folder
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>New Folder</DrawerTitle>
        </DrawerHeader>

        <RecipeDialogForm folder={folder} action={createRecipeFolder} />
      </DrawerContent>
    </Drawer>
  );
};
*/
