import { Input, Label } from "@medusajs/ui";
import { Controller } from "react-hook-form";

export const Title = ({ control }) => {
  return (
    <Controller
      name="title"
      control={control}
      render={({ field }) => (
        <div className="flex flex-col gap-y-2">
          <Label htmlFor="name" className="text-ui-fg-subtle">
            Title
          </Label>
          <Input {...field} placeholder="Title" />
        </div>
      )}
    />
  );
};
