import { describe, it, expect } from "vitest";
import { isValidCnpj, isValidPhone, isFreeEmail, maskCnpj, maskPhone } from "./lead";

describe("lead validation", () => {
  it("accepts a CNPJ with correct check digits", () => expect(isValidCnpj("11.222.333/0001-81")).toBe(true));
  it("rejects a CNPJ with wrong check digits", () => expect(isValidCnpj("11.222.333/0001-82")).toBe(false));
  it("rejects repeated-digit CNPJ", () => expect(isValidCnpj("11111111111111")).toBe(false));
  it("masks CNPJ", () => expect(maskCnpj("11222333000181")).toBe("11.222.333/0001-81"));
  it("accepts mobile with 11 digits", () => expect(isValidPhone("(11) 98765-4321")).toBe(true));
  it("rejects landline as celular", () => expect(isValidPhone("(11) 3876-5432")).toBe(false));
  it("masks phone", () => expect(maskPhone("11987654321")).toBe("(11) 98765-4321"));
  it("flags free email", () => expect(isFreeEmail("joao@gmail.com")).toBe(true));
  it("does not flag corporate email", () => expect(isFreeEmail("joao@empresa.com.br")).toBe(false));
});
