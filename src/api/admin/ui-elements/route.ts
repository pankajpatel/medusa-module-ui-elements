import { MedusaRequest, MedusaResponse } from "@medusajs/medusa";
import ElementService from "../../../services/element";
import { EntityManager } from "typeorm";
import { UIElementWithID, UnsavedElement } from "../../../types/shared-types";

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<any> {
  const elementService: ElementService = req.scope.resolve("elementService");

  const params = req.query;

  res.json(await elementService.retrieve(params));
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const elementService: ElementService = req.scope.resolve("elementService");
  const manager: EntityManager = req.scope.resolve("manager");

  const status = await manager.transaction(async (transactionManager) => {
    return await elementService
      .withTransaction(transactionManager)
      .createOrUpdate(req.body as UnsavedElement);
  });

  res.status(200).json({ status });
}
