import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";

import {
  useAdminCustomDelete,
  useAdminCustomPost,
  useAdminCustomQuery,
} from "medusa-react";

import {
  Button,
  Container,
  DropdownMenu,
  Heading,
  Kbd,
  Switch,
  Tabs,
  Text,
} from "@medusajs/ui";
import { ArrowLeft, CheckCircleSolid, Trash } from "@medusajs/icons";

import type { UIElements, UIElementWithID } from "../../../../types/shared-types";
import { BASE_ELEMENTS_ROUTE, QUERY_KEY } from "../../../../utils/constants";
import JSONEditor from "../../../../components/JSONEditor";
import { ElementForm } from "../../../../components/Forms/ElementForm";

const UIElementPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const adminUpdateUIElement = useAdminCustomPost<
    UIElementWithID,
    UIElementWithID
  >(BASE_ELEMENTS_ROUTE, QUERY_KEY);

  const {
    data: elements,
    isLoading,
    isError,
  } = useAdminCustomQuery<
    object,
    { items: UIElements; count: number; per_page?: number; page?: number }
  >(`${BASE_ELEMENTS_ROUTE}/${id}`, [...QUERY_KEY, id]);

  const adminDeleteUIElement = useAdminCustomDelete<void>(
    `${BASE_ELEMENTS_ROUTE}/${id}`,
    [...QUERY_KEY, id]
  );

  if (isLoading) {
    return <Container>Loading...</Container>;
  }

  if (isError) {
    return <Container>Error</Container>;
  }

  const { items = [] } = elements;

  const [element] = items || [];

  if (!element) {
    return <Container>Loading...</Container>;
  }

  const updateElement = (updatedItem: UIElementWithID) => {
    return adminUpdateUIElement.mutateAsync({ ...updatedItem, id: element.id })
  };

  const onChange = (key, value) => updateElement({ ...element, [key]: value });

  return (
    <Container className="relative">
      <div className="flex flex-row gap-4 items-center mb-8">
        <Button asChild variant="secondary">
          <Link to="../">
            <ArrowLeft />
          </Link>
        </Button>
        <Heading className="inter-large-semibold">Edit UI Element</Heading>
      </div>

      <div className="flex flex-col gap-4 mb-4">
        <h2>
          <Kbd>{element.type}</Kbd> {element.name}
        </h2>

        <div>
          <Text className="text-ui-fg-subtle inline text-base font-sans font-bold">
            Enabled:{" "}
          </Text>
          <Switch
            onCheckedChange={
              (checked) => onChange("enabled", checked)
            }
            checked={element.enabled}
          />
        </div>
        <div>
          <Text className="text-ui-fg-subtle inline text-base font-sans font-bold">
            Placement:{" "}
          </Text>
          <Kbd>{element.placement}</Kbd>
        </div>
        <div>
          <Text className="text-ui-fg-subtle inline text-base font-sans font-bold">
            Order:{" "}
          </Text>
          <Kbd>{element.order}</Kbd>
        </div>
      </div>
      <Tabs defaultValue="json" className="relative">
        <Tabs.List>
          <Tabs.Trigger value="json">JSON</Tabs.Trigger>
          <Tabs.Trigger value="visual">Visual</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="json">
          <JSONEditor
            defaultSrc={element.data}
            onChange={(data) => onChange("data", data)}
          />
        </Tabs.Content>
        <Tabs.Content value="visual">
          <ElementForm
            name="element-form"
            type={element.type}
            data={element}
            saveElementAction={updateElement}
            withBasicDetails={false}
            header={
              <div className="absolute top-4 right-4 flex flex-row gap-2">
                <Button
                  variant="secondary"
                  type="button"
                  className="text-ui-fg-error"
                  onClick={() => adminDeleteUIElement.mutate(null, { onSuccess: () => navigate("../") })}
                >
                  <Trash className="text-ui-fg-error" />
                </Button>
                <Button variant="secondary" type="submit" form="element-form">
                  <CheckCircleSolid className="text-ui-fg-success" />
                </Button>
              </div>
            }
          />
        </Tabs.Content>
      </Tabs>

      {/* <div className="absolute top-4 right-4 flex flex-row gap-2">
        <Button
          variant="secondary"
          className="text-ui-fg-error"
          onClick={() =>
            adminDeleteUIElement.mutate(null, {
              onSuccess: () => navigate("../"),
            })
          }
        >
          <Trash className="text-ui-fg-error" />
        </Button>
        <Button variant="secondary" type="submit" form="element-form">
          <CheckCircleSolid className="text-ui-fg-success" />
        </Button>
      </div> */}
    </Container>
  );
};

export default UIElementPage;
