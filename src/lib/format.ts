export const formatPopulation = (value: number) =>
  new Intl.NumberFormat("pt-BR").format(value);

export const formatList = (items: string[]) => {
  if (!items.length) {
    return "Nao informado";
  }

  return items.join(", ");
};
