import { useNavigate, useSearchParams } from "react-router-dom";

import { useAdminCustomPost, useAdminCustomQuery } from "medusa-react";

import { RouteConfig } from "@medusajs/admin";
import { Button, Container, DropdownMenu } from "@medusajs/ui";

import { BuildingStorefront, SquaresPlus } from "@medusajs/icons";

import { ElementsTable } from "../../../components/ElementsTable";
import { UIElements, UIElementWithID } from "../../../types/shared-types";
import { OPTIONS } from "../../../utils/options";
import { BASE_ELEMENTS_ROUTE, QUERY_KEY } from "../../../utils/constants";

const UIElementsPage = () => {
  let [searchParams, setSearchParams] = useSearchParams();

  const adminUpdateUIElement = useAdminCustomPost<
    UIElementWithID,
    UIElementWithID
  >(BASE_ELEMENTS_ROUTE, QUERY_KEY);

  const params = Object.fromEntries(searchParams.entries());

  const {
    data: elements,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useAdminCustomQuery<
    undefined,
    { items: UIElements; count: number; per_page?: number; page?: number }
  >(BASE_ELEMENTS_ROUTE, QUERY_KEY);

  const navigate = useNavigate();

  if (isLoading) {
    return <Container>Loading...</Container>;
  }

  if (isError) {
    return <Container>Error</Container>;
  }

  const {
    items = [],
    count: _count,
    per_page: perPage = 10,
    page = 0,
  } = elements;

  const count = _count ?? (items.length || 0);
  const totalPages = count ? Math.ceil(count / perPage) : 0;

  const updatePage = (delta: number) => {
    const updatedParams = new URLSearchParams(searchParams);
    const currentPage = parseInt(params?.page) || 1;

    updatedParams.set("page", (currentPage + delta).toString());
    setSearchParams(updatedParams);
  };

  const previousPage = () => updatePage(-1);
  const nextPage = () => updatePage(1);

  return (
    <Container>
      <div className="flex justify-between mb-2">
        <h1 className="inter-large-semibold">UI Elements</h1>

        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenu.Trigger asChild>
              <Button variant="primary" size="small">
                <SquaresPlus />
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              {OPTIONS.map((option) => (
                <DropdownMenu.Item
                  key={option.value}
                  onClick={() => navigate(`./new?type=${option.value}`)}
                >
                  {option.label}
                </DropdownMenu.Item>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu>
        </div>
      </div>

      <ElementsTable
        items={items}
        count={count}
        perPage={perPage}
        navigate={navigate}
        page={page}
        nextPage={nextPage}
        onChange={(updatedItem: UIElementWithID) =>
          adminUpdateUIElement.mutate({ ...updatedItem })
        }
        previousPage={previousPage}
      />
    </Container>
  );
};

export const config: RouteConfig = {
  link: {
    label: "UI Elements",
    icon: BuildingStorefront,
  },
};

export default UIElementsPage;
