import { PrismaClient } from "@prisma/client";

class PrismaSingleton {
  static instance;

  constructor() {
    if (!PrismaSingleton.instance) {
      PrismaSingleton.instance = new PrismaClient();
    }
  }

  getClient() {
    return PrismaSingleton.instance;
  }
}

const prisma = new PrismaSingleton().getClient();
export default prisma;
