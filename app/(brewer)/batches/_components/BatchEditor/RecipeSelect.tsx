import { getBreweryFolders } from "@/app/recipes/queries";
import IconButton from "@/components/Button/IconButton";
import { DialogDrawer } from "@/components/DialogDrawer";
import { FolderSearch } from "lucide-react";
import React, { use } from "react";
import { RecipeFolderType } from "@/types/Recipe";

const RecipeSelectTrigger = (
  <IconButton icon={FolderSearch} label="Select Recipe" />
);
export type RecipeSelectProps = {
  name: string;
  value?: string;
  folders?: Promise<RecipeFolderType[]>;
  breweryId?: string;
};
export function RecipeSelect({
  name,
  value,
  folders: _folders,
  breweryId,
}: RecipeSelectProps) {
  const [recipeId, setRecipeId] = React.useState<string | undefined>(value);
  const folders = _folders ? use(_folders) : [];
  //   const folders = getBreweryFolders(breweryId);
  console.log(folders);
  return (
    <DialogDrawer title="Select Recipe" trigger={RecipeSelectTrigger}>
      <input type="hidden" name={name} value={recipeId} />
    </DialogDrawer>
  );
}

export default RecipeSelect;
