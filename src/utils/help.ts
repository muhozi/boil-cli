import { printTable } from "@oclif/table";

export const templateArgsTable = (
  array: any[], // oclif/table works with arrays of objects
  trigger: string,
  template: string,
) => {
  console.log(`\nboil ${trigger} ${template} ARGS\n`);

  // printTable is the modern replacement for cli.table
  printTable({
    data: array,
    columns: [
      { key: "name", width: 15, name: "Name [--]" },
      { key: "shorthand", width: 20, name: "Shorthand [-]" },
      { key: "default", width: 15 },
      { key: "options", width: 10 },
      { key: "description", width: 30 },
    ],
  });
};
