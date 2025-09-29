import { Controller } from "react-hook-form";

import { Input, Label, Select, Switch } from "@medusajs/ui";

import { ALL_HOOKS, OPTIONS } from "../../utils/options";

export const BasicDetailsForm = ({ control }) => {
  return (
    <div className="flex flex-col gap-y-8 w-full">
      <div className="flex flex-row gap-8 w-full">
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <div className="flex flex-col gap-y-2">
              <Label htmlFor="name" className="text-ui-fg-subtle">
                Name
              </Label>
              <Input {...field} placeholder="Name" />
            </div>
          )}
        />
        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <div className="flex flex-col gap-y-2">
              <Label htmlFor="name" className="text-ui-fg-subtle">
                Type
              </Label>

              <Select
                disabled
                name={field.name}
                value={field.value}
                onValueChange={(value) =>
                  field.onChange({
                    target: { value },
                  })
                }
              >
                <Select.Trigger>
                  <Select.Value placeholder="Select a Element type" />
                </Select.Trigger>
                <Select.Content>
                  {OPTIONS.map((item) => (
                    <Select.Item key={item.value} value={item.value}>
                      {item.label}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select>
            </div>
          )}
        />
        <Controller
          name="placement"
          control={control}
          render={({ field }) => (
            <div className="flex flex-col gap-y-2">
              <Label htmlFor="name" className="text-ui-fg-subtle">
                Placement
              </Label>

              <Select
                name={field.name}
                value={String(field.value || "-")}
                onValueChange={(value) =>
                  field.onChange({ target: { value } })
                }

              >
                <Select.Trigger>
                  <Select.Value style={{ maxWidth: '250px' }} placeholder="Select the placement of the element" />
                </Select.Trigger>
                <Select.Content>
                  {["-"].concat(ALL_HOOKS).map((item) => (
                    <Select.Item key={item} value={item}>
                      {item}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select>
            </div>
          )}
        />
        <Controller
          name="order"
          control={control}
          rules={{
            min: 1,
            max: 1e5,
            pattern: /\d/,
          }}
          render={({ field }) => (
            <div className="flex flex-col gap-y-2">
              <Label htmlFor="name" className="text-ui-fg-subtle">
                Order
              </Label>

              <Input
                type="number"
                {...field}
                value={String(field.value || "")}
                style={{ maxWidth: '100px' }}
              />
            </div>
          )}
        />
        <Controller
          name="enabled"
          control={control}
          render={({ field }) => (
            <div className="flex flex-col gap-y-2">
              <Label htmlFor="name" className="text-ui-fg-subtle">
                Enabled
              </Label>

              <Switch
                {...field}
                value={String(field.value || "")}
                onCheckedChange={(e) =>
                  field.onChange({
                    target: { type: "checkbox", checked: e, value: e },
                  })
                }
              />
            </div>
          )}
        />
      </div>
    </div>
  );
};
