import { Button, Drawer, Kbd, Switch } from "@medusajs/ui";
import { Inspector } from "react-inspector";
import { Trash } from "@medusajs/icons";
import { useAdminCustomDelete } from "medusa-react";
import { BASE_ELEMENTS_ROUTE, QUERY_KEY } from "../utils/constants";
import JSONEditor from "./JSONEditor";

interface Element {
  id: string;
  name: string;
  type: string;
  enabled: boolean;
  data: object;
  placement: string;
  order: number;
}

interface DetailsDrawerProps {
  element: Element;
  onClose: () => void;
  onChange: (keyName: string, value: any) => void;
}

export const DetailsDrawer = ({
  element,
  onClose,
  onChange,
}: DetailsDrawerProps) => {
  const adminDeleteUIElement = useAdminCustomDelete<void>(
    `${BASE_ELEMENTS_ROUTE}/${element?.id}`,
    QUERY_KEY
  );

  if (!element) {
    return null;
  }

  return (
    <Drawer open={Boolean(element)} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Content className="max-w-2xl right-2">
        <Drawer.Header>
          <Drawer.Title>
            <Kbd>{element.type}</Kbd> {element.name}
          </Drawer.Title>
        </Drawer.Header>

        <Drawer.Body className="overflow-y-auto relative">
          <div>
            Enabled:{" "}
            <Switch
              onChange={() => onChange("enabled", !element.enabled)}
              checked={element.enabled}
            />
          </div>
          <div>
            Placement: <Kbd>{element.placement}</Kbd>
          </div>
          <div>
            Order: <Kbd>{element.order}</Kbd>
          </div>
          <JSONEditor
            defaultSrc={element.data}
            onChange={(data) => onChange("data", data)}
          />
        </Drawer.Body>
        <Drawer.Footer className="flex gap-2">
          <Button
            variant="secondary"
            className="text-ui-fg-error"
            onClick={() =>
              adminDeleteUIElement.mutate(null, {
                onSuccess: () => onClose(),
              })
            }
          >
            <Trash className="text-ui-fg-error" />
            Delete
          </Button>
          <div className="flex-1" />
          <Drawer.Close asChild>
            <Button variant="secondary">Cancel</Button>
          </Drawer.Close>
          <Button>Save</Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
};
