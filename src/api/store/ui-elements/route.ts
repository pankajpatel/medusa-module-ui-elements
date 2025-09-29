import { MedusaRequest, MedusaResponse } from "@medusajs/medusa";
import ElementService from "../../../services/element";
import { EntityManager } from "typeorm";

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<any> {
  const elementService: ElementService = req.scope.resolve("elementService");

  const params = req.query;

  res.json(await elementService.retrieve(params));
}
