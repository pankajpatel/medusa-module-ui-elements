import { MedusaRequest, MedusaResponse } from "@medusajs/medusa";
import ElementService from "../../../../services/element";
import { EntityManager } from "typeorm";
import { UIElementWithID } from "../../../../types/shared-types";

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<any> {
  const elementService: ElementService = req.scope.resolve("elementService");

  res.json(
    await elementService.retrieve({ id: req.params.id } satisfies {
      id: UIElementWithID["id"];
    })
  );
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const elementService: ElementService = req.scope.resolve("elementService");
  const manager: EntityManager = req.scope.resolve("manager");

  const status = await manager.transaction(async (transactionManager) => {
    return await elementService
      .withTransaction(transactionManager)
      .delete({ id: req.params.id } satisfies { id: UIElementWithID["id"] });
  });

  res.status(200).json({ status });
}

export async function PATCH(req: MedusaRequest, res: MedusaResponse) {
  const elementService: ElementService = req.scope.resolve("elementService");
  const manager: EntityManager = req.scope.resolve("manager");

  const status = await manager.transaction(async (transactionManager) => {
    return await elementService
      .withTransaction(transactionManager)
      .createOrUpdate(req.body as UIElementWithID);
  });

  res.status(200).json({ status });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const data = req.body as UIElementWithID;

  if (data.id && data.id !== req.params.id) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  const elementService: ElementService = req.scope.resolve("elementService");
  const manager: EntityManager = req.scope.resolve("manager");

  const status = await manager.transaction(async (transactionManager) => {
    return await elementService
      .withTransaction(transactionManager)
      .createOrUpdate(req.body as UIElementWithID);
  });

  res.status(200).json({ status });
}
