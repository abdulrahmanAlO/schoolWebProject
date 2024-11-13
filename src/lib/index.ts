// place files you want to import through the `$lib` alias in this folder.
interface lecturejson {
  [key: string]: lecture
};

interface solutionjson {
    [key: number]: solution
}

interface solutionTypejson {
    [key: number]: solutionType
}

interface lecture {
  Thema: string;
  Beispiel: string;
  Uebungsaufgaben: string[];
  Loesungen: string[];
  Verweis: string;
  Erklaerung?: string;
  Formel?: string;
};

interface solution {
    Typ: string,
    Loesung: string | number[]
}

interface solutionType {
    op: solutionOpType
}

type solutionOpType = "str_comp" | "part" | "split_decimal" | "chart";
