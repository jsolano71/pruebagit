export const categories: { id: string; nombre: string }[] = [];


export const addCategory = (nombre: string) => {
  const newCategory = { id: Date.now().toString(), nombre };
  categories.push(newCategory);
  return newCategory;
};
