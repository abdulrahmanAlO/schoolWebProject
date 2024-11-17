// place files you want to import through the `$lib` alias in this folder.
interface lecturejson {
  [key: string]: lecture;
}

interface solutionjson {
  [key: number]: solution;
}

interface solutionTypejson {
  [key: number]: solutionType;
}

interface lecture {
  Header: string;
  Topic: string;
  Example: string;
  Assignments: string[];
  Solutions: string[];
  ReferTo: lectureReferTo;
  Description?: string;
  Formula?: string;
}
interface lectureReferTo {
  text: string;
  id: number;
}

interface solution {
  Typ: string;
  Loesung: number | number[];
}

interface solutionType {
  op: solutionOpType;
}

type solutionOpType = "str_comp" | "part" | "split_decimal" | "chart";
interface chart_keys {
  head1: string;
  head2: string;
  notice: string;
  add: string;
  label: string;
}
interface keys {
  Descripton: {
    de: "Beschreibung";
    en: "Description";
  };
  Example: {
    de: "Beispiel";
    en: "Example";
  };
  Assignments: {
    de: { title: string; solve: string; add: string };
    en: { title: string; solve: string; add: string };
  };
  Verweis: {
    de: "Verweis";
    en: "Refer to";
  };
  Formula: {
    de: "Formel";
    en: "Formula";
  };
  password: {
    de: ["Bitte Passwort eingeben", "Zugang prüfen"];
    en: ["Enter password", "verify"];
  };
  solutions: {
    de: string;
    en: string;
  };
  chart: {
    de: chart_keys;
    en: chart_keys
  };
}
