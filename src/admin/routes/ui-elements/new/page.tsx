import { Link, useNavigate, useSearchParams } from "react-router-dom";

import { useAdminCustomPost } from "medusa-react";

import { Button, Container, Heading } from "@medusajs/ui";

import { ElementForm } from "../../../../components/Forms/ElementForm";
import type { UIElementWithID, UnsavedElement } from "../../../../types/shared-types";
import { ArrowLeft } from "@medusajs/icons";

const QUERY_KEY = ["ui_elements"];

const NewUIElement = () => {
  const [searchParams] = useSearchParams();
  const params = Object.fromEntries(searchParams.entries());

  const adminAddUIElement = useAdminCustomPost<UnsavedElement, UIElementWithID>(
    "/ui-elements",
    QUERY_KEY
  );

  const navigate = useNavigate();

  return (
    <Container>

      <ElementForm
        name="element-form"
        type={params.type}
        header={<div className="flex justify-between items-center mb-8">
          <div className="flex flex-row gap-4 items-center">
            <Button asChild variant="secondary">
              <Link to="../">
                <ArrowLeft />
              </Link>
            </Button>
            <Heading className="inter-large-semibold">
              New UI Element
            </Heading>
          </div>

          <Button variant="secondary" type="submit" form="element-form">
            Save
          </Button>
        </div>}
        saveElementAction={(data) =>
          adminAddUIElement.mutateAsync(data, {
            onSuccess: () => navigate("../"),
          })
        }
      />
    </Container>
  );
};

export default NewUIElement;
