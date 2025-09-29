import { TransactionBaseService } from "@medusajs/medusa";

import { ElementRepository } from "../repositories/element";
import { EntityManager, In } from "typeorm";
import { UIElementWithID, UnsavedElement } from "../types/shared-types";

type InjectedDependencies = {
  manager: EntityManager;
  elementRepository: typeof ElementRepository;
};

export class ElementService extends TransactionBaseService {
  protected elementRepository_: typeof ElementRepository;

  constructor({ elementRepository }: InjectedDependencies) {
    super(arguments[0]);

    this.elementRepository_ = elementRepository;
  }

  async createOrUpdate(data: UnsavedElement) {
    const repo = await this.manager_.withRepository(this.elementRepository_);
    const element = repo.create(data);
    return await repo.save(element);
  }

  async delete({ id }: { id: UIElementWithID["id"] }) {
    const repo = await this.manager_.withRepository(this.elementRepository_);
    return await repo.delete({ id });
  }

  async retrieve(filter: {
    id?: UIElementWithID["id"] | UIElementWithID["id"][];
    placement?: UIElementWithID["placement"] | UIElementWithID["placement"][];
    enabled?: boolean;
    type?: UIElementWithID["type"] | UIElementWithID["type"][];
  }) {
    const repo = await this.manager_.withRepository(this.elementRepository_);
    try {
      const [items, count] = await repo.findAndCount({
        where: {
          id: Array.isArray(filter.id) ? In(filter.id) : filter.id,
          placement: Array.isArray(filter.placement)
            ? In(filter.placement)
            : filter.placement,
          enabled: filter.enabled,
          type: Array.isArray(filter.type) ? In(filter.type) : filter.type,
        },
      });
      return {
        items: items.map((item) => ({ ...item, data: JSON.parse(item.data) })),
        count,
      };
    } catch (e) {
      console.error(e);
      return { items: [], count: 0, error: "Server Error" };
    }
  }
}

export default ElementService;
