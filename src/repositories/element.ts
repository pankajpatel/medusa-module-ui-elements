import { dataSource } from "@medusajs/medusa/dist/loaders/database";

import { Element } from "../models/element";

export const ElementRepository = dataSource.getRepository(Element);

export default ElementRepository;
